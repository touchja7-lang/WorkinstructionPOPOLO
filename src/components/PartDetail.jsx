import React from "react";
import "../partDetail.css";

const stepTagLabels = {
  prepare: "เตรียมวัสดุ",
  mold: "แม่พิมพ์",
  temp: "อุณหภูมิ",
  wait: "รอเวลา",
  purge: "Purge",
  setup: "ตั้งค่าเครื่อง",
  charge: "Charge Shot",
  produce: "เริ่มผลิต",
  check: "ตรวจสอบ",
};

const defaultPhaseGroups = [
  {
    id: "prep",
    title: "1. เตรียมวัสดุ & แม่พิมพ์",
    subtitle: "สเต็ป 1 – 3",
    icon: "box",
    stepIndices: [0, 1, 2]
  },
  {
    id: "thermal",
    title: "2. ระบบความร้อน & Chiller",
    subtitle: "สเต็ป 4 – 8",
    icon: "temp",
    stepIndices: [3, 4, 5, 6, 7]
  },
  {
    id: "setup",
    title: "3. ไล่พลาสติก & ตั้งค่าเครื่อง",
    subtitle: "สเต็ป 9 – 12",
    icon: "settings",
    stepIndices: [8, 9, 10, 11]
  },
  {
    id: "inject",
    title: "4. Charge Shot & เริ่มการฉีด",
    subtitle: "สเต็ป 13 – 15",
    icon: "play",
    stepIndices: [12, 13, 14]
  }
];

function PhaseIcon({ type }) {
  if (type === "box") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pd-phase-icon-svg">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    );
  }
  if (type === "temp") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pd-phase-icon-svg">
        <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
      </svg>
    );
  }
  if (type === "settings") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pd-phase-icon-svg">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pd-phase-icon-svg">
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  );
}

function getPhaseGroups(part) {
  if (part.phases && part.phases.length > 0) {
    return part.phases;
  }
  const total = part.steps ? part.steps.length : 0;
  if (total === 15) {
    return defaultPhaseGroups;
  }
  if (total === 0) {
    return [];
  }
  if (total <= 4) {
    return [
      {
        id: "all",
        title: "ขั้นตอนการฉีดชิ้นงาน",
        subtitle: `สเต็ป 1 – ${total}`,
        icon: "play",
        stepIndices: Array.from({ length: total }, (_, i) => i)
      }
    ];
  }
  const mid = Math.ceil(total / 2);
  return [
    {
      id: "p1",
      title: "1. ขั้นตอนช่วงแรก",
      subtitle: `สเต็ป 1 – ${mid}`,
      icon: "box",
      stepIndices: Array.from({ length: mid }, (_, i) => i)
    },
    {
      id: "p2",
      title: "2. ขั้นตอนช่วงท้าย",
      subtitle: `สเต็ป ${mid + 1} – ${total}`,
      icon: "play",
      stepIndices: Array.from({ length: total - mid }, (_, i) => i + mid)
    }
  ];
}

