import express from "express";
import {
  createPrescription,
  addMedication,
  getPrescriptionByRecord,
  getMyPrescriptions,
  getPrescriptionDetail
} from "../controllers/prescriptionController.js";

import { protect, doctorOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Doctor tạo đơn thuốc
router.post("/", protect, doctorOnly, createPrescription);

// Doctor thêm thuốc
router.post("/medications", protect, doctorOnly, addMedication);

// Doctor xem đơn theo record
router.get("/record/:record_id", protect, doctorOnly, getPrescriptionByRecord);

// User xem tất cả đơn thuốc
router.get("/my", protect, getMyPrescriptions);

// User xem chi tiết đơn
router.get("/detail/:id", protect, getPrescriptionDetail);

export default router;
