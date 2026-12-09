/* Ground Station Daily Check — V4 staff screen (index.html) */
"use strict";

// ==================== DRAFT ====================
function freshDraft() {
  return { shift: "", engineer: "", dateTime: getLocalDateTimeNow(), dateTimeManual: false, values: {}, remarks: "", signature: "" };
}
let currentForm = safeLoad(STORAGE_KEYS.draft, null) || freshDraft();
if (!currentForm.values) currentForm.values = {};
function persistDraft() { return safeSave(STORAGE_KEYS.draft, currentForm); }

let activeSectionId = template.sections[0].id;
let guidedIndex = 0;
let lastSavedRecord = null;
let preparedPdf = null;
let pdfSavedOnce = false;

const $ = id => document.getElementById(id);
const valOf = id => currentForm.values[id];

function getDraftMetrics() {
  const items = getAllItems();
  const answered = items.filter(i => isFilled(valOf(i.id)));
  const attention = answered
    .map(item => ({ item, value: valOf(item.id), result: evaluateItem(item, valOf(item.id)) }))
    .filter(x => x.result.state === "bad" || x.result.state === "warn");
  const pct = items.length ? Math.round(answered.length / items.length * 100) : 0;
  return { items, answered, attention, done: answered.length, total: items.length, remaining: items.length - answered.length, pct };
}
function getResumeIndex() {
  const steps = getFlatSteps();
  const firstEmpty = steps.findIndex(({ item }) => !isFilled(valOf(item.id)));
  return firstEmpty;
}
function stepIndexOf(itemId) { return getFlatSteps().findIndex(s => s.item.id === itemId); }
function signoffReady() { return Boolean(currentForm.shift && currentForm.engineer && currentForm.signature); }

