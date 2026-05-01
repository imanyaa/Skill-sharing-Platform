import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
  {
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true
    },
    courseTitle: {
      type: String,
      required: true
    },
    rating: {
      type: Number,
      required: true
    },
    feedback: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

// Changed from module.exports to export default
const Feedback = mongoose.model("Feedback", feedbackSchema);
export default Feedback;