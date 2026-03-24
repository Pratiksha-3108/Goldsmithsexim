/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BrowserRouter, Routes, Route, Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import DirectExim from './pages/DirectExim';
import BusinessTransformation from './pages/BusinessTransformation';
import CorporateTraining from './pages/CorporateTraining';
import Vision from './pages/Vision';
import homelogo from './assets/goldsmithome.png';
import logo from './assets/goldsmithlogo.png';
import gst from "./assets/GST.png";
import apeda from "./assets/Apeda.png";
import fieo from "./assets/food.png";
import msme from "./assets/msme.png";
import ecgc from "./assets/ecgc.png";
import importExportImg from "./assets/import.png";
import Business from "./assets/business.png";
import Traning from "./assets/traning.png";
import bgVideo from "./assets/videos.mp4";
import VisionImg from "./assets/vision.jpg";
import WpImg from "./assets/wp.png";

import { 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight, 
  Globe, 
  TrendingUp, 
  GraduationCap, 
  ArrowRight,
  Facebook,
  Linkedin,
  Instagram,
  MessageCircle
} from 'lucide-react';

// Custom X (Twitter) icon
const TwitterX = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

// --- Types ---
interface NavItem {
  label: string;
  href: string;
}

// --- Constants ---
const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Our Vision', href: '#about' },
  { label: 'Portfolio', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

const CERTIFICATIONS = [
  { name: "GST", image: gst },
  { name: "APEDA", image: apeda },
  { name: "FIEO", image: fieo },
  { name: "MSME", image: msme },
  { name: "ECGC", image: ecgc }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (location.pathname !== '/') {
      e.preventDefault();
      navigate('/' + href);
    }
  };

  return (
    <nav className="fixed w-full z-50 bg-black/95 backdrop-blur-sm border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24 items-center">
          <RouterLink to="/" className="shrink-0 flex flex-col items-center">
            <img 
               src={logo} 
              alt="Goldsmith Logo" 
              className="h-14 w-auto object-contain mix-blend-screen" 
              referrerPolicy="no-referrer"
            />
            <span className="text-white font-serif italic font-bold text-[10px] mt-1 lowercase">the next level</span>
          </RouterLink>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-10">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm font-bold text-gray-300 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black border-b border-white/10"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  setIsOpen(false);
                  handleNavClick(e, item.href);
                }}
                className="block px-3 py-4 text-sm font-bold text-gray-300 hover:text-primary border-b border-white/5"
              >
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover opacity-60"
        >
          <source src={bgVideo} type="video/mp4" />
        </video>
        {/* Dark overlay to enhance text/logo visibility */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      
      <div className="relative z-10 max-w-[95vw] mx-auto px-4 text-center pt-16 md:pt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-2 md:mb-4 flex justify-center"
        >
          <img 
            src={homelogo} 
            alt="Goldsmith Exim Solutions" 
            className="h-20 sm:h-24 md:h-36 lg:h-44 w-auto object-contain mix-blend-screen" 
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-6 md:mb-8"
        >
          <p className="text-primary font-serif italic font-bold text-xl sm:text-2xl md:text-4xl lg:text-5xl px-4 leading-tight">
            One roof, end-to-end solution for all EXIM needs
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center"
        >
          <RouterLink to="/direct-exim" className="w-full sm:w-auto group bg-primary text-white px-8 py-3 sm:py-4 font-bold border-2 border-primary hover:bg-white hover:text-black hover:border-white transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-widest">
            Explore Portfolio <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
          </RouterLink>
          <a href="#contact" className="w-full sm:w-auto group text-white px-8 py-3 sm:py-4 font-bold border-2 border-white/20 hover:border-white transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-widest">
            Get In Touch <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => (
  <section id="about" className="py-16 md:py-24 bg-black text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="order-2 md:order-1">
          <span className="text-primary font-bold text-xs mb-6 block">Our Vision</span>
          <h2 className="text-3xl md:text-4xl font-black mb-8 md:mb-10 leading-tight text-primary">Our Vision</h2>
          <div className="space-y-6 text-gray-400 leading-relaxed text-sm md:text-base font-light">
            <p className="text-white font-bold italic text-lg md:text-xl border-l-4 border-primary pl-4 mb-8">
              One roof, end-to-end solutions for all Exim needs
            </p>
            <p>
              Every meaningful journey begins with a strong vision. At Goldsmith EXIM Solutions, our vision is built on a simple belief that global trade creates unlimited opportunities for those who understand and execute it well.
            </p>
            <p>
              We see import and export not just as a business activity, but as a powerful system that connects markets, creates growth, and opens doors to international success.
            </p>
          </div>
          <div className="mt-10">
            <RouterLink 
              to="/vision" 
              className="inline-flex items-center gap-2 text-primary font-bold hover:text-white transition-colors group"
            >
              Read more <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </RouterLink>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute -inset-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors"></div>
          <img 
            src={VisionImg} 
            alt="Our Vision" 
            className="relative rounded-xl shadow-2xl transition-all duration-700 opacity-90 group-hover:opacity-100"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </div>
  </section>
);

const Certifications = () => (
  <section className="py-16 bg-zinc-950 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
      <h2 className="text-3xl md:text-4xl font-black text-primary">Certifications</h2>
    </div>
    
    <div className="relative">
      <motion.div 
        animate={{ x: [0, -1200] }}
        transition={{ 
          duration: 40, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="flex gap-10 whitespace-nowrap items-center"
      >
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex gap-10 items-center">
            {CERTIFICATIONS.map((cert) => (
              <div 
                key={cert.name} 
                className="bg-white/10 border border-white/10 p-6 rounded-2xl flex items-center justify-center min-w-[200px] h-32 group hover:border-primary/30 transition-all"
              >
                <img 
                  src={cert.image} 
                  alt={cert.name} 
                  className="h-16 w-auto object-contain transition-all duration-500" 
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

const ServiceCard = ({ image, title, description, items, link }: any) => (
  <motion.div 
    whileHover={{ y: -15 }}
    className="bg-zinc-900/40 backdrop-blur-sm border border-white/5 hover:border-primary/30 transition-all group relative overflow-hidden rounded-3xl flex flex-col h-full"
  >
    <div className="aspect-video overflow-hidden relative">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
    </div>
    
    <div className="p-8 flex flex-col flex-grow">
      <h3 className="text-3xl md:text-4xl font-black text-primary mb-6 leading-tight">{title}</h3>
      <p className="text-gray-400 mb-8 leading-relaxed font-light text-sm min-h-[4.5rem]">{description}</p>
      
      {items && (
        <div className="w-full mb-8">
          <ul className="space-y-3">
            {items.map((item: string) => (
              <li key={item} className="flex items-start gap-3 text-[13px] text-gray-500 font-medium group-hover:text-gray-300 transition-colors">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 shrink-0 shadow-[0_0_8px_rgba(212,175,55,0.5)]"></div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      
      {link && (
        <div className="mt-auto pt-4">
          <RouterLink 
            to={link} 
            className="group/btn inline-flex items-center gap-2 text-primary font-bold text-sm hover:text-white transition-all duration-300"
          >
            Read more 
            <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
          </RouterLink>
        </div>
      )}
    </div>
  </motion.div>
);

const Services = () => (
  <section id="services" className="py-16 md:py-32 bg-black">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-16 md:mb-24">
        <h2 className="text-4xl md:text-5xl font-black text-primary uppercase tracking-tight">OUR CORE VERTICALS –</h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        <ServiceCard 
          image={importExportImg}
          title="Import Export Vertical"
          description="We are a global trading company engaged in the export and import of goods and services, focused on building strong international partnerships and executing cross-border trade with precision."
          items={[
            "International trade execution",
            "Supply chain and logistics control",
            "Scalable Trade Operations",
            "Project based Consignments",
            "Data driven trade approach",
            "Strong global trade network"
          ]}
          link="/direct-exim"
        />
        <ServiceCard 
          image={Business}
          title="Business Transformation"
          description="We work closely with businesses to develop and scale their import export operations to the next level, with a strong focus on execution, efficiency, and long-term growth."
          items={[
            "Strategic sourcing",
            "Process improvement",
            "Cost optimization",
            "Supply chain management",
            "Logistics management",
            "Documentation and compliances"
          ]}
          link="/business-transformation"
        />
        <ServiceCard 
          image={Traning}
          title="Training & Development"
          description="We deliver specialized training programs for professionals, students, and aspiring entrepreneurs focused on building practical expertise and real-world understanding of the import export industry."
          items={[
            "Practical industry knowledge",
            "Live trade exposure",
            "Step by step business guidance",
            "Marketing and product selection",
            "Genuine buyer selection process",
            "End to end trade process management"
          ]}
          link="/corporate-training"
        />
      </div>
    </div>
  </section>
);

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [error, setError] = useState('');

  const handleWhatsApp = () => {
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    const text = `*New Inquiry from Website*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Subject:* ${formData.subject}%0A*Message:* ${formData.message}`;
    window.open(`https://wa.me/918766926571?text=${text}`, '_blank');
  };

  const handleEmail = () => {
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    const body = `Name: ${formData.name}%0AEmail: ${formData.email}%0A%0AMessage:%0A${formData.message}`;
    window.location.href = `mailto:contact@goldsmith.org.in?subject=${formData.subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-16 md:py-32 bg-zinc-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl font-black text-primary uppercase tracking-tight">Contact Us –</h2>
          <p className="text-gray-400 text-lg mt-4 font-light">Want to understand what we really do? Let’s connect.</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="space-y-8 md:space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold mb-2 text-primary">Call Us</h3>
                  <p className="text-gray-400 font-light">+91 87669 26571</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold mb-2 text-primary">Email Us</h3>
                  <p className="text-gray-400 font-light">contact@goldsmith.org.in</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold mb-2 text-primary">Visit Us</h3>
                  <p className="text-gray-400 font-light">Office no 29, Ramanand Square, Jatwada Road, Harsul, Chh. Sambhajinagar 431001</p>
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-2xl overflow-hidden border border-white/10 h-64 grayscale hover:grayscale-0 transition-all duration-700">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3751.21456789!2d75.3522!3d19.9144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdb987654321098%3A0x1234567890abcdef!2sOffice%20no%2029%2C%20Ramanand%20Square%2C%20Jatwada%20road%2C%20Chh.Sambhajinagar!5e0!3m2!1sen!2sin!4v1711240000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10"
          >
            <form className="space-y-6 md:space-y-8">
              <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-primary">Full Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-transparent border-b border-white/20 py-3 focus:border-primary outline-none transition-colors font-light" 
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-primary">Email Address</label>
                  <input 
                    type="email" 
                    required
                    className="w-full bg-transparent border-b border-white/20 py-3 focus:border-primary outline-none transition-colors font-light" 
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-primary">Subject</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-transparent border-b border-white/20 py-3 focus:border-primary outline-none transition-colors font-light" 
                  placeholder="How can we help?"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-primary">Message</label>
                <textarea 
                  rows={4} 
                  required
                  className="w-full bg-transparent border-b border-white/20 py-3 focus:border-primary outline-none transition-colors font-light resize-none" 
                  placeholder="Your message here..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button 
                  type="button"
                  onClick={handleWhatsApp}
                  className="flex-1 bg-primary text-white px-8 py-4 font-bold rounded-xl hover:bg-white hover:text-black transition-all duration-500 flex items-center justify-center gap-2"
                >
                  <MessageCircle size={20} />
                  Send via WhatsApp
                </button>
                <button 
                  type="button"
                  onClick={handleEmail}
                  className="flex-1 border border-white/20 text-white px-8 py-4 font-bold rounded-xl hover:bg-white hover:text-black transition-all duration-500 flex items-center justify-center gap-2"
                >
                  <Mail size={20} />
                  Send via Email
                </button>
              </div>
              {error && (
                <p className="text-red-500 text-center font-bold mt-4">{error}</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (location.pathname !== '/') {
      e.preventDefault();
      navigate('/' + href);
    }
  };

  return (
    <footer className="bg-black text-white py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-20 mb-20">
          <div className="col-span-1 lg:col-span-2">
            <RouterLink to="/">
              <img 
                src={logo}
                alt="Goldsmith Logo" 
                className="h-16 w-auto object-contain mb-8" 
                referrerPolicy="no-referrer"
              />
            </RouterLink>
            <p className="text-gray-500 max-w-md leading-relaxed mb-10 text-lg font-light">
              Goldsmith EXIM Solutions is a global export-import company dealing in commodities and services, along with international business consultancy and industry training.
            </p>
            <div className="flex gap-6">
              <a href="https://www.linkedin.com/company/goldsmith-exim-solutions" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border border-white/10 flex items-center justify-center text-gray-500 hover:text-primary hover:border-primary transition-all duration-500">
                <Linkedin size={20} />
              </a>
              <a href="https://www.instagram.com/goldsmitheximsolutions/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border border-white/10 flex items-center justify-center text-gray-500 hover:text-primary hover:border-primary transition-all duration-500">
                <Instagram size={20} />
              </a>
              <a href="https://x.com/goldsmithexim" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border border-white/10 flex items-center justify-center text-gray-500 hover:text-primary hover:border-primary transition-all duration-500">
                <TwitterX size={20} />
              </a>
              <a href="https://wa.me/918766926571" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border border-white/10 flex items-center justify-center text-gray-500 hover:text-primary hover:border-primary transition-all duration-500">
                <Phone size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-black mb-8 text-primary">Quick Links</h4>
            <ul className="space-y-5 text-gray-500 font-bold text-xs">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a 
                    href={item.href} 
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="hover:text-primary transition-colors flex items-center gap-3"
                  >
                    <div className="w-1 h-1 bg-primary rounded-full"></div> {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-black mb-8 text-primary">Contact Info</h4>
            <ul className="space-y-6 text-gray-500">
              <li className="flex items-start gap-4">
                <MapPin size={20} className="text-primary mt-1 shrink-0" />
                <span className="text-sm font-medium leading-relaxed">Office no 29, Ramanand Square, Jatwada Road, Harsul, Chh. Sambhajinagar 431001</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={20} className="text-primary shrink-0" />
                <span className="text-sm font-medium">+91 87669 26571</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={20} className="text-primary shrink-0" />
                <span className="text-sm font-medium">contact@goldsmith.org.in</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 text-center text-gray-600 text-xs font-bold">
          <p>© {new Date().getFullYear()} Goldsmith EXIM Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const Blogs = () => (
  <section id="blogs" className="py-16 md:py-32 bg-black text-white border-t border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 md:mb-20">
        <h2 className="text-3xl md:text-4xl font-black text-primary">Latest Blogs</h2>
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10 mb-16">
        {[1, 2, 3].map((i) => (
          <div key={i} className="group cursor-pointer">
            <div className="aspect-video bg-zinc-900 mb-6 overflow-hidden relative rounded-lg border border-white/5">
              <img 
                src={`https://picsum.photos/seed/blog${i}/800/450`} 
                alt="Blog" 
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700 opacity-90 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <span className="text-primary font-bold text-[10px] mb-3 block">Trade Insights</span>
            <h3 className="text-lg font-bold mb-4 group-hover:text-white transition-colors text-primary">The Future of Global EXIM in 2026</h3>
            <p className="text-gray-400 font-light leading-relaxed text-sm">Stay updated with the latest trends and market movements in the international trade industry...</p>
          </div>
        ))}
      </div>
      <div className="text-center">
        <button className="bg-primary text-white px-10 py-4 font-bold rounded-xl hover:bg-white hover:text-black transition-all duration-500 text-sm">
          More Blogs
        </button>
      </div>
    </div>
  </section>
);

const Marquee = () => {
  const items = [
    "Import Export Vertical",
    "Business Transformation",
    "Training & Development",
    "Supply Chain Management",
    "Strategic Sourcing",
    "Logistics & Transportation",
    "Documentation & Compliance"
  ];

  return (
    <div className="bg-primary py-4 mb-8 overflow-hidden border-y border-white/10 relative z-20">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ 
          duration: 30, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="flex whitespace-nowrap"
      >
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex items-center">
            {items.map((item) => (
              <div key={item} className="flex items-center mx-6">
                <span className="text-white font-black text-[11px] md:text-xs">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 bg-white rounded-full mx-6"></span>
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const FloatingWhatsApp = () => (
  <motion.a
    href="https://wa.me/918766926571"
    target="_blank"
    rel="noopener noreferrer"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center overflow-hidden"
  >
    <img 
      src={WpImg} 
      alt="WhatsApp" 
      className="w-full h-full object-cover"
      referrerPolicy="no-referrer"
    />
  </motion.a>
);

const MainPage = () => (
  <>
    <Navbar />
    <Hero />
    <Marquee />
    <About />
    <Services />
    <Certifications />
    <Blogs />
    <Contact />
    <Footer />
    <FloatingWhatsApp />
  </>
);

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-black font-sans selection:bg-primary selection:text-white">
        <main>
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/direct-exim" element={<DirectExim />} />
            <Route path="/business-transformation" element={<BusinessTransformation />} />
            <Route path="/corporate-training" element={<CorporateTraining />} />
            <Route path="/vision" element={<Vision />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