// ==================== HERO / ATTENTION / SECTIONS ====================
function renderOverview() {
  const m = getDraftMetrics();
  $("ringFg").style.strokeDashoffset = (314.16 * (1 - m.pct / 100)).toFixed(1);
  $("ring").classList.toggle("complete", m.remaining === 0);
  $("ringPct").textContent = m.pct + "%";
  $("ringCount").textContent = `${m.done} / ${m.total}`;

  const resume = getResumeIndex();
  if (m.done === 0) {
    $("heroTitle").textContent = "Ready to start";
    $("heroNext").innerHTML = `${m.total} checks across ${template.sections.length} pages`;
    $("primaryBtn").innerHTML = `${ICON.play}<span>Start Check</span>`;
  } else if (resume >= 0) {
    const { sec, item } = getFlatSteps()[resume];
    $("heroTitle").textContent = `${m.remaining} check${m.remaining === 1 ? "" : "s"} left`;
    $("heroNext").innerHTML = `Next: <b>${escapeHtml(sectionCode(sec))} · ${escapeHtml(item.group || "")} · ${escapeHtml(item.label)}</b>`;
    $("primaryBtn").innerHTML = `${ICON.play}<span>Resume Check</span>`;
  } else {
    $("heroTitle").textContent = "All checks done";
    $("heroNext").innerHTML = signoffReady() ? "Ready to save" : "Next: <b>Sign-off &amp; Save</b>";
    $("primaryBtn").innerHTML = `${ICON.check}<span>Go to Sign-off</span>`;
  }

  // attention list
  const cnt = $("attnCount");
  cnt.textContent = m.attention.length;
  cnt.className = "count " + (m.attention.length ? "bad" : "ok");
  $("attnList").innerHTML = m.attention.length
    ? m.attention.map(x => {
        const it = x.item;
        const why = it.type === "toggle" ? `expected ${escapeHtml(it.okOption)}` : (hasRange(it) ? `${x.result.text.toLowerCase()} (${it.min}–${it.max})` : x.result.text.toLowerCase());
        return `<button class="attn-item ${x.result.state}" data-goto="${escapeHtml(it.id)}"><span class="tag">${ICON.bang}</span>
          <span><div class="t">${escapeHtml(it.label)}</div><div class="s">${escapeHtml(sectionCode({ title: it._secTitle }))} · ${escapeHtml(it.group || "")}</div></span>
          <span class="v">${escapeHtml(x.value)} ${escapeHtml(it.unit || "")} · ${why}</span></button>`;
      }).join("")
    : `<div class="attn-item clear"><span class="tag">${ICON.check}</span><span><div class="t">All clear${m.done ? " so far" : ""}</div><div class="s">No faults or out-of-range readings</div></span></div>`;

  // to-do chips
  const sec = template.sections.find(s => s.id === activeSectionId);
  const todos = [];
  if (sec) {
    const left = sec.items.filter(i => !isFilled(valOf(i.id))).length;
    todos.push(left ? `<span class="todo"><b>${left}</b> left in ${escapeHtml(sectionCode(sec))}</span>` : `<span class="todo"><b>${escapeHtml(sectionCode(sec))}</b> complete</span>`);
  }
  const notStarted = template.sections.filter(s => s.items.length && !s.items.some(i => isFilled(valOf(i.id)))).length;
  if (notStarted) todos.push(`<span class="todo"><b>${notStarted}</b> page${notStarted === 1 ? "" : "s"} not started</span>`);
  todos.push(`<span class="todo">Sign-off <b>${signoffReady() ? "ready" : "pending"}</b></span>`);
  $("todoList").innerHTML = todos.join("");

  // section cards
  $("sections").innerHTML = template.sections.map(s => {
    const total = s.items.length;
    const filled = s.items.filter(i => isFilled(valOf(i.id))).length;
    const alerts = s.items.filter(i => evaluateItem(i, valOf(i.id)).state === "bad").length;
    const p = total ? Math.round(filled / total * 100) : 0;
    return `<button class="sec ${activeSectionId === s.id ? "active" : ""} ${total && filled === total ? "done" : ""}" data-sec="${escapeHtml(s.id)}">
      <span class="code"><span>${escapeHtml(sectionCode(s))}</span>${alerts ? `<span class="alert-dot num">${alerts}</span>` : `<span class="num">${filled}/${total}</span>`}</span>
      <span class="name">${escapeHtml(sectionName(s))}</span><span class="bar"><i style="width:${p}%"></i></span></button>`;
  }).join("") + `<button class="sec ${activeSectionId === "signoff" ? "active" : ""} ${signoffReady() ? "done" : ""}" data-sec="signoff">
      <span class="code"><span>${ICON.check.replace('class="i"', 'class="i" style="width:14px;height:14px"')}</span><span>${signoffReady() ? "Ready" : "Pending"}</span></span>
      <span class="name">Sign-off &amp; Save</span><span class="bar"><i style="width:${signoffReady() ? 100 : 0}%"></i></span></button>`;
}

// ==================== SECTION VIEW ====================
function renderSection() {
  if (activeSectionId === "signoff") return renderSignoff();
  const secIdx = Math.max(0, template.sections.findIndex(s => s.id === activeSectionId));
  const sec = template.sections[secIdx];
  activeSectionId = sec.id;
  const last = getLastRecord();

  const groups = [];
  const map = {};
  sec.items.forEach(item => { const g = item.group || "General"; if (!map[g]) { map[g] = []; groups.push(g); } map[g].push(item); });

  // Balanced two-column layout: each group goes to the shorter column, in order,
  // so cards stack without empty gaps between them.
  const cols = [[], []], weight = [0, 0];
  groups.forEach(g => {
    const c = weight[0] <= weight[1] ? 0 : 1;
    cols[c].push(g);
    weight[c] += map[g].length + 0.8; // + card header
  });
  const cardHtml = g => {
    const its = map[g];
    const done = its.filter(i => isFilled(valOf(i.id))).length;
    return `<div class="card group"><div class="group-h"><b>${escapeHtml(g)}</b><span class="num" data-gcount="${escapeHtml(g)}">${done}/${its.length}</span></div>${its.map(it => rowHtml(it, last)).join("")}</div>`;
  };
  const groupsHtml = cols.map(c => `<div class="gcol">${c.map(cardHtml).join("")}</div>`).join("");

  const prev = secIdx > 0 ? template.sections[secIdx - 1] : null;
  const next = secIdx < template.sections.length - 1 ? template.sections[secIdx + 1] : null;
  $("sectionView").innerHTML = `
    <div class="sec-head"><div><h2>${escapeHtml(sec.title)}</h2><p>${escapeHtml(sec.desc || "")}</p></div></div>
    <div class="groups" id="groups">${groupsHtml}</div>
    <div class="sec-foot">
      ${prev ? `<button class="btn" data-sec="${escapeHtml(prev.id)}">${ICON.back}${escapeHtml(sectionCode(prev))}</button>` : "<span></span>"}
      <button class="btn btn-primary" data-sec="${next ? escapeHtml(next.id) : "signoff"}">${next ? `Next: ${escapeHtml(next.title)}` : "Continue to Sign-off"}${ICON.next}</button>
    </div>`;
}

