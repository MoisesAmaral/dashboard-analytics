import { motion } from "framer-motion";
import React, { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const Card: React.FC<CardProps> = ({ children, className, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay }}
      className={`rounded-xl border border-border-light bg-card-light p-5 shadow-md transition-colors duration-300 dark:border-border-dark dark:bg-card-dark ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;
