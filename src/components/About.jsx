import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-900/30 relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:w-1/2 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-xl opacity-30"></div>
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Team working together"
              className="relative rounded-2xl w-full object-cover shadow-2xl border border-white/10"
            />
          </motion.div>
          
          <div className="lg:w-1/2">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-5xl font-bold mb-6"
            >
              Empowering Ideas with <span className="text-gradient">Technology</span>
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-6 text-slate-400 text-lg"
            >
              <p>
                We are a passionate team of developers, designers, and AI specialists dedicated to crafting remarkable digital experiences. 
                Our mission is to bridge the gap between complex technology and practical business needs.
              </p>
              <p>
                Whether you're a student looking for guidance on a final year project, or a growing business needing a robust web platform, 
                we bring the same level of commitment, innovation, and expertise to every project.
              </p>
              
              <div className="flex gap-8 pt-4">
                <div>
                  <h4 className="text-4xl font-extrabold text-white mb-2">50+</h4>
                  <p className="text-sm font-medium">Projects Completed</p>
                </div>
                <div>
                  <h4 className="text-4xl font-extrabold text-white mb-2">30+</h4>
                  <p className="text-sm font-medium">Happy Clients</p>
                </div>
                <div>
                  <h4 className="text-4xl font-extrabold text-white mb-2">24/7</h4>
                  <p className="text-sm font-medium">Support Available</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
