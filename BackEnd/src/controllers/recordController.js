import db from "../config/db.js";

/**
 * DOCTOR GHI BỆNH ÁN
 * POST /api/records
 */
export const createRecord = async (req, res) => {
  try {
    const doctorUserId = req.user.id; // user login = doctor

    const { appointment_id, diagnosis, treatment, notes } = req.body;

    // Lấy thông tin appointment
    const [appointment] = await db.query(
      `SELECT * FROM appointments WHERE id = ?`,
      [appointment_id]
    );

    if (appointment.length === 0) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Tìm doctor_id trong bảng doctors (từ user_id)
    const [doctorRow] = await db.query(
      "SELECT id FROM doctors WHERE user_id = ?",
      [doctorUserId]
    );

    if (doctorRow.length === 0) {
      return res.status(400).json({ message: "Doctor profile not found" });
    }

    const doctor_id = doctorRow[0].id;

    // Doctor chỉ được tạo bệnh án cho appointment của mình
    if (appointment[0].doctor_id !== doctor_id) {
      return res
        .status(403)
        .json({ message: "You are not allowed to write record for this appointment" });
    }

    await db.query(
      `INSERT INTO medical_records 
        (appointment_id, doctor_id, patient_id, diagnosis, treatment, notes)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        appointment_id,
        doctor_id,
        appointment[0].patient_id,
        diagnosis || null,
        treatment || null,
        notes || null,
      ]
    );

    // Cập nhật trạng thái appointment → completed
    await db.query("UPDATE appointments SET status='completed' WHERE id=?", [
      appointment_id,
    ]);

    res.json({ message: "Ghi bệnh án thành công!" });
  } catch (error) {
    console.error("createRecord ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

/**
 * DOCTOR XEM BỆNH ÁN CỦA LỊCH HẸN
 * GET /api/records/appointment/:id
 */
export const getRecordByAppointment = async (req, res) => {
  try {
    const appointment_id = req.params.id;

    const [rows] = await db.query(
      `SELECT r.*, u.name AS patient_name, d.id AS doctor_id
       FROM medical_records r
       JOIN users u ON r.patient_id = u.id
       JOIN doctors d ON r.doctor_id = d.id
       WHERE appointment_id = ?`,
      [appointment_id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error("getRecordByAppointment ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

/**
 * USER XEM TẤT CẢ BỆNH ÁN CỦA MÌNH
 * GET /api/records/my
 */
export const getMyRecords = async (req, res) => {
  try {
    const user_id = req.user.id;

    const [rows] = await db.query(
      `SELECT r.*, 
              d.id AS doctor_id,
              u2.name AS doctor_name,
              s.date, s.start_time, s.end_time
       FROM medical_records r
       JOIN doctors d ON r.doctor_id = d.id
       JOIN users u2 ON d.user_id = u2.id
       JOIN doctor_schedules s ON r.appointment_id = s.id
       WHERE r.patient_id = ?
       ORDER BY r.created_at DESC`,
      [user_id]
    );

    res.json(rows);
  } catch (error) {
    console.error("getMyRecords ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};
