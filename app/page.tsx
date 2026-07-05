// app/page.tsx
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Service';
// Certifications (Supabase-backed)
import Certifications from '@/app/components/Certifications';
import Projects from './components/Projects';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';


export default function Home() {
  return (
    <>
      <Navbar />
      {/* Section Principale */}
      <Hero />
      {/* Section À propos */}
      <About />
      {/* Section Services */}
      <Services />
      {/* Section Certifications dynamiques */}
      <Certifications />
      {/* Section Projets dynamiques */}
      < Projects  />
      {/* Section Contact */}
      <ContactSection />
      {/* Section Footer */}
      <Footer />
    </>
  );
}