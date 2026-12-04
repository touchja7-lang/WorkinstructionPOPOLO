import React from "react";

const PHOTO_DIAGRAMS = {
  breaker: {
    header: "ภาพถ่ายตู้ไฟจริงประจำเครื่อง (Main Power Breaker)",
    src: "/images/breaker.jpg",
    alt: "ตู้เบรกเกอร์หลัก",
    pins: [
      {
        id: "pin-light",
        num: 1,
        color: "red",
        top: "59.5%",
        left: "49.3%",
        direction: "left",
        title: "ไฟสถานะดวงเดียว",
        desc: "สังเกตให้ติดสว่างเป็นสีแดง"
      },
      {
        id: "pin-switch",
        num: 2,
        color: "green",
        top: "71.5%",
        left: "49.3%",
        direction: "right",
        title: "สวิตช์เบรกเกอร์",
        desc: "สับขึ้นตำแหน่ง [ ON ]"
      }
    ]
  },
  switch: {
    header: "สวิตช์โรตารี่ข้างตู้เครื่องฉีด (Side Rotary Switch 200V/220V)",
    src: "/images/switch.jpg",
    alt: "สวิตช์ข้างตู้เครื่องฉีด",
    pins: [
      {
        id: "pin-switch",
        num: 1,
        color: "green",
        top: "36%",
        left: "46%",
        direction: "right",
        title: "สวิตช์โรตารี่ (Rotary Switch)",
        desc: "บิดหมุนตามเข็มนาฬิกาไปยังตำแหน่ง [ ON | ]"
      },
      {
        id: "pin-voltage",
        num: 2,
        color: "amber",
        top: "17%",
        left: "46%",
        direction: "right",
        title: "ป้ายแรงดันไฟประจำเครื่อง",
        desc: "ระบบไฟโรงงาน 200V / 220V"
      },
      {
        id: "pin-warning",
        num: 3,
        color: "red",
        top: "70%",
        left: "24%",
        direction: "right",
        title: "ป้ายเตือนความปลอดภัย",
        desc: "ไฟฟ้าแรงสูง ห้ามเปิดฝาตู้ขณะมีไฟ"
      }
    ]
  },
  power: {
    header: "แผงควบคุมหลัก : ปุ่มเปิดระบบ POWER (Main Power Keypad)",
    src: "/images/power.jpg",
    alt: "แผงปุ่ม Power หน้าเครื่องฉีด",
    pins: [
      {
        id: "pin-power-on",
        num: 1,
        color: "green",
        top: "42%",
        left: "65.5%",
        direction: "left",
        title: "ปุ่มเปิดระบบ [ | ] (Power ON)",
        desc: "เปิดฝาใสขึ้นแล้วกด ไฟสีขาวจะติดสว่าง"
      },
      {
        id: "pin-power-off",
        num: 2,
        color: "red",
        top: "42%",
        left: "37.5%",
        direction: "left",
        title: "ปุ่มปิดระบบ [ O ] (Power OFF)",
        desc: "ปุ่มสีดำซ้าย ปิดฝาครอบไว้เสมอ"
      },
      {
        id: "pin-cover",
        num: 3,
        color: "amber",
        top: "24%",
        left: "51.5%",
        direction: "top",
        title: "ฝาครอบนิรภัยสปริงใส",
        desc: "ป้องกันการเผลอกดโดนปุ่ม"
      }
    ]
  },
  tempMenu: {
    header: "หน้าจอสัมผัส : เลือกเมนูอุณหภูมิ (FANUC ROBOSHOT α-S15iA)",
    src: "/images/temp-menu.jpg",
    alt: "หน้าจอหลักเลือกเมนู TEMPERATURE",
    pins: [
      {
        id: "pin-temp-btn",
        num: 1,
        color: "green",
        top: "61%",
        left: "50%",
        direction: "top",
        title: "แตะปุ่ม [ TEMPERATURE ]",
        desc: "ปุ่มในแถว INJECT EXTRUDER (กรอบสีฟ้า)"
      },
      {
        id: "pin-mold-info",
        num: 2,
        color: "amber",
        top: "22%",
        left: "24%",
        direction: "bottom",
        title: "ตรวจสอบชื่อ MOLD FILE",
        desc: "FANUC ROBOSHOT α-S15iA"
      }
    ]
  },
  tempControl: {
    header: "หน้าจอคุมความร้อน : สลับ TEMP CONTROL เป็น ON",
    src: "/images/temp-control.jpg",
    alt: "หน้าต่างป๊อปอัป TEMP CONTROL ON",
    pins: [
      {
        id: "pin-popup-on",
        num: 1,
        color: "green",
        top: "50%",
        left: "74%",
        direction: "top",
        title: "แตะปุ่ม [ ON ]",
        desc: "ยืนยันเปิดระบบควบคุมความร้อน"
      },
      {
        id: "pin-temp-status",
        num: 2,
        color: "amber",
        top: "45%",
        left: "28%",
        direction: "top",
        title: "แถบ TEMP CONTROL",
        desc: "สถานะจะแสดงเป็น ON"
      },
      {
        id: "pin-heater-zones",
        num: 3,
        color: "amber",
        top: "88%",
        left: "68%",
        direction: "top",
        title: "โซนฮีตเตอร์กระบอกฉีด",
        desc: "โซน M1-M4, N, B1-B2 เริ่มทำความร้อน"
      }
    ]
  },
  chiller: {
    header: "เครื่องชิลเลอร์น้ำหล่อเย็น (ORION Chiller RKS402J-MV / MT-10)",
    src: "/images/chiller.jpg",
    alt: "เครื่องชิลเลอร์ ORION",
    pins: [
      {
        id: "pin-chiller-run",
        num: 1,
        color: "green",
        top: "51%",
        left: "28%",
        direction: "top",
        title: "ปุ่มกด [ RUN / STOP ]",
        desc: "กดปุ่มเปิดเดินเครื่อง ไฟสีเขียว RUN ติด"
      },
      {
        id: "pin-water-gauge",
        num: 2,
        color: "amber",
        top: "60%",
        left: "65%",
        direction: "left",
        title: "หลอดวัดระดับน้ำ",
        desc: "ตรวจระดับน้ำให้อยู่ระหว่าง E ถึง F"
      },
      {
        id: "pin-chiller-cap",
        num: 3,
        color: "amber",
        top: "41.5%",
        left: "64.5%",
        direction: "top",
        title: "ฝาเติมน้ำหล่อเย็น",
        desc: "ฝาเกลียวสีน้ำเงิน (เติมเมื่อน้ำพร่อง)"
      }
    ]
  }
};

