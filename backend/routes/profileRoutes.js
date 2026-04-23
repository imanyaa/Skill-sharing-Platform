import express from "express";
import Profile from "../models/profile.js";

const router = express.Router();

/* =========================
   ✅ ADDED: GET ALL PROFILES
========================= */
router.get("/", async (req, res) => {
  try {
    const profiles = await Profile.find();
    res.status(200).json(profiles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   EXISTING (UNCHANGED)
========================= */
router.post("/", async (req, res) => {
  try {

    const newProfile = new Profile(req.body); // save all fields

    await newProfile.save();

    res.status(201).json({
      message: "Profile saved successfully",
      profile: newProfile
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   EXISTING (UNCHANGED)
========================= */
router.get("/:email", async (req, res) => {
  try {
    const { email } = req.params;
    const profile = await Profile.findOne({ email });

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.status(200).json(profile);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   ✅ ADDED: DELETE PROFILE
========================= */
router.delete("/:id", async (req, res) => {
  try {
    await Profile.findByIdAndDelete(req.params.id);
    res.json({ message: "Profile deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;