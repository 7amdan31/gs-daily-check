/* Ground Station Daily Check — V4 admin (admin.html) */
"use strict";

const $ = id => document.getElementById(id);
let activeTab = "reports";
let reportRecId = null;
let reportPdf = null;
let hiddenAt = 0;
const AUTO_LOCK_MS = 10 * 60 * 1000;

// ==================== LOCK / UNLOCK ====================
function showLocked() {
  ["tab-reports", "tab-data", "tab-settings"].forEach(id => $(id).classList.add("hide"));
  $("tabs").classList.add("hide");
  $("gate").classList.remove("hide");
}
function showUnlocked() {
  $("gate").classList.add("hide");
  $("tabs").classList.remove("hide");
  switchTab(activeTab);
}
async function unlock() {
  if (await openPasswordSheet({ title: "Admin" })) { startAdminSession(); showUnlocked(); }
}
function exitAdmin() { endAdminSession(); location.href = "index.html"; }
document.addEventListener("visibilitychange", () => {
  if (document.hidden) hiddenAt = Date.now();
  else if (hiddenAt && Date.now() - hiddenAt > AUTO_LOCK_MS) { endAdminSession(); showLocked(); }
});

function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.tab === tab));
  ["reports", "data", "settings"].forEach(t => $("tab-" + t).classList.toggle("hide", t !== tab));
  if (tab === "reports") renderReports();
  if (tab === "data") renderData();
  if (tab === "settings") renderSettings();
  window.scrollTo(0, 0);
}

// ==================== REPORTS ====================
function recordStats(r, items = getAllItems()) {
  const filled = items.filter(i => isFilled(r.values[i.id])).length;
  const alerts = items.filter(i => ["bad", "warn"].includes(evaluateItem(i, r.values[i.id]).state)).length;
  return { filled, alerts, total: items.length };
}
function renderReports() {
  const items = getAllItems();
  const latest = getLastRecord();
  const totalAlerts = records.reduce((n, r) => n + recordStats(r, items).alerts, 0);
  const real = records.filter(r => !r.isDemo).length;
  $("stats").innerHTML = `
    <div class="card stat"><div class="v num">${records.length}</div><div class="l">Saved reports${real !== records.length ? ` · ${records.length - real} sample` : ""}</div></div>
    <div class="card stat"><div class="v">${latest ? "Shift " + escapeHtml(latest.shift) : "—"}</div><div class="l">Latest · ${latest ? escapeHtml(fmtDateTime(latest.dateTime)) : "none"}</div></div>
    <div class="card stat"><div class="v">${latest ? escapeHtml(latest.engineer) : "—"}</div><div class="l">Last in-charge</div></div>
    <div class="card stat"><div class="v num" style="color:${totalAlerts ? "var(--bad)" : "var(--ok)"}">${totalAlerts}</div><div class="l">Logged alerts</div></div>`;

  const sel = $("compareSel");
  const prev = sel.value;
  const nums = items.filter(i => i.type === "number");
  sel.innerHTML = nums.map(i => `<option value="${escapeHtml(i.id)}">${escapeHtml(sectionCode({ title: i._secTitle }))} · ${escapeHtml(i.group)} · ${escapeHtml(i.label)}${i.unit ? " (" + escapeHtml(i.unit) + ")" : ""}</option>`).join("");
  if (prev && nums.some(i => i.id === prev)) sel.value = prev;
  else if (nums.some(i => i.id === "b8_hpa_a_pwr")) sel.value = "b8_hpa_a_pwr";
  renderComparison();

  const fs = $("filterShift");
  const fprev = fs.value || "ALL";
  fs.innerHTML = `<option value="ALL">All shifts</option>` + template.shifts.map(s => `<option value="${escapeHtml(s)}">Shift ${escapeHtml(s)}</option>`).join("");
  fs.value = fprev;
  renderArchive();
}

