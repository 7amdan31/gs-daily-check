/* Ground Station Daily Check — V4 shared core
 * Used by index.html (staff) and admin.html (reports & settings).
 * Storage keys are the same as V3, so data already on the iPad carries over. */
"use strict";

const APP_VERSION = "V4 · 2026-12-08";

// ==================== FULL 6-PAGE TEMPLATE (unchanged from V3) ====================
const DEFAULT_TEMPLATE = {
  engineers: ["Ahmed", "Osama", "Ali", "Joel", "Mirza Omran", "Azhar", "Najeeb"],
  shifts: ["A", "B", "C", "D"],
  sections: [
    {
      id: "p1_badr_hpa_uc",
      title: "P1 · BADR-8 HPA & U/C",
      desc: "Page 1/6 — BADR-8 High Power Amplifiers & Up-Converters",
      items: [
        { id: "b8_hpa_a_status", group: "HPA-A", label: "HPA-A Status", type: "toggle", options: ["Online", "Offline"], okOption: "Online" },
        { id: "b8_hpa_a_ctrl", group: "HPA-A", label: "HPA-A Control", type: "toggle", options: ["CIF", "LCL"], okOption: "CIF" },
        { id: "b8_hpa_a_pwr", group: "HPA-A", label: "Power Out", type: "number", unit: "W", ref: 66, min: null, max: null },
        { id: "b8_hpa_a_ref", group: "HPA-A", label: "Reflected Pwr", type: "number", unit: "W", ref: 0, min: null, max: null },
        { id: "b8_hpa_a_hlxv", group: "HPA-A", label: "Hlx V", type: "number", unit: "kV", ref: 11.36, min: null, max: null },
        { id: "b8_hpa_a_hlxi", group: "HPA-A", label: "Hlx I", type: "number", unit: "mA", ref: 0.8, min: null, max: null },
        { id: "b8_hpa_a_attn", group: "HPA-A", label: "HPA Attenuation", type: "number", unit: "dB", ref: 19.2, min: null, max: null },

        { id: "b8_hpa_b_status", group: "HPA-B", label: "HPA-B Status", type: "toggle", options: ["Online", "Offline"], okOption: "Online" },
        { id: "b8_hpa_b_ctrl", group: "HPA-B", label: "HPA-B Control", type: "toggle", options: ["CIF", "LCL"], okOption: "CIF" },
        { id: "b8_hpa_b_pwr", group: "HPA-B", label: "Power Out", type: "number", unit: "W", ref: 60, min: null, max: null },
        { id: "b8_hpa_b_ref", group: "HPA-B", label: "Reflected Pwr", type: "number", unit: "W", ref: 0, min: null, max: null },
        { id: "b8_hpa_b_attn", group: "HPA-B", label: "HPA Attenuation", type: "number", unit: "dB", ref: 17, min: null, max: null },
        { id: "b8_hpa_b_hlxv", group: "HPA-B", label: "Hlx V", type: "number", unit: "kV", ref: 11.32, min: null, max: null },
        { id: "b8_hpa_b_hlxi", group: "HPA-B", label: "Hlx I", type: "number", unit: "mA", ref: 1.6, min: null, max: null },
        { id: "b8_hpa_co", group: "HPA Switch", label: "HPA- C/O SW", type: "toggle", options: ["Auto", "MNL"], okOption: "Auto" },

        { id: "b8_uca_status", group: "U/C-A (B/U)", label: "U/C-A Status (B/U)", type: "toggle", options: ["Online", "Offline"], neutral: true },
        { id: "b8_uca_ctrl", group: "U/C-A (B/U)", label: "U/C-A Control", type: "toggle", options: ["REM", "LCL"], okOption: "REM" },
        { id: "b8_uca_freq", group: "U/C-A (B/U)", label: "O/P Freq", type: "number", unit: "GHz", ref: 17.76862, min: null, max: null, fixed: true },
        { id: "b8_uca_gain", group: "U/C-A (B/U)", label: "U/C Gain", type: "number", unit: "dB", ref: 7, min: null, max: null },
        { id: "b8_uca_temp", group: "U/C-A (B/U)", label: "U/C Temperature", type: "number", unit: "°C", ref: 25, min: null, max: null },

        { id: "b8_ucb_status", group: "U/C-B (Primary)", label: "U/C-B Status (Primary)", type: "toggle", options: ["Online", "Offline"], okOption: "Online" },
        { id: "b8_ucb_ctrl", group: "U/C-B (Primary)", label: "U/C-B Control", type: "toggle", options: ["REM", "LCL"], okOption: "REM" },
        { id: "b8_ucb_freq", group: "U/C-B (Primary)", label: "O/P Freq", type: "number", unit: "GHz", ref: 17.76862, min: null, max: null, fixed: true },
        { id: "b8_ucb_gain", group: "U/C-B (Primary)", label: "U/C Gain", type: "number", unit: "dB", ref: 7, min: null, max: null },
        { id: "b8_ucb_temp", group: "U/C-B (Primary)", label: "U/C Temperature", type: "number", unit: "°C", ref: 25, min: null, max: null }
      ]
    },
    {
      id: "p2_badr_lna_bdc",
      title: "P2 · BADR-8 LNA, BDC & ACU",
      desc: "Page 2/6 — BADR-8 LNA, BDC, Dehydrator, ACU & Tracking Rx",
      items: [
        { id: "b8_lna1", group: "LNA Subsystem", label: "LNA 1 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "b8_lna2", group: "LNA Subsystem", label: "LNA 2 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "b8_lna3", group: "LNA Subsystem", label: "LNA 3 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "b8_lna_sw", group: "LNA Subsystem", label: "LNA C/O SW", type: "toggle", options: ["Auto", "MNL"], okOption: "Auto" },
        { id: "b8_lna_ctrl", group: "LNA Subsystem", label: "LNA C/O Control", type: "toggle", options: ["Rem", "LCL"], okOption: "Rem" },

        { id: "b8_bdc_lb1", group: "BDC Low Band", label: "BDC 1 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "b8_bdc_lb2", group: "BDC Low Band", label: "BDC 2 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "b8_bdc_lb3", group: "BDC Low Band", label: "BDC 3 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "b8_bdc_lb_ctrl", group: "BDC Low Band", label: "Redundant Control", type: "toggle", options: ["REM", "LCL"], okOption: "REM" },
        { id: "b8_bdc_lb_sw", group: "BDC Low Band", label: "BDC C/O SW", type: "toggle", options: ["Auto", "Man"], okOption: "Auto" },

        { id: "b8_bdc_hb1", group: "BDC High Band", label: "BDC 1 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "b8_bdc_hb2", group: "BDC High Band", label: "BDC 2 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "b8_bdc_hb3", group: "BDC High Band", label: "BDC 3 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "b8_bdc_hb_ctrl", group: "BDC High Band", label: "Redundant Control", type: "toggle", options: ["REM", "LCL"], okOption: "REM" },
        { id: "b8_bdc_hb_sw", group: "BDC High Band", label: "BDC C/O SW", type: "toggle", options: ["Auto", "Man"], okOption: "Auto" },

        { id: "b8_deh_press", group: "Dehydrator", label: "Dehyd Press", type: "number", unit: "mBar", ref: 20, min: null, max: null },
        { id: "b8_deh_temp", group: "Dehydrator", label: "Dehydrator Temp", type: "number", unit: "°C", ref: 28, min: null, max: null },

        { id: "b8_acu_status", group: "ACU", label: "ACU Status", type: "toggle", options: ["NML", "ALM"], okOption: "NML" },
        { id: "b8_acu_mode", group: "ACU", label: "ACU Tracking Mode", type: "toggle", options: ["OPT", "Manual"], okOption: "OPT" },

        { id: "b8_trk_freq", group: "Tracking Receiver Unit", label: "Beacon Frequency", type: "number", unit: "MHz", ref: 1744.5, min: null, max: null, fixed: true },
        { id: "b8_trk_lvl", group: "Tracking Receiver Unit", label: "Beacon Level", type: "number", unit: "dB", ref: -60, min: null, max: null }
      ]
    },
    {
      id: "p3_e7wa_hpa_uc",
      title: "P3 · E7WA HPA & U/C",
      desc: "Page 3/6 — E7WA High Power Amplifiers & Up-Converters",
      items: [
        { id: "e7_hpa_a_status", group: "HPA-A", label: "HPA-A Status", type: "toggle", options: ["Online", "Offline"], okOption: "Online" },
        { id: "e7_hpa_a_ctrl", group: "HPA-A", label: "HPA-A Control", type: "toggle", options: ["CIF", "LCL"], okOption: "CIF" },
        { id: "e7_hpa_a_pwr", group: "HPA-A", label: "Power Out", type: "number", unit: "W", ref: 70, min: null, max: null },
        { id: "e7_hpa_a_ref", group: "HPA-A", label: "Reflected Pwr", type: "number", unit: "W", ref: 0, min: null, max: null },
        { id: "e7_hpa_a_hlxv", group: "HPA-A", label: "Hlx V", type: "number", unit: "kV", ref: 11.15, min: null, max: null },
        { id: "e7_hpa_a_hlxi", group: "HPA-A", label: "Hlx I", type: "number", unit: "mA", ref: 1.9, min: null, max: null },
        { id: "e7_hpa_a_attn", group: "HPA-A", label: "HPA Attenuation", type: "number", unit: "dB", ref: null, min: null, max: null },

        { id: "e7_hpa_b_status", group: "HPA-B", label: "HPA-B Status", type: "toggle", options: ["Online", "Offline"], okOption: "Online" },
        { id: "e7_hpa_b_ctrl", group: "HPA-B", label: "HPA-B Control", type: "toggle", options: ["CIF", "LCL"], okOption: "CIF" },
        { id: "e7_hpa_b_pwr", group: "HPA-B", label: "Power Out", type: "number", unit: "W", ref: 70, min: null, max: null },
        { id: "e7_hpa_b_ref", group: "HPA-B", label: "Reflected Pwr", type: "number", unit: "W", ref: 0, min: null, max: null },
        { id: "e7_hpa_b_attn", group: "HPA-B", label: "HPA Attenuation", type: "number", unit: "dB", ref: 17.2, min: null, max: null },
        { id: "e7_hpa_b_hlxv", group: "HPA-B", label: "Hlx V", type: "number", unit: "kV", ref: 11.02, min: null, max: null },
        { id: "e7_hpa_b_hlxi", group: "HPA-B", label: "Hlx I", type: "number", unit: "mA", ref: 1.4, min: null, max: null },
        { id: "e7_hpa_co", group: "HPA Switch", label: "HPA- C/O SW", type: "toggle", options: ["Auto", "MNL"], okOption: "Auto" },

        { id: "e7_uca_status", group: "U/C-A (B/U)", label: "U/C-A Status (B/U)", type: "toggle", options: ["Online", "Offline"], neutral: true },
        { id: "e7_uca_ctrl", group: "U/C-A (B/U)", label: "U/C-A Control", type: "toggle", options: ["REM", "LCL"], okOption: "REM" },
        { id: "e7_uca_freq", group: "U/C-A (B/U)", label: "O/P Freq", type: "number", unit: "GHz", ref: 18.23426, min: null, max: null, fixed: true },
        { id: "e7_uca_gain", group: "U/C-A (B/U)", label: "U/C Gain", type: "number", unit: "dB", ref: 12, min: null, max: null },
        { id: "e7_uca_temp", group: "U/C-A (B/U)", label: "U/C Temperature", type: "number", unit: "°C", ref: 25, min: null, max: null },

        { id: "e7_ucb_status", group: "U/C-B (Primary)", label: "U/C-B Status (Primary)", type: "toggle", options: ["Online", "Offline"], okOption: "Online" },
        { id: "e7_ucb_ctrl", group: "U/C-B (Primary)", label: "U/C-B Control", type: "toggle", options: ["REM", "LCL"], okOption: "REM" },
        { id: "e7_ucb_freq", group: "U/C-B (Primary)", label: "O/P Freq", type: "number", unit: "GHz", ref: 18.123426, min: null, max: null, fixed: true },
        { id: "e7_ucb_gain", group: "U/C-B (Primary)", label: "U/C Gain", type: "number", unit: "dB", ref: 12, min: null, max: null },
        { id: "e7_ucb_temp", group: "U/C-B (Primary)", label: "U/C Temperature", type: "number", unit: "°C", ref: 25, min: null, max: null }
      ]
    },
    {
      id: "p4_e7wa_lna_bdc",
      title: "P4 · E7WA LNA, BDC & ACU",
      desc: "Page 4/6 — E7WA LNA, BDC, Dehydrator, ACU & Tracking Rx",
      items: [
        { id: "e7_lna1", group: "LNA Subsystem", label: "LNA 1 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "e7_lna2", group: "LNA Subsystem", label: "LNA 2 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "e7_lna3", group: "LNA Subsystem", label: "LNA 3 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "e7_lna_sw", group: "LNA Subsystem", label: "LNA C/O SW", type: "toggle", options: ["Auto", "MNL"], okOption: "Auto" },
        { id: "e7_lna_ctrl", group: "LNA Subsystem", label: "LNA C/O Control", type: "toggle", options: ["Rem", "LCL"], okOption: "Rem" },

        { id: "e7_bdc_lb1", group: "BDC Low Band", label: "BDC 1 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "e7_bdc_lb2", group: "BDC Low Band", label: "BDC 2 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "e7_bdc_lb3", group: "BDC Low Band", label: "BDC 3 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "e7_bdc_lb_ctrl", group: "BDC Low Band", label: "Redundant Control", type: "toggle", options: ["REM", "LCL"], okOption: "REM" },
        { id: "e7_bdc_lb_sw", group: "BDC Low Band", label: "BDC C/O SW", type: "toggle", options: ["Auto", "Man"], okOption: "Auto" },

        { id: "e7_bdc_hb1", group: "BDC High Band", label: "BDC 1 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "e7_bdc_hb2", group: "BDC High Band", label: "BDC 2 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "e7_bdc_hb3", group: "BDC High Band", label: "BDC 3 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "e7_bdc_hb_ctrl", group: "BDC High Band", label: "Redundant Control", type: "toggle", options: ["REM", "LCL"], okOption: "REM" },
        { id: "e7_bdc_hb_sw", group: "BDC High Band", label: "BDC C/O SW", type: "toggle", options: ["Auto", "Man"], okOption: "Auto" },

        { id: "e7_deh_press", group: "Dehydrator", label: "Dehyd Press", type: "number", unit: "mBar", ref: 21, min: null, max: null },
        { id: "e7_deh_temp", group: "Dehydrator", label: "Dehydrator Temp", type: "number", unit: "°C", ref: 28, min: null, max: null },

        { id: "e7_acu_status", group: "ACU", label: "ACU Status", type: "toggle", options: ["NML", "ALM"], okOption: "NML" },
        { id: "e7_acu_mode", group: "ACU", label: "ACU Tracking Mode", type: "toggle", options: ["OPT", "Manual"], okOption: "OPT" },

        { id: "e7_trk_freq", group: "Tracking Receiver Unit", label: "Beacon Frequency", type: "number", unit: "MHz", ref: 11199.5, min: null, max: null, fixed: true },
        { id: "e7_trk_lvl", group: "Tracking Receiver Unit", label: "Beacon Level", type: "number", unit: "dB", ref: -62, min: null, max: null }
      ]
    },
    {
      id: "p5_auxiliary",
      title: "P5 · NMX & A/V Mon (Badr 8)",
      desc: "Page 5/6 — Harmonic NMX (Encoders, MUX, MOD) & Studio/Badr 8 A/V Mon",
      items: [
        { id: "nmx_enc1_m", group: "Encoders Subsystem", label: "MAIN ENCODER 1", type: "toggle", options: ["NML", "ALM"], okOption: "NML" },
        { id: "nmx_enc1_b", group: "Encoders Subsystem", label: "BACKUP ENCODER 1", type: "toggle", options: ["NML", "ALM"], okOption: "NML" },
        { id: "nmx_enc2_m", group: "Encoders Subsystem", label: "MAIN ENCODER 2", type: "toggle", options: ["NML", "ALM"], okOption: "NML" },
        { id: "nmx_enc2_b", group: "Encoders Subsystem", label: "BACKUP ENCODER 2", type: "toggle", options: ["NML", "ALM"], okOption: "NML" },
        { id: "nmx_enc3_m", group: "Encoders Subsystem", label: "MAIN ENCODER 3", type: "toggle", options: ["NML", "ALM"], okOption: "NML" },
        { id: "nmx_enc3_b", group: "Encoders Subsystem", label: "BACKUP ENCODER 3", type: "toggle", options: ["NML", "ALM"], okOption: "NML" },

        { id: "nmx_mux1", group: "MUX Subsystem", label: "MUX-1 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "nmx_mux2", group: "MUX Subsystem", label: "MUX-2 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },

        { id: "mod_b8_1", group: "MOD Badr 8 Subsystem", label: "MOD-1 Badr 8 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "mod_b8_2", group: "MOD Badr 8 Subsystem", label: "MOD-2 Badr 8 Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "mod_b8_mode", group: "MOD Badr 8 Subsystem", label: "MOD Switch Mode", type: "toggle", options: ["Automatic", "Manual"], okOption: "Automatic" },
        { id: "mod_b8_stat", group: "MOD Badr 8 Subsystem", label: "MOD Switch Status", type: "toggle", options: ["NML", "Fault"], okOption: "NML" },

        { id: "mod_e7_1", group: "MOD E7WA Subsystem", label: "MOD-1 E7WA Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "mod_e7_2", group: "MOD E7WA Subsystem", label: "MOD-2 E7WA Status", type: "toggle", options: ["O/L", "S/B"], neutral: true },
        { id: "mod_e7_mode", group: "MOD E7WA Subsystem", label: "MOD Switch Mode", type: "toggle", options: ["Automatic", "Manual"], okOption: "Automatic" },
        { id: "mod_e7_stat", group: "MOD E7WA Subsystem", label: "MOD Switch Status", type: "toggle", options: ["NML", "Fault"], okOption: "NML" },

        { id: "av_stu_qtv", group: "Studio Programs", label: "QTV1 - QTV2 - QTV Quran", type: "toggle", options: ["NML", "Loss"], okOption: "NML" },
        { id: "av_stu_qbc", group: "Studio Programs", label: "QBC HD - QBC 4K", type: "toggle", options: ["NML", "Loss"], okOption: "NML" },

        { id: "av_b8_qtv", group: "Badr 8 Programs Loopback", label: "QTV1 - QTV2 - QTV Quran", type: "toggle", options: ["NML", "Loss"], okOption: "NML" },
        { id: "av_b8_qbc", group: "Badr 8 Programs Loopback", label: "QBC HD - QBC 4K", type: "toggle", options: ["NML", "Loss"], okOption: "NML" }
      ]
    },
    {
      id: "p6_programs_final",
      title: "P6 · Programs, Antennas & Aux",
      desc: "Page 6/6 — Loopbacks, Radio, Fiber, Antennas, EPG & Facility",
      items: [
        { id: "p6_e7_qtv", group: "E7WA Programs Loopback", label: "QTV1 - QTV2 - QTV Quran", type: "toggle", options: ["NML", "Loss"], okOption: "NML" },
        { id: "p6_e7_qbc", group: "E7WA Programs Loopback", label: "QBC HD - QBC 4K", type: "toggle", options: ["NML", "Loss"], okOption: "NML" },

        { id: "p6_es_qtv", group: "Eshailsat Loopback & Radio", label: "Eshailsat: QTV1 - QTV2 - QTV Quran", type: "toggle", options: ["OK", "Loss"], okOption: "OK" },
        { id: "p6_es_qbc", group: "Eshailsat Loopback & Radio", label: "Eshailsat: QBC HD - QBC 4K", type: "toggle", options: ["OK", "Loss"], okOption: "OK" },
        { id: "p6_asia", group: "Eshailsat Loopback & Radio", label: "Asia-Hotbird-Galaxy loopback", type: "toggle", options: ["OK", "Loss"], okOption: "OK" },
        { id: "p6_qmc", group: "Eshailsat Loopback & Radio", label: "QMC Radio Services", type: "toggle", options: ["OK", "Loss"], okOption: "OK" },
        { id: "p6_sout", group: "Eshailsat Loopback & Radio", label: "Sout Alkhaleej Radio Services", type: "toggle", options: ["OK", "Fault"], okOption: "OK" },

        { id: "p6_fib_stu", group: "Fiber & Antennas", label: "Studio Fiber old & new", type: "toggle", options: ["OK", "Fault"], okOption: "OK" },
        { id: "p6_fib_lband", group: "Fiber & Antennas", label: "L-Band Fiber", type: "toggle", options: ["OK", "Fault"], okOption: "OK" },
        { id: "p6_ant_b8", group: "Fiber & Antennas", label: "Badr 8 7.3 m Antenna", type: "toggle", options: ["OK", "Fault"], okOption: "OK" },
        { id: "p6_ant_e7", group: "Fiber & Antennas", label: "E7WA 7.3 m Antenna", type: "toggle", options: ["OK", "Fault"], okOption: "OK" },
        { id: "p6_ant_48", group: "Fiber & Antennas", label: "4.8 m Motorized 1 & 2", type: "toggle", options: ["OK", "Fault"], okOption: "OK" },
        { id: "p6_ant_37", group: "Fiber & Antennas", label: "3.7 m Antennas 1,2,&3", type: "toggle", options: ["OK", "Fault"], okOption: "OK" },

        { id: "p6_epg_b8", group: "EPG", label: "EPG · Badr 8", type: "toggle", options: ["NML", "Fault"], okOption: "NML" },
        { id: "p6_epg_e7", group: "EPG", label: "EPG · E7WA", type: "toggle", options: ["NML", "Fault"], okOption: "NML" },
        { id: "p6_epg_es", group: "EPG", label: "EPG · EshailSat", type: "toggle", options: ["NML", "Fault"], okOption: "NML" },

        { id: "p6_store", group: "Facility & Systems", label: "Store Condition", type: "toggle", options: ["NML", "ABNML"], okOption: "NML" },
        { id: "p6_menos", group: "Facility & Systems", label: "MENOS System", type: "toggle", options: ["NML", "Fault"], okOption: "NML" },
        { id: "p6_mv", group: "Facility & Systems", label: "Multiviewers 1,2, 3", type: "toggle", options: ["NML", "Fault"], okOption: "NML" },
        { id: "p6_fire", group: "Facility & Systems", label: "Fire alarm system", type: "toggle", options: ["NML", "Fault"], okOption: "NML" },
        { id: "p6_ac", group: "Facility & Systems", label: "A/C Units Status", type: "toggle", options: ["NML", "Fault"], okOption: "NML" }
      ]
    }
  ]
};

function createDemoRecords() {
  const now = new Date();
  const fmt = (h) => new Date(now.getTime() - h * 3600000).toISOString().slice(0, 16);
  const baseNominal = {};
  DEFAULT_TEMPLATE.sections.forEach(s => {
    s.items.forEach(it => {
      if (it.type === "toggle") baseNominal[it.id] = it.okOption || it.options[0];
      else if (it.ref !== null && it.ref !== undefined) baseNominal[it.id] = String(it.ref);
    });
  });
  const rec2Vals = { ...baseNominal, b8_hpa_a_pwr: "65.4", b8_trk_lvl: "-60.5", e7_hpa_a_pwr: "69.5", e7_trk_lvl: "-62.4", b8_deh_press: "19.5" };
  const rec3Vals = { ...baseNominal, b8_hpa_a_pwr: "66.3", b8_trk_lvl: "-59.8", e7_hpa_a_pwr: "70.4", e7_trk_lvl: "-61.8", b8_deh_press: "20.2" };

  return [
    { id: "demo-1", isDemo: true, shift: "A", engineer: "Ahmed", dateTime: fmt(24), remarks: "Sample shift A — nominal readings.", signature: "", values: baseNominal },
    { id: "demo-2", isDemo: true, shift: "B", engineer: "Osama", dateTime: fmt(16), remarks: "Sample shift B — minor power & beacon variation.", signature: "", values: rec2Vals },
    { id: "demo-3", isDemo: true, shift: "C", engineer: "Ali", dateTime: fmt(8), remarks: "Sample shift C — all systems normal.", signature: "", values: rec3Vals }
  ];
}

// ==================== STORAGE ====================
const STORAGE_KEYS = {
  template: "gs_full_template_v3",
  records: "gs_full_records_v3",
  draft: "gs_full_draft_v3",
  theme: "gs_sample_theme_v2",
  setupLock: "gs_setup_lock_v1"
};
const ADMIN_SESSION_KEY = "gs_admin_session_v4";
const STORAGE_LIMIT_BYTES = 5 * 1024 * 1024; // Safari's localStorage budget (approx.)

function safeLoad(key, fallback) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
}

/** Returns true when the value was written. On failure a red banner stays on screen. */
function safeSave(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
    return true;
  } catch (err) {
    console.error("Storage write failed", key, err);
    showStorageBanner();
    return false;
  }
}

function showStorageBanner() {
  let el = document.getElementById("storageBanner");
  if (!el) {
    el = document.createElement("div");
    el.id = "storageBanner";
    el.className = "storage-banner";
    el.setAttribute("role", "alert");
    el.innerHTML = `<strong>Storage is full — the last change was NOT saved.</strong>
      <span>Ask the admin to export CSV / PDFs and clear old reports, then try again.</span>`;
    document.body.prepend(el);
  }
  el.classList.add("show");
}

function storageUsage() {
  let chars = 0;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      chars += k.length + (localStorage.getItem(k) || "").length;
    }
  } catch {}
  const bytes = chars * 2; // UTF-16
  return { bytes, pct: Math.min(100, Math.round(bytes / STORAGE_LIMIT_BYTES * 100)) };
}

function formatBytes(b) {
  if (b < 1024) return b + " B";
  if (b < 1024 * 1024) return (b / 1024).toFixed(0) + " KB";
  return (b / 1024 / 1024).toFixed(2) + " MB";
}

// ==================== STATE ====================
let template = safeLoad(STORAGE_KEYS.template, null) || structuredClone(DEFAULT_TEMPLATE);
if (Array.isArray(template.engineers) && template.engineers.length === 3 &&
    template.engineers.join(",") === "Ahmed,Osama,Ali") {
  template.engineers = [...DEFAULT_TEMPLATE.engineers];
  safeSave(STORAGE_KEYS.template, template);
}

let records = safeLoad(STORAGE_KEYS.records, null);
if (!records) {
  records = createDemoRecords();
  safeSave(STORAGE_KEYS.records, records);
}

function saveTemplate() { return safeSave(STORAGE_KEYS.template, template); }
function saveRecords() { return safeSave(STORAGE_KEYS.records, records); }

// ==================== HELPERS ====================
function getLocalDateTimeNow() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}
function getFlatSteps() {
  const list = [];
  template.sections.forEach(sec => sec.items.forEach(item => list.push({ sec, item })));
  return list;
}
function getAllItems() {
  return template.sections.flatMap(s => s.items.map(it => ({ ...it, _secTitle: s.title, _secId: s.id })));
}
function isFilled(v) { return v !== undefined && v !== null && v !== ""; }
function hasRef(item) { return item.ref !== null && item.ref !== undefined && item.ref !== ""; }
function hasRange(item) {
  return item.min !== null && item.min !== undefined && item.min !== "" &&
         item.max !== null && item.max !== undefined && item.max !== "";
}
function evaluateItem(item, val) {
  if (val === undefined || val === null || val === "") return { state: "empty", text: "" };
  if (item.type === "toggle") {
    if (item.neutral) return { state: "ok", text: val };
    if (val === item.okOption) return { state: "ok", text: "Normal" };
    return { state: "bad", text: "Alert" };
  }
  if (item.type === "number") {
    const num = parseFloat(val);
    if (Number.isNaN(num)) return { state: "bad", text: "Invalid" };
    if (hasRange(item)) {
      const mn = parseFloat(item.min), mx = parseFloat(item.max);
      if (num < mn || num > mx) return { state: "bad", text: "Out of Range" };
      const span = mx - mn;
      if (span > 0 && (num <= mn + span * 0.08 || num >= mx - span * 0.08)) return { state: "warn", text: "Near Limit" };
      return { state: "ok", text: "In Range" };
    }
    return { state: "ok", text: "Recorded" };
  }
  return { state: "ok", text: "" };
}
function getLastRecord() {
  if (!records.length) return null;
  return [...records].sort((a, b) => String(b.dateTime).localeCompare(String(a.dateTime)))[0];
}
function sectionCode(sec) { return String(sec.title).split(" · ")[0]; }
function sectionName(sec) { const p = String(sec.title).split(" · "); return p.length > 1 ? p.slice(1).join(" · ") : p[0]; }
function escapeHtml(str) {
  return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function fmtDateTime(dt) { return String(dt || "").replace("T", " "); }

// ==================== ICONS ====================
const ICON = {
  check: '<svg class="i" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
  bang: '<svg class="i" viewBox="0 0 24 24"><line x1="12" y1="7" x2="12" y2="13"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg>',
  play: '<svg class="i" viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none"/></svg>',
  next: '<svg class="i" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  back: '<svg class="i" viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
  close: '<svg class="i" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  download: '<svg class="i" viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>',
  moon: '<svg class="i" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  sun: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  more: '<svg class="i" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/></svg>',
  antenna: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49M7.76 16.24a6 6 0 0 1 0-8.49M19.07 4.93a10 10 0 0 1 0 14.14M4.93 19.07a10 10 0 0 1 0-14.14"/></svg>',
  lock: '<svg class="i" viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'
};

// ==================== TOAST ====================
function showToast(msg, kind = "ok") {
  let host = document.getElementById("toastHost");
  if (!host) { host = document.createElement("div"); host.id = "toastHost"; host.className = "toast-host"; document.body.appendChild(host); }
  const el = document.createElement("div");
  el.className = "toast " + kind;
  el.innerHTML = `${kind === "bad" ? ICON.bang : ICON.check}<span>${escapeHtml(msg)}</span>`;
  host.appendChild(el);
  setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 300); }, kind === "bad" ? 4200 : 2600);
}

