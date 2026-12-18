import { useEffect, useState } from 'react';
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
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowLoader(false), 2100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden font-sans antialiased text-navy bg-[#F4F7FC]">
      {showLoader && (
        <div className="bc-loader" role="status" aria-label="Loading BlueChip North">
          <div className="bc-loader__glow" aria-hidden="true" />
          <div className="bc-loader__light-sweep" aria-hidden="true" />
          <div className="bc-loader__content">
            <div className="bc-loader__logo-wrap">
              <span className="bc-loader__halo" aria-hidden="true" />
              <span className="bc-loader__orbit bc-loader__orbit--one" aria-hidden="true" />
              <span className="bc-loader__orbit bc-loader__orbit--two" aria-hidden="true" />
              <img className="bc-loader__logo" src="/images/bluechip-footer-logo.png" alt="BlueChip North" />
            </div>
            <p className="bc-loader__eyebrow"><span /> YOUR NEXT CHAPTER STARTS HERE</p>
            <p className="bc-loader__message">Built for what’s next.</p>
            <p className="bc-loader__subline">Strategy, growth and momentum — moving forward.</p>
            <div className="bc-loader__loading-row"><div className="bc-loader__track" aria-hidden="true"><span /></div><span className="bc-loader__loading-label">LOADING</span></div>
          </div>
          <span className="bc-loader__footer"><span>BLUECHIP NORTH</span><i /><span>MOVE FORWARD</span></span>
        </div>
      )}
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
