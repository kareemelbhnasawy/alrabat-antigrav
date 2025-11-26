
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80" 
          alt="Modern Architecture" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70 mix-blend-multiply" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 text-white">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-secondary font-medium tracking-wider mb-4 uppercase text-sm md:text-base">
              Excellence in Every Endeavor
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold font-heading leading-tight mb-6">
              Building the Future <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                With Integrity
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed max-w-2xl">
              Alrabat Group delivers world-class solutions across construction, real estate, and trading. We are committed to innovation, quality, and sustainable growth.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#divisions" 
                className="group bg-secondary hover:bg-secondary-light text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2"
              >
                Explore Divisions
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact" 
                className="px-8 py-4 rounded-full font-semibold border border-white/30 hover:bg-white/10 backdrop-blur-sm transition-all duration-300 text-center"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-1 bg-secondary rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
