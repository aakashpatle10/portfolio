import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skill';
import Projects from './pages/Project';
import Experience from './pages/Experience';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="bg-dark-bg text-white">
      <Navbar />

      <div className="snap-y snap-mandatory h-screen overflow-y-scroll scroll-smooth">
        <section id="home" className="snap-start min-h-screen w-full relative">
          <Home />
        </section>

        <section id="about" className="snap-start min-h-screen w-full relative bg-dark-bg">
          <About />
        </section>

        <section id="skills" className="snap-start min-h-screen w-full relative bg-dark-bg">
          <Skills />
        </section>

        <section id="projects" className="snap-start min-h-screen w-full relative bg-dark-bg">
          <Projects />
        </section>

        <section id="experience" className="snap-start min-h-screen w-full relative bg-dark-bg">
          <Experience />
        </section>

        <section id="contact" className="snap-start min-h-screen w-full relative bg-dark-bg">
          <Contact />
        </section>
      </div>
    </div>
  );
}

export default App;