function rowHtml(it, last) {
  const v = valOf(it.id) ?? "";
  const st = evaluateItem(it, v).state;
  const prevVal = last && isFilled(last.values[it.id]) ? last.values[it.id] : null;
  let ctl;
  if (it.type === "toggle") {
    ctl = `<div class="seg">${it.options.map(o => {
      const cls = v === o ? (it.neutral ? "sel-n" : (o === it.okOption ? "sel-ok" : "sel-bad")) : "";
      return `<button type="button" class="${cls}" data-opt="${escapeHtml(o)}" data-id="${escapeHtml(it.id)}">${escapeHtml(o)}</button>`;
    }).join("")}</div>`;
  } else {
    ctl = `<div class="numbox"><input type="text" inputmode="decimal" enterkeyhint="done" placeholder="—" value="${escapeHtml(v)}" data-num="${escapeHtml(it.id)}" autocomplete="off"><span class="unit">${escapeHtml(it.unit || "")}</span></div>`;
  }
  let meta = "";
  if (it.type === "number") {
    if (hasRef(it)) meta += `<button type="button" class="chip fill" data-fill="${escapeHtml(it.id)}"><em>Ref</em> ${escapeHtml(it.ref)} ${escapeHtml(it.unit || "")}</button>`;
    if (hasRange(it)) meta += `<span class="chip"><em>Range</em> ${escapeHtml(it.min)}–${escapeHtml(it.max)}</span>`;
  } else {
    meta += `<span class="chip"><em>${it.neutral ? "Mode" : "Expected"}</em> ${it.neutral ? "Any" : escapeHtml(it.okOption)}</span>`;
  }
  if (prevVal !== null) meta += `<span class="chip"><em>Prev</em> ${escapeHtml(prevVal)}</span>`;
  return `<div class="row ${st === "empty" ? "" : st}" id="row-${escapeHtml(it.id)}" data-row="${escapeHtml(it.id)}">
    <div><div class="lbl"><span class="state-ic">${st === "ok" ? ICON.check : ICON.bang}</span>${escapeHtml(it.label)}</div><div class="meta">${meta}</div></div>${ctl}</div>`;
}

function refreshRow(id) {
  const row = $("row-" + id);
  const it = getAllItems().find(i => i.id === id);
  if (!row || !it) return;
  const st = evaluateItem(it, valOf(id)).state;
  row.classList.remove("ok", "warn", "bad");
  if (st !== "empty") row.classList.add(st);
  row.querySelector(".state-ic").innerHTML = st === "ok" ? ICON.check : ICON.bang;
  const group = it.group || "General";
  const sec = template.sections.find(s => s.id === it._secId);
  const its = sec.items.filter(i => (i.group || "General") === group);
  const counter = [...document.querySelectorAll("[data-gcount]")].find(el => el.dataset.gcount === group);
  if (counter) counter.textContent = `${its.filter(i => isFilled(valOf(i.id))).length}/${its.length}`;
}

function setValue(id, val, { rerenderRow = true } = {}) {
  currentForm.values[id] = val;
  persistDraft();
  renderOverview();
  if (rerenderRow && activeSectionId !== "signoff") {
    const row = $("row-" + id);
    const it = template.sections.flatMap(s => s.items).find(i => i.id === id);
    if (row && it) row.outerHTML = rowHtml(it, getLastRecord());
  } else {
    refreshRow(id);
  }
}