export default function PartDetail({ part, onBack, onConfirm, isSelected }) {
  const hasSteps = part.steps && part.steps.length > 0;
  const materialClass = part.material.toLowerCase();
  const phases = getPhaseGroups(part);

  // Divide phases into two columns for desktop 2-column layout
  const midPoint = Math.ceil(phases.length / 2);
  const leftColPhases = phases.slice(0, midPoint);
  const rightColPhases = phases.slice(midPoint);

  return (
    <div className="pd-page">
      {/* ── Topbar ── */}
      <div className="pd-topbar">
        <button className="pd-back-btn" onClick={onBack} aria-label="กลับ">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="pd-back-icon">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          <span className="btn-text-full">กลับเลือกชิ้นงาน</span>
          <span className="btn-text-short">กลับ</span>
        </button>

        <span className="pd-breadcrumb">
          <span className="pd-breadcrumb-parent">เลือกชิ้นงาน</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pd-breadcrumb-sep">
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <strong className="pd-breadcrumb-current">{part.name}</strong>
        </span>
      </div>

      {/* ── Hero / Spec Summary ── */}
      <div className="pd-hero">
        <div className="pd-hero-main">
          <div className="pd-hero-badge-row">
            <span className={`material-pill ${materialClass}`}>{part.material}</span>
            <span className="pd-hero-code mono-font">{part.code}</span>
          </div>
          <h1 className="pd-title">{part.name}</h1>
          {part.description && <p className="pd-desc">{part.description}</p>}
        </div>

        {/* 3 Spec items strip */}
        <div className="pd-specs-strip">
          <div className="pd-spec-cell">
            <span className="pd-spec-label">รหัสแม่พิมพ์ (Mold Code)</span>
            <span className="pd-spec-val">{part.moldCode}</span>
          </div>

          <div className="pd-spec-cell pd-spec-cell--hl">
            <span className="pd-spec-label">ชื่อไฟล์บนจอ FANUC ROBOSHOT</span>
            <span className="pd-spec-val mono-font pd-spec-val--hl">{part.moldFile}</span>
          </div>

          <div className="pd-spec-cell">
            <span className="pd-spec-label">โหมดการฉีด (Injection Mode)</span>
            <span className="pd-spec-val">
              {part.injectionMode ? <strong>{part.injectionMode}</strong> : <span className="pd-spec-empty">—</span>}
            </span>
          </div>
        </div>
      </div>

      {/* ── Main Content Area ── */}
      <main className="pd-content">
        {hasSteps ? (
          <div className="pd-phases-grid">
            {/* Column 1 (Left): Phases 1 & 2 */}
            <div className="pd-phases-col">
              {leftColPhases.map((phase) => (
                <section key={phase.id} className="pd-phase-card">
                  <div className="pd-phase-card-header">
                    <div className="pd-phase-header-left">
                      <div className={`pd-phase-icon pd-phase-icon--${phase.icon}`}>
                        <PhaseIcon type={phase.icon} />
                      </div>
                      <h2 className="pd-phase-title">{phase.title}</h2>
                    </div>
                    <span className="pd-phase-badge">{phase.subtitle}</span>
                  </div>

                  <div className="pd-phase-steps">
                    {phase.stepIndices.map((idx) => {
                      const step = part.steps[idx];
                      if (!step) return null;
                      return (
                        <div key={idx} className="pd-step-card">
                          <div className="pd-step-card-header">
                            <span className="pd-step-badge">{idx + 1}</span>
                            <div className="pd-step-header-text">
                              {step.tag && (
                                <span className={`pd-tag pd-tag--${step.tag}`}>
                                  {stepTagLabels[step.tag] || step.tag}
                                </span>
                              )}
                              <h3 className="pd-step-title">{step.title}</h3>
                            </div>
                          </div>

                          {step.desc && <p className="pd-step-desc">{step.desc}</p>}

                          {step.subSteps && step.subSteps.length > 0 && (
                            <ol className="pd-substeps">
                              {step.subSteps.map((sub, sIdx) => (
                                <li key={sIdx} className="pd-substep">{sub}</li>
                              ))}
                            </ol>
                          )}

                          {step.alert && (
                            <div className={`pd-alert pd-alert--${step.alert.type}`}>
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pd-alert-icon">
                                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                                <line x1="12" y1="9" x2="12" y2="13" />
                                <line x1="12" y1="17" x2="12.01" y2="17" />
                              </svg>
                              <span>{step.alert.text}</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>

            {/* Column 2 (Right): Phases 3 & 4 */}
            <div className="pd-phases-col">
              {rightColPhases.map((phase) => (
                <section key={phase.id} className="pd-phase-card">
                  <div className="pd-phase-card-header">
                    <div className="pd-phase-header-left">
                      <div className={`pd-phase-icon pd-phase-icon--${phase.icon}`}>
                        <PhaseIcon type={phase.icon} />
                      </div>
                      <h2 className="pd-phase-title">{phase.title}</h2>
                    </div>
                    <span className="pd-phase-badge">{phase.subtitle}</span>
                  </div>

                  <div className="pd-phase-steps">
                    {phase.stepIndices.map((idx) => {
                      const step = part.steps[idx];
                      if (!step) return null;
                      return (
                        <div key={idx} className="pd-step-card">
                          <div className="pd-step-card-header">
                            <span className="pd-step-badge">{idx + 1}</span>
                            <div className="pd-step-header-text">
                              {step.tag && (
                                <span className={`pd-tag pd-tag--${step.tag}`}>
                                  {stepTagLabels[step.tag] || step.tag}
                                </span>
                              )}
                              <h3 className="pd-step-title">{step.title}</h3>
                            </div>
                          </div>

                          {step.desc && <p className="pd-step-desc">{step.desc}</p>}

                          {step.subSteps && step.subSteps.length > 0 && (
                            <ol className="pd-substeps">
                              {step.subSteps.map((sub, sIdx) => (
                                <li key={sIdx} className="pd-substep">{sub}</li>
                              ))}
                            </ol>
                          )}

                          {step.alert && (
                            <div className={`pd-alert pd-alert--${step.alert.type}`}>
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pd-alert-icon">
                                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                                <line x1="12" y1="9" x2="12" y2="13" />
                                <line x1="12" y1="17" x2="12.01" y2="17" />
                              </svg>
                              <span>{step.alert.text}</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          </div>
        ) : (
          <div className="pd-pending-card">
            <div className="pd-pending-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </div>
            <div className="pd-pending-body">
              <h3 className="pd-pending-title">ยังไม่มีขั้นตอนการฉีดสำหรับชิ้นงานนี้</h3>
              <p className="pd-pending-desc">
                กำลังรอข้อมูลขั้นตอน C1–C5 จากคุณในลำดับถัดไปครับ
                (การอบเม็ด, ตั้งค่าพารามิเตอร์, ฉีดชิ้นแรก และตรวจคุณภาพ)
              </p>
            </div>
          </div>
        )}
      </main>

      {/* ── Sticky Bottom Footer ── */}
      <footer className="pd-footer">
        <button className="clean-btn secondary" onClick={onBack}>
          <span className="btn-text-full">← กลับเลือกชิ้นงานอื่น</span>
          <span className="btn-text-short">← กลับ</span>
        </button>
        <button
          className={`clean-btn primary${isSelected ? " already-selected" : ""}`}
          onClick={onConfirm}
        >
          {isSelected ? (
            <>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="btn-check-svg">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="btn-text-full">เลือกชิ้นงานนี้อยู่แล้ว</span>
              <span className="btn-text-short">เลือกอยู่แล้ว</span>
            </>
          ) : (
            <>
              <span className="btn-text-full">ยืนยันเลือก: {part.name}</span>
              <span className="btn-text-short">ยืนยันเลือกชิ้นนี้</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-arrow-svg">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </>
          )}
        </button>
      </footer>
    </div>
  );
}
