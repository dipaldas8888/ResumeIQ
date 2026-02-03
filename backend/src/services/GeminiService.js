import { geminiModel } from "../config/gemini.js";

export const analyzeResumeWithGemini = async (resumeText) => {
  const prompt = `
You are an ATS resume analyzer.

Analyze the resume text below and return STRICT JSON:

{
  "atsScore": number (0-100),
  "strengths": [],
  "weaknesses": [],
  "improvements": []
}

Resume:
${resumeText}
`;

  const result = await geminiModel.generateContent(prompt);
  const response = result.response.text();

  return JSON.parse(response);
};
