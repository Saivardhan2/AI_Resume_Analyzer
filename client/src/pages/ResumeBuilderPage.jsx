import { useRef, useState } from "react"
import { BadgeCheck, Hash, Sparkles } from "lucide-react"
import ResumeForm from "../components/ResumeForm"
import ResumePreview from "../components/ResumePreview"
import api from "../services/api"
import { exportResumeAsPdf } from "../utils/pdfExport"

const initialData = {
  name: "",
  email: "",
  phone: "",
  education: "",
  skills: "",
  experience: "",
  projects: "",
}

function ResumeBuilderPage() {
  const [formData, setFormData] = useState(initialData)
  const [selectedTemplate, setSelectedTemplate] = useState("template1")
  const [resumeId, setResumeId] = useState("")
  const [aiTargetField, setAiTargetField] = useState("experience")
  const [aiDetails, setAiDetails] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const previewRef = useRef(null)

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleImprove = async (field) => {
    try {
      setLoading(true)
      const response = await api.post("/ai/improve", { text: formData[field] })
      setFormData((prev) => ({ ...prev, [field]: response.data.improvedText }))
      setMessage(`AI improved ${field} successfully.`)
    } catch (error) {
      setMessage(error.response?.data?.message || "AI improvement failed.")
    } finally {
      setLoading(false)
    }
  }

  const handleGenerate = async () => {
    if (!aiDetails.trim()) {
      setMessage("Add some details first for AI generation.")
      return
    }
    try {
      setLoading(true)
      const response = await api.post("/ai/improve", {
        mode: "generate",
        section: aiTargetField,
        details: aiDetails,
      })
      setFormData((prev) => ({ ...prev, [aiTargetField]: response.data.improvedText }))
      setMessage(`AI generated ${aiTargetField} content successfully.`)
    } catch (error) {
      setMessage(error.response?.data?.message || "AI generation failed.")
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      setLoading(true)
      const response = await api.post("/resume", { ...formData, template: selectedTemplate })
      setResumeId(response.data._id)
      setMessage("Resume saved successfully.")
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to save resume.")
    } finally {
      setLoading(false)
    }
  }

  const handleLoad = async () => {
    if (!resumeId) {
      setMessage("Save once first or paste an ID and try again.")
      return
    }
    try {
      setLoading(true)
      const response = await api.get(`/resume/${resumeId}`)
      const resume = response.data
      setFormData({
        name: resume.name || "",
        email: resume.email || "",
        phone: resume.phone || "",
        education: resume.education || "",
        skills: resume.skills || "",
        experience: resume.experience || "",
        projects: resume.projects || "",
      })
      setSelectedTemplate(resume.template || "template1")
      setMessage("Resume loaded successfully.")
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load resume.")
    } finally {
      setLoading(false)
    }
  }

  const handleUpdate = async () => {
    if (!resumeId) {
      setMessage("No resume id found. Save first.")
      return
    }
    try {
      setLoading(true)
      await api.put(`/resume/${resumeId}`, { ...formData, template: selectedTemplate })
      setMessage("Resume updated successfully.")
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to update resume.")
    } finally {
      setLoading(false)
    }
  }

  const handleExport = async () => {
    if (!previewRef.current) return
    await exportResumeAsPdf(previewRef.current, `${formData.name || "resume"}.pdf`)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/40 to-violet-50/40 p-4 md:p-6 lg:p-8">
      <div className="mx-auto mb-5 max-w-7xl rounded-2xl border border-slate-200/70 bg-white/85 p-4 shadow-lg backdrop-blur sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-800 sm:text-3xl">
              <Sparkles size={22} className="text-indigo-600" />
              AI Resume Builder (MERN)
            </h1>
            <p className="mt-1 text-sm text-slate-600">Build, improve, save, edit, and export ATS-friendly resumes.</p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <BadgeCheck size={14} />
            Live Auto Preview
          </span>
        </div>
        <label className="mt-4 mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700">
          <Hash size={14} className="text-indigo-600" />
          Resume ID for load/update
        </label>
        <input
          value={resumeId}
          onChange={(e) => setResumeId(e.target.value)}
          placeholder="Resume ID for load/update"
          className="w-full max-w-xl rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        />
        {message && (
          <p className="mt-3 rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-2 text-sm text-indigo-700">
            {message}
          </p>
        )}
      </div>
      <section className="mx-auto grid max-w-7xl gap-5 xl:grid-cols-[1fr_1.15fr]">
        <ResumeForm
          formData={formData}
          selectedTemplate={selectedTemplate}
          aiTargetField={aiTargetField}
          aiDetails={aiDetails}
          loading={loading}
          onChange={handleChange}
          onTemplateChange={setSelectedTemplate}
          onAiTargetFieldChange={setAiTargetField}
          onAiDetailsChange={setAiDetails}
          onImprove={handleImprove}
          onGenerate={handleGenerate}
          onSave={handleSave}
          onLoad={handleLoad}
          onUpdate={handleUpdate}
          onExport={handleExport}
        />
        <ResumePreview template={selectedTemplate} data={formData} previewRef={previewRef} />
      </section>
    </main>
  )
}

export default ResumeBuilderPage
