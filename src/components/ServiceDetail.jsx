import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Smartphone, 
  BrainCircuit, 
  ArrowLeft, 
  CheckCircle2, 
  Zap, 
  Shield, 
  Star,
  Globe,
  FileText,
  SearchCheck,
  GraduationCap,
  Sparkles
} from 'lucide-react';

const servicesData = {
  'web-development': {
    title: 'Web Development Solutions',
    description: 'A full-scale solution for your web needs.',
    icon: Globe,
    color: 'from-blue-500 to-cyan-400',
    longDescription: 'We offer comprehensive web development services that cover every aspect of modern application building. From initial UI/UX design to advanced AI integrations.',
    features: [
      'Frontend + Backend Development', 
      'Database Integration (MySQL, MongoDB)', 
      'API Development & Integration', 
      'Modern UI/UX Design', 
      'AI & Machine Learning Integration',
      'Performance Optimization'
    ],
  },
  'app-development': {
    title: 'App Development',
    description: 'iOS and Android mobile applications.',
    icon: Smartphone,
    color: 'from-purple-500 to-pink-500',
    longDescription: 'Our mobile development team creates intuitive and high-performance apps for both iOS and Android platforms, focusing on native-like experiences.',
    features: [
      'Native iOS & Android Development', 
      'Cross-platform Solutions (React Native)', 
      'User-Centric UI/UX', 
      'Backend API Integration', 
      'Real-time Data Sync',
      'App Store Deployment Support'
    ],
  },
  'ai-ml-projects': {
    title: 'AI / Machine Learning Projects',
    description: 'Custom AI and ML solutions.',
    icon: BrainCircuit,
    color: 'from-emerald-400 to-teal-500',
    longDescription: 'Specialized services for AI-driven projects, including custom model training, intelligent chatbots, and deep learning implementations.',
    features: [
      'Custom AI Model Training', 
      'Intelligent Chatbots & NLP', 
      'Predictive Analytics', 
      'Computer Vision Projects', 
      'Machine Learning Integration'
    ],
  },
  'fyp-services': {
    title: 'FYP Services (Total Bundle)',
    description: 'The ultimate support package for Final Year Projects.',
    icon: GraduationCap,
    color: 'from-orange-500 to-red-500',
    longDescription: 'Our FYP Services are designed to provide students with end-to-end support for their graduation projects. We handle everything from the initial proposal to the final submission.',
    features: [
      'Project Proposal Writing',
      'Full Project Documentation (SRS, SDS)',
      'Complete Web Development',
      'Mobile App Development',
      'AI & Machine Learning Implementation',
      'UML Diagrams & System Architecture',
      'Presentation & Viva Preparation'
    ],
    offer: 'Special 20% Discount for University Students!',
  },
  'project-documentation': {
    title: 'Full Project Documentation',
    description: 'Comprehensive documentation for FYP.',
    icon: FileText,
    color: 'from-orange-400 to-amber-500',
    longDescription: 'Detailed documentation support for Final Year Projects, ensuring all academic and technical requirements are met.',
    features: [
      'SRS & SDS Documentation', 
      'UML Diagrams (Sequence, Class, ERD)', 
      'Technical Research Reports', 
      'Literature Review', 
      'Presentation & Viva Preparation'
    ],
    offer: 'Academic Support Discount Available!',
  },
  'plagiarism-free': {
    title: 'Plagiarism-Free Work',
    description: '100% original and unique results.',
    icon: SearchCheck,
    color: 'from-green-500 to-emerald-600',
    longDescription: 'We guarantee that all code and documentation produced is 100% original, unique, and strictly adheres to academic integrity standards.',
    features: [
      'Custom-written Codebase', 
      'Unique Report Content', 
      'Plagiarism Check Reports', 
      'Confidential Project Handling', 
      'No Reused Code or Templates'
    ],
  }
};

const ServiceDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = servicesData[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!service) {
      navigate('/services');
    }
  }, [slug, service, navigate]);

  if (!service) return null;

  const Icon = service.icon;

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-12"
        >
          <Link to="/services" className="inline-flex items-center text-slate-400 hover:text-white transition-colors group">
            <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Services
          </Link>
        </motion.div>

        <div className="glass-card p-8 md:p-12 border-white/5 relative overflow-hidden">
          <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${service.color} opacity-10 blur-[100px] pointer-events-none`}></div>

          <div className="relative z-10">
            <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${service.color} p-0.5 mb-8 shadow-2xl`}>
              <div className="w-full h-full bg-slate-900 rounded-3xl flex items-center justify-center">
                <Icon size={40} className="text-white" />
              </div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              {service.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-400 leading-relaxed mb-10"
            >
              {service.longDescription}
            </motion.p>

            {service.offer && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="mb-10 p-6 rounded-2xl bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-500/30 flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white shadow-lg">
                  <Star fill="white" />
                </div>
                <div>
                  <h4 className="text-orange-400 font-bold text-lg">Student Offer</h4>
                  <p className="text-slate-300">{service.offer}</p>
                </div>
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {service.features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.05 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5"
                >
                  <CheckCircle2 className="text-primary w-6 h-6 flex-shrink-0" />
                  <span className="text-slate-200 font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`https://wa.me/923197169686?text=I'm interested in ${service.title}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg rounded-xl hover-glow text-center"
              >
                Discuss Your Project
              </a>
              <Link
                to="/contact"
                className="flex-1 px-8 py-4 bg-white/5 border border-white/10 text-white font-bold text-lg rounded-xl hover:bg-white/10 transition-all text-center"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {[
            { icon: Zap, title: "Quality Work", desc: "Clean & Professional Code standards." },
            { icon: Shield, title: "Reliability", desc: "On-time delivery within your budget." },
            { icon: Star, title: "Full Support", desc: "Guidance until final submission." }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="glass-card p-6 border-white/5 text-center"
            >
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <item.icon className="text-primary" />
              </div>
              <h4 className="text-white font-bold mb-2">{item.title}</h4>
              <p className="text-slate-400 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
