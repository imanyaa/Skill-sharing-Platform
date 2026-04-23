import mongoose from "mongoose";

const groupSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  maxMembers: {
    type: Number,
    required: true
  },
  currentMembers: {
    type: Number,
    default: 1
  },
  createdBy: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Group = mongoose.model("Group", groupSchema);

export default Group;