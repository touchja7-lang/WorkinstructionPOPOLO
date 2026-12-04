import React, { useState, useMemo } from "react";

export default function PartSelection({
  parts,
  selectedPartId,
  onSelectPart,
  onViewDetail,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("ALL");

  // Material category list with counts
  const materialList = useMemo(() => {
    const counts = { ALL: parts.length };
    parts.forEach((p) => {
      counts[p.material] = (counts[p.material] || 0) + 1;
    });
    return [
      { id: "ALL", label: "ทั้งหมด", count: counts.ALL },
      { id: "ABS", label: "ABS", count: counts.ABS || 0 },
      { id: "PC", label: "PC", count: counts.PC || 0 },
      { id: "TPE", label: "TPE", count: counts.TPE || 0 },
      { id: "TPU", label: "TPU", count: counts.TPU || 0 }
    ];
  }, [parts]);

  // Filtered parts based on search & material
  const filteredParts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return parts.filter((part) => {
      const matchMaterial = selectedMaterial === "ALL" || part.material === selectedMaterial;
      if (!matchMaterial) return false;

      if (!q) return true;
      return (
        part.name.toLowerCase().includes(q) ||
        part.code.toLowerCase().includes(q) ||
        part.material.toLowerCase().includes(q) ||
        part.moldCode.toLowerCase().includes(q) ||
        part.moldFile.toLowerCase().includes(q) ||
        part.description.toLowerCase().includes(q)
      );
    });
  }, [parts, searchQuery, selectedMaterial]);

  const activePart = parts.find((p) => p.id === selectedPartId);

  return (
    <div className="part-selection-layout">
      {/* Top Banner / Navigation context */}
      <div className="part-selection-header">
        <div className="part-header-info">
          <div className="part-tag-row">
            <span className="clean-step-tag">ขั้นตอนที่ 2 ของระบบ</span>
            <span className="clean-location-tag">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="loc-svg">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
              ระบบสเปกแม่พิมพ์ & ชิ้นงาน
            </span>
          </div>
          <h1 className="part-main-title">เลือกชิ้นงานในการฉีด <span className="title-en-sub">(Part Selection)</span></h1>
          <p className="part-main-desc">
            เลือกชิ้นงานที่ต้องการผลิตเพื่อตรวจสอบรหัสแม่พิมพ์และชื่อไฟล์บนหน้าจอเครื่อง FANUC ROBOSHOT
          </p>
        </div>

        {activePart && (
          <div className="active-part-card-mini">
            <span className="mini-card-label">ชิ้นงานที่เลือกปัจจุบัน</span>
            <div className="mini-card-row">
              <span className="mini-part-name">{activePart.name}</span>
              <span className={`material-pill ${activePart.material.toLowerCase()}`}>
                {activePart.material}
              </span>
            </div>
            <span className="mini-card-file">ไฟล์: {activePart.moldFile}</span>
          </div>
        )}
      </div>

      {/* Search and Material Filter Controls */}
      <div className="filter-controls-row">
        <div className="search-input-wrapper">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="search-icon">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            className="search-field"
            placeholder="ค้นหาชื่อชิ้นงาน, รหัส Part, รหัส Mold, หรือ Mold File..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear-btn" onClick={() => setSearchQuery("")} title="ล้างการค้นหา">
              ✕
            </button>
          )}
        </div>

        <div className="material-filter-chips">
          {materialList.map((m) => (
            <button
              key={m.id}
              className={`chip-btn ${selectedMaterial === m.id ? "active" : ""}`}
              onClick={() => setSelectedMaterial(m.id)}
            >
              <span>{m.label}</span>
              <span className="chip-count">{m.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Parts Grid */}
      {filteredParts.length === 0 ? (
        <div className="empty-search-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="empty-svg">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
            <line x1="8" y1="11" x2="14" y2="11" />
          </svg>
          <h3>ไม่พบชิ้นงานที่ตรงกับการค้นหา</h3>
          <p>ลองค้นหาด้วยคำอื่น หรือกดเลือกดู "ทั้งหมด" เพื่อดูชิ้นงานทั้ง 11 รายการ</p>
          <button className="clean-btn secondary" onClick={() => { setSearchQuery(""); setSelectedMaterial("ALL"); }}>
            ล้างตัวกรองทั้งหมด
          </button>
        </div>
      ) : (
        <div className="parts-grid">
          {filteredParts.map((part) => {
            const isSelected = selectedPartId === part.id;
            return (
              <div
                key={part.id}
                className={`part-card ${isSelected ? "selected" : ""}`}
                onClick={() => onViewDetail(part)}
              >
                <div className="part-card-header">
                  <div className="part-title-group">
                    <h2 className="part-card-title">{part.name}</h2>
                    <span className="part-code-tag">Code: {part.code}</span>
                  </div>
                  <span className={`material-pill ${part.material.toLowerCase()}`}>
                    {part.material}
                  </span>
                </div>

                <div className="part-specs-grid">
                  <div className="spec-box">
                    <span className="spec-label">รหัสแม่พิมพ์ (Mold)</span>
                    <span className="spec-val">{part.moldCode}</span>
                  </div>
                  <div className="spec-box">
                    <span className="spec-label">ชื่อไฟล์บนจอ (Mold File)</span>
                    <span className="spec-val mono-font">{part.moldFile}</span>
                  </div>
                </div>

                <p className="part-card-desc">{part.description}</p>

                <div className="part-card-footer">
                  <button
                    className={`select-part-btn ${isSelected ? "active" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPart(part.id);
                      onViewDetail(part);
                    }}
                  >
                    {isSelected ? (
                      <>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="btn-check-svg">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>เลือกชิ้นงานนี้อยู่</span>
                      </>
                    ) : (
                      <>
                        <span>เลือกผลิตชิ้นงานนี้</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-arrow-svg">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
