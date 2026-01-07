import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Roadmap from './components/Roadmap';
import SuccessStories from './components/SuccessStories';
import SmartAssistant from './components/SmartAssistant';
import ImpactViz from './components/ImpactViz';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ConsultantProfile from './components/ConsultantProfile';
import CaseStudiesPage from './components/CaseStudiesPage';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'case-studies'>('home');

  useEffect(() => {
    // Force the page to start at the top on load/refresh
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  const handleNavigate = (page: string) => {
    if (page === 'case-studies') {
        setCurrentPage('case-studies');
        window.scrollTo(0, 0);
    } else {
        setCurrentPage('home');
        // Handle hash navigation after state update
        if (page.startsWith('#')) {
            setTimeout(() => {
                const element = document.querySelector(page);
                if (element) element.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
             window.scrollTo(0, 0);
        }
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-gold selection:text-brand-dark">
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      
      <main>
        {currentPage === 'home' ? (
            <>
                <Hero />
                <Services />
                <ConsultantProfile />
                <Roadmap />
                <SuccessStories onNavigate={handleNavigate} />
                <ImpactViz />
                <SmartAssistant />
                <FAQ />
                
                {/* Scheduling Mockup Section */}
                <section id="schedule" className="py-24 bg-gradient-to-b from-brand-dark to-black">
                    <div className="max-w-3xl mx-auto px-4 text-center">
                        <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">Ready to turn on the <span className="text-brand-gold">light</span>?</h2>
                        <p className="text-gray-400 mb-8">Schedule a free 15-minute discovery call with our specialists.</p>
                        
                        <div className="bg-white rounded-lg p-1 max-w-md mx-auto flex">
                            <input type="email" placeholder="Enter your email" className="flex-1 p-3 rounded-l-md text-brand-dark outline-none" />
                            <button className="bg-brand-dark text-white px-6 py-3 rounded-md font-bold hover:bg-brand-accent transition-colors">
                                Book Now
                            </button>
                        </div>
                    </div>
                </section>
            </>
        ) : (
            <CaseStudiesPage />
        )}
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;