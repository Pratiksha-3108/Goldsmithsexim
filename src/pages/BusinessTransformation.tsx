import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  Zap, 
  BarChart3, 
  Settings, 
  ClipboardCheck, 
  Truck,
  Search 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/goldsmithlogo.png';

const BusinessTransformation = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const pillars = [
    { icon: Search, title: 'Strategic Sourcing', desc: 'Identifying and vetting reliable global suppliers.' },
    { icon: BarChart3, title: 'Price Discovery', desc: 'Real-time market analysis for competitive pricing.' },
    { icon: ShieldCheck, title: 'Compliance', desc: 'Ensuring all international trade regulations are met.' },
    { icon: Truck, title: 'Logistics', desc: 'Seamless transportation and supply chain management.' },
    { icon: ClipboardCheck, title: 'Documentation', desc: 'Handling complex EXIM paperwork with precision.' },
    { icon: Users, title: 'Buyer Development', desc: 'Building and maintaining international buyer relationships.' },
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
            <h1 className="text-4xl md:text-7xl font-black mb-6 md:mb-8 text-primary">Business Transformation</h1>
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
              <div className="space-y-4 md:space-y-6 text-gray-400 text-base md:text-lg leading-relaxed font-light">
                <p>
                  We work closely with businesses to develop and scale their import export operations to the next 
                  level, with a strong focus on execution, efficiency, and long-term growth.
                </p>
                <p>
                  In international trade, multiple areas must move together at the same time - sourcing, pricing, 
                  compliance, logistics, documentation, and coordination with buyers and suppliers. Managing all 
                  these pillars separately can become complex and time-consuming. By partnering with us, 
                  businesses get a single, reliable point of contact for their shipments and trade operations.
                </p>
                <p>
                  We assign a dedicated team to closely monitor and track every stage of the process, ensuring 
                  clarity, timely communication, and smooth execution. Our end-to-end EXIM solutions cover the 
                  entire trade lifecycle, from sourcing and buyer development to negotiations, documentation, 
                  compliance, and logistics management.
                </p>
              </div>
              <div className="relative">
                <div className="aspect-square bg-zinc-900/50 rounded-3xl border border-white/5 p-8 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full"></div>
                  <TrendingUp size={200} className="text-primary/20 absolute" />
                  <div className="relative z-10 grid grid-cols-2 gap-6">
                    <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center">
                      <Zap className="text-primary mx-auto mb-3" size={32} />
                      <h4 className="text-xs font-black text-primary">Efficiency</h4>
                    </div>
                    <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center">
                      <ShieldCheck className="text-primary mx-auto mb-3" size={32} />
                      <h4 className="text-xs font-black text-primary">Reliability</h4>
                    </div>
                    <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center">
                      <Settings className="text-primary mx-auto mb-3" size={32} />
                      <h4 className="text-xs font-black text-primary">Execution</h4>
                    </div>
                    <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center">
                      <Users className="text-primary mx-auto mb-3" size={32} />
                      <h4 className="text-xs font-black text-primary">Support</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Pillars of Transformation */}
          <section className="mt-20 md:mt-32">
            <div className="text-center mb-12 md:mb-20">
              <span className="text-primary font-bold text-xs mb-4 block">Our Approach</span>
              <h2 className="text-3xl md:text-4xl font-black text-primary">Pillars of Transformation</h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {pillars.map((pillar, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -10 }}
                  className="p-10 bg-zinc-900/40 border border-white/5 rounded-2xl hover:border-primary/30 transition-all group"
                >
                  <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-500">
                    <pillar.icon className="text-primary group-hover:text-white transition-colors duration-500" size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-4 tracking-tight text-primary">{pillar.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{pillar.desc}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Call to Action */}
          <section className="mt-32 bg-zinc-900/50 rounded-3xl p-12 md:p-20 border border-white/5 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-primary/5 blur-3xl -z-10"></div>
            <h2 className="text-3xl md:text-5xl font-black mb-8 text-primary">Ready to scale your EXIM business?</h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto font-light">
              Let us handle the complexities of international trade while you focus on your vision. Partner with us for structured and disciplined execution.
            </p>
            <Link 
              to="/#contact" 
              className="inline-block bg-primary text-white px-12 py-5 font-black hover:bg-white hover:text-black transition-all duration-500 rounded-xl text-xs"
            >
              Start Your Transformation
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

export default BusinessTransformation;
