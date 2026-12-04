import React from "react";

export default function Header({ 
  currentPart, 
  onOpenPartModal, 
  onOpenEmergencyModal,
  activeStepCategory,
  onSelectCategory
}) {
  return (
    <header className="app-header">
      <div className="header-left">
        <div className="brand-badge">
          <svg className="brand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M6 12h4m4 0h4M10 8v8m4-8v8" />
          </svg>
          <div className="brand-titles">
            <span className="app-title">Injection Molding WI</span>
            <span className="app-subtitle">คู่มือปฏิบัติงานเครื่องฉีดพลาสติก (ภาษาคน)</span>
          </div>
        </div>

        <div className="machine-pill">
          <span className="status-dot online"></span>
          <span className="machine-name">FANUC ROBOSHOT α-S15iA</span>
        </div>
      </div>

      <div className="header-nav-tabs">
        <button 
          className={`nav-tab-btn ${activeStepCategory === 'startup' ? 'active' : ''}`}
          onClick={() => onSelectCategory('startup')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="tab-icon">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          <span>1. เปิดเครื่องมาตรฐาน</span>
        </button>

        <button 
          className={`nav-tab-btn ${activeStepCategory === 'part' ? 'active' : ''}`}
          onClick={() => onSelectCategory('part')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="tab-icon">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
          </svg>
          <span>2. ผลิตตามชิ้นงาน (WI)</span>
        </button>

        <button 
          className={`nav-tab-btn ${activeStepCategory === 'shutdown' ? 'active' : ''}`}
          onClick={() => onSelectCategory('shutdown')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="tab-icon">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
          </svg>
          <span>3. ดับเครื่อง & ส่งกะ</span>
        </button>
      </div>

      <div className="header-right">
        <button className="part-selector-btn" onClick={onOpenPartModal} title="คลิกเพื่อสลับชิ้นงาน">
          <div className="part-meta">
            <span className="part-tag">ชิ้นงานปัจจุบัน</span>
            <span className="part-code-name">{currentPart.code} : {currentPart.name}</span>
          </div>
          <span className="switch-pill">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="switch-icon">
              <path d="m16 3 4 4-4 4" />
              <path d="M20 7H4" />
              <path d="m8 21-4-4 4-4" />
              <path d="M4 17h16" />
            </svg>
            สลับชิ้นงาน
          </span>
        </button>

        <button className="emergency-btn" onClick={onOpenEmergencyModal} title="เปิดคู่มือความปลอดภัยฉุกเฉิน">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="alert-icon">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span>ความปลอดภัยฉุกเฉิน</span>
        </button>
      </div>
    </header>
  );
}
