import mongoose from "mongoose";

const resumeAnalysisSchema = new mongoose.Schema(
  {
    resumeText: String,
    atsScore: Number,
    strengths: [String],
    weaknesses: [String],
    improvements: [String],
  },
  { timestamps: true },
);

export default mongoose.model("ResumeAnalysis", resumeAnalysisSchema);
