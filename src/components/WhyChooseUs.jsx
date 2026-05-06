import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, DollarSign, Clock, Layout, LifeBuoy } from 'lucide-react';

const reasons = [
  {
    title: 'Clean & Professional Code',
    description: 'Highly maintainable and industry-standard coding practices.',
    icon: CheckCircle2,
  },
  {
    title: 'Affordable Student Budget',
    description: 'Quality services tailored specifically for university students.',
    icon: DollarSign,
  },
  {
    title: 'On-time Delivery',
    description: 'We respect your deadlines and guarantee timely submission.',
    icon: Clock,
  },
  {
    title: 'Fully Functional Projects',
    description: 'No half-baked features; we deliver complete, working solutions.',
    icon: Layout,
  },
  {
    title: 'Support Until Submission',
    description: 'I guide you through the final submission and presentation phase.',
    icon: LifeBuoy,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-slate-900/30 relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-5xl font-bold mb-6"
            >
              Why <span className="text-gradient">Choose Me?</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-slate-400 text-lg mb-8 leading-relaxed"
            >
              Partner with a developer who understands academic requirements and industry standards. 
              I focus on your degree, so you can leave your project to me!
            </motion.p>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-white/10">
              <p className="text-white font-medium italic">"Focus on your degree, leave your project to me!"</p>
            </div>
          </div>
          
          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex items-start gap-4 glass-card p-6 border-white/5 ${index === 4 ? 'sm:col-span-2' : ''}`}
                >
                  <div className="bg-primary/20 p-3 rounded-lg text-primary">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">{reason.title}</h4>
                    <p className="text-slate-400 text-sm">{reason.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