function renderComparison() {
  const id = $("compareSel").value;
  const item = getAllItems().find(i => i.id === id);
  const box = $("compareChart"), table = $("compareTable");
  if (!item) { box.innerHTML = ""; table.innerHTML = ""; return; }
  const points = [...records].sort((a, b) => String(a.dateTime).localeCompare(String(b.dateTime)))
    .map(r => ({ rec: r, num: parseFloat(r.values[id]) })).filter(p => !Number.isNaN(p.num));
  if (!points.length) { box.innerHTML = `<p class="muted">No values recorded yet for this parameter.</p>`; table.innerHTML = ""; return; }

  const W = Math.max(700, points.length * 100), H = 230, padL = 60, padR = 28, padT = 28, padB = 40;
  const vals = points.map(p => p.num);
  let minV = Math.min(...vals), maxV = Math.max(...vals);
  if (hasRef(item)) { minV = Math.min(minV, +item.ref); maxV = Math.max(maxV, +item.ref); }
  if (hasRange(item)) { minV = Math.min(minV, +item.min); maxV = Math.max(maxV, +item.max); }
  if (minV === maxV) { minV -= 1; maxV += 1; }
  const pad = (maxV - minV) * 0.15; minV -= pad; maxV += pad;
  const x = i => points.length === 1 ? W / 2 : padL + i / (points.length - 1) * (W - padL - padR);
  const y = v => padT + (maxV - v) / (maxV - minV) * (H - padT - padB);
  let svg = "";
  for (let g = 0; g <= 3; g++) { const gy = padT + g / 3 * (H - padT - padB); svg += `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" stroke="currentColor" stroke-opacity=".08"/>`; }
  if (hasRange(item)) svg += `<rect x="${padL}" y="${y(+item.max)}" width="${W - padL - padR}" height="${y(+item.min) - y(+item.max)}" fill="var(--ok)" fill-opacity=".08"/><text x="6" y="${y(+item.max) + 4}" font-size="11" fill="var(--ok)" font-weight="700">Max ${item.max}</text><text x="6" y="${y(+item.min) + 4}" font-size="11" fill="var(--ok)" font-weight="700">Min ${item.min}</text>`;
  if (hasRef(item)) svg += `<line x1="${padL}" y1="${y(+item.ref)}" x2="${W - padR}" y2="${y(+item.ref)}" stroke="var(--text-3)" stroke-dasharray="5,5" stroke-width="1.5"/><text x="${W - padR}" y="${y(+item.ref) - 6}" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-3)">Ref ${item.ref}</text>`;
  const d = points.map((p, i) => `${i ? "L" : "M"} ${x(i).toFixed(1)} ${y(p.num).toFixed(1)}`).join(" ");
  svg += `<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  svg += points.map((p, i) => {
    const st = evaluateItem(item, p.num).state;
    const fill = st === "bad" ? "var(--bad)" : st === "warn" ? "var(--warn)" : "var(--accent)";
    return `<circle cx="${x(i)}" cy="${y(p.num)}" r="5.5" fill="${fill}" stroke="var(--surface)" stroke-width="2.5"/>
      <text x="${x(i)}" y="${y(p.num) - 11}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${p.num}</text>
      <text x="${x(i)}" y="${H - 12}" text-anchor="middle" font-size="11" fill="var(--text-3)">${escapeHtml(String(p.rec.dateTime).slice(5, 10))} · ${escapeHtml(p.rec.shift)}</text>`;
  }).join("");
  box.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block">${svg}</svg>`;

  table.innerHTML = `<thead><tr><th>Date / time</th><th>Shift</th><th>In-charge</th><th>${escapeHtml(item.label)} ${item.unit ? "(" + escapeHtml(item.unit) + ")" : ""}</th><th>Δ vs Ref</th><th>Status</th></tr></thead><tbody>` +
    [...points].reverse().map(p => {
      const st = evaluateItem(item, p.num);
      const delta = hasRef(item) ? (p.num - +item.ref) : null;
      return `<tr><td>${escapeHtml(fmtDateTime(p.rec.dateTime))}</td><td>${escapeHtml(p.rec.shift)}</td><td>${escapeHtml(p.rec.engineer)}</td><td><b class="num">${p.num}</b></td><td class="num">${delta === null ? "—" : (delta > 0 ? "+" : "") + delta.toFixed(2)}</td><td><span class="badge ${st.state}">${escapeHtml(st.text)}</span></td></tr>`;
    }).join("") + "</tbody>";
}

