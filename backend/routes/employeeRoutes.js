const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addEmployee,
  getEmployees,
  getEmployeeById,
  getEmployeeByEmail,
  getMyProfile,
  updateEmployee,
  deleteEmployee
} = require("../controllers/employeeController");

// CREATE
router.post("/", authMiddleware, addEmployee);

// GET ALL
router.get("/", authMiddleware, getEmployees);

// MY PROFILE
router.get("/profile/me", authMiddleware, getMyProfile);

// GET BY EMAIL
router.get("/email/:email", authMiddleware, getEmployeeByEmail);

// GET BY ID
router.get("/:id", authMiddleware, getEmployeeById);

// UPDATE
router.put("/:id", authMiddleware, updateEmployee);

// DELETE
router.delete("/:id", authMiddleware, deleteEmployee);

module.exports = router;