import { Brain, Download, FilePenLine, FolderOpen, Save, Sparkles, SwatchBook } from "lucide-react"

const fields = [
  { name: "name", label: "Name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Phone", type: "text" },
]

const textAreas = [
  { name: "education", label: "Education" },
  { name: "skills", label: "Skills" },
  { name: "experience", label: "Experience" },
  { name: "projects", label: "Projects" },
]

function ResumeForm({
  formData,
  selectedTemplate,
  aiTargetField,
  aiDetails,
  loading,
  onChange,
  onTemplateChange,
  onAiTargetFieldChange,
  onAiDetailsChange,
  onImprove,
  onGenerate,
  onSave,
  onLoad,
  onUpdate,
  onExport,
}) {
  return (
    <div className="space-y-5 rounded-2xl border border-slate-200/70 bg-white/85 p-5 shadow-lg backdrop-blur sm:p-6">
      <h2 className="flex items-center gap-2 text-xl font-semibold text-slate-800">
        <FilePenLine size={20} className="text-indigo-600" />
        Resume Builder
      </h2>
      <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
          <SwatchBook size={16} className="text-indigo-600" />
          Template
        </label>
        <select
          value={selectedTemplate}
          onChange={(e) => onTemplateChange(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        >
          <option value="template1">Classic Professional</option>
          <option value="template2">Modern Dark</option>
        </select>
      </div>
      {fields.map((field) => (
        <div key={field.name}>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">{field.label}</label>
          <input
            type={field.type}
            name={field.name}
            value={formData[field.name]}
            onChange={onChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          />
        </div>
      ))}
      {textAreas.map((field) => (
        <div key={field.name}>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">{field.label}</label>
          <textarea
            rows={5}
            name={field.name}
            value={formData[field.name]}
            onChange={onChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          />
          {(field.name === "experience" || field.name === "projects") && (
            <button
              type="button"
              onClick={() => onImprove(field.name)}
              disabled={loading}
              className="mt-2 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:opacity-60"
            >
              <Sparkles size={15} />
              {loading ? "Improving..." : `AI Improve ${field.label}`}
            </button>
          )}
        </div>
      ))}
      <div className="rounded-xl border border-violet-200 bg-violet-50/70 p-4">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-violet-900">
          <Brain size={16} />
          AI Generate from Details
        </h3>
        <p className="mt-1 text-xs text-slate-600">Add raw details and AI will generate polished text.</p>
        <select
          value={aiTargetField}
          onChange={(e) => onAiTargetFieldChange(e.target.value)}
          className="mt-3 w-full rounded-lg border border-violet-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
        >
          <option value="education">Education</option>
          <option value="skills">Skills</option>
          <option value="experience">Experience</option>
          <option value="projects">Projects</option>
        </select>
        <textarea
          rows={4}
          value={aiDetails}
          onChange={(e) => onAiDetailsChange(e.target.value)}
          placeholder="Paste raw points, metrics, tools, and responsibilities..."
          className="mt-2 w-full rounded-lg border border-violet-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
        />
        <button
          type="button"
          onClick={onGenerate}
          disabled={loading}
          className="mt-2 inline-flex items-center gap-2 rounded-lg bg-violet-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-violet-700 disabled:opacity-60"
        >
          <Sparkles size={15} />
          {loading ? "Generating..." : "Generate with AI"}
        </button>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <button onClick={onSave} className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700">
          <Save size={16} />
          Save Resume
        </button>
        <button onClick={onLoad} className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-800 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-900">
          <FolderOpen size={16} />
          Load Last Resume
        </button>
        <button onClick={onUpdate} className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700">
          <FilePenLine size={16} />
          Update Resume
        </button>
        <button onClick={onExport} className="inline-flex items-center justify-center gap-2 rounded-lg bg-rose-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700">
          <Download size={16} />
          Download PDF
        </button>
      </div>
    </div>
  )
}

export default ResumeForm
