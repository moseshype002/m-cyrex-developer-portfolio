import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import IndustryMarquee from './components/IndustryMarquee';

import MediaDiscovery from './components/MediaDiscovery';
import PersonalTutorials from './components/PersonalTutorials';

export default function App() {
  return (
    <div className="min-h-screen bg-navy-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <IndustryMarquee />

        {/* New YouTube features */}
        <MediaDiscovery />
        <PersonalTutorials />

        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}