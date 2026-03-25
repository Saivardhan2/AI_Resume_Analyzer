function TemplateTwo({ data }) {
  return (
    <div className="min-h-[700px] bg-slate-900 p-8 text-slate-100 shadow-md">
      <header className="mb-6 rounded-lg border border-slate-700 bg-slate-800 p-4">
        <h1 className="text-3xl font-bold text-cyan-300">{data.name || "Your Name"}</h1>
        <div className="mt-2 whitespace-break-spaces text-sm text-slate-300">
          <p>{data.email || "email@example.com"}</p>
          <p>{data.phone || "+1 000 000 0000"}</p>
        </div>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-lg border border-slate-700 bg-slate-800 p-4">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-cyan-300">Skills</h3>
          <p className="whitespace-break-spaces text-sm leading-6 text-slate-200">{data.skills || "List your technical and soft skills."}</p>
        </section>
        <section className="rounded-lg border border-slate-700 bg-slate-800 p-4">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-cyan-300">Education</h3>
          <p className="whitespace-break-spaces text-sm leading-6 text-slate-200">{data.education || "Add your education details."}</p>
        </section>
      </div>
      <section className="mt-4 rounded-lg border border-slate-700 bg-slate-800 p-4">
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-cyan-300">Experience</h3>
        <p className="whitespace-break-spaces text-sm leading-6 text-slate-200">{data.experience || "Highlight measurable achievements."}</p>
      </section>
      <section className="mt-4 rounded-lg border border-slate-700 bg-slate-800 p-4">
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-cyan-300">Projects</h3>
        <p className="whitespace-break-spaces text-sm leading-6 text-slate-200">{data.projects || "Showcase your best projects."}</p>
      </section>
    </div>
  )
}

export default TemplateTwo
