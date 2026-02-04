import { motion } from "framer-motion";
import { ArrowDown, ArrowUp } from "lucide-react";
import React from "react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "increase" | "decrease" | "neutral";
  icon: React.ElementType;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  changeType,
  icon: Icon,
  delay = 0,
}) => {
  const changeColor =
    changeType === "increase"
      ? "text-green-500 dark:text-green-400"
      : changeType === "decrease"
        ? "text-red-500 dark:text-red-400"
        : "text-text-secondary";
  const ChangeIcon = changeType === "increase" ? ArrowUp : ArrowDown;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: delay }}
      className="glass-effect flex flex-col justify-between rounded-xl border border-border-light p-5 shadow-lg transition-colors duration-300 dark:border-border-dark"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
        <Icon className="h-5 w-5 text-primary-light dark:text-primary-dark" />
      </div>
      <div className="mt-4 text-3xl font-bold text-text-light dark:text-text-dark">
        {value}
      </div>
      <div className="mt-2 flex items-center gap-2 text-sm">
        {changeType !== "neutral" && (
          <ChangeIcon className={`h-4 w-4 ${changeColor}`} />
        )}
        <span className={`${changeColor} font-medium`}>{change}</span>
        <span className="text-text-secondary">vs last month</span>
      </div>
    </motion.div>
  );
};

export default StatCard;
