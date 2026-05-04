import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({

  courseId: {
    type: String,
    required: true
  },

  text: {
    type: String,
    required: true
  },

  rating: {
    type: Number,
    default: 5
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

export default mongoose.model(
  "Feedback",
  feedbackSchema
);