const Section = ({ title, children }) => (
  <section className="mb-4">
    <h3 className="mb-2 border-b border-slate-300 pb-1 text-sm font-semibold uppercase tracking-wider text-slate-700">
      {title}
    </h3>
    <div className="whitespace-break-spaces text-sm leading-6 text-slate-700">{children}</div>
  </section>
)

function TemplateOne({ data }) {
  return (
    <div className="min-h-[700px] bg-white p-8 text-slate-800 shadow-md">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold">{data.name || "Your Name"}</h1>
        <p className="mt-1 whitespace-break-spaces text-sm text-slate-600">
          {data.email || "email@example.com"} | {data.phone || "+1 000 000 0000"}
        </p>
      </header>
      <Section title="Education">{data.education || "Add your education details."}</Section>
      <Section title="Skills">{data.skills || "List your technical and soft skills."}</Section>
      <Section title="Experience">{data.experience || "Highlight measurable achievements."}</Section>
      <Section title="Projects">{data.projects || "Showcase your best projects."}</Section>
    </div>
  )
}

export default TemplateOne