function renderArchive() {
  const f = $("filterShift").value || "ALL";
  const items = getAllItems();
  const list = records.filter(r => f === "ALL" || r.shift === f).sort((a, b) => String(b.dateTime).localeCompare(String(a.dateTime)));
  $("archiveBody").innerHTML = list.length ? list.map(r => {
    const s = recordStats(r, items);
    return `<tr>
      <td style="white-space:nowrap">${escapeHtml(fmtDateTime(r.dateTime))} ${r.isDemo ? '<span class="badge">Sample</span>' : ""}</td>
      <td><b>${escapeHtml(r.shift)}</b></td><td>${escapeHtml(r.engineer)}</td>
      <td class="num">${s.filled}/${s.total}</td>
      <td>${s.alerts ? `<span class="badge bad">${s.alerts}</span>` : `<span class="badge ok">OK</span>`}</td>
      <td style="max-width:240px">${escapeHtml(r.remarks || "—")}</td>
      <td style="white-space:nowrap;text-align:right"><button class="btn btn-sm" data-view="${escapeHtml(r.id)}">View / PDF</button> <button class="btn btn-sm btn-ghost-danger" data-del="${escapeHtml(r.id)}">Delete</button></td>
    </tr>`;
  }).join("") : `<tr><td colspan="7" class="muted" style="text-align:center;padding:28px">No shift reports.</td></tr>`;
}

async function deleteRecord(id) {
  const r = records.find(x => x.id === id);
  if (!r) return;
  const ok = await confirmDialog({ title: "Delete this report?", text: `Shift ${r.shift} · ${r.engineer} · ${fmtDateTime(r.dateTime)}. This cannot be undone.`, confirmLabel: "Delete", danger: true });
  if (!ok) return;
  records = records.filter(x => x.id !== id);
  saveRecords();
  renderReports();
  showToast("Report deleted.");
}

function openReport(id) {
  const rec = records.find(r => r.id === id);
  if (!rec) return;
  reportRecId = id; reportPdf = null;
  let html = `<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;border-bottom:2px solid #0f172a;padding-bottom:10px">
      <div><h2 style="margin:0;font-size:19px">Satellite Ground Station — Daily Shift Report</h2></div>
      <div style="text-align:right"><b>Shift:</b> ${escapeHtml(rec.shift)} &nbsp;|&nbsp; <b>In-charge:</b> ${escapeHtml(rec.engineer)}<br><b>Date / time:</b> ${escapeHtml(fmtDateTime(rec.dateTime))}</div></div>`;
  template.sections.forEach(sec => {
    html += `<h3>${escapeHtml(sec.title)}</h3><table><thead><tr><th>Subsystem</th><th>Parameter</th><th>Reading</th><th>Ref / Range</th><th>Status</th></tr></thead><tbody>`;
    sec.items.forEach(item => {
      const v = rec.values[item.id];
      const st = evaluateItem(item, v);
      const ref = item.type === "number"
        ? (hasRef(item) ? `${item.ref} ${item.unit || ""}` : "—") + (hasRange(item) ? ` (${item.min}..${item.max})` : "")
        : (item.neutral ? "Mode" : item.okOption || "—");
      const color = st.state === "bad" ? "#b91c1c" : st.state === "warn" ? "#b45309" : "#0f172a";
      html += `<tr><td>${escapeHtml(item.group)}</td><td>${escapeHtml(item.label)}</td><td><b>${isFilled(v) ? escapeHtml(v) + " " + escapeHtml(item.unit || "") : "—"}</b></td><td>${escapeHtml(ref)}</td><td style="color:${color};font-weight:700">${escapeHtml(st.text || "—")}</td></tr>`;
    });
    html += "</tbody></table>";
  });
  html += `<div style="margin-top:14px;padding:10px;border:1px solid #cbd5e1;border-radius:8px"><b>Remarks:</b> ${escapeHtml(rec.remarks || "None")}</div>`;
  if (rec.signature) html += `<div style="margin-top:14px"><b>Shift in-charge signature:</b><br><img src="${escapeHtml(rec.signature)}" alt="Signature" style="height:70px;border:1px solid #cbd5e1;border-radius:6px;margin-top:4px;background:#fff"></div>`;
  $("reportTitle").textContent = `Shift ${rec.shift} · ${fmtDateTime(rec.dateTime)}`;
  $("reportContent").innerHTML = html;
  $("reportModal").classList.add("open");
  const btn = $("reportPdfBtn");
  btn.disabled = true; btn.textContent = "Preparing PDF…";
  buildReportPdfFile(rec).then(file => {
    if (reportRecId !== id) return;
    reportPdf = file; btn.disabled = false; btn.innerHTML = `${ICON.download}Save PDF`;
  }).catch(err => { console.error(err); btn.textContent = "PDF failed"; });
}
function closeReport() { $("reportModal").classList.remove("open"); reportRecId = null; reportPdf = null; }

