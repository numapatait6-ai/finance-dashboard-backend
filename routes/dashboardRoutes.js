const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const { getDashboardSummary } = require("../controllers/dashboardController");

const router = express.Router();

// All roles can view dashboard
router.get(
  "/summary",
  protect,
  authorize("viewer", "analyst", "admin"),
  getDashboardSummary
);

module.exports = router;