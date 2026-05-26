const skillGroups = [
  {
    title: 'Languages',
    items: ['Java', 'JavaScript', 'C++'],
  },
  {
    title: 'Frameworks & Web',
    items: ['React.js', 'Spring Boot', 'Spring Security', 'HTML5', 'CSS3'],
  },
  {
    title: 'DevOps & Cloud',
    items: ['Docker', 'Kubernetes', 'Terraform', 'Nginx', 'Grafana'],
  },
  {
    title: 'Core Competencies',
    items: ['Data Structures & Algorithms', 'Problem-Solving', 'REST APIs', 'MySQL'],
  },
];

function Skills() {
  return (
    <section id="skills" className="section-card p-6 md:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Skills Matrix</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Technical proficiency across platforms and pipelines</h2>
        </div>
        <p className="max-w-xl text-slate-400">
          Responsive, glassmorphism-infused skill cards highlight a multidimensional developer profile with full-stack and cloud-native capabilities.
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {skillGroups.map((group) => (
          <div key={group.title} className="group rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 transition hover:-translate-y-1 hover:border-accent hover:bg-slate-800/90">
            <h3 className="text-xl font-semibold text-white">{group.title}</h3>
            <div className="mt-5 space-y-3">
              {group.items.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-3xl border border-white/5 bg-slate-950/80 px-4 py-3 text-sm text-slate-300 transition group-hover:bg-slate-900/90">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent2" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
