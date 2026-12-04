import React from "react";
import MachineDiagram from "./MachineDiagram";

export default function StartupContent({
  step,
  completedChecklist,
  onToggleCheckItem,
  onPrevStep,
  onNextStep,
  onGoToParts,
  isFirstStep,
  isLastStep,
  allStartupDone
}) {
  const allCheckedInStep = step.checklist && completedChecklist.length === step.checklist.length;

  return (
    <main className="modern-workspace">
      {/* Ready Banner upon full completion */}
      {allStartupDone && (
        <section className="clean-ready-banner">
          <div className="ready-badge-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <div className="ready-text">
            <h2>เปิดเครื่องเสร็จสมบูรณ์ 100% พร้อมผลิต</h2>
            <p>ระบบไฟฟ้า อุณหภูมิกระบอกฉีด น้ำมันไฮดรอลิก 35°C และระบบน้ำหล่อเย็นชิลเลอร์พร้อมทำงานแล้ว</p>
          </div>
          {onGoToParts && (
            <button className="clean-btn ready-banner-btn" onClick={onGoToParts}>
              <span>ไปหน้าเลือกชิ้นงาน (Part Selection)</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          )}
        </section>
      )}

      {/* Two-Column Responsive Grid */}
      <div className="two-column-grid">
        {/* Left Column: Action & Visual Execution */}
        <section className="left-action-col">
          <header className="step-headline-group">
            <div className="step-tag-row">
              <span className="clean-step-tag">ขั้นตอนที่ {step.stepNumber} จาก 7</span>
              <span className="clean-location-tag">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="loc-svg">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {step.location}
              </span>
            </div>
            <h1 className="clean-step-title">{step.title}</h1>
            <p className="clean-step-desc">{step.subtitle}</p>
          </header>

          {/* Minimalist Diagram */}
          <div className="diagram-wrapper">
            <MachineDiagram type={step.diagramType} />
          </div>

          {/* Interactive Checklist */}
          {step.checklist && (
            <div className="action-checklist-card">
              <div className="checklist-card-header">
                <h2 className="card-subheading">รายการที่ต้องทำและตรวจเช็ค</h2>
                <span className="checklist-counter">
                  {completedChecklist.length} / {step.checklist.length} ผ่านแล้ว
                </span>
              </div>

              <div className="checklist-items-stack">
                {step.checklist.map((item, idx) => {
                  const isChecked = completedChecklist.includes(idx);
                  return (
                    <label key={idx} className={`modern-check-row ${isChecked ? 'checked' : ''}`}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => onToggleCheckItem(idx)}
                        className="native-check-hidden"
                      />
                      <span className="modern-check-box">
                        {isChecked && (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        )}
                      </span>
                      <span className="check-text">{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Right Column: Information, Sense-Check, and Safety Guidance */}
        <aside className="right-info-col">
          {/* Target Parameters */}
          {step.parameters && (
            <div className="info-card">
              <h2 className="card-subheading">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="subheading-icon">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
                <span>พารามิเตอร์เป้าหมาย</span>
              </h2>
              <div className="parameters-table">
                {step.parameters.map((param, idx) => (
                  <div key={idx} className="parameter-row">
                    <div className="param-header-cell">
                      <span className="param-title">{param.label}</span>
                      <span className="param-desc">{param.note}</span>
                    </div>
                    <span className="param-value-badge">{param.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sense Check: ตาดู, หูฟัง, สัมผัส */}
          {step.senseCheck && (
            <div className="info-card">
              <h2 className="card-subheading">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="subheading-icon">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                <span>จุดสังเกตประสาทสัมผัสหน้างาน</span>
              </h2>
              <div className="sense-list">
                <div className="sense-row">
                  <span className="sense-pill visual">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    ตาดู
                  </span>
                  <p className="sense-paragraph">{step.senseCheck.visual}</p>
                </div>

                <div className="sense-row">
                  <span className="sense-pill audio">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                    </svg>
                    หูฟัง
                  </span>
                  <p className="sense-paragraph">{step.senseCheck.audio}</p>
                </div>

                <div className="sense-row">
                  <span className="sense-pill tactile">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v5" />
                      <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
                      <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
                    </svg>
                    สัมผัส
                  </span>
                  <p className="sense-paragraph">{step.senseCheck.tactile}</p>
                </div>
              </div>
            </div>
          )}

          {/* Safety Notice Banner */}
          {step.safetyAlert && (
            <div className={`clean-alert-card ${step.safetyAlert.type}`}>
              <div className="alert-tag-line">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="alert-badge-svg">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <span>{step.safetyAlert.title}</span>
              </div>
              <p className="alert-body-text">{step.safetyAlert.text}</p>
            </div>
          )}
        </aside>
      </div>

      {/* Floating Bottom Navigation Bar */}
      <footer className="floating-nav-bar">
        <button
          className="clean-btn secondary nav-back-btn"
          onClick={onPrevStep}
          disabled={isFirstStep}
          aria-label="ย้อนกลับ"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          <span className="btn-text-full">ย้อนกลับ</span>
          <span className="btn-text-short">กลับ</span>
        </button>

        <div className="nav-step-counter">
          {allCheckedInStep ? (
            <span className="step-verified-pill">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="pill-text-full">ตรวจขั้นตอนนี้ครบแล้ว</span>
              <span className="pill-text-short">ครบแล้ว</span>
            </span>
          ) : (
            <span className="step-unverified-pill">
              <span className="pill-text-full">ติ๊ก Checklist ให้ครบเพื่อไปต่อ ({completedChecklist.length}/{step.checklist?.length || 0})</span>
              <span className="pill-text-short">Checklist ({completedChecklist.length}/{step.checklist?.length || 0})</span>
            </span>
          )}
        </div>

        <button
          className={`clean-btn primary nav-next-btn ${allCheckedInStep ? 'ready' : ''}`}
          onClick={isLastStep && allStartupDone && onGoToParts ? onGoToParts : onNextStep}
          disabled={!allCheckedInStep}
          title={!allCheckedInStep ? "กรุณาติ๊ก Checklist ให้ครบเพื่อไปต่อ" : (isLastStep ? "ไปหน้าเลือกชิ้นงานผลิต" : "ไปยังขั้นตอนถัดไป")}
        >
          {isLastStep ? (
            allStartupDone ? (
              <>
                <span className="btn-text-full">ไปหน้าเลือกชิ้นงาน (Part)</span>
                <span className="btn-text-short">เลือก Part</span>
              </>
            ) : (
              <>
                <span className="btn-text-full">เสร็จสิ้นการเปิดเครื่อง</span>
                <span className="btn-text-short">เสร็จสิ้น</span>
              </>
            )
          ) : (
            <>
              <span className="btn-text-full">ขั้นตอนถัดไป</span>
              <span className="btn-text-short">ถัดไป</span>
            </>
          )}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </footer>
    </main>
  );
}
