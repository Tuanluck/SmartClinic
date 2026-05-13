import bcrypt from "bcryptjs";
import db from "../config/db.js";

/**
 * ADMIN: Tạo tài khoản bác sĩ + tạo doctor profile (1 bước)
 * POST /api/admin/doctors
 * Body:
 *  - name (required)
 *  - email (required)
 *  - password (optional) -> nếu bỏ trống sẽ auto "123456"
 *  - specialty_id (required)
 *  - description (optional)
 *  - years_experience (optional)
 *  - work_time (optional)
 */
export const createDoctorWithAccount = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      specialty_id,
      description,
      years_experience,
      work_time,
    } = req.body;

    if (!name || !email || !specialty_id) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // 1) Check email unique
    const [exist] = await db.query("SELECT id FROM users WHERE email = ?", [
      email,
    ]);
    if (exist.length > 0) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // 2) Check specialty exists
    const [spec] = await db.query("SELECT id FROM specialties WHERE id = ?", [
      specialty_id,
    ]);
    if (spec.length === 0) {
      return res.status(400).json({ message: "Specialty not found" });
    }

    // 3) Create user (role=doctor)
    const rawPassword = password?.trim() ? password.trim() : "123456";
    const hashed = await bcrypt.hash(rawPassword, 10);

    const [uRes] = await db.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      [name, email, hashed, "doctor"]
    );
    const user_id = uRes.insertId;

    // 4) Create doctor profile
    await db.query(
      `INSERT INTO doctors (user_id, specialty_id, description, years_experience, work_time)
       VALUES (?, ?, ?, ?, ?)`,
      [
        user_id,
        Number(specialty_id),
        description || null,
        years_experience !== undefined && years_experience !== ""
          ? Number(years_experience)
          : null,
        work_time || null,
      ]
    );

    res.json({
      message: "Doctor created with account successfully!",
      generated_password: password?.trim() ? null : "123456",
      user_id,
    });
  } catch (error) {
    console.error("createDoctorWithAccount ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};
