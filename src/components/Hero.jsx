import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, GraduationCap } from 'lucide-react';


const Hero = () => {
  return (
    <section id="home" className="relative pt-24 pb-16 lg:pt-48 lg:pb-32 overflow-hidden flex items-center min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full glass border border-primary/30 text-primary mb-6 md:mb-8 shadow-glow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 md:w-4 h-4" />
            <span className="text-[10px] md:text-sm font-medium tracking-wide uppercase">Premier Digital Solutions Hub</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-8xl font-extrabold tracking-tight mb-6 md:mb-8 leading-[1.1]"
          >
            Transforming Ideas into <br className="hidden md:block" />
            <span className="text-gradient">Digital Reality</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-2xl text-slate-400 mb-10 md:mb-12 font-light max-w-2xl mx-auto leading-relaxed"
          >
            Expertly crafted Websites, Mobile Apps, and AI Models. <br className="hidden sm:block" />
            Specializing in <span className="text-white font-medium">Final Year Projects</span> with exclusive student offers.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6"
          >
            <Link
              to="/contact"
              className="px-8 py-4 md:px-10 md:py-5 rounded-xl md:rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-base md:text-lg hover-glow flex items-center gap-3 w-full sm:w-auto justify-center transition-all hover:scale-105"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/services"
              className="px-8 py-4 md:px-10 md:py-5 rounded-xl md:rounded-2xl glass hover:bg-white/10 transition-all text-white font-bold text-base md:text-lg w-full sm:w-auto text-center border border-white/10 flex items-center gap-3 justify-center hover:scale-105"
            >
              <GraduationCap className="w-5 h-5" /> Explore FYP Offers
            </Link>
          </motion.div>
        </div>
      </div>



      {/* Decorative elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -z-10 border border-white/5 opacity-50 animate-pulse"></div>
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] -z-10"></div>
    </section>
  );
};

export default Hero;

