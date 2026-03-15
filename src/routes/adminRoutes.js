const express = require("express");
const router = express.Router();
const {
  registerAdmin,
  loginAdmin,
  getAdminProfile,
  updateAdminProfile,
  getAllAdmins,
  deleteAdmin,
  updateAdminRole,
} = require("../controllers/adminController");
const { protect, superAdminOnly } = require("../middleware/authMiddleware");

// ============= PUBLIC ROUTES =============

// @route   POST /api/admin/login
// @desc    Login admin
// @access  Public
router.post("/login", loginAdmin);

// ============= PROTECTED ROUTES =============
// All routes below require authentication

// @route   GET /api/admin/profile
// @desc    Get current admin profile
// @access  Private
router.get("/profile", protect, getAdminProfile);

// @route   PUT /api/admin/profile
// @desc    Update current admin profile
// @access  Private
router.put("/profile", protect, updateAdminProfile);

// ============= SUPER ADMIN ONLY ROUTES =============

// @route   POST /api/admin/register
// @desc    Register new admin (superadmin only)
// @access  Private/SuperAdmin
router.post("/register", protect, superAdminOnly, registerAdmin);

// @route   GET /api/admin/all
// @desc    Get all admins (superadmin only)
// @access  Private/SuperAdmin
router.get("/all", protect, superAdminOnly, getAllAdmins);

// @route   PUT /api/admin/:id/role
// @desc    Update admin role (superadmin only)
// @access  Private/SuperAdmin
router.put("/:id/role", protect, superAdminOnly, updateAdminRole);

// @route   DELETE /api/admin/:id
// @desc    Delete admin (superadmin only)
// @access  Private/SuperAdmin
router.delete("/:id", protect, superAdminOnly, deleteAdmin);

module.exports = router;
