import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import MeetMike from './components/MeetMike';
import Divisions from './components/Divisions';
import Testimonials from './components/Testimonials';
import Stats from './components/Stats';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden font-sans antialiased text-navy bg-[#F4F7FC]">
      <Header />
      <main>
        <Hero />
        <Services />
        <MeetMike />
        <Divisions />
        <Testimonials />
        <Stats />
        <Contact />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
