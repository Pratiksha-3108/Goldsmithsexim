import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Globe, Truck, BarChart3, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/goldsmithlogo.png';

const DirectExim = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const exports = [
    { name: 'Agro Products', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800' },
    { name: 'Indian Spices', img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800' },
    { name: 'Fresh vegetables', img: 'https://images.unsplash.com/photo-1540331547168-8b63109225b7?auto=format&fit=crop&q=80&w=800' },
    { name: 'Food grains and millets', img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800' },
    { name: 'Oil extracts', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=800' },
    { name: 'Processed food products', img: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800' },
    { name: 'Dehydrated and frozen vegetables', img: 'https://images.unsplash.com/photo-1557844352-761f2565b576?auto=format&fit=crop&q=80&w=800' },
    { name: 'Surgical Items', img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800' },
    { name: 'Exotic food products', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800' },
    { name: 'Mouth freshener', img: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&q=80&w=800' },
  ];

  const imports = [
    { name: 'Wide range of cosmetics products', img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800' },
    { name: 'Electronic items and components', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800' },
    { name: 'Industrial and automotive spares', img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800' },
    { name: 'Gym and fitness equipments', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800' },
    { name: 'Toys and lifestyle products', img: 'https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&q=80&w=800' },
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
            <img 
              src={logo}
              alt="Goldsmith Logo" 
              className="h-10 w-auto object-contain" 
              referrerPolicy="no-referrer"
            />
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
            <h1 className="text-4xl md:text-7xl font-black mb-6 md:mb-8 text-primary">Import Export Vertical</h1>
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
              <div className="space-y-4 md:space-y-6 text-gray-400 text-base md:text-lg leading-relaxed font-light">
                <p>
                  We are a global trading company engaged in the export and import of goods and services, focused 
                  on building strong international partnerships and executing cross-border trade with precision.
                </p>
                <p>
                  Our operations are built on a foundation of reliability and data-driven insights. We handle 
                  everything from international trade execution to supply chain and logistics control, ensuring 
                  that every consignment is managed with the highest level of professional care.
                </p>
                <p>
                  With a strong global trade network and a focus on scalable trade operations, we provide 
                  comprehensive solutions for project-based consignments and regular trade flows alike.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5">
                  <Globe className="text-primary mb-4" size={32} />
                  <h3 className="font-bold mb-2 text-primary">Global Network</h3>
                  <p className="text-sm text-gray-500">Connecting markets across continents with seamless trade routes.</p>
                </div>
                <div className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5">
                  <BarChart3 className="text-primary mb-4" size={32} />
                  <h3 className="font-bold mb-2 text-primary">Data Driven</h3>
                  <p className="text-sm text-gray-500">Real-time insights for smarter sourcing and pricing strategies.</p>
                </div>
                <div className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5">
                  <Truck className="text-primary mb-4" size={32} />
                  <h3 className="font-bold mb-2 text-primary">Project Logistics</h3>
                  <p className="text-sm text-gray-500">End-to-end management of complex, requirement-specific shipments.</p>
                </div>
                <div className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5">
                  <ShieldCheck className="text-primary mb-4" size={32} />
                  <h3 className="font-bold mb-2 text-primary">Reliable Execution</h3>
                  <p className="text-sm text-gray-500">Precision-focused handling of every international transaction.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Product Portfolio */}
          <section className="mt-32">
            <div className="text-center mb-20">
              <span className="text-primary font-bold text-xs mb-4 block">Our Portfolio</span>
              <h2 className="text-4xl font-black text-primary">Global Commodities</h2>
            </div>

            {/* Exports */}
            <div className="mb-24">
              <div className="flex items-center gap-4 mb-12">
                <div className="h-px bg-primary/30 flex-grow"></div>
                <h3 className="text-2xl font-black text-primary">Exports</h3>
                <div className="h-px bg-primary/30 flex-grow"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {exports.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ y: -10 }}
                    className="group relative overflow-hidden rounded-xl bg-zinc-900 border border-white/5"
                  >
                    <div className="aspect-square overflow-hidden">
                      <img 
                        src={item.img} 
                        alt={item.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-[11px] font-bold text-gray-400 group-hover:text-white transition-colors">
                        {item.name}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Imports */}
            <div>
              <div className="flex items-center gap-4 mb-12">
                <div className="h-px bg-primary/30 flex-grow"></div>
                <h3 className="text-2xl font-black text-primary">Imports</h3>
                <div className="h-px bg-primary/30 flex-grow"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {imports.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ y: -10 }}
                    className="group relative overflow-hidden rounded-xl bg-zinc-900 border border-white/5"
                  >
                    <div className="aspect-square overflow-hidden">
                      <img 
                        src={item.img} 
                        alt={item.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-[11px] font-bold text-gray-400 group-hover:text-white transition-colors">
                        {item.name}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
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

export default DirectExim;
