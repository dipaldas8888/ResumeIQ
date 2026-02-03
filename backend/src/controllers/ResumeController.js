import ResumeAnalysis from "../models/ResumeAnalysisModel.js";
import { analyzeResumeWithGemini } from "../services/GeminiService.js";
import { extractTextFromPDF } from "../services/PdfParserService.js";

export const analyzeResume = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Resume file required" });
    }

    const resumeText = await extractTextFromPDF(req.file.buffer);
    const analysis = await analyzeResumeWithGemini(resumeText);

    const saved = await ResumeAnalysis.create({
      resumeText,
      ...analysis,
    });

    res.status(200).json({
      success: true,
      data: saved,
    });
  } catch (error) {
    next(error);
  }
};
