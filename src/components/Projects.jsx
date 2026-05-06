import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Lawyer & Client Management',
    description: 'A comprehensive management system for law firms to handle case files, client scheduling, and billing.',
    image: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Tailwind'],
  },
  {
    title: 'Coffee Shop App',
    description: 'A modern Flutter application for coffee ordering, loyalty rewards, and nearby store location.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    tags: ['Flutter', 'Dart', 'Firebase', 'State Management'],
  },
  {
    title: 'AI Voice Translator',
    description: 'Real-time AI-based voice translation system supporting 50+ languages with neural text-to-speech.',
    image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    tags: ['Next.js', 'Python', 'OpenAI Whisper', 'AWS'],
  },
  {
    title: 'AI Humanize Text Converter',
    description: 'Advanced AI tool that transforms machine-generated text into natural, human-like writing.',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    tags: ['Next.js', 'NLP', 'Machine Learning', 'API Integration'],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Featured <span className="text-gradient">Projects</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Showcasing our latest innovations in Web, App, and AI technologies.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden glass border border-white/10"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent md:opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-5 md:p-8 md:translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-300 text-sm md:text-base mb-4 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] md:text-xs font-medium px-2 py-0.5 md:px-3 md:py-1 rounded-full bg-white/10 text-white backdrop-blur-md border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                  <a href="#" className="p-2 bg-primary/20 text-primary hover:bg-primary hover:text-white rounded-full transition-colors">
                    <ExternalLink className="w-4 h-4 md:w-5 md:h-5" />
                  </a>
                  <a href="#" className="p-2 bg-white/10 text-white hover:bg-white hover:text-slate-900 rounded-full transition-colors">
                    <Github className="w-4 h-4 md:w-5 md:h-5" />
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
