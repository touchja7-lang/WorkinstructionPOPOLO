import React from "react";

export default function Stepper({
  standardSteps,
  partSteps,
  shutdownSteps,
  currentPart,
  activeStepId,
  completedChecklistState,
  onSelectStep
}) {
  const isStepDone = (step) => {
    const checkedItems = completedChecklistState[step.id] || [];
    return step.checklist && checkedItems.length === step.checklist.length;
  };

  const calculateTotalProgress = () => {
    const allSteps = [...standardSteps, ...partSteps, ...shutdownSteps];
    let totalItems = 0;
    let checkedCount = 0;

    allSteps.forEach(st => {
      totalItems += st.checklist?.length || 0;
      checkedCount += (completedChecklistState[st.id]?.length || 0);
    });

    if (totalItems === 0) return 0;
    return Math.round((checkedCount / totalItems) * 100);
  };

  const progressPercent = calculateTotalProgress();

  return (
    <aside className="stepper-rail">
      <div className="stepper-header">
        <div className="progress-summary">
          <span className="progress-label">ความคืบหน้าของงาน (Checklist)</span>
          <span className="progress-percent">{progressPercent}%</span>
        </div>
        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
        </div>
      </div>

      <div className="stepper-sections">
        {/* Section 1: Standard Machine Startup */}
        <div className="step-group">
          <div className="group-title">
            <span className="group-badge standard">Standard</span>
            <span>1. ขั้นตอนเปิดเครื่องมาตรฐาน</span>
          </div>
          <div className="group-steps">
            {standardSteps.map((step) => {
              const active = step.id === activeStepId;
              const done = isStepDone(step);
              return (
                <button
                  key={step.id}
                  className={`step-nav-item ${active ? 'active' : ''} ${done ? 'done' : ''}`}
                  onClick={() => onSelectStep(step.id)}
                >
                  <div className="step-indicator">
                    {done ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="check-svg">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <span className="step-num">{step.stepNumber}</span>
                    )}
                  </div>
                  <div className="step-nav-text">
                    <span className="nav-title">{step.title}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 2: Part-Specific Steps */}
        <div className="step-group highlight-group">
          <div className="group-title">
            <span className="group-badge part">{currentPart.code}</span>
            <span>2. คู่มือเฉพาะชิ้นงาน ({currentPart.name.split(" ")[0]})</span>
          </div>
          <div className="group-steps">
            {partSteps.map((step) => {
              const active = step.id === activeStepId;
              const done = isStepDone(step);
              return (
                <button
                  key={step.id}
                  className={`step-nav-item ${active ? 'active' : ''} ${done ? 'done' : ''}`}
                  onClick={() => onSelectStep(step.id)}
                >
                  <div className="step-indicator">
                    {done ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="check-svg">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <span className="step-num">{step.stepNumber}</span>
                    )}
                  </div>
                  <div className="step-nav-text">
                    <span className="nav-title">{step.title}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 3: Standard Machine Shutdown */}
        <div className="step-group">
          <div className="group-title">
            <span className="group-badge shutdown">Standard</span>
            <span>3. ขั้นตอนปิดเครื่อง & ส่งกะ</span>
          </div>
          <div className="group-steps">
            {shutdownSteps.map((step) => {
              const active = step.id === activeStepId;
              const done = isStepDone(step);
              return (
                <button
                  key={step.id}
                  className={`step-nav-item ${active ? 'active' : ''} ${done ? 'done' : ''}`}
                  onClick={() => onSelectStep(step.id)}
                >
                  <div className="step-indicator">
                    {done ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="check-svg">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <span className="step-num">{step.stepNumber}</span>
                    )}
                  </div>
                  <div className="step-nav-text">
                    <span className="nav-title">{step.title}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
}
