import Card from "@/components/Card";
import Chart from "@/components/Chart";
import { FinanceData } from "@/types";
import { motion } from "framer-motion";
import React from "react";

const financeData: FinanceData[] = [
  { month: "Jan", revenue: 4000, expenses: 2400, profit: 1600 },
  { month: "Feb", revenue: 3000, expenses: 1398, profit: 1602 },
  { month: "Mar", revenue: 5000, expenses: 3800, profit: 1200 },
  { month: "Apr", revenue: 4780, expenses: 3908, profit: 872 },
  { month: "May", revenue: 5890, expenses: 4800, profit: 1090 },
  { month: "Jun", revenue: 6390, expenses: 3800, profit: 2590 },
  { month: "Jul", revenue: 5490, expenses: 4300, profit: 1190 },
  { month: "Aug", revenue: 6000, expenses: 4500, profit: 1500 },
  { month: "Sep", revenue: 7200, expenses: 5000, profit: 2200 },
  { month: "Oct", revenue: 6800, expenses: 4900, profit: 1900 },
  { month: "Nov", revenue: 7500, expenses: 5500, profit: 2000 },
  { month: "Dec", revenue: 8000, expenses: 6000, profit: 2000 },
];

const Finance: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <h2 className="text-3xl font-bold text-text-light dark:text-text-dark">
        Financial Overview
      </h2>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card delay={0.2} className="h-[400px] p-6">
          <Chart
            title="Revenue & Expenses (Last 12 Months)"
            data={financeData}
            dataKeyX="month"
            lines={[
              { key: "revenue", color: "#6366F1", type: "monotone" },
              { key: "expenses", color: "#EC4899", type: "monotone" },
            ]}
          />
        </Card>
        <Card delay={0.3} className="h-[400px] p-6">
          <Chart
            title="Monthly Profit"
            data={financeData}
            dataKeyX="month"
            bars={[{ key: "profit", color: "#10B981" }]} // Green 500
          />
        </Card>
      </div>

      <Card delay={0.4} className="h-[400px] p-6">
        <Chart
          title="Revenue, Expenses & Profit Trend"
          data={financeData}
          dataKeyX="month"
          lines={[
            { key: "revenue", color: "#6366F1", type: "monotone" },
            { key: "expenses", color: "#EC4899", type: "monotone" },
            { key: "profit", color: "#10B981", type: "monotone" },
          ]}
        />
      </Card>
    </motion.div>
  );
};

export default Finance;
