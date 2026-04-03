const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
} = require("../controllers/recordController");

const router = express.Router();

// All routes need login
router.use(protect);

// View (all roles)
router.get("/", getRecords);
router.get("/:id", getRecordById);

// Write (analyst + admin)
router.post("/", authorize("analyst", "admin"), createRecord);
router.put("/:id", authorize("analyst", "admin"), updateRecord);
router.delete("/:id", authorize("analyst", "admin"), deleteRecord);

module.exports = router;