const OpenAI = require("openai")

const openAIKey = process.env.OPENAI_API_KEY
const openai = openAIKey ? new OpenAI({ apiKey: openAIKey }) : null

const buildPrompt = ({ mode = "improve", text = "", section = "", details = "" }) => {
  if (mode === "generate") {
    return [
      "You are a professional resume writer.",
      "Generate polished, ATS-friendly resume text with perfect grammar and clear impact language.",
      "Rules:",
      "- Keep it concise and professional.",
      "- Use action verbs and measurable outcomes when possible.",
      "- Return only the final resume section text.",
      `Section: ${section}`,
      `Candidate details: ${details}`,
    ].join("\n")
  }
  return `Improve this resume content professionally and make it ATS-friendly:\n\n${text}`
}

const improveResumeText = async (text) => {
  if (!text || !text.trim()) {
    return ""
  }

  if (!openai) {
    return `Professional ATS-friendly rewrite: ${text}`.trim()
  }

  const response = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: `Improve this resume content professionally and make it ATS-friendly:\n\n${text}`,
  })

  return response.output_text || text
}

const generateResumeSection = async ({ section, details }) => {
  if (!details || !details.trim()) {
    return ""
  }

  if (!openai) {
    return `ATS-friendly ${section} summary: ${details}`.trim()
  }

  const response = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: buildPrompt({ mode: "generate", section, details }),
  })

  return response.output_text || details
}

module.exports = { improveResumeText, generateResumeSection }