function goSection(id) {
  activeSectionId = id;
  renderOverview();
  renderSection();
  const target = $("sections");
  if (target && target.getBoundingClientRect().top < 0) target.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ==================== GUIDE ====================
function openGuide(index) {
  const steps = getFlatSteps();
  if (!steps.length) return;
  guidedIndex = Math.max(0, Math.min(index, steps.length - 1));
  $("guide").classList.add("open");
  renderGuide();
}
function closeGuide() {
  $("guide").classList.remove("open");
  $("gIn").blur();
  renderOverview();
  renderSection();
}
function rangeBadgeHtml(item, v) {
  if (item.type !== "number" || !hasRange(item)) return "";
  const st = evaluateItem(item, v).state;
  const txt = { ok: "In range", warn: "Near limit", bad: "Out of range" }[st];
  return `<span class="range-badge ${txt ? "rb-" + st : ""}"><span class="rb-k">Allowed range</span><span class="rb-v num">${escapeHtml(item.min)} – ${escapeHtml(item.max)} <small>${escapeHtml(item.unit || "")}</small></span>${txt ? `<span class="rb-s">${txt}</span>` : ""}</span>`;
}
function renderGuide() {
  const steps = getFlatSteps();
  const { sec, item } = steps[guidedIndex];
  activeSectionId = sec.id;
  const last = getLastRecord();
  const prevVal = last && isFilled(last.values[item.id]) ? String(last.values[item.id]) : null;
  const v = valOf(item.id) ?? "";

  $("gProg").style.width = ((guidedIndex + 1) / steps.length * 100) + "%";
  $("gCrumb").innerHTML = `${escapeHtml(sectionCode(sec))} · <b>${escapeHtml(item.group || "")}</b> · step ${guidedIndex + 1} of ${steps.length}`;
  $("gTitle").textContent = item.label;
  $("gRange").innerHTML = rangeBadgeHtml(item, v);

  const form = $("gNumForm"), input = $("gIn"), quick = $("gQuick");
  if (item.type === "number") {
    form.classList.remove("hide");
    const st = evaluateItem(item, v).state;
    form.className = "big-input" + (st !== "empty" ? " bi-" + st : "");
    input.value = v;
    $("gUnit").textContent = item.unit || "";
    const tiles = [];
    if (hasRef(item)) tiles.push(`<button type="button" data-quick="${escapeHtml(item.ref)}"><span class="k">Reference</span><span class="val num">${escapeHtml(item.ref)} <small>${escapeHtml(item.unit || "")}</small></span><span class="hint">Tap to use Ref</span></button>`);
    if (prevVal !== null && !Number.isNaN(parseFloat(prevVal))) tiles.push(`<button type="button" data-quick="${escapeHtml(prevVal)}"><span class="k">Previous shift</span><span class="val num">${escapeHtml(prevVal)} <small>${escapeHtml(item.unit || "")}</small></span><span class="hint">Tap to use Prev</span></button>`);
    quick.className = "quick" + (tiles.length === 1 ? " one" : "");
    quick.innerHTML = tiles.join("");
    $("gHint").textContent = tiles.length ? "Type the reading, or tap a value above to fill it and move on" : "Type the reading, then press Next";
    // Focus synchronously inside the tap so the iPad keyboard stays open between steps
    input.focus();
    try { input.setSelectionRange(input.value.length, input.value.length); } catch {}
  } else {
    form.classList.add("hide");
    input.blur();
    quick.className = "quick tall";
    quick.innerHTML = item.options.map(o => {
      const isOk = item.neutral || o === item.okOption;
      const sel = v === o ? (item.neutral ? "sel-n" : (isOk ? "sel-ok" : "sel-bad")) : "";
      const kind = item.neutral ? "Mode" : (isOk ? "Expected" : "Fault");
      return `<button type="button" class="${sel}" data-quick="${escapeHtml(o)}"><span class="k">${kind}${prevVal === o ? " · same as last shift" : ""}</span><span class="val">${escapeHtml(o)}</span></button>`;
    }).join("");
    $("gHint").textContent = "Tap an option — it moves to the next check automatically";
  }
  $("gBack").disabled = guidedIndex === 0;
  $("gNext").innerHTML = guidedIndex === steps.length - 1 ? `Finish &amp; Sign-off ${ICON.check}` : `Next ${ICON.next}`;
}
function guideSetCurrent(val) {
  const { item } = getFlatSteps()[guidedIndex];
  currentForm.values[item.id] = val;
  persistDraft();
}
function guideNext() {
  const steps = getFlatSteps();
  if (guidedIndex < steps.length - 1) { guidedIndex++; renderGuide(); }
  else { closeGuide(); goSection("signoff"); }
}
function guidePrev() { if (guidedIndex > 0) { guidedIndex--; renderGuide(); } }

// ==================== SIGN-OFF ====================
function renderSignoff() {
  if (!currentForm.dateTimeManual) { currentForm.dateTime = getLocalDateTimeNow(); persistDraft(); }
  const m = getDraftMetrics();
  const alertsHtml = m.attention.length
    ? m.attention.map(a => `<div class="alert-line ${a.result.state}"><span>${escapeHtml(sectionCode({ title: a.item._secTitle }))} · ${escapeHtml(a.item.group || "")} · ${escapeHtml(a.item.label)}</span><b>${escapeHtml(a.value)} ${escapeHtml(a.item.unit || "")} · ${escapeHtml(a.result.text)}</b></div>`).join("")
    : `<div class="all-clear">No faults or out-of-range readings detected.</div>`;
  const lastSec = template.sections[template.sections.length - 1];

  $("sectionView").innerHTML = `
    <div class="sec-head"><div><h2>Sign-off &amp; Save</h2><p>Review, add shift details once, sign, then save.</p></div></div>
    ${m.remaining ? `<div class="card so-card" style="border-color:var(--warn)"><h3 style="margin:0">${m.remaining} check${m.remaining === 1 ? " is" : "s are"} still empty</h3><p class="muted" style="margin:6px 0 12px">You can still save, but finish them first if possible.</p><button class="btn btn-sm" id="resumeFromSignoff">${ICON.play}Go to first empty check</button></div>` : ""}
    <div class="card so-card"><h3>Faults &amp; out-of-range (${m.attention.length})</h3>${alertsHtml}</div>
    <div class="card so-card">
      <div class="so-grid">
        <div><span class="label">Shift</span><div class="pills">${template.shifts.map(s => `<button type="button" class="pill ${currentForm.shift === s ? "sel" : ""}" data-shift="${escapeHtml(s)}">Shift ${escapeHtml(s)}</button>`).join("")}</div></div>
        <div><span class="label">Date &amp; time</span><input type="datetime-local" class="field" id="soDate" value="${escapeHtml(currentForm.dateTime)}" style="margin:0"></div>
      </div>
      <div style="margin-top:16px"><span class="label">Shift in-charge</span><div class="pills">${template.engineers.map(e => `<button type="button" class="pill ${currentForm.engineer === e ? "sel" : ""}" data-eng="${escapeHtml(e)}">${escapeHtml(e)}</button>`).join("")}</div></div>
    </div>
    <div class="card so-card"><h3>Shift remarks</h3><textarea class="field" id="soRemarks" placeholder="Handover notes, actions taken…" style="margin:0">${escapeHtml(currentForm.remarks)}</textarea></div>
    <div class="card so-card">
      <h3>Shift in-charge signature</h3>
      <div class="sig-box"><canvas id="sigCanvas"></canvas></div>
      <div class="sig-row"><span class="muted" style="font-size:14px">Sign with your finger or Apple Pencil</span><button class="btn btn-sm" id="sigClear">Clear signature</button></div>
    </div>
    <div class="sec-foot">
      <button class="btn" data-sec="${escapeHtml(lastSec.id)}">${ICON.back}Back to checklist</button>
      <button class="btn btn-ok" id="saveShiftBtn" style="min-height:56px;padding:0 28px;font-size:17px">${ICON.check}Save shift check</button>
    </div>`;
  initSignature();
}

// ---- signature (pointer events, resized on rotation, stored small) ----
let sigCtx = null, sigDrawing = false, sigDirty = false;
function initSignature() {
  const canvas = $("sigCanvas");
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  sigCtx = canvas.getContext("2d");
  sigCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  sigCtx.lineWidth = 2.6; sigCtx.lineCap = "round"; sigCtx.lineJoin = "round"; sigCtx.strokeStyle = "#0f172a";
  if (currentForm.signature) {
    loadImage(currentForm.signature).then(img => {
      if (!img) return;
      const r = Math.min(rect.width / img.width, rect.height / img.height);
      sigCtx.drawImage(img, (rect.width - img.width * r) / 2, (rect.height - img.height * r) / 2, img.width * r, img.height * r);
    });
  }
  const pos = e => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  canvas.onpointerdown = e => {
    e.preventDefault(); canvas.setPointerCapture(e.pointerId);
    sigDrawing = true; sigDirty = true;
    const p = pos(e); sigCtx.beginPath(); sigCtx.moveTo(p.x, p.y); sigCtx.lineTo(p.x + .1, p.y + .1); sigCtx.stroke();
  };
  canvas.onpointermove = e => { if (!sigDrawing) return; e.preventDefault(); const p = pos(e); sigCtx.lineTo(p.x, p.y); sigCtx.stroke(); };
  const end = () => { if (!sigDrawing) return; sigDrawing = false; storeSignature(canvas); };
  canvas.onpointerup = end; canvas.onpointercancel = end;
}
function storeSignature(canvas) {
  // Downscale to max 600 px wide → roughly 5–10 KB instead of 40+ KB
  const scale = Math.min(1, 600 / canvas.width);
  const out = document.createElement("canvas");
  out.width = Math.round(canvas.width * scale);
  out.height = Math.round(canvas.height * scale);
  out.getContext("2d").drawImage(canvas, 0, 0, out.width, out.height);
  currentForm.signature = out.toDataURL("image/png");
  persistDraft();
  renderOverview();
}
let resizeTimer = null;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { if (activeSectionId === "signoff" && $("sigCanvas")) initSignature(); }, 200);
});

