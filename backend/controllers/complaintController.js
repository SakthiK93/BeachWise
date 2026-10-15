const Complaint = require("../models/Complaint");

const createComplaint = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required to submit a complaint"
      });
    }

    const {
      beach,
      category,
      title,
      description,
      location,
      contact,
      image
    } = req.body;

    if (
      !beach?.trim() ||
      !category?.trim() ||
      !title?.trim() ||
      !description?.trim() ||
      !contact?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    const complaint = await Complaint.create({
      user: userId,
      complaintId: `BW-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      beach: beach.trim(),
      category: category.trim(),
      title: title.trim(),
      description: description.trim(),
      location: location?.trim() || "",
      contact: contact.trim(),
      image: image || "",
      status: "Pending"
    });

    res.status(201).json({
      success: true,
      message: "Complaint submitted successfully",
      data: complaint
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to submit complaint"
    });
  }
};

const getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: complaints
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getMyComplaints = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required"
      });
    }

    const complaints = await Complaint.find({
      user: userId
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: complaints
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getComplaintById = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;

    const complaint = await Complaint.findOne({
      complaintId: req.params.id
    }).populate("user", "name email");

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found"
      });
    }

    const isOwner =
      complaint.user &&
      (complaint.user._id
        ? complaint.user._id.toString()
        : complaint.user.toString()) === userId?.toString();
    const isAdmin = req.user?.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "You cannot access this complaint"
      });
    }

    res.status(200).json({
      success: true,
      data: complaint
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const trackComplaint = async (req, res) => {
  try {
    const { complaintId } = req.params;

    if (!complaintId) {
      return res.status(400).json({
        success: false,
        message: "Complaint ID is required"
      });
    }

    const complaint = await Complaint.findOne({
      complaintId: complaintId.trim()
    }).select("complaintId beach category title description status createdAt updatedAt location");

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "No complaint found with this ID"
      });
    }

    res.status(200).json({
      success: true,
      data: complaint
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Under Review",
      "Resolved",
      "Rejected"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid complaint status"
      });
    }

    const complaint = await Complaint.findOneAndUpdate(
      { complaintId: req.params.id },
      { status },
      { new: true, runValidators: true }
    );

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Complaint status updated successfully",
      data: complaint
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createComplaint,
  getComplaints,
  getMyComplaints,
  getComplaintById,
  trackComplaint,
  updateComplaintStatus
};
