import express from "express";
import mongoose from "mongoose";

const router = express.Router();

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  uid: String,
  role: String,
});

// 🔥 Force exact collection name = "users"
const User = mongoose.model("User", userSchema, "users");

/* =========================
   ✅ ADD THIS (GET ALL USERS)
========================= */
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users); // 🔥 IMPORTANT: return array
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* =========================
   EXISTING (KEEP THIS)
========================= */
router.get("/:uid", async (req, res) => {
  try {
    console.log("Searching UID:", req.params.uid);

    const user = await User.findOne({ uid: req.params.uid });

    console.log("Found User:", user);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* =========================
   ✅ ADD DELETE (for admin)
========================= */
router.delete("/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;