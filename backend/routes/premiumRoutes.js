import express from "express";
import Premium from "../models/Premium.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    console.log("🔥 Received:", req.body);

    const newPayment = new Premium(req.body);
    const saved = await newPayment.save();

    console.log("✅ Saved in DB:", saved);

    res.json({ message: "Payment saved successfully ✅" });

  } catch (err) {
    console.error("❌ ERROR:", err);
    res.status(500).json({ message: "Error saving payment ❌" });
  }
});

export default router; // ✅ THIS FIXES YOUR ERROR