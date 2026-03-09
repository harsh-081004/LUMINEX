import React, { useEffect, useRef, useState } from 'react';
import { ShoppingBag, Sparkles, ChevronDown, ArrowRight, Gem, Award, Shield, ChevronLeft, ChevronRight, Star, Heart, Eye, Zap } from 'lucide-react';
import * as THREE from 'three';

export default function ReveaHomepage() {
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredCollection, setHoveredCollection] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(scrollTop / docHeight, 1);
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x1a1a2e, 15, 30);
    
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      alpha: true,
      antialias: true 
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    camera.position.set(0, 2, 10);

    // Enhanced Lighting System
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const mainSpotLight = new THREE.SpotLight(0xffffff, 3);
    mainSpotLight.position.set(0, 8, 5);
    mainSpotLight.castShadow = true;
    mainSpotLight.shadow.mapSize.width = 2048;
    mainSpotLight.shadow.mapSize.height = 2048;
    mainSpotLight.angle = Math.PI / 6;
    mainSpotLight.penumbra = 0.3;
    scene.add(mainSpotLight);

    const rimLight1 = new THREE.SpotLight(0x4fc3f7, 2);
    rimLight1.position.set(8, 3, -5);
    scene.add(rimLight1);

    const rimLight2 = new THREE.SpotLight(0xff6b9d, 2);
    rimLight2.position.set(-8, 3, -5);
    scene.add(rimLight2);

    const pointLight1 = new THREE.PointLight(0xffd700, 2, 50);
    pointLight1.position.set(0, 5, 8);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x64b5f6, 1.5, 50);
    pointLight2.position.set(0, -3, 8);
    scene.add(pointLight2);

    // Main Diamond
    const diamondGeometry = new THREE.IcosahedronGeometry(2, 2);
    const diamondMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.1,
      roughness: 0.02,
      transparent: true,
      opacity: 0.98,
      transmission: 0.95,
      thickness: 1,
      envMapIntensity: 3,
      clearcoat: 1,
      clearcoatRoughness: 0,
      ior: 2.417,
      reflectivity: 1,
      sheen: 1,
      sheenColor: 0xffffff
    });
    const diamond = new THREE.Mesh(diamondGeometry, diamondMaterial);
    diamond.castShadow = true;
    diamond.receiveShadow = true;
    diamond.position.y = 2;
    scene.add(diamond);

    const innerDiamondGeometry = new THREE.OctahedronGeometry(1.5, 1);
    const innerDiamondMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0,
      roughness: 0,
      transparent: true,
      opacity: 0.4,
      transmission: 1,
      thickness: 0.5,
      ior: 2.417
    });
    const innerDiamond = new THREE.Mesh(innerDiamondGeometry, innerDiamondMaterial);
    diamond.add(innerDiamond);

    // Gold Ring
    const ringGroup = new THREE.Group();
    const ringGeometry = new THREE.TorusGeometry(2.5, 0.2, 32, 100);
    const ringMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffd700,
      metalness: 1,
      roughness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 2
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 2;
    ring.castShadow = true;
    ring.receiveShadow = true;
    ringGroup.add(ring);

    const gemColors = [0xff1744, 0x2196f3, 0x00e676, 0x9c27b0, 0xff6f00, 0x00bcd4, 0xe91e63, 0xffc107];
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const gemGeometry = new THREE.OctahedronGeometry(0.2, 1);
      const gemMaterial = new THREE.MeshPhysicalMaterial({
        color: gemColors[i % gemColors.length],
        metalness: 0.1,
        roughness: 0.05,
        transmission: 0.9,
        thickness: 0.5,
        clearcoat: 1,
        clearcoatRoughness: 0,
        ior: 1.77,
        reflectivity: 1
      });
      
      const gemstone = new THREE.Mesh(gemGeometry, gemMaterial);
      gemstone.position.set(Math.cos(angle) * 2.5, 0, Math.sin(angle) * 2.5);
      gemstone.rotation.y = angle;
      gemstone.castShadow = true;
      ringGroup.add(gemstone);
    }

    ringGroup.position.y = -1;
    scene.add(ringGroup);

    // Particles
    const particleGroups = [];
    for (let g = 0; g < 4; g++) {
      const particlesGeometry = new THREE.BufferGeometry();
      const particlesCount = 200;
      const positions = new Float32Array(particlesCount * 3);
      const sizes = new Float32Array(particlesCount);

      for(let i = 0; i < particlesCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 25;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 25;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 25;
        sizes[i] = Math.random() * 0.15;
      }

      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
      
      const colors = [0xffd700, 0xff6b9d, 0x4fc3f7, 0xffffff];
      const particlesMaterial = new THREE.PointsMaterial({
        color: colors[g],
        size: 0.1,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true
      });
      const particles = new THREE.Points(particlesGeometry, particlesMaterial);
      particles.rotation.x = Math.random() * Math.PI;
      particles.rotation.y = Math.random() * Math.PI;
      scene.add(particles);
      particleGroups.push(particles);
    }

    // Floating crystals
    const crystals = [];
    const crystalShapes = [
      new THREE.OctahedronGeometry(0.4, 0),
      new THREE.TetrahedronGeometry(0.4, 0),
      new THREE.IcosahedronGeometry(0.3, 0)
    ];
    
    for (let i = 0; i < 8; i++) {
      const crystalGeometry = crystalShapes[i % crystalShapes.length];
      const crystalMaterial = new THREE.MeshPhysicalMaterial({
        color: gemColors[i % gemColors.length],
        metalness: 0.8,
        roughness: 0.1,
        transparent: true,
        opacity: 0.85,
        clearcoat: 1,
        transmission: 0.3,
        ior: 1.77
      });
      const crystal = new THREE.Mesh(crystalGeometry, crystalMaterial);
      crystal.position.set(
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8 - 3
      );
      crystal.castShadow = true;
      scene.add(crystal);
      crystals.push({
        mesh: crystal,
        speed: 0.003 + Math.random() * 0.005,
        orbitRadius: 2 + Math.random() * 3,
        orbitSpeed: 0.0005 + Math.random() * 0.001,
        angle: Math.random() * Math.PI * 2
      });
    }

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event) => {
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.01;

      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      diamond.rotation.y += 0.02;
      diamond.rotation.x = Math.sin(time * 0.5) * 0.3 + mouseY * 0.1;
      diamond.rotation.z = Math.cos(time * 0.3) * 0.1;
      diamond.position.y = 2 + Math.sin(time * 1.2) * 0.4;
      diamond.scale.setScalar(1 + Math.sin(time * 2.5) * 0.08);
      
      innerDiamond.rotation.y -= 0.03;
      innerDiamond.rotation.x = Math.cos(time * 0.7) * 0.5;

      ringGroup.rotation.z += 0.01;
      ringGroup.rotation.y = Math.sin(time * 0.4) * 0.4;
      ringGroup.rotation.x = Math.cos(time * 0.3) * 0.2;
      ringGroup.position.y = -1 + Math.cos(time * 0.9) * 0.25;
      ringGroup.scale.setScalar(1 + Math.sin(time * 1.5) * 0.03);

      ringGroup.children.forEach((child, i) => {
        if (i > 0 && child.geometry.type.includes('Octahedron')) {
          child.rotation.y = time * (i % 2 === 0 ? 2 : -2);
          child.rotation.x = Math.sin(time * 3 + i) * 0.5;
          child.position.y = Math.sin(time * 2 + i) * 0.15;
          child.scale.setScalar(1 + Math.sin(time * 4 + i) * 0.1);
        }
      });

      particleGroups.forEach((particles, i) => {
        particles.rotation.y += 0.0008 * (i + 1);
        particles.rotation.x += 0.0005 * (i + 1);
        particles.rotation.z += 0.0003 * (i + 1);
        
        const positions = particles.geometry.attributes.position.array;
        for (let j = 0; j < positions.length; j += 3) {
          positions[j + 1] += Math.sin(time * 2 + j) * 0.01;
        }
        particles.geometry.attributes.position.needsUpdate = true;
      });

      crystals.forEach((crystal, i) => {
        crystal.mesh.rotation.x += crystal.speed;
        crystal.mesh.rotation.y += crystal.speed * 1.3;
        crystal.mesh.rotation.z += crystal.speed * 0.7;
        
        crystal.angle += crystal.orbitSpeed;
        const baseX = crystal.mesh.position.x;
        const baseZ = crystal.mesh.position.z;
        crystal.mesh.position.x = baseX + Math.cos(crystal.angle) * 0.5;
        crystal.mesh.position.z = baseZ + Math.sin(crystal.angle) * 0.5;
        crystal.mesh.position.y += Math.sin(time * 2 + i) * 0.015;
        
        crystal.mesh.scale.setScalar(1 + Math.sin(time * 3 + i) * 0.15);
      });

      pointLight1.position.x = Math.sin(time * 1.2) * 6;
      pointLight1.position.z = Math.cos(time * 1.2) * 6;
      pointLight1.intensity = 2 + Math.sin(time * 4) * 0.5;
      
      pointLight2.position.x = Math.cos(time * 0.9) * 6;
      pointLight2.position.z = Math.sin(time * 0.9) * 6;
      pointLight2.intensity = 1.5 + Math.cos(time * 3) * 0.3;

      rimLight1.position.x = Math.sin(time * 0.7) * 8;
      rimLight2.position.x = Math.cos(time * 0.7) * 8;

      camera.position.x += (mouseX * 3 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 2 + 2 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();
    setIsLoaded(true);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  const collections = [
    { 
      name: 'Diamond Rings', 
      count: '150+ Designs', 
      icon: '💍', 
      color: 'from-blue-400 to-blue-600',
      image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&h=600&fit=crop&q=80'
    },
    { 
      name: 'Gold Necklaces', 
      count: '200+ Designs', 
      icon: '📿', 
      color: 'from-amber-400 to-amber-600',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop&q=80'
    },
    { 
      name: 'Pearl Bracelets', 
      count: '120+ Designs', 
      icon: '✨', 
      color: 'from-purple-400 to-purple-600',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop&q=80'
    },
    { 
      name: 'Ruby Earrings', 
      count: '180+ Designs', 
      icon: '💎', 
      color: 'from-red-400 to-red-600',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop&q=80'
    }
  ];

  const featuredProducts = [
    {
      name: 'Eternal Diamond Ring',
      price: '$12,499',
      originalPrice: '$14,999',
      description: 'Exquisite 2-carat diamond centerpiece',
      gradient: 'from-blue-100 via-blue-200 to-purple-200',
      badge: 'Best Seller',
      rating: 4.9,
      reviews: 127,
      image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&h=800&fit=crop&q=80'
    },
    {
      name: 'Royal Sapphire Necklace',
      price: '$18,999',
      originalPrice: '$22,999',
      description: 'Handcrafted with premium sapphires',
      gradient: 'from-purple-100 via-pink-200 to-rose-200',
      badge: 'New Arrival',
      rating: 5.0,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=800&fit=crop&q=80'
    },
    {
      name: 'Golden Empress Set',
      price: '$28,999',
      originalPrice: '$35,999',
      description: 'Complete 3-piece collection',
      gradient: 'from-amber-100 via-yellow-200 to-amber-200',
      badge: 'Limited Edition',
      rating: 5.0,
      reviews: 67,
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=800&fit=crop&q=80'
    }
  ];

  const features = [
    { 
      icon: Gem, 
      title: 'Premium Quality', 
      desc: 'Crafted with the finest materials and attention to detail',
      gradient: 'from-amber-500 to-yellow-600'
    },
    { 
      icon: Award, 
      title: 'Award Winning', 
      desc: 'Recognized globally for excellence in jewelry design',
      gradient: 'from-purple-500 to-pink-600'
    },
    { 
      icon: Shield, 
      title: 'Lifetime Warranty', 
      desc: 'Every piece comes with our lifetime craftsmanship guarantee',
      gradient: 'from-blue-500 to-cyan-600'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  return (
    <div className="relative bg-[#FAF8F5] overflow-hidden">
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
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes floatSparkle {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg);
            opacity: 0.4;
          }
          50% { 
            transform: translateY(-30px) rotate(180deg);
            opacity: 0.8;
          }
        }
        
        @keyframes morph1 {
          0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
          50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
        }
        
        @keyframes morph2 {
          0%, 100% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
          50% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
        }
        
        @keyframes morph3 {
          0%, 100% { border-radius: 40% 60% 60% 40% / 60% 30% 70% 40%; }
          50% { border-radius: 60% 40% 40% 60% / 30% 60% 40% 70%; }
        }
        
        @keyframes rotateSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes shine {
          from { left: -10%; }
          to { left: 110%; }
        }
        
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes spinSlowReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        
        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0) translateX(-50%); }
          50% { transform: translateY(-10px) translateX(-50%); }
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-10deg); }
          75% { transform: rotate(10deg); }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-fade-in {
          animation: fadeIn 1s ease-out forwards;
          opacity: 0;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-float-sparkle {
          animation: floatSparkle 4s ease-in-out infinite;
        }
        
        .animate-morph-1 {
          animation: morph1 8s ease-in-out infinite;
        }
        
        .animate-morph-2 {
          animation: morph2 8s ease-in-out infinite 2s;
        }
        
        .animate-morph-3 {
          animation: morph3 8s ease-in-out infinite 4s;
        }
        
        .animate-rotate-slow {
          animation: rotateSlow 20s linear infinite;
        }
        
        .animate-shine {
          animation: shine 6s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spinSlow 8s linear infinite;
        }
        
        .animate-spin-slow-reverse {
          animation: spinSlowReverse 8s linear infinite;
        }
        
        .animate-bounce-slow {
          animation: bounceSlow 2s ease-in-out infinite;
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }

        .animate-scale-in {
          animation: scaleIn 0.6s ease-out forwards;
        }

        .animate-wiggle {
          animation: wiggle 0.6s ease-in-out;
        }
      `}</style>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center">
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full"
          style={{ opacity: 0.6 }}
        />

        <div className="absolute inset-0 bg-gradient-radial from-transparent via-orange-50/20 to-transparent"></div>

        {/* Floating sparkles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={`sparkle-${i}`}
              className="absolute animate-float-sparkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            >
              <Sparkles 
                className="w-4 h-4 text-orange-400 opacity-40" 
                style={{ 
                  filter: 'drop-shadow(0 0 8px rgba(251, 146, 60, 0.5))',
                  transform: `rotate(${Math.random() * 360}deg)`
                }}
              />
            </div>
          ))}
        </div>

        {/* Animated gradient orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-orange-300/20 to-pink-300/20 rounded-full blur-3xl animate-morph-1"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-br from-purple-300/20 to-blue-300/20 rounded-full blur-3xl animate-morph-2"></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-br from-amber-300/15 to-orange-300/15 rounded-full blur-3xl animate-morph-3"></div>
        </div>

        {/* Decorative geometric elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div
              key={`geo-${i}`}
              className="absolute border-2 border-orange-400/20 animate-rotate-slow"
              style={{
                left: `${10 + Math.random() * 80}%`,
                top: `${10 + Math.random() * 80}%`,
                width: `${30 + Math.random() * 50}px`,
                height: `${30 + Math.random() * 50}px`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${15 + Math.random() * 10}s`,
                transform: `rotate(${Math.random() * 360}deg)`
              }}
            />
          ))}
        </div>

        {/* Luxury shine lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div
              key={`shine-${i}`}
              className="absolute h-px w-32 bg-gradient-to-r from-transparent via-orange-300/50 to-transparent animate-shine"
              style={{
                top: `${15 + i * 20}%`,
                left: '-10%',
                animationDelay: `${i * 1.5}s`,
                animationDuration: '6s'
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto" style={{ transform: `translateY(${Math.min(scrollProgress * 500, 100)}px)`, opacity: Math.max(0, 1 - scrollProgress * 3) }}>
          <div className="animate-scale-in">
            <div className="flex items-center justify-center mb-6">
              <Sparkles className="w-8 h-8 text-orange-500 mr-3 animate-spin-slow" />
              <h1 className="text-6xl md:text-8xl font-serif text-[#C2410C] hover:scale-105 transition-transform duration-500 cursor-pointer">
                Revéa
              </h1>
              <Sparkles className="w-8 h-8 text-orange-500 ml-3 animate-spin-slow-reverse" />
            </div>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <h2 className="text-2xl md:text-4xl text-[#2c2c2c] mb-6 font-light tracking-wide">
              Timeless Elegance, Modern Luxury
            </h2>
            <p className="text-lg text-[#6b6b6b] mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '0.6s' }}>
              Discover our exquisite collection of handcrafted jewelry, where each piece tells a unique story of sophistication and style.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
            <button className="group relative px-10 py-4 font-semibold text-base tracking-wider uppercase overflow-hidden rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg bg-[#EA580C] hover:bg-[#C2410C] hover:shadow-2xl">
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
              <span className="relative z-10 text-white flex items-center gap-2">
                Shop Collection
                <ShoppingBag className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </span>
            </button>

            <button className="group relative px-10 py-4 font-semibold text-base tracking-wider uppercase overflow-hidden rounded-lg border-2 border-[#EA580C] transform hover:scale-105 transition-all duration-300 hover:shadow-xl bg-white">
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-100/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
              <span className="relative z-10 text-[#EA580C] flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn More
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </span>
            </button>
          </div>

          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
            <ChevronDown className="w-8 h-8 text-[#EA580C]" />
          </div>
        </div>
      </section>

      {/* Featured Products Carousel */}
      <section className="py-24 px-6 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block animate-float mb-4">
              <Sparkles className="w-12 h-12 text-orange-500 mx-auto" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-[#2c2c2c] mb-4">Featured Collection</h2>
            <p className="text-[#6b6b6b] text-lg">Handpicked masterpieces for the discerning connoisseur</p>
          </div>
          
          <div className="relative perspective-1000">
            <div className="relative overflow-hidden rounded-3xl">
              <div 
                className="flex transition-transform duration-700 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {featuredProducts.map((product, idx) => (
                  <div key={idx} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center p-12 bg-white rounded-3xl border-2 border-orange-200/30 shadow-xl hover:shadow-2xl transition-all duration-500">
                      {/* Product Visual */}
                      <div className="relative group">
                        <div className={`aspect-square rounded-3xl bg-gradient-to-br ${product.gradient} shadow-2xl overflow-hidden relative hover:scale-105 transition-transform duration-500`}>
                          <img 
                            src={product.image} 
                            alt={product.name}
                            className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                          />
                          
                          {/* Shimmer effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                          
                          {/* Sparkles on hover */}
                          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
                          <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping" style={{ animationDelay: '0.2s' }}></div>
                          <div className="absolute bottom-1/3 left-2/3 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                        
                        {/* Badge */}
                        <div className="absolute top-6 right-6 bg-[#EA580C] text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg z-10 animate-float">
                          {product.badge}
                        </div>

                        {/* Quick actions */}
                        <div className="absolute bottom-6 left-6 right-6 flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                          <button className="flex-1 bg-white/90 backdrop-blur-sm text-[#EA580C] px-4 py-3 rounded-xl font-semibold hover:bg-white transition-all shadow-lg flex items-center justify-center gap-2">
                            <Eye className="w-4 h-4" />
                            Quick View
                          </button>
                          <button className="bg-white/90 backdrop-blur-sm text-[#EA580C] p-3 rounded-xl hover:bg-white transition-all shadow-lg">
                            <Heart className="w-5 h-5" />
                          </button>
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="space-y-6">
                        <div>
                          {/* Rating */}
                          <div className="flex items-center gap-2 mb-4">
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-5 h-5 transition-all duration-300 ${
                                    i < Math.floor(product.rating) 
                                      ? 'fill-[#EA580C] text-[#EA580C]' 
                                      : 'text-orange-200'
                                  }`}
                                  style={{ transitionDelay: `${i * 100}ms` }}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-[#6b6b6b] font-semibold">
                              {product.rating} <span className="font-normal">({product.reviews} reviews)</span>
                            </span>
                          </div>

                          <h3 className="text-4xl md:text-5xl font-serif text-[#2c2c2c] mb-4 hover:text-[#EA580C] transition-colors">{product.name}</h3>
                          <p className="text-xl text-[#6b6b6b] mb-6">{product.description}</p>
                          
                          <div className="flex items-baseline gap-4 mb-8">
                            <div className="text-5xl font-bold text-[#EA580C]">{product.price}</div>
                            <div className="text-2xl text-[#6b6b6b] line-through relative">
                              {product.originalPrice}
                              <span className="absolute inset-x-0 top-1/2 h-0.5 bg-red-500 transform -rotate-12"></span>
                            </div>
                          </div>
                        </div>
              
                        <div className="flex gap-4">
                          <button className="group flex-1 relative px-8 py-4 font-semibold text-base tracking-wider uppercase overflow-hidden rounded-lg shadow-lg bg-gradient-to-r from-[#EA580C] to-[#C2410C] hover:from-[#C2410C] hover:to-[#EA580C] transition-all duration-500 hover:shadow-2xl hover:scale-105">
                            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
                            <span className="relative z-10 text-white flex items-center justify-center gap-2">
                              <ShoppingBag className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                              Shop Now
                              <Zap className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all" />
                            </span>
                          </button>
                          <button className="px-8 py-4 border-2 border-[#EA580C] text-[#EA580C] font-semibold rounded-lg hover:bg-orange-50 transition-all bg-white hover:scale-105 hover:shadow-lg">
                            View Details
                          </button>
                        </div>
                  
                        {/* Features List */}
                        <div className="pt-6 border-t border-orange-200/30">
                          <ul className="space-y-3">
                            {[
                              { icon: Gem, text: 'GIA Certified Diamonds' },
                              { icon: Shield, text: 'Lifetime Warranty' },
                              { icon: Award, text: 'Handcrafted by Master Jewelers' }
                            ].map((item, i) => {
                              const Icon = item.icon;
                              return (
                                <li key={i} className="flex items-center gap-3 text-[#2c2c2c] hover:text-[#EA580C] transition-colors cursor-pointer group">
                                  <Icon className="w-5 h-5 text-[#EA580C] group-hover:scale-110 transition-transform" />
                                  <span>{item.text}</span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/95 backdrop-blur-sm rounded-full shadow-xl flex items-center justify-center hover:bg-[#EA580C] hover:text-white transition-all z-10 group border border-orange-200/30 hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6 text-[#2c2c2c] group-hover:text-white group-hover:scale-110 transition-all" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/95 backdrop-blur-sm rounded-full shadow-xl flex items-center justify-center hover:bg-[#EA580C] hover:text-white transition-all z-10 group border border-orange-200/30 hover:scale-110"
            >
              <ChevronRight className="w-6 h-6 text-[#2c2c2c] group-hover:text-white group-hover:scale-110 transition-all" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-3 mt-8">
              {featuredProducts.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`transition-all duration-500 hover:scale-110 ${
                    currentSlide === idx 
                      ? 'w-12 h-3 bg-[#EA580C] rounded-full shadow-lg' 
                      : 'w-3 h-3 bg-orange-200 rounded-full hover:bg-orange-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-24 px-6 relative bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block animate-float mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-orange-400"></div>
                <Gem className="w-10 h-10 text-orange-500 animate-spin-slow" />
                <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-orange-400"></div>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-[#2c2c2c] mb-4">Our Collections</h2>
            <p className="text-[#6b6b6b] text-lg">Explore our curated selection of fine jewelry</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {collections.map((collection, index) => (
              <div 
                key={collection.name}
                className="group relative overflow-hidden rounded-3xl bg-white border-2 border-orange-200/30 hover:border-orange-400 transition-all duration-500 cursor-pointer transform hover:scale-105 hover:shadow-2xl aspect-[4/5]"
                style={{ 
                  animation: 'fadeInUp 0.6s ease-out forwards',
                  animationDelay: `${index * 0.15}s`,
                  opacity: 0
                }}
                onMouseEnter={() => setHoveredCollection(index)}
                onMouseLeave={() => setHoveredCollection(null)}
              >
                {/* Collection Image */}
                <div className="absolute inset-0 overflow-hidden rounded-3xl">
                  <img 
                    src={collection.image} 
                    alt={collection.name}
                    className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-125 group-hover:rotate-3"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/80 transition-all duration-500"></div>
                  
                  {/* Sparkles on hover */}
                  {hoveredCollection === index && (
                    <>
                      {[0, 1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="absolute w-2 h-2 bg-white rounded-full animate-ping"
                          style={{
                            top: `${20 + Math.random() * 60}%`,
                            left: `${20 + Math.random() * 60}%`,
                            animationDelay: `${i * 0.2}s`
                          }}
                        ></div>
                      ))}
                    </>
                  )}
                </div>
                
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${collection.color} opacity-0 group-hover:opacity-30 transition-all duration-500`}></div>
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                {/* Icon floating effect */}
                <div className="absolute top-8 right-8 text-5xl opacity-50 group-hover:opacity-100 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 animate-float">
                  {collection.icon}
                </div>
                
                <div className="relative z-10 text-center h-full flex flex-col justify-end p-6">
                  <h3 className="text-2xl font-serif text-white mb-2 group-hover:text-orange-200 transition-all duration-300 transform group-hover:scale-110 drop-shadow-lg">
                    {collection.name}
                  </h3>
                  <p className="text-white/90 text-sm mb-4 drop-shadow-md group-hover:text-orange-100 transition-colors">{collection.count}</p>
                  <button className="text-white font-semibold text-sm uppercase tracking-wider flex items-center justify-center gap-2 mx-auto group-hover:gap-4 transition-all bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full group-hover:bg-white/30 hover:scale-110">
                    Explore
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-white relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-32 bg-orange-400 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-orange-500 rounded-full blur-3xl" style={{ animation: 'float 4s ease-in-out infinite 1s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-36 h-36 bg-pink-400 rounded-full blur-3xl" style={{ animation: 'float 5s ease-in-out infinite 2s' }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block animate-float mb-4">
              <Award className="w-12 h-12 text-orange-500 mx-auto animate-wiggle" style={{ animation: 'wiggle 2s ease-in-out infinite' }} />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-[#2c2c2c] mb-4">Why Choose Revéa</h2>
            <p className="text-[#6b6b6b] text-lg">Excellence in every detail</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={feature.title}
                  className="text-center group cursor-pointer"
                  style={{
                    animation: 'fadeInUp 0.8s ease-out forwards',
                    animationDelay: `${index * 0.2}s`,
                    opacity: 0
                  }}
                >
                  <div className={`relative w-20 h-20 bg-gradient-to-br ${feature.gradient} rounded-3xl flex items-center justify-center mx-auto mb-6 rotate-12 group-hover:rotate-0 group-hover:scale-125 transition-all duration-500 shadow-lg group-hover:shadow-2xl`} style={{ animation: 'float 3s ease-in-out infinite', animationDelay: `${index * 0.3}s` }}>
                    <Icon className="w-10 h-10 text-white group-hover:scale-110 transition-transform" />
                    
                    {/* Glow effect */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>
                  </div>
                  
                  <div className="relative">
                    <Sparkles className="w-4 h-4 text-orange-400 absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all" />
                    <h3 className="text-xl font-semibold text-[#2c2c2c] mb-3 group-hover:text-[#EA580C] transition-all duration-300 group-hover:scale-105 group-hover:tracking-wide">
                      {feature.title}
                    </h3>
                  </div>
                  
                  <p className="text-[#6b6b6b] group-hover:text-[#2c2c2c] transition-colors">
                    {feature.desc}
                  </p>

                  {/* Animated underline */}
                  <div className="mt-4 h-0.5 w-0 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto group-hover:w-24 transition-all duration-500 rounded-full"></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-orange-50 via-white to-purple-50 relative overflow-hidden">
        {/* Floating elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute opacity-30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 3}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`
              }}
            >
              <Sparkles className="w-6 h-6 text-orange-400" />
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="animate-scale-in">
            <h2 className="text-5xl md:text-6xl font-serif text-[#C2410C] mb-6">
              Begin Your Journey
            </h2>
            <p className="text-xl text-[#6b6b6b] mb-12 max-w-2xl mx-auto">
              Experience the perfect blend of tradition and innovation. Discover jewelry that resonates with your unique story.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <button className="group relative px-12 py-5 font-semibold text-lg tracking-wider uppercase overflow-hidden rounded-xl transform hover:scale-105 transition-all duration-300 shadow-xl bg-gradient-to-r from-[#EA580C] to-[#C2410C] hover:from-[#C2410C] hover:to-[#EA580C] hover:shadow-2xl">
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></span>
              <span className="relative z-10 text-white flex items-center gap-3">
                <ShoppingBag className="w-6 h-6 group-hover:rotate-12 group-hover:scale-110 transition-all" />
                Explore Collection
                <Sparkles className="w-6 h-6 group-hover:animate-spin transition-all" />
              </span>
            </button>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '10K+', label: 'Happy Customers' },
              { value: '500+', label: 'Unique Designs' },
              { value: '25+', label: 'Years Experience' },
              { value: '100%', label: 'Satisfaction' }
            ].map((stat, i) => (
              <div key={i} className="group">
                <div className="text-4xl font-bold text-[#EA580C] mb-2 group-hover:scale-110 transition-transform">{stat.value}</div>
                <div className="text-sm text-[#6b6b6b] uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}