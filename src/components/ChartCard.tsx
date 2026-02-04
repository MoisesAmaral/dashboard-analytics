import { ChartDataPoint } from "@/types";
import { motion } from "framer-motion";
import React from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface ChartCardProps {
  title: string;
  data: ChartDataPoint[];
  dataKey: string;
  lineColor?: string;
}

const ChartCard: React.FC<ChartCardProps> = ({
  title,
  data,
  dataKey,
  lineColor = "#818cf8",
}) => {
  return (
    <motion.div
      className="glass-effect rounded-xl p-6 flex flex-col
                 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark
                 shadow-glass-light dark:shadow-glass-dark
                 transition-all duration-400 ease-in-out h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
      whileHover={{ scale: 1.01, boxShadow: "0 10px 20px rgba(0,0,0,0.15)" }}
    >
      <h3 className="text-xl font-semibold text-text-primary-light dark:text-text-primary-dark mb-4">
        {title}
      </h3>
      <div className="flex-1 w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 5,
              right: 10,
              left: 10,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="name" stroke="var(--color-text-secondary)" />
            <YAxis stroke="var(--color-text-secondary)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                borderColor: "var(--color-border)",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
              labelStyle={{
                color: "var(--color-text-primary)",
                fontWeight: 600,
              }}
              itemStyle={{ color: "var(--color-text-secondary)" }}
            />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke={lineColor}
              strokeWidth={3}
              dot={{ stroke: lineColor, strokeWidth: 2, r: 4 }}
              activeDot={{
                r: 6,
                fill: lineColor,
                stroke: "white",
                strokeWidth: 2,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default ChartCard;
