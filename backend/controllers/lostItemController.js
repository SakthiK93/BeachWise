const mongoose = require("mongoose");
const LostItem = require("../models/LostItem");

const createLostItem = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required to report an item"
      });
    }

    const {
      title,
      description,
      type,
      category,
      location,
      date,
      time,
      image,
      contact,
      coordinates
    } = req.body;

    if (
      !title?.trim() ||
      !description?.trim() ||
      !type ||
      !category ||
      !location?.trim() ||
      !date ||
      !contact?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    if (!["Lost", "Found"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Type must be either Lost or Found"
      });
    }

    // Parse coordinates if provided
    let parsedCoordinates = { latitude: null, longitude: null };
    if (coordinates && typeof coordinates === "object") {
      const lat = parseFloat(coordinates.latitude);
      const lng = parseFloat(coordinates.longitude);
      if (!isNaN(lat) && !isNaN(lng)) {
        parsedCoordinates = { latitude: lat, longitude: lng };
      }
    }

    const lostItem = await LostItem.create({
      title: title.trim(),
      description: description.trim(),
      type,
      category,
      location: location.trim(),
      date,
      time: time?.trim() || "Not specified",
      image: image || "",
      contact: contact.trim(),
      coordinates: parsedCoordinates,
      user: userId,
      status: "Active"
    });

    res.status(201).json({
      success: true,
      message: `${type} item reported successfully`,
      data: lostItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to create report"
    });
  }
};

const getLostItems = async (req, res) => {
  try {
    const filter = {};
    if (req.query.type && ["Lost", "Found"].includes(req.query.type)) {
      filter.type = req.query.type;
    }
    if (req.query.category && req.query.category !== "All Categories") {
      filter.category = req.query.category;
    }
    if (req.query.status) {
      filter.status = req.query.status;
    }

    const lostItems = await LostItem.find(filter)
      .populate("user", "name email")
      .populate("claimedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: lostItems
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getMyLostItems = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required"
      });
    }

    const myItems = await LostItem.find({
      $or: [{ user: userId }, { claimedBy: userId }]
    })
      .populate("user", "name email")
      .populate("claimedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: myItems
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getLostItemById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lost item ID"
      });
    }

    const lostItem = await LostItem.findById(req.params.id)
      .populate("user", "name email")
      .populate("claimedBy", "name email");

    if (!lostItem) {
      return res.status(404).json({
        success: false,
        message: "Lost item not found"
      });
    }

    res.status(200).json({
      success: true,
      data: lostItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const claimLostItem = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required to claim an item"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lost item ID"
      });
    }

    const lostItem = await LostItem.findById(req.params.id);

    if (!lostItem) {
      return res.status(404).json({
        success: false,
        message: "Lost item not found"
      });
    }

    // Ownership check: The reporter cannot claim their own item
    if (lostItem.user && lostItem.user.toString() === userId.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot claim an item you reported yourself"
      });
    }

    // Status check: Cannot claim already claimed or resolved items
    if (lostItem.status !== "Active") {
      return res.status(400).json({
        success: false,
        message: `This item is already ${lostItem.status.toLowerCase()}`
      });
    }

    lostItem.status = "Claimed";
    lostItem.claimedBy = userId;
    lostItem.claimedAt = new Date();
    lostItem.claimNotes = req.body?.claimNotes || "Claimed through BeachWise portal";

    await lostItem.save();

    await lostItem.populate("user", "name email");
    await lostItem.populate("claimedBy", "name email");

    res.status(200).json({
      success: true,
      message: "Item claimed successfully",
      data: lostItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to process claim"
    });
  }
};

const resolveLostItem = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lost item ID"
      });
    }

    const lostItem = await LostItem.findById(req.params.id);

    if (!lostItem) {
      return res.status(404).json({
        success: false,
        message: "Lost item not found"
      });
    }

    const isOwner = lostItem.user && lostItem.user.toString() === userId.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "Only the original reporter or an administrator can resolve this item"
      });
    }

    lostItem.status = "Resolved";
    await lostItem.save();

    res.status(200).json({
      success: true,
      message: "Item marked as resolved",
      data: lostItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const deleteLostItem = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid lost item ID"
      });
    }

    const lostItem = await LostItem.findById(req.params.id);

    if (!lostItem) {
      return res.status(404).json({
        success: false,
        message: "Lost item not found"
      });
    }

    const isOwner = lostItem.user && lostItem.user.toString() === userId.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to delete this report"
      });
    }

    await LostItem.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Item removed successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createLostItem,
  getLostItems,
  getMyLostItems,
  getLostItemById,
  claimLostItem,
  resolveLostItem,
  deleteLostItem
};
