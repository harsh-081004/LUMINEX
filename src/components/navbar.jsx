import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Search, User } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/collections' },
  { name: 'About Us', path: '/about' }
];

export default function ReveaNavbar({ isScrolled }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const [activeLink, setActiveLink] = useState('Home');
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);

  useEffect(() => {
    const currentPath = location.pathname;
    const activeItem = navLinks.find(item => item.path === currentPath);
    if (activeItem) {
      setActiveLink(activeItem.name);
    } else {
      setActiveLink('Home');
    }
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes ripple {
          0% {
            transform: scale(0);
            opacity: 1;
          }
          100% {
            transform: scale(4);
            opacity: 0;
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out forwards;
        }
        .animate-ripple {
          animation: ripple 0.6s ease-out;
        }
      `}</style>
      
      <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ${scrolled ? 'shadow-lg' : ''}`}>
        <div className={`bg-[#FAF8F5]/95 backdrop-blur-md border-b border-orange-200/30 transition-all duration-500 ${
          scrolled ? 'shadow-md' : 'shadow-sm'
        }`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className={`flex justify-between items-center transition-all duration-500 ${
              scrolled ? 'h-16' : 'h-20'
            }`}>
              {/* Logo Section with premium styling */}
              <div className="flex-shrink-0 group cursor-pointer">
                <Link to="/" className="flex items-center space-x-3" onClick={() => window.scrollTo(0, 0)}>
                  <div className="relative">
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                    
                    {/* Rotating logo with pulse */}
                    <div className="relative bg-gradient-to-br from-orange-400 to-orange-500 p-2 rounded-full group-hover:scale-110 group-hover:rotate-180 transition-all duration-500">
                      <svg 
                        width="20" 
                        height="20" 
                        viewBox="0 0 20 20" 
                        fill="white" 
                        xmlns="http://www.w3.org/2000/svg"
                        className="group-hover:animate-pulse"
                      >
                        <path d="M10 0L12.5 7.5L20 10L12.5 12.5L10 20L7.5 12.5L0 10L7.5 7.5L10 0Z" />
                        <circle cx="10" cy="10" r="2" fill="rgba(255,255,255,0.6)" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <span className="text-3xl font-serif text-[#C2410C] tracking-wider transition-all duration-500 group-hover:text-[#EA580C] group-hover:tracking-widest">
                      Revéa
                    </span>
                  </div>
                </Link>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-8 flex-1 justify-center">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => {
                      setActiveLink(link.name);
                      window.scrollTo(0, 0);
                    }}
                    onMouseEnter={() => setHoveredLink(link.name)}
                    onMouseLeave={() => setHoveredLink(null)}
                    className="relative px-4 py-2 text-[#2c2c2c] font-medium text-sm tracking-wider uppercase group"
                  >
                    {/* Active indicator with animation */}
                    {activeLink === link.name && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#EA580C] rounded-full animate-pulse"></span>
                    )}
                    
                    {/* Hover effect background */}
                    <span className="absolute inset-0 bg-gradient-to-r from-orange-100 to-orange-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100"></span>
                    
                    {/* Animated underline on hover */}
                    <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-orange-400 to-orange-500 group-hover:w-full group-hover:left-0 transition-all duration-300 rounded-full"></span>
                    
                    <span className="relative z-10 group-hover:text-[#EA580C] transition-all duration-300 group-hover:tracking-widest">
                      {link.name}
                    </span>
                    
                    {/* Sparkle effect on hover */}
                    {hoveredLink === link.name && (
                      <>
                        <span className="absolute top-0 right-0 w-1 h-1 bg-orange-400 rounded-full animate-ping"></span>
                        <span className="absolute top-1 right-2 w-1 h-1 bg-orange-300 rounded-full animate-ping" style={{ animationDelay: '0.2s' }}></span>
                      </>
                    )}
                  </Link>
                ))}
              </div>

              {/* Desktop CTA */}
              <div className="hidden md:flex items-center space-x-3">
                <button className="relative ml-2 px-6 py-3 font-semibold text-sm tracking-wider uppercase overflow-hidden rounded-lg group bg-[#EA580C] hover:bg-[#C2410C] transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105">
                  {/* Gradient overlay */}
                  <span className="absolute inset-0 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  
                  {/* Pulse effect */}
                  <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 animate-pulse"></span>
                  
                  {/* Shimmer effect */}
                  <span className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-50 group-hover:animate-shimmer"></span>
                  
                  {/* Ripple effect on click */}
                  <span className="absolute inset-0 rounded-lg bg-white opacity-0 group-active:opacity-30 group-active:animate-ripple pointer-events-none"></span>
                  
                  <span className="relative z-10 text-white group-hover:tracking-widest transition-all duration-300">Shop Now</span>
                </button>
              </div>

              {/* Mobile Menu Toggle */}
              <div className="md:hidden flex items-center space-x-3">
                <button className="relative p-2 rounded-xl group hover:bg-orange-50 transition-colors duration-300">
                  <ShoppingBag className="w-5 h-5 text-[#2c2c2c] relative z-10 group-hover:text-[#EA580C] transition-colors duration-300" />
                  <span className="absolute -top-1 -right-1 bg-[#EA580C] text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center animate-bounce">3</span>
                </button>
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="relative p-2 rounded-xl group hover:bg-orange-50 transition-all duration-300"
                >
                  {isMenuOpen ? 
                    <X className="w-6 h-6 text-[#2c2c2c] relative z-10 transition-all duration-300 rotate-90 group-hover:text-[#EA580C]" /> : 
                    <Menu className="w-6 h-6 text-[#2c2c2c] relative z-10 transition-all duration-300 group-hover:scale-110 group-hover:text-[#EA580C]" />
                  }
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#FAF8F5] border-b border-orange-200/30 shadow-lg animate-slideDown">
            <div className="px-4 pt-2 pb-4 space-y-2">
              {navLinks.map((link, index) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="relative block px-5 py-4 text-[#2c2c2c] font-medium text-sm tracking-wide uppercase rounded-lg group hover:bg-gradient-to-r hover:from-orange-50 hover:to-orange-100 transition-all duration-300 overflow-hidden"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setActiveLink(link.name);
                    window.scrollTo(0, 0);
                  }}
                  style={{ 
                    animationDelay: `${index * 75}ms`,
                    animation: 'slideDown 0.3s ease-out forwards'
                  }}
                >
                  {/* Active indicator */}
                  <span className={`absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-orange-400 to-orange-600 transition-all duration-300 ${
                    activeLink === link.name ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
                  }`}></span>
                  
                  {/* Hover shimmer */}
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-200/50 to-transparent opacity-0 group-hover:opacity-100 translate-x-[-100%] group-hover:translate-x-[100%] transition-all duration-700"></span>
                  
                  <span className="relative z-10 group-hover:text-[#EA580C] group-hover:translate-x-2 transition-all duration-300 inline-block">
                    {link.name}
                  </span>
                  
                  {/* Arrow indicator on hover */}
                  <span className="absolute right-5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 translate-x-[-10px] transition-all duration-300 text-[#EA580C]">→</span>
                </Link>
              ))}
              
              {/* Mobile CTA */}
              <button className="relative w-full mt-4 px-6 py-4 font-semibold text-sm tracking-wider uppercase overflow-hidden rounded-lg group bg-gradient-to-r from-[#EA580C] to-[#C2410C] transition-all duration-300 shadow-md hover:shadow-xl hover:scale-[1.02]">
                <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
                <span className="relative z-10 text-white">Shop Now</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}