// ==================== THEME ====================
function applyStoredTheme() {
  if (safeLoad(STORAGE_KEYS.theme, "light") === "dark") document.body.classList.add("dark");
  updateThemeButton();
}
function toggleTheme() {
  document.body.classList.toggle("dark");
  safeSave(STORAGE_KEYS.theme, document.body.classList.contains("dark") ? "dark" : "light");
  updateThemeButton();
}
function updateThemeButton() {
  const btn = document.getElementById("themeBtn");
  if (btn) btn.innerHTML = document.body.classList.contains("dark") ? ICON.sun : ICON.moon;
}

// ==================== NETWORK PILL ====================
const OFFLINE_FILE_COUNT = 12; // must match APP_FILES in sw.js
let offlineReady = false;

/** True only when the service worker controls this page and every app file is cached. */
async function checkOfflineReady() {
  try {
    if (!("serviceWorker" in navigator) || !window.caches) return false;
    if (!navigator.serviceWorker.controller) return false;
    const key = (await caches.keys()).find(k => k.startsWith("gs-checklist-v4-"));
    if (!key) return false;
    return (await (await caches.open(key)).keys()).length >= OFFLINE_FILE_COUNT;
  } catch { return false; }
}

function initNetworkPill() {
  const update = () => {
    const el = document.getElementById("netPill");
    if (!el) return;
    const online = navigator.onLine;
    el.classList.toggle("is-online", online && offlineReady);
    el.classList.toggle("not-ready", !offlineReady);
    el.querySelector("span:last-child").textContent =
      offlineReady ? (online ? "Online · offline ready" : "Offline mode")
                   : (online ? "Saving for offline…" : "Not saved for offline");
  };
  const recheck = async () => {
    offlineReady = await checkOfflineReady();
    update();
    if (!offlineReady && navigator.onLine) setTimeout(recheck, 2000);
  };
  window.addEventListener("online", recheck);
  window.addEventListener("offline", update);
  if ("serviceWorker" in navigator) navigator.serviceWorker.addEventListener("controllerchange", recheck);
  update();
  recheck();
}

