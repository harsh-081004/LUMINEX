import React, { useState } from 'react';
import { Sparkles, Mail, Phone, MapPin, Send, Award, Users, Heart, Clock, Instagram, Facebook, Twitter, Check } from 'lucide-react';

export default function ReveaAboutContact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const stats = [
    { icon: Award, value: '25+', label: 'Years Experience' },
    { icon: Users, value: '50K+', label: 'Happy Customers' },
    { icon: Heart, value: '100K+', label: 'Jewelry Pieces Sold' },
    { icon: Clock, value: '24/7', label: 'Customer Support' }
  ];

  const values = [
    {
      icon: '💎',
      title: 'Exceptional Quality',
      description: 'We source only the finest diamonds and precious metals, ensuring every piece meets our rigorous standards of excellence.'
    },
    {
      icon: '✨',
      title: 'Timeless Design',
      description: 'Our master craftsmen blend traditional techniques with contemporary aesthetics to create jewelry that transcends trends.'
    },
    {
      icon: '🤝',
      title: 'Customer Trust',
      description: 'Building lasting relationships through transparency, authenticity, and unwavering commitment to customer satisfaction.'
    },
    {
      icon: '🌍',
      title: 'Ethical Sourcing',
      description: 'Every diamond is conflict-free and ethically sourced, supporting responsible mining practices worldwide.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-amber-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-amber-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-600" />
            <span className="text-2xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-800 via-amber-500 to-amber-800">
              Revéa
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-gray-600 hover:text-amber-600 transition-colors">About</a>
            <a href="#contact" className="text-gray-600 hover:text-amber-600 transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-64 h-64 bg-amber-300 rounded-full blur-[120px] animate-float"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-amber-400 rounded-full blur-[120px] animate-float-delayed"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block bg-amber-100 text-amber-800 px-6 py-2 rounded-full text-sm font-semibold mb-6">
            Est. 1999
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-800 via-amber-500 to-amber-800 mb-6 animate-gradient">
            Our Story
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
            For over two decades, Revéa has been crafting extraordinary jewelry that celebrates life's most precious moments. Our journey began with a simple vision: to create timeless pieces that become cherished heirlooms.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-gradient-to-r from-amber-600 to-amber-500">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="text-center text-white">
                  <Icon className="w-12 h-12 mx-auto mb-4 opacity-90" />
                  <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                  <div className="text-amber-100 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-white via-amber-50/50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <div 
                key={idx}
                className="text-center p-8 rounded-3xl bg-white border-2 border-amber-200/40 hover:border-amber-400 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="text-6xl mb-4 animate-bounce-subtle">{value.icon}</div>
                <h3 className="text-xl font-serif text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-gradient-to-br from-amber-50 via-white to-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600">We'd love to hear from you</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border-2 border-amber-200/40">
              <h3 className="text-2xl font-serif text-gray-800 mb-6">Send us a Message</h3>
              
              {formSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-10 h-10 text-green-600" />
                  </div>
                  <h4 className="text-2xl font-serif text-gray-800 mb-2">Thank You!</h4>
                  <p className="text-gray-600">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:outline-none transition-colors"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:outline-none transition-colors"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:outline-none transition-colors resize-none"
                      placeholder="Tell us more about your inquiry..."
                    />
                  </div>

                  <button 
                    onClick={handleSubmit}
                    className="w-full relative px-8 py-4 font-semibold text-base tracking-wider uppercase overflow-hidden rounded-xl group"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 group-hover:from-amber-500 group-hover:via-amber-400 group-hover:to-amber-500 transition-all duration-500"></span>
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></span>
                    <span className="relative z-10 text-white flex items-center justify-center gap-2">
                      Send Message
                      <Send className="w-5 h-5" />
                    </span>
                  </button>
                </div>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              {/* Contact Cards */}
              <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-amber-200/40 hover:border-amber-400 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif text-gray-800 mb-2">Visit Our Boutique</h4>
                    <p className="text-gray-600 leading-relaxed">
                      123 Luxury Avenue<br />
                      Diamond District<br />
                      New York, NY 10001
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-amber-200/40 hover:border-amber-400 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif text-gray-800 mb-2">Call Us</h4>
                    <p className="text-gray-600 leading-relaxed">
                      +1 (800) 123-4567<br />
                      Mon - Sat: 10AM - 8PM<br />
                      Sunday: 12PM - 6PM
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-amber-200/40 hover:border-amber-400 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif text-gray-800 mb-2">Email Us</h4>
                    <p className="text-gray-600 leading-relaxed">
                      info@revea-jewelry.com<br />
                      support@revea-jewelry.com
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-3xl p-8 border-2 border-amber-200/40">
                <h4 className="text-xl font-serif text-gray-800 mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <button className="w-12 h-12 rounded-xl bg-white hover:bg-amber-600 hover:text-white text-gray-700 flex items-center justify-center transition-all hover:scale-110 shadow-md">
                    <Instagram className="w-6 h-6" />
                  </button>
                  <button className="w-12 h-12 rounded-xl bg-white hover:bg-amber-600 hover:text-white text-gray-700 flex items-center justify-center transition-all hover:scale-110 shadow-md">
                    <Facebook className="w-6 h-6" />
                  </button>
                  <button className="w-12 h-12 rounded-xl bg-white hover:bg-amber-600 hover:text-white text-gray-700 flex items-center justify-center transition-all hover:scale-110 shadow-md">
                    <Twitter className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes floatDelayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes bounceSubtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: floatDelayed 8s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spinSlow 20s linear infinite;
        }
        
        .animate-bounce-subtle {
          animation: bounceSubtle 2s ease-in-out infinite;
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
}