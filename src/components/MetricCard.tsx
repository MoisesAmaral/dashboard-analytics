import { MetricCardProps } from "@/types";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUp } from "lucide-react";
import React from "react";

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  icon: Icon,
  color,
}) => {
  const isPositive = change >= 0;
  const changeColor = isPositive ? "text-green-500" : "text-red-500";
  const ChangeIcon = isPositive ? ArrowUp : ArrowDown;

  return (
    <motion.div
      className="glass-effect rounded-xl p-6 flex flex-col justify-between
                 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark
                 shadow-glass-light dark:shadow-glass-dark
                 transition-all duration-400 ease-in-out"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.02, boxShadow: "0 10px 20px rgba(0,0,0,0.15)" }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-text-secondary-light dark:text-text-secondary-dark">
          {title}
        </h3>
        <motion.div
          className={`p-2 rounded-full ${color} bg-opacity-20`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <Icon size={24} />
        </motion.div>
      </div>
      <div className="flex flex-col">
        <motion.p
          className="text-4xl font-bold text-text-primary-light dark:text-text-primary-dark mb-2"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {value}
        </motion.p>
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <ChangeIcon size={16} className={changeColor} />
          <span className={`${changeColor} font-semibold text-sm`}>
            {Math.abs(change).toFixed(1)}%{" "}
            {isPositive ? "increase" : "decrease"}
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default MetricCard;
