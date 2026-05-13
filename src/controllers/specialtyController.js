import db from "../config/db.js";

/**
 * ADMIN + PUBLIC: Lấy danh sách chuyên khoa
 * GET /api/admin/specialties
 * GET /api/specialties
 */
export const getAllSpecialties = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, name, description FROM specialties ORDER BY id DESC"
    );
    res.json(rows);
  } catch (error) {
    console.error("getAllSpecialties ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

/**
 * ADMIN: alias cho admin route
 * GET /api/admin/specialties
 */
export const getAdminSpecialties = getAllSpecialties;

/**
 * ADMIN: Tạo chuyên khoa
 * POST /api/admin/specialties
 */
export const createSpecialty = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Specialty name is required" });
    }

    await db.query(
      "INSERT INTO specialties (name, description) VALUES (?, ?)",
      [name, description || null]
    );

    res.json({ message: "Specialty created successfully!" });
  } catch (error) {
    console.error("createSpecialty ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};
