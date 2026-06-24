const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  applyLeave,
  getLeaves,
  approveLeave,
  rejectLeave
} = require("../controllers/leaveController");

router.post("/", authMiddleware, applyLeave);

router.get("/", authMiddleware, getLeaves);

router.put("/approve/:id", authMiddleware, approveLeave);

router.put("/reject/:id", authMiddleware, rejectLeave);

module.exports = router;