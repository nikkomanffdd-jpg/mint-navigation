const Department = require("../models/Department");
const Feedback = require("../models/Feedback");

// ============= PUBLIC ROUTES =============

// @desc    Get all departments
// @route   GET /api/departments
// @access  Public
const getDepartments = async (req, res) => {
  try {
    const { building } = req.query;
    const filter = building && building !== "all" ? { building } : {};
    const departments = await Department.find(filter).sort({ floor: 1, id: 1 });
    res.json(departments);
  } catch (error) {
    console.error("Error in getDepartments:", error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single department by ID
// @route   GET /api/departments/:id
// @access  Public
const getDepartmentById = async (req, res) => {
  try {
    const department = await Department.findOne({
      id: parseInt(req.params.id),
    });
    if (!department) {
      return res.status(404).json({ message: "Department not found" });
    }
    res.json(department);
  } catch (error) {
    console.error("Error in getDepartmentById:", error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get building statistics
// @route   GET /api/departments/stats/buildings
// @access  Public
const getBuildingStats = async (req, res) => {
  try {
    const buildingA = await Department.find({ building: "A" });
    const buildingB = await Department.find({ building: "B" });

    const aFloors = [...new Set(buildingA.map((d) => d.floor))];
    const bFloors = [...new Set(buildingB.map((d) => d.floor))];

    const aRating =
      buildingA.length > 0
        ? (
            buildingA.reduce((acc, d) => acc + (d.rating || 4.8), 0) /
            buildingA.length
          ).toFixed(1)
        : "4.8";

    const bRating =
      buildingB.length > 0
        ? (
            buildingB.reduce((acc, d) => acc + (d.rating || 4.7), 0) /
            buildingB.length
          ).toFixed(1)
        : "4.7";

    res.json({
      A: {
        depts: buildingA.length,
        floors: aFloors.length,
        rating: parseFloat(aRating),
      },
      B: {
        depts: buildingB.length,
        floors: bFloors.length,
        rating: parseFloat(bRating),
      },
    });
  } catch (error) {
    console.error("Error in getBuildingStats:", error);
    res.status(500).json({ message: error.message });
  }
};

// ============= ADMIN ROUTES =============

// @desc    Create new department
// @route   POST /api/departments
// @access  Private/Admin
const createDepartment = async (req, res) => {
  try {
    const {
      name,
      description,
      building,
      floor,
      room,
      directions,
      services,
      contact,
      email,
      walkingTime,
      icon,
      image,
      head,
    } = req.body;

    // Log received data for debugging
    console.log("Creating department with data:", req.body);

    // Validation - removed 'id' from required fields
    if (
      !name ||
      !description ||
      !building ||
      !floor === undefined ||
      !room ||
      !directions
    ) {
      return res.status(400).json({
        message:
          "Missing required fields: name, description, building, floor, room, directions",
      });
    }

    // Check if department with same room in same building exists
    const existingRoom = await Department.findOne({ building, room });
    if (existingRoom) {
      return res
        .status(400)
        .json({ message: "Room already exists in this building" });
    }

    // Generate a unique ID (find max existing id + 1)
    const lastDept = await Department.findOne().sort({ id: -1 });
    const newId = lastDept ? lastDept.id + 1 : 1;

    console.log("Generated new ID:", newId);

    const department = await Department.create({
      id: newId, // Auto-generated ID
      name: {
        en: name.en || "",
        am: name.am || "",
        om: name.om || "",
      },
      description: {
        en: description.en || "",
        am: description.am || "",
        om: description.om || "",
      },
      building,
      floor: parseInt(floor),
      room,
      directions: {
        en: directions.en || "",
        am: directions.am || "",
        om: directions.om || "",
      },
      services: {
        en: services?.en || [],
        am: services?.am || [],
        om: services?.om || [],
      },
      contact: contact || "",
      email: email || "",
      walkingTime: walkingTime || "",
      icon: icon || "🏢",
      image:
        image ||
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400",
      head: head || "",
      rating: 4.8,
      reviewCount: 0,
    });

    console.log("Department created successfully:", department);

    res.status(201).json({
      success: true,
      message: "Department created successfully",
      department,
    });
  } catch (error) {
    console.error("Error in createDepartment:", error);
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);
    console.error("Error stack:", error.stack);

    res.status(500).json({
      message: error.message || "Failed to create department",
      error: error.name,
    });
  }
};

// @desc    Update department
// @route   PUT /api/departments/:id
// @access  Private/Admin
const updateDepartment = async (req, res) => {
  try {
    const departmentId = parseInt(req.params.id);

    // Find the department first
    let department = await Department.findOne({ id: departmentId });

    if (!department) {
      return res.status(404).json({ message: "Department not found" });
    }

    // Check if trying to update to an existing room (if room or building changed)
    if (
      (req.body.room && req.body.room !== department.room) ||
      (req.body.building && req.body.building !== department.building)
    ) {
      const existingRoom = await Department.findOne({
        building: req.body.building || department.building,
        room: req.body.room || department.room,
        id: { $ne: departmentId },
      });

      if (existingRoom) {
        return res
          .status(400)
          .json({ message: "Room already exists in this building" });
      }
    }

    // Prepare update data
    const updateData = {
      name: {
        en: req.body.name?.en || department.name.en,
        am: req.body.name?.am || department.name.am,
        om: req.body.name?.om || department.name.om,
      },
      description: {
        en: req.body.description?.en || department.description.en,
        am: req.body.description?.am || department.description.am,
        om: req.body.description?.om || department.description.om,
      },
      building: req.body.building || department.building,
      floor: req.body.floor ? parseInt(req.body.floor) : department.floor,
      room: req.body.room || department.room,
      directions: {
        en: req.body.directions?.en || department.directions.en,
        am: req.body.directions?.am || department.directions.am,
        om: req.body.directions?.om || department.directions.om,
      },
      services: {
        en: req.body.services?.en || department.services.en,
        am: req.body.services?.am || department.services.am,
        om: req.body.services?.om || department.services.om,
      },
      contact: req.body.contact || department.contact,
      email: req.body.email || department.email,
      walkingTime: req.body.walkingTime || department.walkingTime,
      icon: req.body.icon || department.icon,
      image: req.body.image || department.image,
      head: req.body.head || department.head,
    };

    // Update the department
    department = await Department.findOneAndUpdate(
      { id: departmentId },
      updateData,
      { new: true, runValidators: true },
    );

    res.json({
      success: true,
      message: "Department updated successfully",
      department,
    });
  } catch (error) {
    console.error("Error in updateDepartment:", error);
    res.status(500).json({
      message: error.message || "Failed to update department",
    });
  }
};

// @desc    Delete department
// @route   DELETE /api/departments/:id
// @access  Private/Admin
const deleteDepartment = async (req, res) => {
  try {
    const departmentId = parseInt(req.params.id);

    const department = await Department.findOne({ id: departmentId });

    if (!department) {
      return res.status(404).json({ message: "Department not found" });
    }

    // Check if department has feedback
    const feedbackCount = await Feedback.countDocuments({
      department: departmentId,
    });

    if (feedbackCount > 0) {
      return res.status(400).json({
        message: `Cannot delete department with ${feedbackCount} feedback entries. Delete feedback first.`,
      });
    }

    await Department.findOneAndDelete({ id: departmentId });

    res.json({
      success: true,
      message: "Department deleted successfully",
    });
  } catch (error) {
    console.error("Error in deleteDepartment:", error);
    res.status(500).json({
      message: error.message || "Failed to delete department",
    });
  }
};

// @desc    Get department statistics (admin)
// @route   GET /api/departments/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res) => {
  try {
    const totalDepts = await Department.countDocuments();
    const buildingACount = await Department.countDocuments({ building: "A" });
    const buildingBCount = await Department.countDocuments({ building: "B" });

    const floors = await Department.distinct("floor");
    const totalFloors = floors.length;

    // Get departments with most feedback
    const deptFeedback = await Feedback.aggregate([
      { $group: { _id: "$department", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    // Get department names for top departments
    const topDepartments = await Promise.all(
      deptFeedback.map(async (item) => {
        const dept = await Department.findOne({ id: item._id });
        return {
          departmentId: item._id,
          departmentName: dept ? dept.name.en : "Unknown",
          feedbackCount: item.count,
          rating: dept ? dept.rating : 0,
        };
      }),
    );

    // Get average rating across all departments
    const allDepts = await Department.find({});
    const avgRating =
      allDepts.length > 0
        ? (
            allDepts.reduce((acc, d) => acc + d.rating, 0) / allDepts.length
          ).toFixed(1)
        : "4.8";

    res.json({
      totalDepartments: totalDepts,
      buildingA: buildingACount,
      buildingB: buildingBCount,
      totalFloors,
      averageRating: parseFloat(avgRating),
      topDepartments,
      lastUpdated: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error in getAdminStats:", error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all departments for admin (with additional data)
// @route   GET /api/departments/admin/all
// @access  Private/Admin
const getAdminAllDepartments = async (req, res) => {
  try {
    const departments = await Department.find({}).sort({ floor: 1, id: 1 });

    // Get feedback counts for each department
    const departmentsWithStats = await Promise.all(
      departments.map(async (dept) => {
        const feedbackCount = await Feedback.countDocuments({
          department: dept.id,
        });
        const avgRating = await Feedback.aggregate([
          { $match: { department: dept.id } },
          { $group: { _id: null, avg: { $avg: "$rating" } } },
        ]);

        return {
          ...dept.toObject(),
          feedbackCount,
          calculatedRating:
            avgRating.length > 0 ? avgRating[0].avg.toFixed(1) : dept.rating,
        };
      }),
    );

    res.json(departmentsWithStats);
  } catch (error) {
    console.error("Error in getAdminAllDepartments:", error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Bulk delete departments
// @route   DELETE /api/departments/admin/bulk
// @access  Private/SuperAdmin
const bulkDeleteDepartments = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: "No department IDs provided" });
    }

    // Check if any departments have feedback
    const deptsWithFeedback = await Promise.all(
      ids.map(async (id) => {
        const count = await Feedback.countDocuments({
          department: parseInt(id),
        });
        return count > 0 ? id : null;
      }),
    );

    const problematicIds = deptsWithFeedback.filter((id) => id !== null);

    if (problematicIds.length > 0) {
      return res.status(400).json({
        message: "Cannot delete departments with existing feedback",
        departmentIds: problematicIds,
      });
    }

    await Department.deleteMany({ id: { $in: ids.map((id) => parseInt(id)) } });

    res.json({
      success: true,
      message: `Successfully deleted ${ids.length} departments`,
    });
  } catch (error) {
    console.error("Error in bulkDeleteDepartments:", error);
    res.status(500).json({ message: error.message });
  }
};

// ============= EXPORTS =============

module.exports = {
  // Public routes
  getDepartments,
  getDepartmentById,
  getBuildingStats,

  // Admin routes
  createDepartment,
  updateDepartment,
  deleteDepartment,
  getAdminStats,
  getAdminAllDepartments,
  bulkDeleteDepartments,
};
