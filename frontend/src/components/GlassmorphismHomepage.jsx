import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Home,
  User,
  Settings,
  Mail,
  Phone,
  MapPin,
  Star,
  ArrowRight,
  Zap,
  Shield,
  Globe,
  Cpu,
  Smartphone,
  ChevronDown,
  Github,
  Twitter,
  Linkedin,
  Instagram
} from 'lucide-react';

const GlassmorphismHomepage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Lightning Fast",
      description: "Experience blazing fast performance with optimized code and cutting-edge technology."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure & Private",
      description: "Your data is protected with enterprise-grade security and privacy controls."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Reach",
      description: "Connect with users worldwide through our distributed network infrastructure."
    }
  ];

  const services = [
    {
      icon: <Cpu className="w-12 h-12" />,
      title: "Cloud Computing",
      description: "Scalable cloud solutions for modern applications"
    },
    {
      icon: <Smartphone className="w-12 h-12" />,
      title: "Mobile Development",
      description: "Native and cross-platform mobile applications"
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: "Web Solutions",
      description: "Responsive websites and web applications"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO at TechCorp",
      content: "This platform transformed our business operations. The glassmorphism design is stunning and incredibly intuitive.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Product Designer",
      content: "The attention to detail in the UI/UX is remarkable. Every interaction feels smooth and deliberate.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Startup Founder",
      content: "Best investment we made. The performance and design exceeded all our expectations.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Full-screen background with image and gradient overlay */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://plus.unsplash.com/premium_photo-1661875371684-2e579931d559?q=80&w=1333&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
        }}
      >
        {/* Gradient overlay for glassmorphism effect */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(26, 26, 46, 0.7), rgba(22, 33, 62, 0.6), rgba(15, 52, 96, 0.5))',
          }}
        ></div>

        {/* Animated gradient overlay */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 animate-pulse"></div>
        </div>

        {/* Floating orbs for visual interest */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Glass Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-3' : 'py-6'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="glass-panel px-6 py-4 flex items-center justify-between"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
            }}
          >
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <div className="w-6 h-6 bg-white rounded-sm"></div>
              </div>
              <span className="text-white font-bold text-xl">GlassUI</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-white/80 hover:text-white transition-colors">Home</a>
              <a href="#features" className="text-white/80 hover:text-white transition-colors">Features</a>
              <a href="#services" className="text-white/80 hover:text-white transition-colors">Services</a>
              <a href="#testimonials" className="text-white/80 hover:text-white transition-colors">Testimonials</a>
              <a href="#contact" className="text-white/80 hover:text-white transition-colors">Contact</a>
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <button
                className="glass-button px-6 py-3 text-white font-medium hover:scale-105 transition-transform"
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '12px',
                }}
              >
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white hover:text-white/80 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsMenuOpen(false)}
          ></div>
          <div
            className="absolute right-0 top-0 h-full w-64 glass-panel p-6"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '16px 0 0 16px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
            }}
          >
            <div className="flex justify-end mb-8">
              <button
                onClick={() => setIsMenuOpen(false)}
                className="text-white hover:text-white/80 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <a href="#home" className="block text-white/80 hover:text-white transition-colors">Home</a>
              <a href="#features" className="block text-white/80 hover:text-white transition-colors">Features</a>
              <a href="#services" className="block text-white/80 hover:text-white transition-colors">Services</a>
              <a href="#testimonials" className="block text-white/80 hover:text-white transition-colors">Testimonials</a>
              <a href="#contact" className="block text-white/80 hover:text-white transition-colors">Contact</a>
              <button
                className="w-full mt-6 glass-button px-6 py-3 text-white font-medium"
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '12px',
                }}
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-6xl mx-auto text-center">
          <div
            className="glass-panel p-12 md:p-16 max-w-4xl mx-auto"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '24px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
            }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Welcome to the Future of
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Glassmorphism
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-8 leading-relaxed">
              Experience the perfect blend of elegance and functionality with our cutting-edge glassmorphic design system.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                className="glass-button px-8 py-4 text-white font-semibold text-lg hover:scale-105 transition-all flex items-center justify-center"
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '16px',
                }}
              >
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <button
                className="glass-button px-8 py-4 text-white font-semibold text-lg hover:scale-105 transition-all"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '16px',
                }}
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="glass-panel inline-block px-8 py-4 mb-6"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '16px',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
              }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white">Powerful Features</h2>
            </div>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Discover what makes our platform exceptional
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`glass-panel p-8 hover:scale-105 transition-all cursor-pointer ${activeFeature === index ? 'ring-2 ring-white/50' : ''
                  }`}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '20px',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
                }}
              >
                <div className="text-blue-400 mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-white/80 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="glass-panel inline-block px-8 py-4 mb-6"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '16px',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
              }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white">Our Services</h2>
            </div>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Comprehensive solutions for your digital needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="glass-panel p-8 text-center hover:scale-105 transition-all"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '20px',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
                }}
              >
                <div className="text-purple-400 mb-6 flex justify-center">{service.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-white/80 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="glass-panel inline-block px-8 py-4 mb-6"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '16px',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
              }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white">Client Testimonials</h2>
            </div>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Hear what our satisfied customers have to say
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="glass-panel p-8 hover:scale-105 transition-all"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '20px',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
                }}
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-white/80 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-white/60 text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 mb-20">
        <div className="max-w-4xl mx-auto">
          <div
            className="glass-panel p-12"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '24px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
            }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8">Get In Touch</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-white mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center text-white/80">
                    <Mail className="w-5 h-5 mr-3 text-blue-400" />
                    hello@glassui.com
                  </div>
                  <div className="flex items-center text-white/80">
                    <Phone className="w-5 h-5 mr-3 text-blue-400" />
                    +1 (555) 123-4567
                  </div>
                  <div className="flex items-center text-white/80">
                    <MapPin className="w-5 h-5 mr-3 text-blue-400" />
                    San Francisco, CA
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-6">Follow Us</h3>
                <div className="flex space-x-4">
                  <a href="#" className="glass-button p-3 text-white hover:text-blue-400 transition-colors">
                    <Twitter size={20} />
                  </a>
                  <a href="#" className="glass-button p-3 text-white hover:text-blue-400 transition-colors">
                    <Github size={20} />
                  </a>
                  <a href="#" className="glass-button p-3 text-white hover:text-blue-400 transition-colors">
                    <Linkedin size={20} />
                  </a>
                  <a href="#" className="glass-button p-3 text-white hover:text-blue-400 transition-colors">
                    <Instagram size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div
            className="glass-panel p-6 text-center"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
            }}
          >
            <p className="text-white/60">
              © 2024 GlassUI. All rights reserved. | Designed with glassmorphism
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GlassmorphismHomepage;
