import React from 'react';
import { motion } from 'framer-motion';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';

const ServicesPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      <Services />
      <WhyChooseUs />
    </motion.div>
  );
};

export default ServicesPage;
