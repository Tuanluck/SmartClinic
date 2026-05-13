import db from "../config/db.js";

/**
 * DOCTOR TẠO ĐƠN THUỐC
 * POST /api/prescriptions
 */
export const createPrescription = async (req, res) => {
  try {
    const doctorUserId = req.user.id;
    const { record_id, instructions } = req.body;

    // Lấy medical record
    const [record] = await db.query(
      "SELECT * FROM medical_records WHERE id=?",
      [record_id]
    );

    if (record.length === 0)
      return res.status(404).json({ message: "Medical record not found" });

    // Tìm doctor_id theo user
    const [doctor] = await db.query(
      "SELECT id FROM doctors WHERE user_id=?",
      [doctorUserId]
    );

    if (doctor.length === 0)
      return res.status(400).json({ message: "Doctor profile not found" });

    const doctor_id = doctor[0].id;

    // Check xem đúng bác sĩ của bệnh án không
    if (record[0].doctor_id !== doctor_id) {
      return res
        .status(403)
        .json({ message: "You cannot write prescription for this record" });
    }

    // Insert prescription
    const [result] = await db.query(
      `INSERT INTO prescriptions (record_id, doctor_id, patient_id, instructions)
       VALUES (?, ?, ?, ?)`,
      [record_id, doctor_id, record[0].patient_id, instructions || null]
    );

    res.json({
      message: "Tạo đơn thuốc thành công!",
      prescription_id: result.insertId,
    });
  } catch (error) {
    console.error("createPrescription ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

/**
 * DOCTOR THÊM THUỐC VÀO ĐƠN
 * POST /api/prescriptions/medications
 */
export const addMedication = async (req, res) => {
  try {
    const { prescription_id, name, quantity, dosage, note } = req.body;

    // Check prescription exists
    const [pres] = await db.query("SELECT * FROM prescriptions WHERE id=?", [
      prescription_id,
    ]);

    if (pres.length === 0)
      return res.status(404).json({ message: "Prescription not found" });

    await db.query(
      `INSERT INTO medications (prescription_id, name, quantity, dosage, note)
       VALUES (?, ?, ?, ?, ?)`,
      [prescription_id, name, quantity, dosage || null, note || null]
    );

    res.json({ message: "Thêm thuốc vào đơn thành công!" });
  } catch (error) {
    console.error("addMedication ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

/**
 * DOCTOR XEM ĐƠN THUỐC THEO MEDICAL RECORD
 * GET /api/prescriptions/record/:record_id
 */
export const getPrescriptionByRecord = async (req, res) => {
  try {
    const record_id = req.params.record_id;

    const [rows] = await db.query(
      `SELECT * FROM prescriptions WHERE record_id = ?`,
      [record_id]
    );

    if (rows.length === 0)
      return res.status(404).json({ message: "No prescription found" });

    res.json(rows[0]);
  } catch (error) {
    console.error("getPrescriptionByRecord ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

/**
 * USER XEM TẤT CẢ ĐƠN THUỐC CỦA MÌNH
 * GET /api/prescriptions/my
 */
export const getMyPrescriptions = async (req, res) => {
  try {
    const user_id = req.user.id;

    const [rows] = await db.query(
      `SELECT p.*, d.id AS doctor_id, u.name AS doctor_name
       FROM prescriptions p
       JOIN doctors d ON p.doctor_id = d.id
       JOIN users u ON d.user_id = u.id
       WHERE p.patient_id = ?
       ORDER BY p.created_at DESC`,
      [user_id]
    );

    res.json(rows);
  } catch (error) {
    console.error("getMyPrescriptions ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

/**
 * USER XEM CHI TIẾT 1 ĐƠN THUỐC (CẢ THUỐC)
 * GET /api/prescriptions/detail/:id
 */
export const getPrescriptionDetail = async (req, res) => {
  try {
    const id = req.params.id;

    const [pres] = await db.query(
      `SELECT p.*, 
              u.name AS doctor_name
       FROM prescriptions p
       JOIN doctors d ON p.doctor_id = d.id
       JOIN users u ON d.user_id = u.id
       WHERE p.id = ?`,
      [id]
    );

    if (pres.length === 0)
      return res.status(404).json({ message: "Prescription not found" });

    const [meds] = await db.query(
      `SELECT * FROM medications WHERE prescription_id = ?`,
      [id]
    );

    res.json({
      ...pres[0],
      medications: meds,
    });
  } catch (error) {
    console.error("getPrescriptionDetail ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};
