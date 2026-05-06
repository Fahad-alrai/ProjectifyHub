import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  MonitorSmartphone, 
  BrainCircuit, 
  ArrowRight,
  Globe,
  Smartphone,
  FileText,
  SearchCheck,
  GraduationCap,
  Sparkles
} from 'lucide-react';

const services = [
  {
    title: 'Web Development',
    slug: 'web-development',
    description: 'Comprehensive solutions including Frontend, Backend, DB Integration, API Dev, UI/UX, and AI Integration.',
    icon: Globe,
    color: 'from-blue-500 to-cyan-400',
  },
  {
    title: 'App Development',
    slug: 'app-development',
    description: 'iOS and Android mobile applications with modern UI and robust performance.',
    icon: Smartphone,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'AI / ML Projects',
    slug: 'ai-ml-projects',
    description: 'Specialized AI models, Intelligent Chatbots, and Machine Learning solutions.',
    icon: BrainCircuit,
    color: 'from-emerald-400 to-teal-500',
  },
  {
    title: 'FYP Services (Bundle)',
    slug: 'fyp-services',
    description: 'The complete package for students: Documentation, Web, App, AI/ML, and Proposal Writing.',
    icon: GraduationCap,
    color: 'from-orange-500 to-red-500',
    highlight: '20% Student Discount',
    isPremium: true
  },
  {
    title: 'Project Documentation',
    slug: 'project-documentation',
    description: 'Complete SRS, UML Diagrams, and Technical Reports for university projects.',
    icon: FileText,
    color: 'from-orange-400 to-amber-500',
  },
  {
    title: 'Plagiarism-Free',
    slug: 'plagiarism-free',
    description: '100% original code and unique documentation with academic integrity.',
    icon: SearchCheck,
    color: 'from-green-500 to-emerald-600',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Services I <span className="text-gradient">Offer</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Specialized digital solutions tailored for university students and businesses.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Link to={`/service/${service.slug}`} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className={`glass-card group hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 border border-white/5 hover:border-white/10 h-full flex flex-col relative overflow-hidden ${
                    service.isPremium ? 'border-primary/30 bg-primary/5' : ''
                  }`}
                >

                  {service.highlight && (
                    <div className="absolute top-4 right-[-35px] rotate-45 bg-primary text-white text-[10px] font-bold py-1 px-10 shadow-lg">
                      {service.highlight}
                    </div>
                  )}
                  
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} p-0.5 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="w-full h-full bg-slate-900 rounded-2xl flex items-center justify-center">
                      <Icon className={`w-7 h-7 text-white ${service.isPremium ? 'animate-pulse' : ''}`} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-sm mb-6 flex-grow">
                    {service.description}
                  </p>
                  <div className="flex items-center text-primary font-semibold text-xs uppercase tracking-wider group-hover:gap-2 transition-all">
                    View Details <ArrowRight size={14} className="ml-2" />
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
