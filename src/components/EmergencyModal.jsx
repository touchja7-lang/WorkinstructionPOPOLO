import React from "react";

export default function EmergencyModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop emergency" onClick={onClose}>
      <div className="modal-container emergency-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header emergency-header">
          <div className="emergency-title-group">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="modal-alert-icon">
              <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <div>
              <h2 className="modal-title">แนวทางปฏิบัติด้านความปลอดภัยและภาวะฉุกเฉิน (Emergency SOP)</h2>
              <p className="modal-subtitle">โปรโตคอลความปลอดภัยมาตรฐานสำหรับ Operator หน้าเครื่องฉีด</p>
            </div>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close Modal">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="emergency-body">
          <div className="emergency-rule-card danger">
            <h3 className="rule-heading">1. เมื่อเกิดเหตุฉุกเฉิน / ชิ้นงานติด / แม่พิมพ์ชน</h3>
            <p className="rule-text">
              <strong>กดปุ่ม Emergency Stop (E-Stop) ทันที:</strong> ปุ่มสีแดงขนาดใหญ่มี 2 จุด (แผงควบคุมหน้าเครื่อง และฝั่งประตูหลังเครื่อง) กดกระแทกลงไปให้จมล็อก เครื่องจะตัดระบบไฮดรอลิกและเซอร์โวใน 0.1 วินาที
            </p>
          </div>

          <div className="emergency-rule-card danger">
            <h3 className="rule-heading">2. กฎการปฐมพยาบาลเมื่อถูกพลาสติกเหลวลวก (Molten Plastic Burn)</h3>
            <p className="rule-text">
              <strong>ห้ามดึงก้อนพลาสติกออกจากผิวหนังเด็ดขาด!</strong> พลาสติกที่ติดจะดึงผิวหนังหลุดออกมาด้วย ให้เปิดน้ำสะอาดไหลผ่านแผลทันทีอย่างน้อย 15–20 นาทีเพื่อลดความร้อนของเนื้อพลาสติก แล้วรีบนำส่งห้องพยาบาล
            </p>
          </div>

          <div className="emergency-rule-card caution">
            <h3 className="rule-heading">3. การทำงานในเขตอันตราย (แม่พิมพ์ & กระบอกฉีด)</h3>
            <p className="rule-text">
              หากต้องการยื่นมือเข้าไปในช่องแม่พิมพ์เพื่อหยิบเศษงาน:
              <br />• ปรับโหมดเครื่องเป็น <strong>MANUAL</strong> เสมอ
              <br />• ตรวจดูว่าประตูนริภัยเปิดอยู่ (เซนเซอร์ตัดปั๊ม)
              <br />• หากต้องทำความสะอาดแม่พิมพ์เป็นเวลานาน ให้กดปุ่ม <strong>Motor OFF</strong> หรือกด <strong>E-Stop</strong>
            </p>
          </div>

          <div className="emergency-rule-card caution">
            <h3 className="rule-heading">4. กรณีได้กลิ่นไหม้ฉุน แสบตา หรือควันผิดปกติ</h3>
            <p className="rule-text">
              แสดงว่าพลาสติกในกระบอกฉีดเกิดการสลายตัว (Thermal Degradation โดยเฉพาะ POM / PVC):
              <br />• เปิดพัดลมดูดอากาศเหนือหัวฉีดทันที
              <br />• ปิดสวิตช์ Heater
              <br />• ถอยหัวฉีดออกจากแม่พิมพ์ และเดินออกไปยังจุดที่อากาศถ่ายเทสะดวก
            </p>
          </div>
        </div>

        <div className="modal-footer">
          <button className="confirm-btn" onClick={onClose}>
            รับทราบและเข้าใจแนวทางความปลอดภัย
          </button>
        </div>
      </div>
    </div>
  );
}
