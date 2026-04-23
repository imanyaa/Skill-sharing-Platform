import express from "express";
import Group from "../models/Group.js";

const router = express.Router();

// Create a new group
router.post("/create", async (req, res) => {
  try {
    const { name, description, category, maxMembers, createdBy } = req.body;

    const newGroup = new Group({
      name,
      description,
      category,
      maxMembers,
      createdBy
    });

    await newGroup.save();
    res.json(newGroup);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all groups
router.get("/", async (req, res) => {
  try {
    const groups = await Group.find().sort({ createdAt: -1 });
    res.json(groups);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;