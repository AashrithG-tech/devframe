import { useCallback, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LenisProvider } from './hooks/useLenis';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { PageTransitionProvider } from './components/PageTransition';
import { Hero } from './components/Hero';
import { Philosophy } from './components/Philosophy';
import { SelectedWork } from './components/SelectedWork';
import { Services } from './components/Services';
import { About } from './components/About';
import { Process } from './components/Process';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectDetail } from './pages/ProjectDetail';

function HomePage({ heroReady }: { heroReady: boolean }) {
  return (
    <main id="main-content" className="relative bg-[#050505]">
      <Hero ready={heroReady} />
      <Philosophy />
      <SelectedWork />
      <Services />
      <About />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <BrowserRouter>
      <LenisProvider>
        <PageTransitionProvider>
          <div className="relative min-h-screen bg-[#050505] text-[#F5F5F5]">
            <div className="noise-overlay" aria-hidden="true" />
            <CustomCursor />
            <Preloader onComplete={handlePreloaderComplete} />
            <Navbar />

            <Routes>
              <Route path="/" element={<HomePage heroReady={preloaderDone} />} />
              <Route path="/work/:slug" element={<ProjectDetail />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </PageTransitionProvider>
      </LenisProvider>
    </BrowserRouter>
  );
}

export default App;
