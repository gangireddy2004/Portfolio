function Projects() {
  return (
    <section id="projects" className="section-card p-6 md:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Featured Projects</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Selected work with cloud-native and full-stack architecture</h2>
        </div>
        <p className="max-w-xl text-slate-400">
          Each project is designed to show secure APIs, scalable deployments, and observability-focused DevOps practices.
        </p>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <article className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-glow transition hover:-translate-y-1">
          <div className="mb-4 inline-flex items-center rounded-full bg-slate-950/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-cyan-300">
            Project 1
          </div>
          <h3 className="text-2xl font-semibold text-white">Fit Track</h3>
          <p className="mt-4 text-slate-300">
            Full-Stack Personal Fitness & Analytics Platform built with a Java Spring Boot API, React frontend, JWT and Spring Security, Hibernate/JPA persistence, and live analytics visualization.
          </p>
          <div className="mt-6 space-y-3 text-sm text-slate-400">
            <p>• Secure REST API with Spring Security and modern authentication flows.</p>
            <p>• Reactive user dashboards with custom CSS mock charts for trends and performance.</p>
            <p>• Persistent analytics and fitness tracking with MySQL and ORM data modeling.</p>
          </div>
          <a href="https://github.com/gangireddy2004/FitTrack" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-white">
            View Repository
          </a>
        </article>

        <article className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-glow transition hover:-translate-y-1">
          <div className="mb-4 inline-flex items-center rounded-full bg-slate-950/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-cyan-300">
            Project 2
          </div>
          <h3 className="text-2xl font-semibold text-white">Static Web App</h3>
          <p className="mt-4 text-slate-300">
            Containerized deployment and CI/CD observability platform with Jenkins pipelines, Terraform AWS infrastructure, Docker/Nginx, Kubernetes orchestration, and Grafana dashboard mocks.
          </p>
          <div className="mt-6 space-y-3 text-sm text-slate-400">
            <p>• Automated build and deployment pipeline for modern infrastructure delivery.</p>
            <p>• Scalable Docker and Kubernetes deployment with Nginx reverse proxy.</p>
            <p>• Monitoring-ready architecture with Grafana-inspired observability visuals.</p>
          </div>
          <a href="https://github.com/gangireddy2004/devops-static-site" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-white">
            View Repository
          </a>
        </article>
      </div>
    </section>
  );
}

export default Projects;
