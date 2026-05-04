
import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({

  email: {
    type: String,
    required: true,
    unique: true
  },

  name: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  location: {
    type: String
  },

  bio: {
    type: String
  },

  role: {
    type: String,
    required: true
  },

  skills: {
    type: String
  },

  experience: {
    type: String
  },

  paidSessions: {
    type: Boolean
  },

  price: {
    type: Number
  }

}, { timestamps: true });

export default mongoose.model("Profile", profileSchema);