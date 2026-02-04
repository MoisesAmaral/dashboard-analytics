import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface ChartProps {
  data: any[];
  dataKeyX: string;
  lines?: {
    key: string;
    color: string;
    type?: "monotone" | "linear" | "natural";
  }[];
  bars?: { key: string; color: string }[];
  title?: string;
  delay?: number;
}

const Chart: React.FC<ChartProps> = ({
  data,
  dataKeyX,
  lines,
  bars,
  title,
  delay = 0,
}) => {
  const { theme } = useTheme();
  const axisColor = theme === "dark" ? "#94A3B8" : "#64748B"; // Slate 400 / Slate 500
  const gridColor = theme === "dark" ? "#334155" : "#E2E8F0"; // Slate 700 / Slate 200

  const ChartComponent = lines ? LineChart : BarChart;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay }}
      className="h-full w-full"
    >
      {title && (
        <h3 className="mb-4 text-lg font-semibold text-text-light dark:text-text-dark">
          {title}
        </h3>
      )}
      <ResponsiveContainer width="100%" height="100%">
        <ChartComponent
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis dataKey={dataKeyX} stroke={axisColor} />
          <YAxis stroke={axisColor} />
          <Tooltip
            contentStyle={{
              backgroundColor: theme === "dark" ? "#1E293B" : "#FFFFFF",
              borderColor: theme === "dark" ? "#334155" : "#E2E8F0",
              borderRadius: "8px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
            itemStyle={{ color: theme === "dark" ? "#E2E8F0" : "#1E293B" }}
          />
          <Legend />
          {lines &&
            lines.map((line) => (
              <Line
                key={line.key}
                type={line.type || "monotone"}
                dataKey={line.key}
                stroke={line.color}
                strokeWidth={2}
                dot={{ strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
            ))}
          {bars &&
            bars.map((bar) => (
              <Bar
                key={bar.key}
                dataKey={bar.key}
                fill={bar.color}
                radius={[4, 4, 0, 0]} // Rounded top corners
              />
            ))}
        </ChartComponent>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default Chart;
