import BarChartCard from "@/components/BarChartCard";
import ChartCard from "@/components/ChartCard";
import { ChartDataPoint } from "@/types";
import { motion } from "framer-motion";
import { ShoppingCart, TrendingDown, TrendingUp, Users } from "lucide-react";
import React from "react";

// Mock data for Analytics page
const revenueBySourceData: ChartDataPoint[] = [
  { name: "Direct", value: 3000 },
  { name: "Referral", value: 2000 },
  { name: "Organic Search", value: 4500 },
  { name: "Social Media", value: 1500 },
  { name: "Email", value: 2800 },
];

const userEngagementData: ChartDataPoint[] = [
  { name: "Week 1", value: 1200, "Page Views": 1200, Sessions: 800 },
  { name: "Week 2", value: 1500, "Page Views": 1500, Sessions: 950 },
  { name: "Week 3", value: 1300, "Page Views": 1300, Sessions: 850 },
  { name: "Week 4", value: 1700, "Page Views": 1700, Sessions: 1100 },
];

const Analytics: React.FC = () => {
  return (
    <motion.div
      className="p-4 md:p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark mb-8">
        Advanced Analytics
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue by Source */}
        <ChartCard
          title="Revenue by Source"
          data={revenueBySourceData}
          dataKey="value"
          lineColor="var(--color-accent)"
        />

        {/* User Engagement */}
        <BarChartCard
          title="User Engagement (Page Views vs Sessions)"
          data={userEngagementData}
          dataKey="Page Views"
          barColor="var(--color-primary)"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Placeholder for more detailed metrics */}
        <motion.div
          className="glass-effect rounded-xl p-6 flex flex-col items-center justify-center
                     bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark
                     shadow-glass-light dark:shadow-glass-dark
                     transition-all duration-400 ease-in-out"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
          }}
        >
          <TrendingUp size={48} className="text-green-500 mb-4" />
          <h3 className="text-xl font-semibold text-text-primary-light dark:text-text-primary-dark">
            Growth Metrics
          </h3>
          <p className="text-text-secondary-light dark:text-text-secondary-dark text-center mt-2">
            Deep dive into your growth trends.
          </p>
        </motion.div>

        <motion.div
          className="glass-effect rounded-xl p-6 flex flex-col items-center justify-center
                     bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark
                     shadow-glass-light dark:shadow-glass-dark
                     transition-all duration-400 ease-in-out"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
          }}
        >
          <Users size={48} className="text-blue-500 mb-4" />
          <h3 className="text-xl font-semibold text-text-primary-light dark:text-text-primary-dark">
            User Demographics
          </h3>
          <p className="text-text-secondary-light dark:text-text-secondary-dark text-center mt-2">
            Understand your audience better.
          </p>
        </motion.div>

        <motion.div
          className="glass-effect rounded-xl p-6 flex flex-col items-center justify-center
                     bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark
                     shadow-glass-light dark:shadow-glass-dark
                     transition-all duration-400 ease-in-out"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
          }}
        >
          <ShoppingCart size={48} className="text-purple-500 mb-4" />
          <h3 className="text-xl font-semibold text-text-primary-light dark:text-text-primary-dark">
            Product Performance
          </h3>
          <p className="text-text-secondary-light dark:text-text-secondary-dark text-center mt-2">
            Analyze what sells best.
          </p>
        </motion.div>

        <motion.div
          className="glass-effect rounded-xl p-6 flex flex-col items-center justify-center
                     bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark
                     shadow-glass-light dark:shadow-glass-dark
                     transition-all duration-400 ease-in-out"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
          }}
        >
          <TrendingDown size={48} className="text-red-500 mb-4" />
          <h3 className="text-xl font-semibold text-text-primary-light dark:text-text-primary-dark">
            Churn Rate
          </h3>
          <p className="text-text-secondary-light dark:text-text-secondary-dark text-center mt-2">
            Identify areas for retention.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Analytics;
