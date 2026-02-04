import { ChartDataPoint, Product, Transaction } from "@/types";
import { motion } from "framer-motion";
import { DollarSign, ShoppingCart, TrendingUp, Users } from "lucide-react";
import React from "react";
import BarChartCard from "./BarChartCard";
import ChartCard from "./ChartCard";
import MetricCard from "./MetricCard";
import TopProducts from "./TopProducts";
import TransactionsTable from "./TransactionsTable";

// --- Mock Data ---
const metricData = [
  {
    title: "Total Revenue",
    value: "$85,200",
    change: 12.5,
    icon: DollarSign,
    color: "text-green-500",
  },
  {
    title: "Total Orders",
    value: "5,432",
    change: 8.1,
    icon: ShoppingCart,
    color: "text-blue-500",
  },
  {
    title: "New Customers",
    value: "1,280",
    change: -3.2,
    icon: Users,
    color: "text-red-500",
  },
  {
    title: "Conversion Rate",
    value: "4.7%",
    change: 1.8,
    icon: TrendingUp,
    color: "text-purple-500",
  },
];

const salesData: ChartDataPoint[] = [
  { name: "Jan", value: 4000 },
  { name: "Feb", value: 3000 },
  { name: "Mar", value: 5000 },
  { name: "Apr", value: 4500 },
  { name: "May", value: 6000 },
  { name: "Jun", value: 5500 },
  { name: "Jul", value: 7000 },
  { name: "Aug", value: 6500 },
  { name: "Sep", value: 8000 },
  { name: "Oct", value: 7500 },
  { name: "Nov", value: 9000 },
  { name: "Dec", value: 8500 },
];

const visitorData: ChartDataPoint[] = [
  { name: "Mon", value: 2500 },
  { name: "Tue", value: 3200 },
  { name: "Wed", value: 2800 },
  { name: "Thu", value: 4000 },
  { name: "Fri", value: 3500 },
  { name: "Sat", value: 4800 },
  { name: "Sun", value: 4200 },
];

const topProductsData: Product[] = [
  { id: "P001", name: "Wireless Headphones", sales: 12500, progress: 90 },
  { id: "P002", name: "Smartwatch Pro", sales: 9800, progress: 75 },
  { id: "P003", name: "Portable Bluetooth Speaker", sales: 7200, progress: 60 },
  { id: "P004", name: "Gaming Mouse", sales: 5500, progress: 45 },
  { id: "P005", name: "USB-C Hub", sales: 3100, progress: 30 },
];

const transactionsData: Transaction[] = [
  {
    id: "TRX001",
    item: "Wireless Headphones",
    status: "Completed",
    amount: 120.0,
    date: "2023-10-26",
  },
  {
    id: "TRX002",
    item: "Smartwatch Pro",
    status: "Pending",
    amount: 299.99,
    date: "2023-10-25",
  },
  {
    id: "TRX003",
    item: "Portable Bluetooth Speaker",
    status: "Completed",
    amount: 75.5,
    date: "2023-10-24",
  },
  {
    id: "TRX004",
    item: "Gaming Mouse",
    status: "Cancelled",
    amount: 49.99,
    date: "2023-10-23",
  },
  {
    id: "TRX005",
    item: "USB-C Hub",
    status: "Completed",
    amount: 35.0,
    date: "2023-10-22",
  },
  {
    id: "TRX006",
    item: "Ergonomic Keyboard",
    status: "Pending",
    amount: 89.0,
    date: "2023-10-21",
  },
  {
    id: "TRX007",
    item: "4K Monitor",
    status: "Completed",
    amount: 450.0,
    date: "2023-10-20",
  },
];
// --- End Mock Data ---

const Dashboard: React.FC = () => {
  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Metric Cards */}
      {metricData.map((metric, index) => (
        <MetricCard key={index} {...metric} />
      ))}

      {/* Sales Chart */}
      <div className="md:col-span-2 lg:col-span-2">
        <ChartCard
          title="Monthly Sales Overview"
          data={salesData}
          dataKey="value"
          lineColor="var(--color-primary)"
        />
      </div>

      {/* Visitors Chart */}
      <div className="md:col-span-2 lg:col-span-2">
        <BarChartCard
          title="Weekly Visitors"
          data={visitorData}
          dataKey="value"
          barColor="var(--color-accent)"
        />
      </div>

      {/* Top Products */}
      <div className="md:col-span-2 lg:col-span-2">
        <TopProducts products={topProductsData} />
      </div>

      {/* Recent Transactions */}
      <div className="md:col-span-2 lg:col-span-2">
        <TransactionsTable transactions={transactionsData} />
      </div>
    </motion.div>
  );
};

export default Dashboard;
