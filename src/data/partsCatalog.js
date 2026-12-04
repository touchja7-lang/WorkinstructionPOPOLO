function createWISteps({ materialDesc, moldCode, moldFile, injectionMode }) {
  return [
    {
      title: "เบิกและอบเม็ดพลาสติก (Withdrawal & Drying)",
      desc: materialDesc,
      tag: "prepare",
      subSteps: null,
      alert: {
        type: "caution",
        text: "วัสดุต้องผ่านการ Withdrawal & Drying ก่อนฉีด เพื่อป้องกันความชื้นทำให้ชิ้นงานเกิดฟองอากาศ (Void)"
      }
    },
    {
      title: "เปลี่ยนแม่พิมพ์ (Change Mold)",
      desc: `ถอดแม่พิมพ์เดิมออกและติดตั้งแม่พิมพ์รหัส ${moldCode} เข้ากับเครื่อง FANUC ROBOSHOT α-S15iA`,
      tag: "mold",
      subSteps: null,
      alert: null
    },
    {
      title: "เปลี่ยนไฟล์แม่พิมพ์บนเครื่อง FANUC",
      desc: `เข้าเมนู MOLD FILE แล้วเลือกไฟล์ ${moldFile}`,
      tag: "setup",
      subSteps: null,
      alert: null
    },
    {
      title: "เข้าเมนู Temperature",
      desc: "กดปุ่ม INJECT EXTRUDER → เลือก TEMPERATURE บนหน้าจอ FANUC ROBOSHOT",
      tag: "temp",
      subSteps: null,
      alert: null
    },
    {
      title: "เปิด Temp Control จาก OFF → ON",
      desc: "แตะปุ่ม TEMP CONTROL บนหน้าจอ แล้วเลือก ON ในหน้าต่างยืนยัน",
      tag: "temp",
      subSteps: null,
      alert: null
    },
    {
      title: "รอให้อุณหภูมิถึงเป้าหมาย (≥ 35°C)",
      desc: "สังเกตค่าอุณหภูมิในแต่ละ Zone บนหน้าจอ รอจนครบก่อนไปขั้นตอนถัดไป",
      tag: "wait",
      subSteps: null,
      alert: {
        type: "caution",
        text: "ห้ามฉีดก่อนอุณหภูมิครบ 35°C อาจทำให้พลาสติกไม่หลอมสมบูรณ์และเครื่องเสียหาย"
      }
    },
    {
      title: "เปิด Chiller (ORION MT-10)",
      desc: "ตรวจระดับน้ำในถัง Chiller ก่อน จากนั้นกดปุ่ม RUN บนเครื่อง ORION RKS402J-MV (MT-10)",
      tag: "setup",
      subSteps: null,
      alert: null
    },
    {
      title: "รอ 15 นาที",
      desc: "นับเวลา 15 นาทีจากหน้าจอเครื่อง รอให้ระบบอุณหภูมิและ Chiller เสถียรก่อนดำเนินการต่อ",
      tag: "wait",
      subSteps: null,
      alert: null
    },
    {
      title: "Purge (ไล่พลาสติกเก่าออก)",
      desc: "สลับโหมดเป็น Manual → กดปุ่ม Purge บนหน้าจอ → กดปุ่ม Start บนแผงควบคุมฮาร์ดแวร์",
      tag: "purge",
      subSteps: null,
      alert: {
        type: "caution",
        text: "ระวังพลาสติกร้อนที่พ่นออกจาก Nozzle — สวมถุงมือทนร้อนและแว่นนิรภัยตลอดขั้นตอน"
      }
    },
    {
      title: "ตั้งค่า Count (Auto Purge)",
      desc: "เข้าเมนู Auto Purge → ตั้งค่า Count ตามจำนวนที่กำหนดในใบสั่งผลิต",
      tag: "setup",
      subSteps: null,
      alert: null
    },
    {
      title: "Set Mold (ตั้งค่าแม่พิมพ์อัตโนมัติ)",
      desc: "กด Set Mold → กด Auto Die Height → กด Start เพื่อให้เครื่องวัดและปรับความสูงแม่พิมพ์อัตโนมัติ",
      tag: "mold",
      subSteps: null,
      alert: null
    },
    {
      title: "ตรวจสอบ Clamp POS",
      desc: "อ่านค่า Clamp POS บนหน้าจอ — ต้องอยู่ในช่วง 15.00 – 20.00 เท่านั้น",
      tag: "check",
      subSteps: null,
      alert: {
        type: "caution",
        text: "ถ้า Clamp POS อยู่นอกช่วง 15.00 – 20.00 ให้หยุดทันทีและแจ้ง Supervisor ก่อนดำเนินการต่อ"
      }
    },
    {
      title: "Charge Shot (เติมพลาสติกเข้ากระบอก)",
      desc: "เข้าเมนู Inject Extruder เพื่อดูค่า Shot Size และเตรียม Charge Shot ตามขั้นตอนนี้ตามลำดับ:",
      tag: "charge",
      subSteps: [
        "เข้าเมนู Inject Extruder → ดูค่า Shot Size (กรอบแรก)",
        "กด Suck back ให้ Clamp POS ไม่เกินค่ากรอบแรกของ Shot Size",
        "กด Screw ROT. จนพลาสติกไหลออกจาก Nozzle",
        "เมื่อพลาสติกไหลออกแล้ว กด Suck back ให้ถึงหรือเกินค่ากรอบแรก",
        "⚠ ถ้า Clamp POS เกินผลรวมทั้งสองกรอบ: ให้กดปุ่ม Injection (อยู่ข้างปุ่ม Suck back) เพื่อถอยกลับให้ได้ตามค่า Shot Size"
      ],
      alert: {
        type: "caution",
        text: "ระวังพลาสติกร้อนที่ Nozzle — สวมถุงมือทนร้อนตลอดขั้นตอนนี้"
      }
    },
    {
      title: "Sled Forward (เลื่อน Hopper เข้าหา Mold)",
      desc: "เลื่อน Sled ไปข้างหน้าจนกระทั่ง Nozzle สัมผัสกับ Mold Sprue พอดี",
      tag: "setup",
      subSteps: null,
      alert: null
    },
    {
      title: `เลือกโหมด ${injectionMode} และเริ่มผลิต`,
      desc: `กดปุ่ม ${injectionMode} บนแผงควบคุมหน้าเครื่อง → กดปุ่ม Start เพื่อเริ่มรอบการฉีด`,
      tag: "produce",
      subSteps: null,
      alert: null
    }
  ];
}