async function saveShift() {
  const m = getDraftMetrics();
  if (m.done === 0) return showToast("Enter at least one reading before saving.", "bad");
  if (!currentForm.shift) return showToast("Select the shift (A / B / C / D).", "bad");
  if (!currentForm.engineer) return showToast("Select the shift in-charge.", "bad");
  const warnings = [];
  if (m.remaining) warnings.push(`${m.remaining} empty check${m.remaining === 1 ? "" : "s"}`);
  if (!currentForm.signature) warnings.push("no signature");
  if (warnings.length) {
    const ok = await confirmDialog({ title: "Save anyway?", text: `This shift has ${warnings.join(" and ")}.`, confirmLabel: "Save anyway", cancelLabel: "Go back" });
    if (!ok) return;
  }
  const rec = {
    id: "rec-" + Date.now(),
    shift: currentForm.shift,
    engineer: currentForm.engineer,
    dateTime: currentForm.dateTime || getLocalDateTimeNow(),
    remarks: currentForm.remarks,
    signature: currentForm.signature,
    values: { ...currentForm.values }
  };
  records.push(rec);
  if (!saveRecords()) {
    records.pop(); // keep the draft so nothing is lost
    return showToast("NOT saved: storage is full. Your draft is kept — call the admin.", "bad");
  }
  currentForm = freshDraft();
  persistDraft();
  activeSectionId = template.sections[0].id;
  showSaved(rec);
}