// ==================== ADMIN PASSWORD ====================
function randomSalt() {
  if (window.crypto && crypto.getRandomValues) {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
  }
  return String(Date.now()) + Math.random().toString(36).slice(2);
}
async function hashSetupPassword(password, salt) {
  const source = `${salt}:${password}`;
  if (window.crypto && crypto.subtle && window.TextEncoder) {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(source));
    return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
  }
  let hash = 2166136261;
  for (let i = 0; i < source.length; i++) { hash ^= source.charCodeAt(i); hash = Math.imul(hash, 16777619); }
  return `fallback-${(hash >>> 0).toString(16)}`;
}
function hasAdminPassword() { return Boolean(safeLoad(STORAGE_KEYS.setupLock, null)); }
async function verifyAdminPassword(pw) {
  const lock = safeLoad(STORAGE_KEYS.setupLock, null);
  return Boolean(lock) && (await hashSetupPassword(pw, lock.salt)) === lock.hash;
}
async function setAdminPassword(pw) {
  const salt = randomSalt();
  return safeSave(STORAGE_KEYS.setupLock, { salt, hash: await hashSetupPassword(pw, salt) });
}
function startAdminSession() { try { sessionStorage.setItem(ADMIN_SESSION_KEY, String(Date.now())); } catch {} }
function endAdminSession() { try { sessionStorage.removeItem(ADMIN_SESSION_KEY); } catch {} }
function hasAdminSession() { try { return Boolean(sessionStorage.getItem(ADMIN_SESSION_KEY)); } catch { return false; } }

