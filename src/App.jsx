import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { OurStory } from './components/OurStory';
import { Signatures } from './components/Signatures';
import { ThreeWorlds } from './components/ThreeWorlds';
import { MenuSection } from './components/MenuSection';
import { Spaces } from './components/Spaces';
import { VisitUs } from './components/VisitUs';
import { Footer } from './components/Footer';

export function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar />

      <main id="main-content">
        <Hero />
        <Marquee />
        <OurStory />
        <Signatures />
        <ThreeWorlds />
        <MenuSection />
        <Spaces />
        <VisitUs />
      </main>

      <Footer />
    </>
  );
}

export default App;
