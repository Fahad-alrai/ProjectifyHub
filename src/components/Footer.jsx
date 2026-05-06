import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-900/50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Code2 className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold tracking-tight text-white">
                Projectify<span className="text-primary">Hub</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm">
              Premium digital solutions for businesses and students. We specialize in building smart, scalable, and modern applications.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-slate-400 hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-primary transition-colors">Services</Link></li>
              <li><Link to="/projects" className="text-slate-400 hover:text-primary transition-colors">Projects</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Connect With Us</h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/projectify_hub"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-pink-500/20 hover:border-pink-500/50 transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/923197169686"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-green-500/20 hover:border-green-500/50 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Projectify Hub. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


