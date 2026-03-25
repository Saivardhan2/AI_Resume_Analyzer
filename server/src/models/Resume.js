const mongoose = require("mongoose")

const resumeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    education: { type: String, default: "" },
    skills: { type: String, default: "" },
    experience: { type: String, default: "" },
    projects: { type: String, default: "" },
    template: { type: String, default: "template1" },
  },
  { timestamps: true },
)

module.exports = mongoose.model("Resume", resumeSchema)