/**
 * Password sheet used by both pages. Resolves true when unlocked.
 * Creates the password on first use (min 4 characters).
 */
function openPasswordSheet({ title = "Admin", subtitle = "Enter the admin password." } = {}) {
  return new Promise(resolve => {
    const creating = !hasAdminPassword();
    const wrap = document.createElement("div");
    wrap.className = "scrim open";
    wrap.innerHTML = `
      <form class="sheet sheet-sm" autocomplete="off">
        <div class="sheet-in">
          <div class="eyebrow">${ICON.lock} ${escapeHtml(title)}</div>
          <h2 class="sheet-h">${creating ? "Create admin password" : "Reports &amp; Settings"}</h2>
          <p class="sheet-p">${creating ? "No password yet. Create one (at least 4 characters). It protects reports, export, restore and settings." : escapeHtml(subtitle)}</p>
          <input class="field" type="password" name="pw" placeholder="Password" autocomplete="${creating ? "new-password" : "current-password"}" required>
          ${creating ? `<input class="field" type="password" name="pw2" placeholder="Confirm password" autocomplete="new-password" required>` : ""}
          <div class="form-error" role="alert"></div>
          <div class="sheet-foot two">
            <button type="button" class="btn" data-cancel>Cancel</button>
            <button type="submit" class="btn btn-primary">${creating ? "Create &amp; open" : "Unlock"}</button>
          </div>
        </div>
      </form>`;
    document.body.appendChild(wrap);
    const form = wrap.querySelector("form");
    const err = wrap.querySelector(".form-error");
    const done = ok => { wrap.remove(); resolve(ok); };
    setTimeout(() => form.pw.focus(), 60);
    wrap.addEventListener("click", e => { if (e.target === wrap || e.target.closest("[data-cancel]")) done(false); });
    form.addEventListener("submit", async e => {
      e.preventDefault();
      err.textContent = "";
      const pw = form.pw.value;
      if (creating) {
        if (pw.length < 4) { err.textContent = "Use at least 4 characters."; return; }
        if (pw !== form.pw2.value) { err.textContent = "The two passwords do not match."; return; }
        if (!(await setAdminPassword(pw))) { err.textContent = "Could not save the password."; return; }
        done(true);
      } else if (await verifyAdminPassword(pw)) {
        done(true);
      } else {
        err.textContent = "Incorrect password.";
        form.pw.select();
      }
    });
  });
}

