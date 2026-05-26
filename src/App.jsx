import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-surface text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-6 md:px-8 lg:px-10">
        <Navbar />
        <main className="relative z-10 flex-1 space-y-16 pt-8">
          <Hero />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>
      </div>
    </div>
  );
}

export default App;