// ==================== EXPORT & BACKUP ====================
function renderData() {
  const u = storageUsage();
  $("storageText").textContent = `${formatBytes(u.bytes)} of about ${formatBytes(STORAGE_LIMIT_BYTES)} used (${u.pct}%) · ${records.length} report${records.length === 1 ? "" : "s"}`;
  const m = $("storageMeter");
  m.className = "meter" + (u.pct >= 85 ? " bad" : u.pct >= 65 ? " warn" : "");
  m.querySelector("i").style.width = Math.max(2, u.pct) + "%";
  const demos = records.filter(r => r.isDemo).length;
  $("removeDemoBtn").disabled = !demos;
  $("removeDemoBtn").textContent = demos ? `Remove ${demos} sample record${demos === 1 ? "" : "s"}` : "No sample records";
}

function restoreFromFile(e) {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    let data;
    try { data = JSON.parse(reader.result); } catch { return showToast("This is not a valid backup file.", "bad"); }
    if (!data || !data.template || !Array.isArray(data.template.sections) || !Array.isArray(data.records)) return showToast("Backup file format not recognised.", "bad");
    const ok = await confirmDialog({
      title: "Replace data on this iPad?",
      html: `<p class="sheet-p">This will <b>replace</b> the ${records.length} report(s) and checklist settings on this iPad with <b>${data.records.length} report(s)</b> from <b>${escapeHtml(file.name)}</b>.</p><p class="sheet-p">Download a backup of the current data first if you might need it.</p>`,
      confirmLabel: "Replace", danger: true
    });
    if (!ok) return;
    const oldT = template, oldR = records;
    template = data.template; records = data.records;
    if (!saveTemplate() || !saveRecords()) {
      template = oldT; records = oldR; saveTemplate(); saveRecords();
      return showToast("Restore failed: not enough storage. Nothing was changed.", "bad");
    }
    showToast("Backup restored.");
    renderData();
  };
  reader.readAsText(file);
}

async function clearAll() {
  if (!records.length) return showToast("There are no reports to clear.");
  const ok = await confirmDialog({
    title: `Delete all ${records.length} reports?`,
    html: `<p class="sheet-p">Make sure you exported the CSV and saved the PDFs first. Checklist settings, the team list and the password are kept.</p><p class="sheet-p"><b>This cannot be undone.</b></p>`,
    confirmLabel: "Delete all reports", danger: true
  });
  if (!ok) return;
  records = [];
  saveRecords();
  renderData();
  showToast("All reports cleared.");
}

