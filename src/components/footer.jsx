import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube, Heart } from 'lucide-react';

export default function ReveaFooter() {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/collections' },
    { name: 'About Us', path: '/about' }
  ];

  const collections = [
    { name: 'Rings', path: '/collections' },
    { name: 'Necklaces', path: '/collections' },
    { name: 'Bracelets', path: '/collections' },
    { name: 'Earrings', path: '/collections' }
  ];

  const customerService = [
    { name: 'Shipping & Returns', href: '#shipping' },
    { name: 'Size Guide', href: '#size-guide' },
    { name: 'Care Instructions', href: '#care' },
    { name: 'FAQs', href: '#faqs' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#facebook', name: 'Facebook' },
    { icon: Instagram, href: '#instagram', name: 'Instagram' },
    { icon: Twitter, href: '#twitter', name: 'Twitter' },
    { icon: Youtube, href: '#youtube', name: 'Youtube' }
  ];

  return (
    <footer className="relative bg-gradient-to-br from-amber-50 via-white to-amber-50 border-t border-amber-200/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          
          <div className="lg:col-span-2">
            <Link to="/" onClick={() => window.scrollTo(0, 0)} className="flex items-center space-x-3 mb-6 group cursor-pointer">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full blur-md opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-amber-500 to-amber-700 p-2 rounded-full group-hover:scale-110 transition-transform duration-500">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
              </div>
              <span className="text-3xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-800 via-amber-600 to-amber-800">
                Revéa
              </span>
            </Link>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              Discover timeless elegance with our exquisite collection of handcrafted jewelry. Each piece tells a story of luxury and sophistication.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a href="tel:+1234567890" className="flex items-center space-x-3 text-gray-600 hover:text-amber-700 transition-colors group">
                <div className="relative p-2 rounded-lg group-hover:bg-amber-50 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-sm">+1 (234) 567-890</span>
              </a>
              
              <a href="mailto:info@revea.com" className="flex items-center space-x-3 text-gray-600 hover:text-amber-700 transition-colors group">
                <div className="relative p-2 rounded-lg group-hover:bg-amber-50 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm">info@revea.com</span>
              </a>
              
              <div className="flex items-center space-x-3 text-gray-600 group">
                <div className="relative p-2 rounded-lg">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-sm">123 Luxury Avenue, NY 10001</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-6 tracking-wide">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path}
                    className="relative text-gray-600 hover:text-amber-700 transition-colors group inline-block"
                    onClick={() => window.scrollTo(0, 0)}
                  >
                    <span className="text-sm">{link.name}</span>
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-amber-600 group-hover:w-full transition-all duration-300"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-6 tracking-wide">Collections</h3>
            <ul className="space-y-3">
              {collections.map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.path}
                    className="relative text-gray-600 hover:text-amber-700 transition-colors group inline-block"
                    onClick={() => window.scrollTo(0, 0)}
                  >
                    <span className="text-sm">{item.name}</span>
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-amber-600 group-hover:w-full transition-all duration-300"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-6 tracking-wide">Support</h3>
            <ul className="space-y-3">
              {customerService.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href}
                    className="relative text-gray-600 hover:text-amber-700 transition-colors group inline-block"
                  >
                    <span className="text-sm">{item.name}</span>
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-amber-600 group-hover:w-full transition-all duration-300"></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="mt-12 flex justify-center space-x-4">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="relative p-4 rounded-2xl group overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-br from-amber-400/0 to-amber-600/0 group-hover:from-amber-400/30 group-hover:to-amber-600/40 backdrop-blur-md transition-all duration-500 rounded-2xl"></span>
                <span className="absolute inset-0 border-2 border-amber-400/0 group-hover:border-amber-400/60 rounded-2xl transition-all duration-500"></span>
                <span className="absolute inset-0 bg-amber-300/0 group-hover:bg-amber-300/20 blur-xl transition-all duration-500"></span>
                <Icon className="w-5 h-5 text-gray-700 group-hover:text-amber-900 relative z-10 transition-all duration-300 group-hover:scale-110" />
              </a>
            );
          })}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-amber-200/40 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-600 text-center md:text-left">
              © 2024 Revéa Jewelry. All rights reserved.
            </p>
            
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <span>Crafted with</span>
              <Heart className="w-4 h-4 text-amber-600 fill-amber-600 animate-pulse" />
              <span>for luxury</span>
            </div>
            
            <div className="flex space-x-6">
              <a href="#privacy" className="text-sm text-gray-600 hover:text-amber-700 transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-sm text-gray-600 hover:text-amber-700 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}