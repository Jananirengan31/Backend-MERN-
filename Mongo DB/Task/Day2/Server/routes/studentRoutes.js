
import express from "express";
import Student from "../models/studentModel.js";
import createCrudController from "../controllers/crudController.js";

const router = express.Router();

const {
  addRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord
} = createCrudController(Student);

router.post("/", addRecord);
router.get("/", getRecords);
router.get("/:id", getRecordById);
router.put("/:id", updateRecord);
router.delete("/:id", deleteRecord);

export default router;

