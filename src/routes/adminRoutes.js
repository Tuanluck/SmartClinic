import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

import { createDoctorWithAccount } from "../controllers/adminDoctorController.js";
import { getAdminSpecialties, createSpecialty } from "../controllers/specialtyController.js";
import {
  generateSchedules,
  generateWeeklySchedules,
} from "../controllers/adminScheduleController.js";
import { getUsers, deleteUser } from "../controllers/adminUserController.js";

const router = express.Router();

// specialties
router.get("/specialties", protect, adminOnly, getAdminSpecialties);
router.post("/specialties", protect, adminOnly, createSpecialty);

// doctors
router.post("/doctors", protect, adminOnly, createDoctorWithAccount);

// schedules
router.post("/schedules/generate", protect, adminOnly, generateSchedules);
router.post("/schedules/generate-week", protect, adminOnly, generateWeeklySchedules);

// users
router.get("/users", protect, adminOnly, getUsers);
router.delete("/users/:id", protect, adminOnly, deleteUser);

export default router;