export const partsCatalog = [
  {
    id: "p001",
    name: "Barrel",
    code: "P001",
    material: "PC",
    moldCode: "MD-01",
    moldFile: "BARREL PQ",
    description: "ชิ้นงานกระบอกฉีดพลาสติกใส Polycarbonate (PC)",
    injectionMode: "Semi-Auto",
    steps: createWISteps({
      materialDesc: "วัสดุ PC ต้องผ่านการ Withdrawal & Drying ก่อนฉีด",
      moldCode: "MD-01",
      moldFile: "BARREL PQ",
      injectionMode: "Semi-Auto"
    })
  },
  {
    id: "p002",
    name: "Barrel/Coupling",
    code: "P002",
    material: "TPE",
    moldCode: "MD-02",
    moldFile: "COUPLING160524PQ",
    description: "ชิ้นงานข้อต่อยางยืดหยุ่น Thermoplastic Elastomer (TPE)",
    injectionMode: "Semi-Auto",
    steps: createWISteps({
      materialDesc: "เบิกเม็ดพลาสติก TPE ตามจำนวนที่กำหนด แล้วนำเข้าเครื่องอบ ตรวจสอบความชื้นก่อนฉีดทุกครั้ง",
      moldCode: "MD-02",
      moldFile: "COUPLING160524PQ",
      injectionMode: "Semi-Auto"
    })
  },
  {
    id: "p009",
    name: "Catheter",
    code: "P009",
    material: "PC",
    moldCode: "MD-12",
    moldFile: "CATHETER 130126",
    description: "ชิ้นงานท่อสายสวนความแม่นยำสูง Polycarbonate (PC)",
    injectionMode: "Semi-Auto",
    steps: createWISteps({
      materialDesc: "วัสดุ PC และเม็ดสี Masterbatch ต้องผ่านการ Withdrawal & Drying ก่อนฉีด (ไม่ต้องอบผงสี)",
      moldCode: "MD-12",
      moldFile: "CATHETER 130126",
      injectionMode: "Semi-Auto"
    })
  },
  {
    id: "p004",
    name: "Beads",
    code: "P004",
    material: "PC",
    moldCode: "MD-04",
    moldFile: "BEAD030823",
    description: "ชิ้นงานเม็ดลูกปัดนำทาง Polycarbonate (PC)",
    injectionMode: "Semi-Auto",
    phases: [
      {
        id: "prep",
        title: "1. เตรียมวัสดุ & แม่พิมพ์",
        subtitle: "สเต็ป 1 – 3",
        icon: "box",
        stepIndices: [0, 1, 2]
      },
      {
        id: "thermal",
        title: "2. ระบบความร้อน & Chiller",
        subtitle: "สเต็ป 4 – 8",
        icon: "temp",
        stepIndices: [3, 4, 5, 6, 7]
      },
      {
        id: "setup",
        title: "3. ไล่พลาสติก & ตั้งค่าเครื่อง",
        subtitle: "สเต็ป 9 – 15",
        icon: "settings",
        stepIndices: [8, 9, 10, 11, 12, 13, 14]
      },
      {
        id: "inject",
        title: "4. Charge Shot & เริ่มการฉีด",
        subtitle: "สเต็ป 16 – 18",
        icon: "play",
        stepIndices: [15, 16, 17]
      }
    ],
    steps: [
      {
        title: "เบิกและอบเม็ดพลาสติก (Withdrawal & Drying)",
        desc: "วัสดุ PC ต้องผ่านการ Withdrawal & Drying ก่อนฉีด (ไม่ต้องอบผงสี)",
        tag: "prepare",
        subSteps: null,
        alert: {
          type: "caution",
          text: "วัสดุ PC ต้องผ่านการ Withdrawal & Drying ก่อนฉีด เพื่อป้องกันความชื้นทำให้เกิดฟองอากาศ"
        }
      },
      {
        title: "เปลี่ยนแม่พิมพ์ (Change Mold)",
        desc: "ถอดแม่พิมพ์เดิมออกและติดตั้งแม่พิมพ์รหัส MD-04 เข้ากับเครื่อง FANUC ROBOSHOT α-S15iA",
        tag: "mold",
        subSteps: null,
        alert: null
      },
      {
        title: "เปลี่ยนไฟล์แม่พิมพ์บนเครื่อง FANUC",
        desc: "เข้าเมนู MOLD FILE แล้วเลือกไฟล์ BEAD030823",
        tag: "setup",
        subSteps: null,
        alert: null
      },
      {
        title: "เข้าเมนู Temperature",
        desc: "กดปุ่ม INJECT EXTRUDER → เลือก TEMPERATURE บนหน้าจอ FANUC ROBOSHOT",
        tag: "temp",
        subSteps: null,
        alert: null
      },
      {
        title: "เปิด Temp Control จาก OFF → ON",
        desc: "แตะปุ่ม TEMP CONTROL บนหน้าจอ แล้วเลือก ON ในหน้าต่างยืนยัน",
        tag: "temp",
        subSteps: null,
        alert: null
      },
      {
        title: "รอให้อุณหภูมิถึงเป้าหมาย (≥ 35°C)",
        desc: "สังเกตค่าอุณหภูมิในแต่ละ Zone บนหน้าจอ รอจนครบก่อนไปขั้นตอนถัดไป",
        tag: "wait",
        subSteps: null,
        alert: {
          type: "caution",
          text: "ห้ามฉีดก่อนอุณหภูมิครบ 35°C อาจทำให้พลาสติกไม่หลอมสมบูรณ์และเครื่องเสียหาย"
        }
      },
      {
        title: "เปิด Chiller (ORION MT-10)",
        desc: "ตรวจระดับน้ำในถัง Chiller ก่อน จากนั้นกดปุ่ม RUN บนเครื่อง ORION RKS402J-MV (MT-10)",
        tag: "setup",
        subSteps: null,
        alert: null
      },
      {
        title: "ปรับอุณหภูมิเป็น 270°C ทั้งหมด และรอ 15 นาที",
        desc: "ปรับอุณหภูมิบนหน้าจอให้เป็น 270°C ทุก Zone และนับเวลารอ 15 นาที ให้ระบบความร้อนเสถียร",
        tag: "wait",
        subSteps: null,
        alert: null
      },
      {
        title: "Purge (รอบที่ 1 - ไล่พลาสติกเก่า)",
        desc: "สลับโหมดเป็น Manual → กดปุ่ม Purge บนหน้าจอ → กดปุ่ม Start (ปุ่ม hardware) จนเห็นเม็ด PC ไหลออกมาจาก Nozzle",
        tag: "purge",
        subSteps: null,
        alert: {
          type: "caution",
          text: "ระวังพลาสติกร้อนที่พ่นออกจาก Nozzle — สวมถุงมือทนร้อนและแว่นนิรภัยตลอดขั้นตอน"
        }
      },
      {
        title: "ตั้งค่า Count (Auto Purge)",
        desc: "เข้าเมนู Auto Purge → ตั้งค่า Count ตามจำนวนที่กำหนดในใบสั่งผลิต",
        tag: "setup",
        subSteps: null,
        alert: null
      },
      {
        title: "ปรับอุณหภูมิขึ้นเป็น Temp ที่ใช้ฉีดจริง",
        desc: "ปรับอุณหภูมิบนหน้าจอขึ้นเป็นค่า Temperature ที่ใช้ฉีดชิ้นงานจริงตามมาตรฐานการผลิต",
        tag: "temp",
        subSteps: null,
        alert: null
      },
      {
        title: "Purge (รอบที่ 2 - ที่อุณหภูมิฉีดจริง)",
        desc: "สลับโหมดเป็น Manual → กดปุ่ม Purge บนหน้าจอ → กดปุ่ม Start (ปุ่ม hardware) จนเห็นเม็ด PC ไหลออกมาอีกครั้ง",
        tag: "purge",
        subSteps: null,
        alert: {
          type: "caution",
          text: "ระวังพลาสติกร้อนที่ Nozzle — สวมถุงมือทนร้อนและแว่นตานิรภัยตลอดเวลา"
        }
      },
      {
        title: "ตั้งค่า Count (Auto Purge รอบ 2)",
        desc: "เข้าเมนู Auto Purge → ตั้งค่า Count อีกครั้งให้เรียบร้อย",
        tag: "setup",
        subSteps: null,
        alert: null
      },
      {
        title: "Set Mold (ตั้งค่าแม่พิมพ์อัตโนมัติ)",
        desc: "กด Set Mold → กด Auto Die Height → กด Start เพื่อให้เครื่องวัดและปรับความสูงแม่พิมพ์อัตโนมัติ",
        tag: "mold",
        subSteps: null,
        alert: null
      },
      {
        title: "ตรวจสอบ Clamp POS",
        desc: "อ่านค่า Clamp POS บนหน้าจอ — ต้องอยู่ในช่วง 15.00 – 20.00 เท่านั้น",
        tag: "check",
        subSteps: null,
        alert: {
          type: "caution",
          text: "ถ้า Clamp POS อยู่นอกช่วง 15.00 – 20.00 ให้หยุดทันทีและแจ้ง Supervisor ก่อนดำเนินการต่อ"
        }
      },
      {
        title: "Charge Shot (เติมพลาสติกเข้ากระบอก)",
        desc: "เข้าเมนู Inject Extruder เพื่อดูค่า Shot Size และเตรียม Charge Shot ตามขั้นตอนนี้ตามลำดับ:",
        tag: "charge",
        subSteps: [
          "เข้าเมนู Inject Extruder → ดูค่า Shot Size (กรอบแรก)",
          "กด Suck back ให้ Clamp POS ไม่เกินค่ากรอบแรกของ Shot Size",
          "กด Screw ROT. จนพลาสติกไหลออกจาก Nozzle",
          "เมื่อพลาสติกไหลออกแล้ว กด Suck back ให้ถึงหรือเกินค่ากรอบแรก",
          "⚠ ถ้า Clamp POS เกินผลรวมทั้งสองกรอบ: ให้กดปุ่ม Injection (อยู่ข้างปุ่ม Suck back) เพื่อถอยกลับให้ได้ตามค่า Shot Size"
        ],
        alert: {
          type: "caution",
          text: "ระวังพลาสติกร้อนที่ Nozzle — สวมถุงมือทนร้อนตลอดขั้นตอนนี้"
        }
      },
      {
        title: "Sled Forward (เลื่อน Hopper เข้าหา Mold)",
        desc: "เลื่อน Sled ไปข้างหน้าจนกระทั่ง Nozzle สัมผัสกับ Mold Sprue พอดี",
        tag: "setup",
        subSteps: null,
        alert: null
      },
      {
        title: "เลือกโหมด Semi-Auto และเริ่มผลิต",
        desc: "กดปุ่ม Semi-Auto บนแผงควบคุมหน้าเครื่อง → กดปุ่ม Start เพื่อเริ่มรอบการฉีดชิ้นแรก",
        tag: "produce",
        subSteps: null,
        alert: null
      }
    ]
  },
  {
    id: "p010-p011",
    name: "F/R Body",
    code: "P010, P011",
    material: "ABS",
    moldCode: "MD-05",
    moldFile: "FRBODY 300124PQ",
    description: "โครงบอดี้หน้า-หลัง อะคริโลไนไตรล์ บิวทาไดอีน สไตรีน (ABS)",
    injectionMode: "Auto",
    steps: createWISteps({
      materialDesc: "วัสดุ ABS และผงสี Dark Grey ต้องผ่านการ Withdrawal & Drying ก่อนฉีด (ไม่ต้องอบผงสี)",
      moldCode: "MD-05",
      moldFile: "FRBODY 300124PQ",
      injectionMode: "Auto"
    })
  },
  {
    id: "p012-p015",
    name: "TTCS",
    code: "P012, P013, P014, P015",
    material: "ABS",
    moldCode: "MD-06",
    moldFile: "TTCS_070825",
    description: "ชิ้นงานชุดประกอบ TTCS (ABS) แม่พิมพ์ 4 เบ้าฉีด",
    injectionMode: "Auto",
    steps: createWISteps({
      materialDesc: "วัสดุ ABS และผงสี Dark Grey ต้องผ่านการ Withdrawal & Drying ก่อนฉีด (ไม่ต้องอบผงสี)",
      moldCode: "MD-06",
      moldFile: "TTCS_070825",
      injectionMode: "Auto"
    })
  },
  {
    id: "p016",
    name: "Shaft",
    code: "P016",
    material: "ABS",
    moldCode: "MD-08",
    moldFile: "SHAFT 310124PQ",
    description: "ชิ้นงานแกนเพลาหมุน แข็งแรงทนแรงบิด (ABS)",
    injectionMode: "Semi-Auto",
    steps: createWISteps({
      materialDesc: "วัสดุ ABS และผงสี Light Grey ต้องผ่านการ Withdrawal & Drying ก่อนฉีด (ไม่ต้องอบผงสี)",
      moldCode: "MD-08",
      moldFile: "SHAFT 310124PQ",
      injectionMode: "Semi-Auto"
    })
  },
  {
    id: "p017",
    name: "Handle",
    code: "P017",
    material: "ABS",
    moldCode: "MD-07",
    moldFile: "HANDLE 300124PQ",
    description: "ชิ้นงานด้ามจับ ผิวสัมผัสเรียบกระชับมือ (ABS)",
    injectionMode: "Auto",
    steps: createWISteps({
      materialDesc: "วัสดุ ABS และผงสี Dark Grey ต้องผ่านการ Withdrawal & Drying ก่อนฉีด (ไม่ต้องอบผงสี)",
      moldCode: "MD-07",
      moldFile: "HANDLE 300124PQ",
      injectionMode: "Auto"
    })
  },
  {
    id: "p019",
    name: "Spool",
    code: "P019",
    material: "ABS",
    moldCode: "MD-10",
    moldFile: "SPOOL 060324PQ",
    description: "ชิ้นงานล้อหมุนแกนม้วนชิ้นงาน (ABS)",
    injectionMode: "Semi-Auto",
    steps: createWISteps({
      materialDesc: "วัสดุ ABS และผงสี Light Grey ต้องผ่านการ Withdrawal & Drying ก่อนฉีด (ไม่ต้องอบผงสี)",
      moldCode: "MD-10",
      moldFile: "SPOOL 060324PQ",
      injectionMode: "Semi-Auto"
    })
  },
  {
    id: "p020",
    name: "Tail",
    code: "P020",
    material: "ABS",
    moldCode: "MD-09",
    moldFile: "TAIL_310124PQ",
    description: "ชิ้นงานส่วนท้ายประกอบตัวเครื่อง (ABS)",
    injectionMode: "Semi-Auto",
    steps: createWISteps({
      materialDesc: "วัสดุ ABS และผงสี Light Grey ต้องผ่านการ Withdrawal & Drying ก่อนฉีด (ไม่ต้องอบผงสี)",
      moldCode: "MD-09",
      moldFile: "TAIL_310124PQ",
      injectionMode: "Semi-Auto"
    })
  },
  {
    id: "p021",
    name: "Pawl",
    code: "P021",
    material: "TPU",
    moldCode: "MD-11",
    moldFile: "PAWL_050126_PD",
    description: "ชิ้นงานเขี้ยวล็อกยืดหยุ่น Thermoplastic Polyurethane (TPU)",
    injectionMode: "Semi-Auto",
    steps: createWISteps({
      materialDesc: "วัสดุ TPU ต้องผ่านการ Withdrawal & Drying ก่อนฉีด (ไม่ต้องอบผงสี)",
      moldCode: "MD-11",
      moldFile: "PAWL_050126_PD",
      injectionMode: "Semi-Auto"
    })
  }
];
