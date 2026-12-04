import React, { useRef, useEffect } from "react";

export default function StartupStepper({
  steps,
  activeStepId,
  completedChecklistState,
  onSelectStep
}) {
  const activeRef = useRef(null);

  useEffect(() => {
    if (activeRef.current) {
      activeRef.current.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest"
      });
    }
  }, [activeStepId]);

  const isStepDone = (step) => {
    const checked = completedChecklistState[step.id] || [];
    return step.checklist && checked.length === step.checklist.length;
  };

  const canAccessStep = (targetIdx) => {
    for (let i = 0; i < targetIdx; i++) {
      if (!isStepDone(steps[i])) {
        return false;
      }
    }
    return true;
  };

  const totalChecklistItems = steps.reduce((sum, s) => sum + (s.checklist?.length || 0), 0);
  const totalChecked = steps.reduce((sum, s) => sum + ((completedChecklistState[s.id] || []).length), 0);
  const progressPercent = totalChecklistItems === 0 ? 0 : Math.round((totalChecked / totalChecklistItems) * 100);

  return (
    <nav className="horizontal-stepper-container" aria-label="Startup Steps">
      <div className="stepper-inner-row">
        {steps.map((step, idx) => {
          const active = step.id === activeStepId;
          const done = isStepDone(step);
          const accessible = canAccessStep(idx);
          return (
            <React.Fragment key={step.id}>
              <button
                ref={active ? activeRef : null}
                className={`step-pill ${active ? 'active' : ''} ${done ? 'done' : ''}`}
                onClick={() => {
                  if (accessible) onSelectStep(step.id);
                }}
                disabled={!accessible}
                title={!accessible ? "ต้องทำขั้นตอนก่อนหน้าให้ครบก่อน" : step.shortTitle}
              >
                <span className="step-circle">
                  {done ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="check-icon">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    step.stepNumber
                  )}
                </span>
                <span className="step-label-text">{step.shortTitle}</span>
              </button>

              {idx < steps.length - 1 && (
                <div className={`step-connector ${done ? 'done' : ''}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div className="stepper-progress-track">
        <div className="stepper-progress-fill" style={{ width: `${progressPercent}%` }}></div>
      </div>
    </nav>
  );
}