// ==================== SAVED SCREEN ====================
function showSaved(rec) {
  lastSavedRecord = rec;
  preparedPdf = null;
  pdfSavedOnce = false;
  const items = getAllItems();
  const filled = items.filter(i => isFilled(rec.values[i.id])).length;
  const faults = items.filter(i => ["bad", "warn"].includes(evaluateItem(i, rec.values[i.id]).state)).length;
  $("savedIcon").innerHTML = ICON.check;
  $("savedTitle").textContent = `Shift ${rec.shift} saved`;
  $("savedMeta").textContent = `${rec.engineer} · ${fmtDateTime(rec.dateTime)} · ${filled} / ${items.length} checks · ${faults ? faults + " alert" + (faults === 1 ? "" : "s") : "no alerts"}`;
  $("screen-check").classList.add("hide");
  $("screen-saved").classList.remove("hide");
  window.scrollTo(0, 0);
  const btn = $("savePdfBtn");
  btn.disabled = true;
  btn.textContent = "Preparing PDF…";
  // Build the PDF now, so the tap on "Save PDF" can open the share sheet immediately
  buildReportPdfFile(rec).then(file => {
    if (lastSavedRecord !== rec) return;
    preparedPdf = file;
    btn.disabled = false;
    btn.innerHTML = `${ICON.download}Save PDF`;
  }).catch(err => {
    console.error(err);
    btn.disabled = true;
    btn.textContent = "PDF not available — admin can export it from Reports";
  });
}
async function onSavePdf() {
  if (!preparedPdf) return;
  if (await shareOrDownload(preparedPdf, "PDF")) pdfSavedOnce = true;
}
async function onDone() {
  if (preparedPdf && !pdfSavedOnce) {
    const ok = await confirmDialog({ title: "PDF not saved yet", text: "The shift is saved on this iPad. The admin can still export the PDF later from Reports.", confirmLabel: "Continue", cancelLabel: "Save PDF first" });
    if (!ok) return;
  }
  lastSavedRecord = null; preparedPdf = null;
  $("screen-saved").classList.add("hide");
  $("screen-check").classList.remove("hide");
  renderOverview(); renderSection();
  window.scrollTo(0, 0);
}

