import mongoose from "mongoose";

const premiumSchema = new mongoose.Schema({
  name: String,
  number: String,   // ✅ FIXED
  expiry: String,
  cvv: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Premium = mongoose.model("Premium", premiumSchema);

export default Premium;