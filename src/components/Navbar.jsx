import { Github, Linkedin, Layers } from 'lucide-react';

const navItems = [
  { label: 'Hero', href: '#hero' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  return (
    <header className="sticky top-0 z-20 rounded-[2rem] border border-white/10 bg-glass p-4 shadow-glow backdrop-blur-xl transition-all duration-300">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <a href="#hero" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.24em] text-slate-200">
          <Layers className="h-5 w-5 text-accent" />
          <span>Portfolio</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-slate-300 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="https://github.com/gangireddy2004" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-slate-800/80 p-2 text-slate-100 transition hover:bg-accent hover:text-slate-950">
            <Github className="h-4 w-4" />
          </a>
          <a href="https://linkedin.com/in/kgangireddy" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-slate-800/80 p-2 text-slate-100 transition hover:bg-[#0a66c2] hover:text-white">
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
