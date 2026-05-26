function Education() {
  return (
    <section id="education" className="section-card p-6 md:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Education & Timeline</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Academic milestones and certifications</h2>
        </div>
        <p className="max-w-xl text-slate-400">
          A clear timeline of education backed by industry certifications for data platforms, IoT, and Java fundamentals.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_0.75fr]">
        <div className="space-y-6">
          <article className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-glow">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Lovely Professional University</p>
            <h3 className="mt-3 text-2xl font-semibold text-white">B.Tech in Computer Science & Engineering</h3>
            <p className="mt-2 text-slate-300">CGPA: 7.29</p>
            <p className="mt-4 text-slate-400">
              Focused on scalable system architecture, data-driven application design, and enterprise-level development practices.
            </p>
          </article>

          <article className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-glow">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Loyola Polytechnic College</p>
            <h3 className="mt-3 text-2xl font-semibold text-white">Diploma in Computer Engineering</h3>
            <p className="mt-2 text-slate-300">Percentage: 84.5%</p>
            <p className="mt-4 text-slate-400">
              Built a strong foundation in programming, systems engineering, and practical design thinking.
            </p>
          </article>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-glow">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Certifications</p>
          <div className="mt-6 space-y-4 text-slate-300">
            <div className="rounded-3xl bg-slate-950/80 p-4">
              <p className="font-semibold text-white">Oracle Data Platform 2025 Foundations Associate</p>
              <p className="mt-2 text-sm text-slate-400">Validated knowledge of cloud data fundamentals and enterprise data strategy.</p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-4">
              <p className="font-semibold text-white">Internet of Things (NPTEL)</p>
              <p className="mt-2 text-sm text-slate-400">Completed IoT design, connectivity, and sensor data analysis coursework.</p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-4">
              <p className="font-semibold text-white">Java Programming and Data Structures (GeeksforGeeks)</p>
              <p className="mt-2 text-sm text-slate-400">Demonstrated strength in Java fundamentals, algorithms, and data structures.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
