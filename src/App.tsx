import React from 'react';
const Navbar = React.lazy(() => import('./components/Navbar'));
const Hero = React.lazy(() => import('./components/Hero'));
const ProblemSection = React.lazy(() => import('./components/ProblemSection'));
const RightsSection = React.lazy(() => import('./components/RightsSection'));
const AboutSection = React.lazy(() => import('./components/AboutSection'));
const ProcessSection = React.lazy(() => import('./components/ProcessSection'));
const ContactSection = React.lazy(() => import('./components/ContactSection'));
const Footer = React.lazy(() => import('./components/Footer'));
const SocialProofCarousel = React.lazy(() => import('./components/SocialProofCarousel'));

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans">
      <React.Suspense fallback={<div className="h-screen w-full flex items-center justify-center">Loading...</div>}>
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <ProblemSection />
          <RightsSection />
          <AboutSection />
          <SocialProofCarousel />
          <ProcessSection />
          <ContactSection />
        </main>
        <Footer />
      </React.Suspense>
    </div>
  );
};

export default App;