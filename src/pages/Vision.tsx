import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Vision = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
            <img src="/assets/logo.jpeg" alt="Logo" className="h-10 w-auto" />
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            {/* Left Column: Heading & Image */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-5 lg:sticky lg:top-32"
            >
              <h1 className="text-5xl md:text-7xl font-black mb-8 text-primary leading-tight">
                Our<br />Vision
              </h1>
              <div className="relative aspect-3/4 rounded-3xl overflow-hidden shadow-2xl border border-white/5">
                <img 
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop" 
                  alt="Global Trade" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="text-white font-bold italic text-xl border-l-4 border-primary pl-4">
                    One roof, end-to-end solutions for all Exim needs
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Content */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-7 space-y-12 text-gray-300 text-lg md:text-xl leading-relaxed font-light"
            >
              <div className="space-y-8">
                <p className="first-letter:text-7xl first-letter:font-black first-letter:text-primary first-letter:mr-3 first-letter:float-left">
                  Every meaningful journey begins with a strong vision. At Goldsmith EXIM Solutions, our vision is built on a 
                  simple belief that global trade creates unlimited opportunities for those who understand and execute it 
                  well. 
                </p>
                <p>
                  We see import and export not just as a business activity, but as a powerful system that connects markets, 
                  creates growth, and opens doors to international success. Our goal is to establish Goldsmith EXIM 
                  Solutions as a trusted and prominent name in the import export industry, known for reliability, 
                  professionalism, and consistent results in global trade. 
                </p>
                <p>
                  Our focus is on building a long-term presence where businesses feel confident working with us. We aim to 
                  create value through smooth execution, strong global connections, and dependable EXIM services that 
                  help importers and exporters grow without unnecessary complications. 
                </p>
              </div>

              <div className="bg-zinc-900/50 p-8 md:p-12 rounded-3xl border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-primary/10 transition-colors"></div>
                <p className="relative z-10 text-white font-medium italic">
                  "At the heart of our vision is a team with real experience in EXIM operations and the service sector. Our 
                  strength comes from practical knowledge and hands-on understanding of how international trade works."
                </p>
              </div>

              <div className="space-y-8">
                <p>
                  This allows us to deliver services that are efficient, structured, and result oriented. We are committed to 
                  making import export processes simpler, faster, and more accessible for businesses that want to scale 
                  globally. 
                </p>
                <p>
                  At the same time, we recognize that many individuals and businesses want to enter the import export field 
                  but often lack the right guidance. There is a clear gap between interest and correct knowledge. Our vision 
                  includes bridging this gap by providing genuine, practical, and transparent information about international 
                  trade. 
                </p>
                <p>
                  We aim to build awareness and create confidence among people who are ready to explore global 
                  opportunities. By sharing real knowledge and industry insights, we want to help more individuals step into 
                  the EXIM sector with clarity and direction. 
                </p>
                <p className="text-primary font-bold text-2xl">
                  Goldsmith EXIM Solutions represents growth, knowledge, and global reach. We are continuously working 
                  towards building a strong ecosystem where expertise meets opportunity and where more people can 
                  participate in international trade with confidence.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-950 py-12 border-t border-white/5 text-center">
        <p className="text-gray-500 text-xs">
          &copy; {new Date().getFullYear()} Goldsmith EXIM Solutions. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
};

export default Vision;