// ==================== DRAFT OPTIONS ====================
async function openDraftMenu() {
  const wrap = document.createElement("div");
  wrap.className = "scrim open";
  wrap.innerHTML = `<div class="sheet sheet-sm"><div class="sheet-in">
    <h2 class="sheet-h">Draft options</h2><p class="sheet-p">The draft is saved automatically on this iPad.</p>
    <div class="menu-list">
      <button class="btn" data-act="copy">Copy fixed frequencies from last shift</button>
      <button class="btn btn-ghost-danger" data-act="clear">Clear current draft…</button>
      <button class="btn" data-act="close">Close</button>
    </div></div></div>`;
  document.body.appendChild(wrap);
  wrap.addEventListener("click", async e => {
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (e.target !== wrap && !act) return;
    wrap.remove();
    if (act === "copy") copyFixedFromLast();
    if (act === "clear") {
      const ok = await confirmDialog({ title: "Clear current draft?", text: "This removes all readings, shift details, remarks and the signature from the current draft. Saved reports are not affected.", confirmLabel: "Clear draft", cancelLabel: "Keep draft", danger: true });
      if (ok) { currentForm = freshDraft(); persistDraft(); activeSectionId = template.sections[0].id; renderOverview(); renderSection(); showToast("Draft cleared."); }
    }
  });
}
function copyFixedFromLast() {
  const last = getLastRecord();
  if (!last) return showToast("No previous shift found.", "bad");
  let n = 0;
  getAllItems().forEach(it => { if (it.fixed && isFilled(last.values[it.id])) { currentForm.values[it.id] = last.values[it.id]; n++; } });
  persistDraft(); renderOverview(); renderSection();
  showToast(`Copied ${n} fixed frequency field${n === 1 ? "" : "s"}.`);
}

