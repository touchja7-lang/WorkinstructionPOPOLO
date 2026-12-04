import React from "react";

export default function PartModal({
  isOpen,
  partsCatalog,
  currentPart,
  onSelectPart,
  onClose
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 className="modal-title">เลือกชิ้นงานการผลิต (Part & Mold Selector)</h2>
            <p className="modal-subtitle">เลือกชิ้นงานเพื่อโหลดสูตรพารามิเตอร์และคู่มือขั้นตอนเฉพาะตัว</p>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close Modal">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="parts-grid">
          {partsCatalog.map((part) => {
            const isSelected = part.id === currentPart.id;
            return (
              <div
                key={part.id}
                className={`part-card ${isSelected ? 'selected' : ''}`}
                onClick={() => {
                  onSelectPart(part);
                  onClose();
                }}
              >
                <div className="part-card-top">
                  <span className="part-card-code">{part.code}</span>
                  {isSelected && <span className="active-tag">กำลังใช้งาน</span>}
                </div>

                <h3 className="part-card-name">{part.name}</h3>
                <p className="part-card-desc">{part.description}</p>

                <div className="part-card-specs">
                  <div className="spec-row">
                    <span className="spec-name">ชนิดเม็ด:</span>
                    <span className="spec-val">{part.material}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-name">แม่พิมพ์:</span>
                    <span className="spec-val">{part.moldCode}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-name">แรงหนีบ / น้ำหนัก:</span>
                    <span className="spec-val">{part.clampingForce} / {part.shotWeight}</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-name">รอบเวลา (Cycle):</span>
                    <span className="spec-val highlight">{part.cycleTime}</span>
                  </div>
                </div>

                <button className={`select-action-btn ${isSelected ? 'selected-btn' : ''}`}>
                  {isSelected ? "ชิ้นงานปัจจุบัน" : "เลือกชิ้นงานนี้"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