// ==================== SETTINGS ====================
function renderSettings() {
  $("engInput").value = template.engineers.join(", ");
  $("newSec").innerHTML = template.sections.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.title)}</option>`).join("");
  $("cfgList").innerHTML = template.sections.map(sec => `
    <div class="cfg-sec"><div class="cfg-sec-h">${escapeHtml(sec.title)} · ${sec.items.length} items</div>
    ${sec.items.map(it => `
      <div class="cfg-row">
        <div class="nm"><b>${escapeHtml(it.group)}</b> · ${escapeHtml(it.label)} <span class="badge">${escapeHtml(it.type === "number" ? (it.unit || "num") : it.options.join(" / "))}</span></div>
        <div class="cfg-inputs">
          ${it.type === "number" ? ["ref", "min", "max"].map(f => `<label>${f === "ref" ? "Ref" : f === "min" ? "Min" : "Max"}<input inputmode="decimal" value="${escapeHtml(it[f] ?? "")}" data-sec="${escapeHtml(sec.id)}" data-item="${escapeHtml(it.id)}" data-field="${f}"></label>`).join("") : ""}
          <button class="btn btn-sm btn-ghost-danger" data-remove="${escapeHtml(it.id)}" data-sec="${escapeHtml(sec.id)}">Remove</button>
        </div>
      </div>`).join("")}
    </div>`).join("");
}
function updateNumeric(secId, itemId, field, raw) {
  const it = template.sections.find(s => s.id === secId)?.items.find(i => i.id === itemId);
  if (!it) return;
  const t = String(raw).trim();
  const n = parseFloat(t);
  it[field] = t === "" || Number.isNaN(n) ? null : n;
  if (saveTemplate()) showToast(`${it.label}: ${field === "ref" ? "Ref" : field === "min" ? "Min" : "Max"} ${it[field] === null ? "cleared" : "= " + it[field]}`);
}
async function removeItem(secId, itemId) {
  const sec = template.sections.find(s => s.id === secId);
  const it = sec?.items.find(i => i.id === itemId);
  if (!it) return;
  const ok = await confirmDialog({ title: `Remove "${it.label}"?`, text: `${it.group} · ${sec.title}. Old reports keep the value but it will no longer show in the checklist or CSV.`, confirmLabel: "Remove", danger: true });
  if (!ok) return;
  sec.items = sec.items.filter(i => i.id !== itemId);
  saveTemplate(); renderSettings(); showToast("Parameter removed.");
}
function addParameter() {
  const sec = template.sections.find(s => s.id === $("newSec").value);
  const group = $("newGroup").value.trim() || "General";
  const label = $("newLabel").value.trim();
  const type = $("newType").value;
  const meta = $("newMeta").value.trim();
  if (!sec || !label) return showToast("Enter a parameter name.", "bad");
  const id = "custom_" + Date.now();
  if (type === "number") sec.items.push({ id, group, label, type: "number", unit: meta, ref: null, min: null, max: null });
  else {
    const opts = meta.includes("/") ? meta.split("/").map(s => s.trim()).filter(Boolean) : ["NML", "ALM"];
    sec.items.push({ id, group, label, type: "toggle", options: [opts[0], opts[1] || "Fault"], okOption: opts[0] });
  }
  if (saveTemplate()) { $("newLabel").value = ""; renderSettings(); showToast("Parameter added."); }
}
async function changePassword() {
  const wrap = document.createElement("div");
  wrap.className = "scrim open";
  wrap.innerHTML = `<form class="sheet sheet-sm" autocomplete="off"><div class="sheet-in">
    <h2 class="sheet-h">Change admin password</h2>
    <input class="field" type="password" name="old" placeholder="Current password" autocomplete="current-password" required>
    <input class="field" type="password" name="pw" placeholder="New password (min 4)" autocomplete="new-password" required>
    <input class="field" type="password" name="pw2" placeholder="Confirm new password" autocomplete="new-password" required>
    <div class="form-error"></div>
    <div class="sheet-foot two"><button type="button" class="btn" data-cancel>Cancel</button><button class="btn btn-primary">Change</button></div>
  </div></form>`;
  document.body.appendChild(wrap);
  const f = wrap.querySelector("form"), err = wrap.querySelector(".form-error");
  wrap.addEventListener("click", e => { if (e.target === wrap || e.target.closest("[data-cancel]")) wrap.remove(); });
  f.addEventListener("submit", async e => {
    e.preventDefault();
    if (!(await verifyAdminPassword(f.old.value))) return void (err.textContent = "Current password is incorrect.");
    if (f.pw.value.length < 4) return void (err.textContent = "Use at least 4 characters.");
    if (f.pw.value !== f.pw2.value) return void (err.textContent = "The new passwords do not match.");
    if (await setAdminPassword(f.pw.value)) { wrap.remove(); showToast("Password changed."); }
  });
}

// ==================== EVENTS ====================
function bind() {
  $("logoMark").innerHTML = ICON.antenna;
  $("gateIcon").innerHTML = ICON.lock;
  $("themeBtn").addEventListener("click", toggleTheme);
  $("exitBtn").addEventListener("click", exitAdmin);
  $("unlockBtn").addEventListener("click", unlock);
  $("tabs").addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if (b) switchTab(b.dataset.tab); });

  $("compareSel").addEventListener("change", renderComparison);
  $("filterShift").addEventListener("change", renderArchive);
  $("archiveBody").addEventListener("click", e => {
    const v = e.target.closest("[data-view]"); if (v) return openReport(v.dataset.view);
    const d = e.target.closest("[data-del]"); if (d) return deleteRecord(d.dataset.del);
  });
  $("reportClose").addEventListener("click", closeReport);
  $("reportModal").addEventListener("click", e => { if (e.target === $("reportModal")) closeReport(); });
  $("reportPdfBtn").addEventListener("click", () => { if (reportPdf) shareOrDownload(reportPdf, "PDF"); });

  const csv = () => records.length ? shareOrDownload(buildCsvFile(), "CSV") : showToast("No reports to export.", "bad");
  $("csvBtn").addEventListener("click", csv);
  $("csvBtn2").addEventListener("click", csv);
  $("backupBtn").addEventListener("click", () => shareOrDownload(buildBackupFile(), "Backup"));
  $("restoreInput").addEventListener("change", restoreFromFile);
  $("removeDemoBtn").addEventListener("click", async () => {
    const n = records.filter(r => r.isDemo).length;
    if (!n || !(await confirmDialog({ title: `Remove ${n} sample record${n === 1 ? "" : "s"}?`, text: "Only the built-in sample shifts are removed.", confirmLabel: "Remove", danger: true }))) return;
    records = records.filter(r => !r.isDemo); saveRecords(); renderData(); showToast("Sample records removed.");
  });
  $("clearDraftBtn").addEventListener("click", async () => {
    if (!(await confirmDialog({ title: "Clear the current draft?", text: "Removes the in-progress check on the staff screen. Saved reports are not affected.", confirmLabel: "Clear draft", danger: true }))) return;
    localStorage.removeItem(STORAGE_KEYS.draft); showToast("Draft cleared.");
  });
  $("clearAllBtn").addEventListener("click", clearAll);

  $("engSave").addEventListener("click", () => {
    const list = $("engInput").value.split(",").map(s => s.trim()).filter(Boolean);
    if (!list.length) return showToast("Enter at least one name.", "bad");
    template.engineers = list;
    if (saveTemplate()) showToast("Team list saved.");
  });
  $("addBtn").addEventListener("click", addParameter);
  $("cfgList").addEventListener("change", e => { const t = e.target; if (t.dataset.field) updateNumeric(t.dataset.sec, t.dataset.item, t.dataset.field, t.value); });
  $("cfgList").addEventListener("click", e => { const b = e.target.closest("[data-remove]"); if (b) removeItem(b.dataset.sec, b.dataset.remove); });
  $("pwChange").addEventListener("click", changePassword);
  $("resetTpl").addEventListener("click", async () => {
    if (!(await confirmDialog({ title: "Reset checklist to default?", text: "All custom parameters, Ref values and ranges return to the built-in 6-page template. Reports are kept.", confirmLabel: "Reset", danger: true }))) return;
    template = structuredClone(DEFAULT_TEMPLATE);
    if (saveTemplate()) { renderSettings(); showToast("Checklist reset to default."); }
  });
}

// ==================== INIT ====================
applyStoredTheme();
bind();
if (hasAdminSession()) showUnlocked(); else { showLocked(); unlock(); }
registerServiceWorker();
