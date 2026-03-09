import { useRef, useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import './App.css';
import ReveaHomepage from './pages/home';
import ReveaProductsPage from './pages/product';
import ReveaAboutContact from './pages/about';
import ReveaNavbar from './components/navbar';
import ReveaFooter from './components/footer';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

function App() {
  const mainRef = useRef();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <ReveaNavbar isScrolled={isScrolled} />
      
      {/* Main Content */}
      <main 
        ref={mainRef} 
        className="relative z-10 transition-opacity duration-500"
      >
        <Routes>
          <Route path="/" element={<ReveaHomepage />} />
          <Route path="/collections" element={<ReveaProductsPage />} />
          <Route path="/about" element={<ReveaAboutContact />} />
        </Routes>
      </main>
      
      <ReveaFooter />
    </div>
  );
}

export default App;