// ==================== HIDDEN ADMIN ENTRY (hold logo 3 s) ====================
function initAdminHold() {
  const logo = $("logoBtn");
  logo.innerHTML = ICON.antenna;
  let timer = null;
  const stop = () => { clearTimeout(timer); timer = null; logo.classList.remove("holding"); };
  logo.addEventListener("pointerdown", e => {
    e.preventDefault();
    logo.classList.add("holding");
    timer = setTimeout(async () => {
      stop();
      if (navigator.vibrate) navigator.vibrate(30);
      if (await openPasswordSheet({ title: "Admin" })) { startAdminSession(); location.href = "admin.html"; }
    }, 3000);
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach(ev => logo.addEventListener(ev, stop));
  logo.addEventListener("contextmenu", e => e.preventDefault());
}

// ==================== EVENTS ====================
function bindEvents() {
  $("themeBtn").addEventListener("click", toggleTheme);
  $("moreBtn").innerHTML = ICON.more;
  $("moreBtn").addEventListener("click", openDraftMenu);
  $("primaryBtn").addEventListener("click", () => {
    const i = getResumeIndex();
    if (i >= 0) openGuide(i); else goSection("signoff");
  });
  $("savePdfBtn").addEventListener("click", onSavePdf);
  $("doneBtn").addEventListener("click", onDone);

  // clicks anywhere in the check screen (delegated)
  $("screen-check").addEventListener("click", e => {
    const t = e.target;
    const secBtn = t.closest("[data-sec]");
    if (secBtn) return goSection(secBtn.dataset.sec);
    const go = t.closest("[data-goto]");
    if (go) return openGuide(stepIndexOf(go.dataset.goto));
    const fill = t.closest("[data-fill]");
    if (fill) {
      const it = template.sections.flatMap(s => s.items).find(i => i.id === fill.dataset.fill);
      if (it && hasRef(it)) setValue(it.id, String(it.ref));
      return;
    }
    const opt = t.closest("[data-opt]");
    if (opt) {
      const id = opt.dataset.id, o = opt.dataset.opt;
      return setValue(id, valOf(id) === o ? "" : o);
    }
    if (t.closest(".numbox, .chip")) return;
    const row = t.closest("[data-row]");
    if (row) return openGuide(stepIndexOf(row.dataset.row));
    // sign-off controls
    const sh = t.closest("[data-shift]");
    if (sh) { currentForm.shift = sh.dataset.shift; persistDraft(); renderOverview(); return renderSignoffPills(); }
    const en = t.closest("[data-eng]");
    if (en) { currentForm.engineer = en.dataset.eng; persistDraft(); renderOverview(); return renderSignoffPills(); }
    if (t.closest("#sigClear")) { currentForm.signature = ""; persistDraft(); renderOverview(); return initSignature(); }
    if (t.closest("#saveShiftBtn")) return saveShift();
    if (t.closest("#resumeFromSignoff")) { const i = getResumeIndex(); if (i >= 0) openGuide(i); }
  });
  $("screen-check").addEventListener("input", e => {
    const t = e.target;
    if (t.dataset.num) { currentForm.values[t.dataset.num] = t.value.trim(); persistDraft(); refreshRow(t.dataset.num); renderOverview(); }
    else if (t.id === "soRemarks") { currentForm.remarks = t.value; persistDraft(); }
  });
  $("screen-check").addEventListener("change", e => {
    if (e.target.id === "soDate") { currentForm.dateTime = e.target.value; currentForm.dateTimeManual = true; persistDraft(); }
  });
  $("screen-check").addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.dataset && e.target.dataset.num) e.target.blur();
  });

  // guide
  $("gClose").innerHTML = ICON.close;
  $("gBack").innerHTML = `${ICON.back}Back`;
  $("gClose").addEventListener("click", closeGuide);
  $("guide").addEventListener("click", e => { if (e.target === $("guide")) closeGuide(); });
  $("gBack").addEventListener("click", guidePrev);
  $("gNext").addEventListener("click", guideNext);
  $("gNumForm").addEventListener("submit", e => { e.preventDefault(); guideNext(); });
  $("gIn").addEventListener("input", e => {
    const { item } = getFlatSteps()[guidedIndex];
    const v = e.target.value.trim();
    guideSetCurrent(v);
    const st = evaluateItem(item, v).state;
    $("gNumForm").className = "big-input" + (st !== "empty" ? " bi-" + st : "");
    $("gRange").innerHTML = rangeBadgeHtml(item, v);
  });
  $("gQuick").addEventListener("click", e => {
    const b = e.target.closest("[data-quick]");
    if (!b) return;
    guideSetCurrent(b.dataset.quick);
    guideNext();
  });
}
function renderSignoffPills() {
  document.querySelectorAll("[data-shift]").forEach(b => b.classList.toggle("sel", b.dataset.shift === currentForm.shift));
  document.querySelectorAll("[data-eng]").forEach(b => b.classList.toggle("sel", b.dataset.eng === currentForm.engineer));
}

// ==================== INIT ====================
applyStoredTheme();
initNetworkPill();
$("todayLabel").textContent = "Ground Station · " + new Date().toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
bindEvents();
initAdminHold();
const resumeAt = getResumeIndex();
if (resumeAt > 0) activeSectionId = getFlatSteps()[resumeAt].sec.id;
renderOverview();
renderSection();
registerServiceWorker();
