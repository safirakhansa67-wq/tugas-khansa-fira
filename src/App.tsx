import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Stats from '@/components/Stats';
import Programs from '@/components/Programs';
import Facilities from '@/components/Facilities';
import News from '@/components/News';
import CTA from '@/components/CTA';
import Faculty from '@/components/Faculty';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats />
        <Programs />
        <Facilities />
        <News />
        <CTA />
        <Faculty />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
