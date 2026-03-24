import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, GraduationCap, CheckCircle2, Users, BookOpen, Award, Briefcase, Globe, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/goldsmithlogo.png';

const CorporateTraining = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const galleryImages = [
    { url: 'https://picsum.photos/seed/session1/800/600', title: 'Interactive Workshop' },
    { url: 'https://picsum.photos/seed/session2/800/600', title: 'Strategy Session' },
    { url: 'https://picsum.photos/seed/session3/800/600', title: 'Industry Training' },
    { url: 'https://picsum.photos/seed/session4/800/600', title: 'Practical Exposure' },
    { url: 'https://picsum.photos/seed/session5/800/600', title: 'Group Discussion' },
    { url: 'https://picsum.photos/seed/session6/800/600', title: 'Certification Ceremony' },
  ];

  const keyAreas = [
    'Logistics management and shipment planning',
    'Product procurement and global sourcing strategies',
    'Export–import documentation and compliance procedures',
    'Buyer and supplier identification',
    'Trade pricing and negotiation techniques',
    'Incoterms and payment terms understanding',
    'Risk management and shipment execution planning',
    'End-to-end trade lifecycle overview'
  ];

  const targetAudience = [
    { icon: Briefcase, label: 'Entrepreneurs' },
    { icon: Users, label: 'Professionals' },
    { icon: Globe, label: 'Traders' },
    { icon: Award, label: 'Students' },
    { icon: Target, label: 'Manufacturers' },
    { icon: BookOpen, label: 'Farmers & Others' },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-black/95 backdrop-blur-sm border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <Link to="/" className="flex items-center gap-2 text-primary hover:text-white transition-colors group">
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span className="font-bold text-xs">Back to Home</span>
            </Link>
            <img src={logo} alt="Logo" className="h-10 w-auto" />
          </div>
        </div>
      </nav>

      <main className="pt-24 md:pt-32 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 md:mb-20"
          >
            <span className="text-primary font-bold text-xs mb-4 md:mb-6 block">Core Vertical</span>
            <h1 className="text-4xl md:text-7xl font-black mb-6 md:mb-8 text-primary">Training & Development</h1>
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
              <div className="space-y-4 md:space-y-6 text-gray-400 text-base md:text-lg leading-relaxed font-light">
                <p>
                  We deliver specialized training programs for professionals, students, and aspiring entrepreneurs 
                  focused on building practical expertise and real-world understanding of the import export 
                  industry.
                </p>
                <p>
                  Being active industry practitioners, we understand the exact operational requirements companies 
                  look for. Our programs are designed to bridge the skills gap and make learners industry-ready with 
                  real-world EXIM exposure.
                </p>
                <p>
                  This training is not limited to corporations. Farmers, small business owners, manufacturers, 
                  traders, housewives, and students can also take advantage of our programs. We have specially 
                  designed modules, created by domain experts, to suit different backgrounds and business goals.
                </p>
              </div>
              <div className="bg-zinc-900/50 p-10 rounded-3xl border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <h3 className="text-2xl font-black mb-8 text-primary">Who Can Join?</h3>
                <div className="grid grid-cols-2 gap-6">
                  {targetAudience.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 group">
                      <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-primary transition-colors">
                        <item.icon size={20} className="text-primary group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-sm font-bold text-gray-400 group-hover:text-white transition-colors">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Key Areas */}
          <section className="mt-20 md:mt-32">
            <div className="text-center mb-12 md:mb-20">
              <span className="text-primary font-bold text-xs mb-4 block">Curriculum</span>
              <h2 className="text-3xl md:text-4xl font-black text-primary">Key Areas We Cover</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
              {keyAreas.map((area, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 p-6 bg-zinc-900/40 border border-white/5 rounded-2xl hover:border-primary/30 transition-all"
                >
                  <CheckCircle2 className="text-primary shrink-0" size={24} />
                  <span className="text-gray-300 font-medium">{area}</span>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Gallery Section */}
          <section className="mt-20 md:mt-32">
            <div className="text-center mb-12 md:mb-20">
              <span className="text-primary font-bold text-xs mb-4 block">Our Sessions</span>
              <h2 className="text-3xl md:text-4xl font-black text-primary">Training Gallery</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {galleryImages.map((img, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ scale: 1.02 }}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-900 border border-white/5"
                >
                  <img 
                    src={img.url} 
                    alt={img.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <p className="text-white font-bold text-sm">{img.title}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Call to Action */}
          <section className="mt-32 bg-zinc-900/50 rounded-3xl p-12 md:p-20 border border-white/5 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full bg-primary/5 blur-3xl -z-10"></div>
            <h2 className="text-3xl md:text-5xl font-black mb-8 text-primary">Ready to Bridge the Gap?</h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto font-light">
              Join our structured learning ecosystem and gain practical, execution-focused knowledge from active industry practitioners.
            </p>
            <Link 
              to="/#contact" 
              className="inline-block bg-primary text-white px-12 py-5 font-black hover:bg-white hover:text-black transition-all duration-500 rounded-xl text-xs"
            >
              Enroll Now
            </Link>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-950 py-12 border-t border-white/5 text-center">
        <p className="text-gray-600 text-xs">
          &copy; 2026 Goldsmith EXIM Solutions. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
};

export default CorporateTraining;
