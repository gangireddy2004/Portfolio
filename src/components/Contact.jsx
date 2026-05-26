import { Mail, MapPin, Send } from 'lucide-react';

function Contact() {
  return (
    <section id="contact" className="section-card p-6 md:p-8">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Let&apos;s build resilient digital experiences together</h2>
          <p className="mt-4 max-w-xl text-slate-400">
            Reach out for full-stack architecture, cloud pipeline delivery, or collaborative DevOps projects.
          </p>

          <div className="mt-8 space-y-4 rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-glow">
            <div className="flex items-center gap-3 text-slate-100">
              <MapPin className="h-5 w-5 text-accent" />
              <span>Andhra Pradesh, India</span>
            </div>
            <div className="flex items-center gap-3 text-slate-100">
              <Mail className="h-5 w-5 text-accent" />
              <span>gangireddykalluru3@gmail.com</span>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-glow backdrop-blur-xl">
          <form className="space-y-5">
            <label className="block text-sm font-medium text-slate-200">
              Name
              <input
                type="text"
                placeholder="Kalluru Gangireddy"
                className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </label>
            <label className="block text-sm font-medium text-slate-200">
              Email
              <input
                type="email"
                placeholder="you@example.com"
                className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </label>
            <label className="block text-sm font-medium text-slate-200">
              Message
              <textarea
                rows="5"
                placeholder="Tell me about your next project..."
                className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </label>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-3xl bg-accent px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              <Send className="h-4 w-4" />
              Send Message
            </button>
          </form>
        </div>
      </div>

      <footer className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-500">
        Crafted with performance-first UI, glassmorphism, and modern deployment-ready design.
      </footer>
    </section>
  );
}

export default Contact;
