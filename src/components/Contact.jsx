import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Instagram, ExternalLink, Globe, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Let's Build Something <span className="text-gradient">Amazing</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Ready to start your next project? Get in touch with us today through any of our platforms.
          </motion.p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* WhatsApp Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 border-white/5 hover:border-green-500/30 transition-colors group"
            >
              <div className="w-14 h-14 bg-green-500/20 text-green-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Phone className="w-7 h-7" />
              </div>
              <h4 className="text-white font-bold text-xl mb-2">WhatsApp</h4>
              <p className="text-slate-400 mb-6">Quick response for queries and consultations.</p>
              <a
                href="https://wa.me/923197169686"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-green-500 font-semibold hover:gap-3 transition-all"
              >
                Chat Now <ExternalLink size={16} />
              </a>
            </motion.div>

            {/* Instagram Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-8 border-white/5 hover:border-pink-500/30 transition-colors group"
            >
              <div className="w-14 h-14 bg-pink-500/20 text-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Instagram className="w-7 h-7" />
              </div>
              <h4 className="text-white font-bold text-xl mb-2">Instagram</h4>
              <p className="text-slate-400 mb-6">Follow us for updates and project showcases.</p>
              <a
                href="https://instagram.com/projectify_hub"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-pink-500 font-semibold hover:gap-3 transition-all"
              >
                @projectify_hub <ExternalLink size={16} />
              </a>
            </motion.div>

            {/* Email Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8 border-white/5 hover:border-primary/30 transition-colors group"
            >
              <div className="w-14 h-14 bg-primary/20 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Mail className="w-7 h-7" />
              </div>
              <h4 className="text-white font-bold text-xl mb-2">Direct Email</h4>
              <p className="text-slate-400 mb-6">For formal inquiries and detailed proposals.</p>
              <a
                href="mailto:projectifyhub0@gmail.com"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all break-all"
              >
                projectifyhub0@gmail.com <ExternalLink size={16} className="flex-shrink-0" />
              </a>

            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 glass-card p-8 border-white/5 flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                <Globe className="text-primary" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Based in</p>
                <p className="text-white font-semibold">Remote / Worldwide</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                <MapPin className="text-secondary" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Availability</p>
                <p className="text-white font-semibold">24/7 Support</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-slate-400 text-sm mb-1">Let's start your journey</p>
              <p className="text-2xl font-bold text-gradient">Projectify Hub</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

