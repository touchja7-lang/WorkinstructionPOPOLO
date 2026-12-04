import React from "react";
import MachineDiagram from "./MachineDiagram";

export default function StepContent({
  step,
  currentPart,
  isPartStep,
  completedChecklist,
  onToggleCheckItem,
  onPrevStep,
  onNextStep,
  isFirstStep,
  isLastStep
}) {
  const allChecked = step.checklist && completedChecklist.length === step.checklist.length;

  return (
    <main className="main-content">
      {/* Top Banner for active Part Context if in Part Mode */}
      {isPartStep && (
        <div className="active-part-bar">
          <div className="part-spec-item">
            <span className="spec-label">รหัสชิ้นงาน</span>
            <span className="spec-value highlight">{currentPart.code} : {currentPart.name}</span>
          </div>
          <div className="part-spec-item">
            <span className="spec-label">เม็ดพลาสติก</span>
            <span className="spec-value">{currentPart.material}</span>
          </div>
          <div className="part-spec-item">
            <span className="spec-label">รหัสแม่พิมพ์</span>
            <span className="spec-value">{currentPart.moldCode}</span>
          </div>
          <div className="part-spec-item">
            <span className="spec-label">แรงหนีบ / รอบเวลา</span>
            <span className="spec-value">{currentPart.clampingForce} / {currentPart.cycleTime}</span>
          </div>
        </div>
      )}

      {/* Primary Instruction Card */}
      <article className="step-card">
        <header className="step-card-header">
          <div className="step-title-row">
            <span className="step-tag">ขั้นตอนที่ {step.stepNumber}</span>
            <h1 className="step-title">{step.title}</h1>
          </div>
          <p className="step-subtitle">"{step.subtitle}"</p>
        </header>

        {/* Machine Schematic / Visual */}
        <section className="section-block">
          <MachineDiagram type={step.diagramType} partInfo={currentPart} />
        </section>

        {/* Technical & Operational Parameters */}
        {step.parameters && (
          <section className="section-block">
            <h2 className="section-heading">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sec-icon">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
              <span>พารามิเตอร์และจุดตั้งค่าสำคัญ</span>
            </h2>
            <div className="param-grid">
              {step.parameters.map((param, idx) => (
                <div key={idx} className="param-card">
                  <span className="param-label">{param.label}</span>
                  <span className="param-val">{param.value}</span>
                  <span className="param-note">{param.note}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Sense Check: ตาดู, หูฟัง, สัมผัส */}
        {step.senseCheck && (
          <section className="section-block">
            <h2 className="section-heading">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sec-icon">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
              <span>จุดสังเกตประสาทสัมผัสหน้างาน (Sense Check)</span>
            </h2>
            <div className="sense-container">
              <div className="sense-item">
                <div className="sense-badge visual">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span>ตาดู (Visual)</span>
                </div>
                <p className="sense-text">{step.senseCheck.visual}</p>
              </div>

              <div className="sense-item">
                <div className="sense-badge audio">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                  </svg>
                  <span>หูฟัง (Audible)</span>
                </div>
                <p className="sense-text">{step.senseCheck.audio}</p>
              </div>

              <div className="sense-item">
                <div className="sense-badge tactile">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v5" />
                    <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
                    <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
                    <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                  </svg>
                  <span>สัมผัส/ระวัง (Tactile)</span>
                </div>
                <p className="sense-text">{step.senseCheck.tactile}</p>
              </div>
            </div>
          </section>
        )}

        {/* Safety Alert Box */}
        {step.safetyAlert && (
          <aside className={`alert-box ${step.safetyAlert.type}`}>
            <div className="alert-icon-col">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="alert-svg">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
            <div className="alert-content">
              <span className="alert-title">{step.safetyAlert.title}</span>
              <p className="alert-desc">{step.safetyAlert.text}</p>
            </div>
          </aside>
        )}

        {/* Interactive Checklist */}
        {step.checklist && (
          <section className="section-block checklist-section">
            <h2 className="section-heading">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sec-icon">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
              <span>รายการตรวจสอบก่อนไปขั้นตอนถัดไป (Checklist)</span>
            </h2>
            <div className="checklist-list">
              {step.checklist.map((item, idx) => {
                const isChecked = completedChecklist.includes(idx);
                return (
                  <label key={idx} className={`checklist-item ${isChecked ? 'checked' : ''}`}>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => onToggleCheckItem(idx)}
                      className="check-input"
                    />
                    <span className="custom-box">
                      {isChecked && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </span>
                    <span className="check-label">{item}</span>
                  </label>
                );
              })}
            </div>
          </section>
        )}

        {/* Navigation Footer */}
        <footer className="step-card-footer">
          <button
            className="nav-btn prev"
            onClick={onPrevStep}
            disabled={isFirstStep}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>ย้อนกลับ</span>
          </button>

          <div className="footer-status">
            {allChecked ? (
              <span className="all-checked-pill">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                ตรวจครบทุกข้อแล้ว พร้อมไปต่อ
              </span>
            ) : (
              <span className="pending-pill">
                กรุณาติ๊ก Checklist ให้ครบ ({completedChecklist.length}/{step.checklist?.length || 0})
              </span>
            )}
          </div>

          <button
            className={`nav-btn next ${allChecked ? 'ready' : ''}`}
            onClick={onNextStep}
            disabled={isLastStep}
          >
            <span>ขั้นตอนถัดไป</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </footer>
      </article>
    </main>
  );
}