function PhotoDiagram({ config }) {
  return (
    <div className="diagram-container real-photo-container">
      <div className="diagram-header-tag">
        <div className="diagram-header-title-wrap">
          <span className="diagram-dot" aria-hidden="true"></span>
          <span className="diagram-header-title">{config.header}</span>
        </div>
        <span className="photo-badge">ภาพถ่ายหน้างานจริง</span>
      </div>

      <div className="real-image-wrapper">
        <img
          src={`${import.meta.env.BASE_URL}${config.src.replace(/^\//, "")}`}
          alt={config.alt}
          className="real-photo"
        />

        {config.pins.map((pin) => (
          <div
            key={pin.id}
            className={`hotspot-pin ${pin.id}`}
            style={{ top: pin.top, left: pin.left }}
          >
            <span className={`pulse-ring ${pin.color}`} aria-hidden="true"></span>
            <span className={`pin-dot ${pin.color}`}>
              <span className="pin-num-label">{pin.num}</span>
            </span>
            <div className={`hotspot-callout ${pin.direction}`}>
              <span className="callout-title">{pin.num}. {pin.title}</span>
              <span className="callout-desc">{pin.desc}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Compact numbered legend for mobile screens (< 640px) */}
      <div className="hotspot-legend" aria-label="คำอธิบายจุดบนภาพ">
        {config.pins.map((pin) => (
          <div key={pin.id} className="legend-row">
            <span className={`legend-pin-badge ${pin.color}`}>{pin.num}</span>
            <div className="legend-text">
              <span className="legend-title">{pin.title}</span>
              <span className="legend-desc">{pin.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MachineDiagram({ type }) {
  if (PHOTO_DIAGRAMS[type]) {
    return <PhotoDiagram config={PHOTO_DIAGRAMS[type]} />;
  }

  if (type === "wait35c") {
    return (
      <div className="diagram-container">
        <div className="diagram-header-tag">
          <div className="diagram-header-title-wrap">
            <span className="diagram-dot" aria-hidden="true"></span>
            <span className="diagram-header-title">
              สถานะระบบ : กำลังวอร์มอุณหภูมิแตะ 35°C (เพียงเฝ้ารอ ไม่ต้องกดปุ่ม)
            </span>
          </div>
        </div>

        <svg viewBox="0 0 360 190" className="modern-schematic" role="img" aria-label="เกจแสดงอุณหภูมิวอร์มเครื่องถึง 35 องศาเซลเซียส">
          <defs>
            <pattern id="dotGrid6" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#e5e7eb" />
            </pattern>
          </defs>
          <rect width="360" height="190" fill="url(#dotGrid6)" rx="8" />

          <g transform="translate(180, 95)">
            <circle cx="0" cy="0" r="74" fill="#ffffff" stroke="#e5e7eb" strokeWidth="2" />
            <circle cx="0" cy="0" r="65" fill="#fafbfc" />

            {/* Arc segments */}
            <path d="M -52 24 A 57 57 0 0 1 -29 -49" fill="none" stroke="#e5e7eb" strokeWidth="6" />
            <path d="M -29 -49 A 57 57 0 0 1 39 -41" fill="none" stroke="#10b981" strokeWidth="6" />
            <path d="M 39 -41 A 57 57 0 0 1 55 15" fill="none" stroke="#fecaca" strokeWidth="6" />

            {/* Ticks */}
            <text x="-45" y="10" fontSize="11" fill="#4b5563">20°</text>
            <text x="-14" y="-33" fontSize="13" fontWeight="700" fill="#065f46">35°C</text>
            <text x="29" y="-18" fontSize="11" fill="#4b5563">50°</text>

            {/* Needle */}
            <line x1="0" y1="0" x2="-8" y2="-49" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
            <circle cx="0" cy="0" r="4.5" fill="#111827" />

            <text x="0" y="29" textAnchor="middle" fontSize="10" fontWeight="600" fill="#4b5563">WARMING TEMP</text>
            <text x="0" y="45" textAnchor="middle" fontSize="11" fontWeight="600" fill="#065f46">เป้าหมาย 35°C</text>
          </g>
        </svg>

        <div className="wait-status-strip">
          <div className="wait-status-pill">
            <span className="wait-status-title">ไม่ต้องกดปุ่มใดๆ</span>
            <span className="wait-status-desc">ระบบกำลังวอร์มอุณหภูมิ</span>
          </div>
          <div className="wait-status-pill ready">
            <span className="wait-status-title">เมื่อแตะถึง 35°C</span>
            <span className="wait-status-desc">เดินไปเปิด Chiller ต่อไป</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
