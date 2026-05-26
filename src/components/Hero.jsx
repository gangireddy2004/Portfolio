import { Code, Github, Linkedin } from 'lucide-react';

function Hero() {
  return (
    <section id="hero" className="section-card overflow-hidden p-6 md:p-8">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/70 px-4 py-2 text-xs uppercase tracking-[0.25em] text-cyan-300 shadow-sm">
            Full-Stack Developer & DevOps Enthusiast
          </span>
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              I&apos;m <span className="text-accent2">Kalluru Gangireddy</span>
            </h1>
            <p className="mt-4 max-w-2xl text-slate-300 sm:text-lg">
              Focus on architecture of high-performance Full-Stack applications using Java and React,
              alongside containerized, resilient cloud pipelines built to scale.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="https://github.com/gangireddy2004"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              <Github className="mr-2 h-4 w-4" />
              GitHub Profile
            </a>
            <a
              href="https://linkedin.com/in/kgangireddy"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-accent hover:text-white"
            >
              <Linkedin className="mr-2 h-4 w-4" />
              LinkedIn
            </a>
          </div>

          <div className="grid gap-3 rounded-3xl border border-white/10 bg-slate-950/70 p-5 shadow-2xl shadow-black/20 sm:grid-cols-3">
            <div className="rounded-3xl bg-slate-900/90 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Experience</p>
              <p className="mt-3 text-2xl font-semibold text-white">Java • React • Cloud</p>
            </div>
            <div className="rounded-3xl bg-slate-900/90 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Pipeline</p>
              <p className="mt-3 text-2xl font-semibold text-white">Containerized CI/CD</p>
            </div>
            <div className="rounded-3xl bg-slate-900/90 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Monitoring</p>
              <p className="mt-3 text-2xl font-semibold text-white">Grafana & Kubernetes</p>
            </div>
          </div>
        </div>

        <div className="relative rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-glow backdrop-blur-xl flex items-center justify-center">
          <div className="w-full flex flex-col items-center gap-3">
            <div className="relative">
              <div className="overflow-hidden rounded-full border-4 border-white/5 shadow-xl">
                <img
                  src="/photo.png"
                  alt="Kalluru Gangireddy"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.tried) {
                      img.dataset.tried = '1';
                      img.src = '/gangireddy.png';
                    } else if (img.dataset.tried === '1') {
                      img.dataset.tried = '2';
                      img.src = '/photo.jpg';
                    } else {
                      img.style.display = 'none';
                    }
                  }}
                  className="w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 object-cover transition-transform duration-300 ease-out hover:scale-105"
                />
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-white">Kalluru Gangireddy</p>
              <p className="mt-1 text-xs text-slate-400">Full-Stack Developer & DevOps Enthusiast</p>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
