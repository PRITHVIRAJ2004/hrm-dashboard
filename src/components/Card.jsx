import React from 'react';
import { motion } from 'framer-motion';

export default function Card({ children, className = '', ...rest }) {
  return (
    <motion.div
      className={`card ${className}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
