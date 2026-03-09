import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Star, Sparkles, Filter, ChevronDown, ArrowRight, Eye, Zap } from 'lucide-react';

export default function ReveaProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [wishlist, setWishlist] = useState([]);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const products = [
    {
      id: 1,
      name: "Eternal Radiance Diamond Ring",
      category: "rings",
      price: 12499,
      originalPrice: 14999,
      rating: 4.9,
      reviews: 127,
      image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&h=600&fit=crop&q=80",
      badge: "Best Seller",
      badgeColor: "bg-amber-500",
      discount: 17
    },
    {
      id: 2,
      name: "Royal Heritage Necklace",
      category: "necklaces",
      price: 18999,
      originalPrice: 22999,
      rating: 5.0,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop&q=80",
      badge: "New Arrival",
      badgeColor: "bg-rose-500",
      discount: 17
    },
    {
      id: 3,
      name: "Celestial Pearl Earrings",
      category: "earrings",
      price: 8499,
      originalPrice: 9999,
      rating: 4.8,
      reviews: 203,
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop&q=80",
      badge: "Trending",
      badgeColor: "bg-purple-500",
      discount: 15
    },
    {
      id: 4,
      name: "Infinity Diamond Bracelet",
      category: "bracelets",
      price: 15999,
      originalPrice: 18999,
      rating: 4.9,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop&q=80",
      badge: "Limited Edition",
      badgeColor: "bg-blue-500",
      discount: 16
    },
    {
      id: 5,
      name: "Sapphire Dreams Ring",
      category: "rings",
      price: 14999,
      originalPrice: 17999,
      rating: 4.7,
      reviews: 98,
      image: "https://images.unsplash.com/photo-1602751584552-8ba73ace91a5?w=600&h=600&fit=crop&q=80",
      badge: "Sale",
      badgeColor: "bg-red-500",
      discount: 17
    },
    {
      id: 6,
      name: "Golden Empress Set",
      category: "sets",
      price: 28999,
      originalPrice: 35999,
      rating: 5.0,
      reviews: 67,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop&q=80",
      badge: "Premium",
      badgeColor: "bg-yellow-600",
      discount: 19
    },
    {
      id: 7,
      name: "Platinum Elegance Ring",
      category: "rings",
      price: 16999,
      originalPrice: 19999,
      rating: 4.9,
      reviews: 142,
      image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop&q=80",
      badge: "Best Seller",
      badgeColor: "bg-amber-500",
      discount: 15
    },
    {
      id: 8,
      name: "Diamond Cascade Necklace",
      category: "necklaces",
      price: 22999,
      originalPrice: 26999,
      rating: 5.0,
      reviews: 76,
      image: "https://images.unsplash.com/photo-1596944924616-7b38e0cf46c2?w=600&h=600&fit=crop&q=80",
      badge: "New Arrival",
      badgeColor: "bg-rose-500",
      discount: 15
    }
  ];

  const categories = [
    { id: 'all', name: 'All Jewelry', count: 8, icon: '💎' },
    { id: 'rings', name: 'Rings', count: 3, icon: '💍' },
    { id: 'necklaces', name: 'Necklaces', count: 2, icon: '📿' },
    { id: 'earrings', name: 'Earrings', count: 1, icon: '👂' },
    { id: 'bracelets', name: 'Bracelets', count: 1, icon: '⌚' },
    { id: 'sets', name: 'Sets', count: 1, icon: '✨' }
  ];

  const toggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#FAF8F5] overflow-hidden">
      <style>{`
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
          50% { transform: translateY(-15px); }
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

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(234, 88, 12, 0.3); }
          50% { box-shadow: 0 0 40px rgba(234, 88, 12, 0.6); }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-5deg); }
          75% { transform: rotate(5deg); }
        }

        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.1); }
          50% { transform: scale(1); }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spinSlow 8s linear infinite;
        }
        
        .animate-bounce-subtle {
          animation: bounceSubtle 2s ease-in-out infinite;
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        .animate-slide-in-left {
          animation: slideInLeft 0.6s ease-out forwards;
        }

        .animate-slide-in-right {
          animation: slideInRight 0.6s ease-out forwards;
        }

        .animate-scale-in {
          animation: scaleIn 0.5s ease-out forwards;
        }

        .animate-wiggle {
          animation: wiggle 0.5s ease-in-out;
        }

        .animate-heartbeat {
          animation: heartbeat 1s ease-in-out infinite;
        }

        .perspective-1000 {
          perspective: 1000px;
        }

        .rotate-y-12 {
          transform: rotateY(12deg);
        }

        .hover-lift {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hover-lift:hover {
          transform: translateY(-12px) scale(1.02);
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section with Floating Elements */}
        <div className="text-center mb-16 pt-24 relative">
          {/* Floating sparkles */}
          <div className="absolute top-0 left-1/4 animate-float">
            <Sparkles className="w-8 h-8 text-orange-400 opacity-30" />
          </div>
          <div className="absolute top-12 right-1/4 animate-float" style={{ animationDelay: '0.5s' }}>
            <Sparkles className="w-6 h-6 text-orange-300 opacity-40" />
          </div>
          
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-5xl md:text-7xl font-serif text-[#C2410C] mb-6 animate-gradient bg-gradient-to-r from-[#C2410C] via-[#EA580C] to-[#C2410C] bg-clip-text text-transparent">
              Diamond Collection
            </h1>
            <p className="text-xl text-[#6b6b6b] max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Discover our curated selection of exquisite jewelry pieces, each crafted to perfection
            </p>
          </div>

          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4 mt-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="h-0.5 w-20 bg-gradient-to-r from-transparent to-orange-300"></div>
            <Sparkles className="w-5 h-5 text-[#EA580C] animate-spin-slow" />
            <div className="h-0.5 w-20 bg-gradient-to-l from-transparent to-orange-300"></div>
          </div>
        </div>

        {/* Filters & Sort */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          {/* Categories with Icons */}
          <div className="flex flex-wrap gap-3 animate-slide-in-left">
            {categories.map((cat, idx) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`group relative px-6 py-3 rounded-xl font-medium transition-all duration-300 overflow-hidden ${
                  selectedCategory === cat.id
                    ? 'bg-[#EA580C] text-white shadow-lg scale-105 animate-pulse-glow'
                    : 'bg-white border-2 border-orange-200 text-[#2c2c2c] hover:border-[#EA580C] hover:scale-105'
                }`}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {/* Shimmer effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
                
                <span className="relative flex items-center gap-2">
                  <span className="text-xl group-hover:animate-wiggle">{cat.icon}</span>
                  {cat.name}
                  <span className="text-sm opacity-75">({cat.count})</span>
                </span>
              </button>
            ))}
          </div>

          {/* Sort Dropdown with Animation */}
          <div className="relative animate-slide-in-right">
            <button className="group flex items-center gap-2 px-6 py-3 bg-white border-2 border-orange-200 rounded-xl hover:border-[#EA580C] transition-all hover:scale-105 hover:shadow-lg">
              <Filter className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
              <span className="font-medium text-[#2c2c2c]">Sort: Featured</span>
              <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="group relative bg-white rounded-3xl overflow-hidden border-2 border-orange-200/40 hover:border-orange-400 transition-all duration-500 hover:shadow-2xl hover-lift perspective-1000 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Discount Badge */}
              <div className="absolute top-4 left-4 z-20">
                <div className={`${product.badgeColor} text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg animate-bounce-subtle`}>
                  {product.badge}
                </div>
                <div className="mt-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
                  -{product.discount}%
                </div>
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center z-20 hover:scale-110 transition-all shadow-lg ${
                  wishlist.includes(product.id) ? 'animate-heartbeat' : ''
                }`}
              >
                <Heart 
                  className={`w-5 h-5 transition-all duration-300 ${
                    wishlist.includes(product.id) 
                      ? 'fill-red-500 text-red-500 scale-110' 
                      : 'text-[#6b6b6b] hover:text-red-500 hover:scale-110'
                  }`} 
                />
              </button>

              {/* Image Area */}
              <div className="relative aspect-square bg-gradient-to-br from-orange-50 to-orange-100 overflow-hidden">
                {/* Sparkle overlay on hover */}
                {hoveredProduct === product.id && (
                  <>
                    <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-ping"></div>
                    <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-white rounded-full animate-ping" style={{ animationDelay: '0.3s' }}></div>
                    <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-white rounded-full animate-ping" style={{ animationDelay: '0.6s' }}></div>
                  </>
                )}

                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-125 group-hover:rotate-3"
                />
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent group-hover:from-black/40 transition-all duration-500"></div>

                {/* Hover Overlay with Actions */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-6 gap-3">
                  <button className="relative px-6 py-3 font-semibold text-sm uppercase overflow-hidden rounded-xl bg-white text-[#EA580C] transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 delay-75 shadow-lg hover:scale-105 flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    Quick View
                  </button>
                  <button className="relative p-3 font-semibold text-sm uppercase overflow-hidden rounded-xl bg-[#EA580C] text-white transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 delay-100 shadow-lg hover:scale-105">
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6 relative">
                {/* Animated border on hover */}
                <div className="absolute top-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-400 to-orange-600 group-hover:w-full transition-all duration-500"></div>

                {/* Rating with animation */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 transition-all duration-300 ${
                          i < Math.floor(product.rating) 
                            ? 'fill-[#EA580C] text-[#EA580C] group-hover:scale-110' 
                            : 'text-orange-200'
                        }`}
                        style={{ transitionDelay: `${i * 50}ms` }}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-[#6b6b6b] font-semibold">
                    {product.rating} <span className="font-normal">({product.reviews})</span>
                  </span>
                </div>

                {/* Name */}
                <h3 className="text-xl font-serif text-[#2c2c2c] mb-3 group-hover:text-[#EA580C] transition-colors duration-300 group-hover:tracking-wide">
                  {product.name}
                </h3>

                {/* Price with animation */}
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-2xl font-bold text-[#EA580C] group-hover:scale-110 transition-transform inline-block">
                    ${product.price.toLocaleString()}
                  </span>
                  <span className="text-sm text-[#6b6b6b] line-through relative">
                    ${product.originalPrice.toLocaleString()}
                    <span className="absolute inset-x-0 top-1/2 h-0.5 bg-red-500 transform -rotate-12 group-hover:scale-x-110 transition-transform"></span>
                  </span>
                </div>

                {/* Add to Cart Button with Effects */}
                <button className="w-full relative px-6 py-3 font-semibold text-sm tracking-wider uppercase overflow-hidden rounded-xl group/btn shadow-lg bg-gradient-to-r from-[#EA580C] to-[#C2410C] hover:from-[#C2410C] hover:to-[#EA580C] transition-all duration-500 hover:shadow-2xl hover:scale-105">
                  {/* Shimmer effect */}
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></span>
                  
                  {/* Pulse effect */}
                  <span className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-20 transition-opacity duration-300"></span>
                  
                  <span className="relative z-10 text-white flex items-center justify-center gap-2 group-hover/btn:gap-3 transition-all">
                    <ShoppingBag className="w-4 h-4 group-hover/btn:rotate-12 transition-transform" />
                    <span className="group-hover/btn:tracking-widest transition-all">Add to Cart</span>
                    <Zap className="w-4 h-4 opacity-0 group-hover/btn:opacity-100 transition-all" />
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More with Animation */}
        <div className="text-center mb-24">
          <button className="group relative px-10 py-4 font-semibold text-base tracking-wider uppercase overflow-hidden rounded-lg border-2 border-[#EA580C] transform hover:scale-105 transition-all duration-300 bg-transparent hover:shadow-xl">
            {/* Animated background */}
            <span className="absolute inset-0 bg-gradient-to-r from-[#EA580C]/0 via-[#EA580C]/10 to-[#EA580C]/0 group-hover:via-[#EA580C]/20 transition-all duration-300"></span>
            
            {/* Shimmer */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-200/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
            
            <span className="relative z-10 text-[#EA580C] flex items-center gap-3 group-hover:gap-4 transition-all">
              <span className="group-hover:tracking-widest transition-all">Load More Products</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </span>
          </button>
        </div>

        {/* Features Banner with Enhanced Animations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: '💎', title: 'Premium Quality', desc: 'Certified diamonds and precious metals', color: 'from-orange-50 to-orange-100' },
            { icon: '🚚', title: 'Free Shipping', desc: 'On all orders above $5000', color: 'from-rose-50 to-rose-100' },
            { icon: '🔒', title: 'Secure Payment', desc: '100% safe and secure checkout', color: 'from-purple-50 to-purple-100' }
          ].map((feature, idx) => (
            <div 
              key={idx}
              className={`group text-center p-8 rounded-3xl bg-gradient-to-br ${feature.color} border-2 border-orange-200/40 hover:border-orange-400 transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 animate-fade-in-up cursor-pointer`}
              style={{ animationDelay: `${idx * 0.2}s` }}
            >
              {/* Icon with rotation and scale */}
              <div className="text-6xl mb-4 inline-block group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 animate-float" style={{ animationDelay: `${idx * 0.3}s` }}>
                {feature.icon}
              </div>
              
              {/* Sparkles on hover */}
              <div className="relative">
                <Sparkles className="w-4 h-4 text-orange-400 absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all" />
                <h3 className="text-xl font-serif text-[#2c2c2c] mb-2 group-hover:text-[#EA580C] transition-colors group-hover:tracking-wide">
                  {feature.title}
                </h3>
              </div>
              
              <p className="text-[#6b6b6b] group-hover:text-[#2c2c2c] transition-colors">
                {feature.desc}
              </p>

              {/* Animated underline */}
              <div className="mt-4 h-0.5 w-0 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto group-hover:w-full transition-all duration-500 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}