import { Eye } from "lucide-react"
import TemplateOne from "./TemplateOne"
import TemplateTwo from "./TemplateTwo"

function ResumePreview({ template, data, previewRef }) {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white/80 p-4 shadow-lg backdrop-blur sm:p-5">
      <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
        <h2 className="flex items-center gap-2 text-base font-semibold text-slate-800">
          <Eye size={18} className="text-indigo-600" />
          Live Preview
        </h2>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
          {template === "template2" ? "Modern Dark" : "Classic Professional"}
        </span>
      </div>
      <div ref={previewRef} className="mx-auto max-w-[800px]">
        {template === "template2" ? <TemplateTwo data={data} /> : <TemplateOne data={data} />}
      </div>
    </div>
  )
}

export default ResumePreview
