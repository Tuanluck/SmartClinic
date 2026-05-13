import db from "../config/db.js";

/**
 * ADMIN - Lấy danh sách users
 * GET /api/admin/users
 */
export const getUsers = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, name, email, role, created_at
       FROM users
       ORDER BY id DESC`
    );

    res.json({
      users: rows,
    });
  } catch (error) {
    console.error("getUsers ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};

/**
 * ADMIN - Xóa user
 * DELETE /api/admin/users/:id
 */
export const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;

    // Không cho xóa admin
    const [check] = await db.query(
      "SELECT role FROM users WHERE id = ?",
      [id]
    );

    if (check.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    if (check[0].role === "admin") {
      return res.status(400).json({ message: "Cannot delete admin user" });
    }
    
    await db.query("DELETE FROM users WHERE id = ?", [id]);

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("deleteUser ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};
