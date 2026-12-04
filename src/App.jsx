import React, { useState } from "react";
import StartupStepper from "./components/StartupStepper";
import StartupContent from "./components/StartupContent";
import PartSelection from "./components/PartSelection";
import PartDetail from "./components/PartDetail";
import EmergencyModal from "./components/EmergencyModal";
import { startupSteps } from "./data/startupSteps";
import { partsCatalog } from "./data/partsCatalog";
import "./App.css";

export default function App() {
  const [activeMode, setActiveMode] = useState("startup"); // "startup" | "parts" | "partDetail"
  const [selectedPartId, setSelectedPartId] = useState("p010-p011");
  const [detailPart, setDetailPart] = useState(null);
  const [activeStepId, setActiveStepId] = useState(startupSteps[0].id);
  const [completedChecklistState, setCompletedChecklistState] = useState({});
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);

  // Active step info
  const currentStep = startupSteps.find(s => s.id === activeStepId) || startupSteps[0];
  const currentIndex = startupSteps.findIndex(s => s.id === currentStep.id);
  const selectedPart = partsCatalog.find(p => p.id === selectedPartId);

  // Toggle checklist item
  const handleToggleCheckItem = (idx) => {
    setCompletedChecklistState((prev) => {
      const currentList = prev[currentStep.id] || [];
      const updated = currentList.includes(idx)
        ? currentList.filter(i => i !== idx)
        : [...currentList, idx];
      return { ...prev, [currentStep.id]: updated };
    });
  };

  // Switch to next / prev step
  const handlePrevStep = () => {
    if (currentIndex > 0) {
      setActiveStepId(startupSteps[currentIndex - 1].id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleNextStep = () => {
    const currentList = completedChecklistState[currentStep.id] || [];
    const isCurrentComplete = currentStep.checklist && currentList.length === currentStep.checklist.length;
    if (!isCurrentComplete) return;

    if (currentIndex < startupSteps.length - 1) {
      setActiveStepId(startupSteps[currentIndex + 1].id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Check if all 7 steps have their checklists 100% completed
  const allStartupDone = startupSteps.every(s => {
    const checked = completedChecklistState[s.id] || [];
    return s.checklist && checked.length === s.checklist.length;
  });

  return (
    <div className="app-shell">
      {/* Top Header Bar */}
      <header className="app-header">
        <div className="header-left">
          <div className="brand-badge">
            <svg className="brand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <div className="brand-titles">
              <span className="app-title">Injection Molding WI</span>
              <span className="app-subtitle">คู่มือเปิดเครื่องฉีดพลาสติก & สเปกชิ้นงาน</span>
            </div>
          </div>

          <div className="machine-pill">
            <span className="status-dot online"></span>
            <span className="machine-name machine-name-full">FANUC ROBOSHOT α-S15iA</span>
            <span className="machine-name machine-name-short">α-S15iA</span>
          </div>
        </div>

        {/* Navigation Tabs between Startup and Part Selection */}
        <nav className="header-center-info header-nav-tabs" aria-label="System Mode">
          <button
            className={`header-tab-btn ${activeMode === "startup" ? "active" : ""}`}
            onClick={() => setActiveMode("startup")}
          >
            <span className="tab-number">1</span>
            <span className="tab-title-text">เปิดเครื่อง</span>
            {allStartupDone ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="tab-done-icon">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <span className="tab-badge-sub">
                <span className="badge-text-full">7 ขั้นตอน</span>
                <span className="badge-text-short">7 ขั้น</span>
              </span>
            )}
          </button>

          <button
            className={`header-tab-btn ${activeMode === "parts" || activeMode === "partDetail" ? "active" : ""}`}
            onClick={() => setActiveMode("parts")}
          >
            <span className="tab-number">2</span>
            <span className="tab-title-text">
              <span>เลือกชิ้นงาน</span>
              <span className="tab-title-extra"> (Part)</span>
            </span>
            {selectedPart && (
              <span className="tab-selected-pill">{selectedPart.name}</span>
            )}
          </button>
        </nav>

        <div className="header-right">
          <button className="emergency-btn" onClick={() => setIsEmergencyModalOpen(true)} title="เปิดคู่มือความปลอดภัยฉุกเฉิน">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="alert-icon">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <span>ความปลอดภัยฉุกเฉิน</span>
          </button>
        </div>
      </header>

      {/* Main Layout Body */}
      <div className="app-body">
        {activeMode === "startup" ? (
          <>
            <StartupStepper
              steps={startupSteps}
              activeStepId={currentStep.id}
              completedChecklistState={completedChecklistState}
              onSelectStep={(stepId) => setActiveStepId(stepId)}
            />

            <StartupContent
              step={currentStep}
              completedChecklist={completedChecklistState[currentStep.id] || []}
              onToggleCheckItem={handleToggleCheckItem}
              onPrevStep={handlePrevStep}
              onNextStep={handleNextStep}
              onGoToParts={() => {
                setActiveMode("parts");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              isFirstStep={currentIndex === 0}
              isLastStep={currentIndex === startupSteps.length - 1}
              allStartupDone={allStartupDone}
            />
          </>
        ) : activeMode === "partDetail" && detailPart ? (
          <PartDetail
            part={detailPart}
            isSelected={selectedPartId === detailPart.id}
            onBack={() => {
              setActiveMode("parts");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onConfirm={() => {
              setSelectedPartId(detailPart.id);
              setActiveMode("parts");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        ) : (
          <PartSelection
            parts={partsCatalog}
            selectedPartId={selectedPartId}
            onSelectPart={(id) => setSelectedPartId(id)}
            onViewDetail={(part) => {
              setDetailPart(part);
              setActiveMode("partDetail");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onBackToStartup={() => {
              setActiveMode("startup");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}
      </div>

      {/* Emergency Protocol Modal */}
      <EmergencyModal
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
      />
    </div>
  );
}
