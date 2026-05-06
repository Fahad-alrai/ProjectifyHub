import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  const whatsappNumber = "923197169686";
  const message = "Hello Projectify Hub! I'm interested in your services.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


  return (
    <div className="fixed bottom-8 right-8 z-50">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 1 
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="relative group"
      >
        {/* Tooltip/Popup */}
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.8 }}
          whileHover={{ opacity: 1, y: -10, scale: 1 }}
          className="absolute bottom-full right-0 mb-4 px-4 py-2 bg-white text-dark rounded-xl shadow-2xl whitespace-nowrap pointer-events-none transition-all"
        >
          <p className="text-sm font-semibold">Chat with us on WhatsApp!</p>
          <div className="absolute top-full right-4 border-8 border-transparent border-t-white"></div>
        </motion.div>

        {/* WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-16 h-16 bg-[#25D366] rounded-full shadow-lg shadow-green-500/30 text-white hover:bg-[#22c35e] transition-colors"
        >
          <MessageCircle size={32} />
          
          {/* Pulsing effect */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20"></span>
        </a>
      </motion.div>
    </div>
  );
};

export default WhatsAppButton;