// ==================== CONFIRM DIALOG ====================
function confirmDialog({ title, text = "", html = "", confirmLabel = "Confirm", cancelLabel = "Cancel", danger = false }) {
  return new Promise(resolve => {
    const wrap = document.createElement("div");
    wrap.className = "scrim open";
    wrap.innerHTML = `
      <div class="sheet sheet-sm" role="dialog" aria-modal="true">
        <div class="sheet-in">
          <h2 class="sheet-h">${escapeHtml(title)}</h2>
          ${text ? `<p class="sheet-p">${escapeHtml(text)}</p>` : ""}${html}
          <div class="sheet-foot two">
            <button class="btn" data-no>${escapeHtml(cancelLabel)}</button>
            <button class="btn ${danger ? "btn-danger" : "btn-primary"}" data-yes>${escapeHtml(confirmLabel)}</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(wrap);
    const done = v => { wrap.remove(); resolve(v); };
    wrap.addEventListener("click", e => {
      if (e.target.closest("[data-yes]")) done(true);
      else if (e.target === wrap || e.target.closest("[data-no]")) done(false);
    });
  });
}

// ==================== FILES: SHARE OR DOWNLOAD ====================
function makeFile(content, filename, mime) {
  const blob = content instanceof Blob ? content : new Blob([content], { type: mime });
  try { return new File([blob], filename, { type: mime, lastModified: Date.now() }); }
  catch { blob.name = filename; return blob; }
}
function downloadFileObject(file) {
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url; a.download = file.name; a.rel = "noopener";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
/**
 * Must be called directly inside a tap handler (iPadOS requires a user gesture
 * for the share sheet), so build the File first, then call this.
 */
async function shareOrDownload(file, label = "File") {
  if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: file.name });
      showToast(`${label} ready — choose Save to Files if you did not already.`);
      return true;
    } catch (err) {
      if (err && err.name === "AbortError") { showToast(`${label} sharing cancelled.`, "bad"); return false; }
      console.warn("Share failed, falling back to download", err);
    }
  }
  downloadFileObject(file);
  showToast(`${label} downloaded.`);
  return true;
}

// ==================== CSV / BACKUP ====================
function buildCsvFile(list = records) {
  const allItems = getAllItems();
  const headers = ["DateTime", "Shift", "Shift In-Charge",
    ...allItems.map(i => `${i._secTitle} | ${i.group} - ${i.label} (${i.unit || "Status"})`),
    "Alerts", "Remarks"];
  const rows = [headers];
  [...list].sort((a, b) => String(a.dateTime).localeCompare(String(b.dateTime))).forEach(r => {
    const alerts = allItems.filter(i => ["bad", "warn"].includes(evaluateItem(i, r.values[i.id]).state))
      .map(i => `${i.group} ${i.label}: ${r.values[i.id]}`).join("; ");
    rows.push([fmtDateTime(r.dateTime), r.shift, r.engineer, ...allItems.map(i => r.values[i.id] ?? ""), alerts, r.remarks || ""]);
  });
  const csv = "﻿" + rows.map(row => row.map(c => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\r\n");
  return makeFile(csv, `GS_All_Shifts_${new Date().toISOString().slice(0, 10)}.csv`, "text/csv;charset=utf-8");
}
function buildBackupFile() {
  return makeFile(JSON.stringify({ app: "GS Daily Check", version: APP_VERSION, exportedAt: new Date().toISOString(), template, records }, null, 2),
    `GS_Backup_${new Date().toISOString().slice(0, 10)}.json`, "application/json");
}

// ==================== OFFLINE PDF (drawing code unchanged from V3) ====================
const PDF_RENDER = {
  width: 1240,
  height: 1754,
  marginX: 70,
  top: 70,
  bottom: 86,
  contentWidth: 1100
};

function makePdfCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = PDF_RENDER.width;
  canvas.height = PDF_RENDER.height;
  const ctx = canvas.getContext("2d", { alpha: false });
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.textBaseline = "top";
  ctx.direction = "ltr";
  return { canvas, ctx, y: PDF_RENDER.top };
}

function pdfText(value, fallback = "—") {
  const text = String(value ?? "").replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
  return text || fallback;
}

function splitLongPdfToken(ctx, token, maxWidth) {
  const chunks = [];
  let chunk = "";
  Array.from(token).forEach(char => {
    const attempt = chunk + char;
    if (chunk && ctx.measureText(attempt).width > maxWidth) {
      chunks.push(chunk);
      chunk = char;
    } else {
      chunk = attempt;
    }
  });
  if (chunk) chunks.push(chunk);
  return chunks.length ? chunks : [""];
}

function wrapPdfText(ctx, value, maxWidth) {
  const text = pdfText(value);
  const rawWords = text.split(" ");
  const words = [];
  rawWords.forEach(word => {
    if (ctx.measureText(word).width > maxWidth) words.push(...splitLongPdfToken(ctx, word, maxWidth));
    else words.push(word);
  });
  const lines = [];
  let line = "";
  words.forEach(word => {
    const attempt = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(attempt).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = attempt;
    }
  });
  if (line) lines.push(line);
  return lines.length ? lines : ["—"];
}

function drawPdfLines(ctx, lines, x, y, lineHeight, color = "#0f172a", align = "left") {
  ctx.fillStyle = color;
  ctx.textAlign = align;
  lines.forEach((line, index) => ctx.fillText(line, x, y + index * lineHeight));
  ctx.textAlign = "left";
}

function drawPdfPageHeading(page, rec, continued = false) {
  const { ctx } = page;
  ctx.fillStyle = "#0f172a";
  ctx.font = '700 31px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
  ctx.fillText("Satellite Ground Station — Daily Shift Report", PDF_RENDER.marginX, page.y);
  page.y += 42;
  ctx.fillStyle = "#475569";
  ctx.font = '500 19px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
  ctx.fillText(continued ? "Standalone Single-Shift Archive Record — continued" : "Standalone Single-Shift Archive Record", PDF_RENDER.marginX, page.y);
  page.y += 42;

  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(PDF_RENDER.marginX, page.y);
  ctx.lineTo(PDF_RENDER.width - PDF_RENDER.marginX, page.y);
  ctx.stroke();
  page.y += 22;

  ctx.font = '700 19px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = "#0f172a";
  ctx.fillText(`Shift: ${pdfText(rec.shift)}`, PDF_RENDER.marginX, page.y);
  ctx.fillText(`Shift In-Charge: ${pdfText(rec.engineer)}`, 310, page.y);
  ctx.fillText(`Date / Time: ${pdfText(rec.dateTime).replace("T", " ")}`, 720, page.y);
  page.y += 44;
}

function drawPdfTableHeader(page, columns) {
  const { ctx } = page;
  const h = 48;
  let x = PDF_RENDER.marginX;
  ctx.font = '700 17px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
  columns.forEach(col => {
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(x, page.y, col.width, h);
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, page.y, col.width, h);
    ctx.fillStyle = "#0f172a";
    ctx.fillText(col.label, x + 9, page.y + 14);
    x += col.width;
  });
  page.y += h;
}

function drawPdfTableRow(page, columns, cells, statusState) {
  const { ctx } = page;
  ctx.font = '500 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
  const wrapped = cells.map((cell, index) => wrapPdfText(ctx, cell, columns[index].width - 18));
  const lineHeight = 21;
  const rowHeight = Math.max(48, Math.max(...wrapped.map(lines => lines.length)) * lineHeight + 18);
  let x = PDF_RENDER.marginX;
  columns.forEach((col, index) => {
    ctx.fillStyle = index === 2 ? "#f8fafc" : "#ffffff";
    ctx.fillRect(x, page.y, col.width, rowHeight);
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.25;
    ctx.strokeRect(x, page.y, col.width, rowHeight);
    const color = index === 4
      ? (statusState === "bad" ? "#b91c1c" : statusState === "warn" ? "#b45309" : statusState === "ok" ? "#15803d" : "#475569")
      : "#0f172a";
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 4, page.y + 4, col.width - 8, rowHeight - 8);
    ctx.clip();
    if (index === 2 || index === 4) ctx.font = '700 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
    else ctx.font = '500 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
    drawPdfLines(ctx, wrapped[index], x + 9, page.y + 10, lineHeight, color);
    ctx.restore();
    x += col.width;
  });
  page.y += rowHeight;
  return rowHeight;
}

function addPdfFooter(page, pageNumber, pageCount) {
  const { ctx } = page;
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(PDF_RENDER.marginX, PDF_RENDER.height - 58);
  ctx.lineTo(PDF_RENDER.width - PDF_RENDER.marginX, PDF_RENDER.height - 58);
  ctx.stroke();
  ctx.font = '500 15px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = "#64748b";
  ctx.fillText("Ground Station Daily Shift Check", PDF_RENDER.marginX, PDF_RENDER.height - 42);
  ctx.textAlign = "right";
  ctx.fillText(`Page ${pageNumber} of ${pageCount}`, PDF_RENDER.width - PDF_RENDER.marginX, PDF_RENDER.height - 42);
  ctx.textAlign = "left";
}

function createReportCanvases(rec, signatureElement) {
  const pages = [];
  const columns = [
    { label: "Subsystem", width: 190 },
    { label: "Parameter", width: 350 },
    { label: "Reading", width: 170 },
    { label: "Ref / Range", width: 225 },
    { label: "Status", width: 165 }
  ];
  const maxY = PDF_RENDER.height - PDF_RENDER.bottom;
  let page = makePdfCanvas();
  pages.push(page);
  drawPdfPageHeading(page, rec, false);

  const newPage = () => {
    page = makePdfCanvas();
    pages.push(page);
    drawPdfPageHeading(page, rec, true);
  };

  template.sections.forEach(sec => {
    const estimatedStart = 42 + 48 + 52;
    if (page.y + estimatedStart > maxY) newPage();
    const ctx = page.ctx;
    ctx.font = '700 23px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
    ctx.fillStyle = "#0071e3";
    ctx.fillText(pdfText(sec.title), PDF_RENDER.marginX, page.y);
    page.y += 38;
    drawPdfTableHeader(page, columns);

    sec.items.forEach(item => {
      const rawValue = rec.values[item.id];
      const value = rawValue ?? "—";
      const status = evaluateItem(item, rawValue);
      let refStr = "—";
      if (item.type === "number") {
        const refPart = (item.ref !== null && item.ref !== undefined && item.ref !== "") ? `${item.ref} ${item.unit || ""}` : "—";
        refStr = refPart + (hasRange(item) ? ` (${item.min}..${item.max})` : "");
      } else {
        refStr = item.neutral ? "Mode" : (item.okOption || "—");
      }
      const reading = `${pdfText(value)}${value !== "—" && item.unit ? ` ${item.unit}` : ""}`;
      page.ctx.font = '500 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
      const previewLines = [item.group, item.label, reading, refStr, status.text || "—"]
        .map((cell, index) => wrapPdfText(page.ctx, cell, columns[index].width - 18));
      const required = Math.max(48, Math.max(...previewLines.map(lines => lines.length)) * 21 + 18);
      if (page.y + required > maxY) {
        newPage();
        page.ctx.font = '700 23px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
        page.ctx.fillStyle = "#0071e3";
        page.ctx.fillText(`${pdfText(sec.title)} — continued`, PDF_RENDER.marginX, page.y);
        page.y += 38;
        drawPdfTableHeader(page, columns);
      }
      drawPdfTableRow(page, columns, [item.group, item.label, reading, refStr, status.text || "—"], status.state);
    });
    page.y += 24;
  });

  page.ctx.font = '500 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
  const allRemarksLines = wrapPdfText(page.ctx, rec.remarks || "None", PDF_RENDER.contentWidth - 30);
  let remainingRemarks = [...allRemarksLines];
  let remarksPart = 0;

  while (remainingRemarks.length) {
    let availableLines = Math.floor((maxY - page.y - 48) / 25);
    if (availableLines < 1) {
      newPage();
      availableLines = Math.floor((maxY - page.y - 48) / 25);
    }
    const lines = remainingRemarks.splice(0, availableLines);
    const remarksHeight = Math.max(74, lines.length * 25 + 48);
    page.ctx.fillStyle = "#f8fafc";
    page.ctx.fillRect(PDF_RENDER.marginX, page.y, PDF_RENDER.contentWidth, remarksHeight);
    page.ctx.strokeStyle = "#cbd5e1";
    page.ctx.lineWidth = 1.5;
    page.ctx.strokeRect(PDF_RENDER.marginX, page.y, PDF_RENDER.contentWidth, remarksHeight);
    page.ctx.font = '700 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
    page.ctx.fillStyle = "#0f172a";
    page.ctx.fillText(remarksPart ? "Remarks — continued:" : "Remarks:", PDF_RENDER.marginX + 14, page.y + 13);
    page.ctx.font = '500 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
    drawPdfLines(page.ctx, lines, PDF_RENDER.marginX + 14, page.y + 39, 25);
    page.y += remarksHeight + 20;
    remarksPart += 1;
    if (remainingRemarks.length) newPage();
  }

  if (rec.signature && page.y + 150 > maxY) newPage();
  if (rec.signature) {
    page.ctx.font = '700 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
    page.ctx.fillStyle = "#0f172a";
    page.ctx.fillText("Shift In-Charge Signature:", PDF_RENDER.marginX, page.y);
    page.y += 28;
    page.ctx.fillStyle = "#ffffff";
    page.ctx.fillRect(PDF_RENDER.marginX, page.y, 360, 95);
    page.ctx.strokeStyle = "#cbd5e1";
    page.ctx.strokeRect(PDF_RENDER.marginX, page.y, 360, 95);
    if (signatureElement && signatureElement.complete && signatureElement.naturalWidth) {
      const ratio = Math.min(340 / signatureElement.naturalWidth, 79 / signatureElement.naturalHeight);
      const w = signatureElement.naturalWidth * ratio;
      const h = signatureElement.naturalHeight * ratio;
      page.ctx.drawImage(signatureElement, PDF_RENDER.marginX + 10, page.y + 8, w, h);
    } else {
      page.ctx.font = '500 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
      page.ctx.fillStyle = "#64748b";
      page.ctx.fillText("Signature retained in the shift record.", PDF_RENDER.marginX + 14, page.y + 36);
    }
    page.y += 110;
  }

  pages.forEach((item, index) => addPdfFooter(item, index + 1, pages.length));
  return pages.map(item => item.canvas);
}

function reportPdfFilename(rec) {
  const date = pdfText(rec.dateTime, new Date().toISOString()).slice(0, 10).replace(/[^0-9-]/g, "");
  const shift = pdfText(rec.shift, "Shift").replace(/[^a-z0-9_-]+/gi, "-");
  return `GS_Daily_Shift_${date}_${shift}.pdf`;
}

function loadImage(src) {
  return new Promise(resolve => {
    if (!src) return resolve(null);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/** Builds the PDF for one record and returns it as a File (no sharing). */
async function buildReportPdfFile(rec) {
  if (!window.PDFLib || !window.PDFLib.PDFDocument) throw new Error("PDF engine not loaded");
  const sig = await loadImage(rec.signature);
  const canvases = createReportCanvases(rec, sig);
  const { PDFDocument } = window.PDFLib;
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle("Satellite Ground Station — Daily Shift Report");
  pdfDoc.setSubject(`Shift ${pdfText(rec.shift)} — ${fmtDateTime(pdfText(rec.dateTime))}`);
  pdfDoc.setCreator("Ground Station Daily Shift Check V4");
  pdfDoc.setProducer("Ground Station Daily Shift Check V4 (offline)");
  for (const canvas of canvases) {
    const image = await pdfDoc.embedJpg(canvas.toDataURL("image/jpeg", 0.9));
    const page = pdfDoc.addPage([595.28, 841.89]);
    page.drawImage(image, { x: 0, y: 0, width: 595.28, height: 841.89 });
  }
  const bytes = await pdfDoc.save({ useObjectStreams: false });
  return makeFile(new Blob([bytes], { type: "application/pdf" }), reportPdfFilename(rec), "application/pdf");
}

// ==================== SERVICE WORKER ====================
function registerServiceWorker() {
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(err => console.log("SW error", err));
    });
  }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
}
