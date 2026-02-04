import Card from "@/components/Card";
import Chart from "@/components/Chart";
import StatCard from "@/components/StatCard";

import Table from "@/components/Table";
import { Order, Product } from "@/types";
import { motion } from "framer-motion";
import { DollarSign, Package, ShoppingCart, Users } from "lucide-react";
import React from "react";

const dashboardStats = [
  {
    title: "Total Revenue",
    value: "$45,231",
    change: "+12.5%",
    changeType: "increase",
    icon: DollarSign,
    delay: 0.1,
  },
  {
    title: "Total Orders",
    value: "5,789",
    change: "+8.1%",
    changeType: "increase",
    icon: ShoppingCart,
    delay: 0.2,
  },
  {
    title: "New Customers",
    value: "324",
    change: "+5.3%",
    changeType: "increase",
    icon: Users,
    delay: 0.3,
  },
  {
    title: "Products Sold",
    value: "18,902",
    change: "+10.2%",
    changeType: "increase",
    icon: Package,
    delay: 0.4,
  },
];

const salesData = [
  { month: "Jan", sales: 4000, revenue: 2400 },
  { month: "Feb", sales: 3000, revenue: 1398 },
  { month: "Mar", sales: 2000, revenue: 9800 },
  { month: "Apr", sales: 2780, revenue: 3908 },
  { month: "May", sales: 1890, revenue: 4800 },
  { month: "Jun", sales: 2390, revenue: 3800 },
  { month: "Jul", sales: 3490, revenue: 4300 },
];

const topProducts: Product[] = [
  {
    id: "P001",
    name: "Wireless Headphones",
    category: "Electronics",
    price: 120.0,
    stock: 150,
    status: "In Stock",
  },
  {
    id: "P002",
    name: "Smartwatch X",
    category: "Wearables",
    price: 250.0,
    stock: 80,
    status: "Low Stock",
  },
  {
    id: "P003",
    name: "Ergonomic Chair",
    category: "Office",
    price: 300.0,
    stock: 50,
    status: "In Stock",
  },
  {
    id: "P004",
    name: "Gaming Mouse",
    category: "Peripherals",
    price: 75.0,
    stock: 200,
    status: "In Stock",
  },
  {
    id: "P005",
    name: "USB-C Hub",
    category: "Accessories",
    price: 40.0,
    stock: 30,
    status: "Low Stock",
  },
];

const recentOrders: Order[] = [
  {
    id: "ORD001",
    customerName: "Alice Smith",
    productName: "Wireless Headphones",
    quantity: 1,
    total: 120.0,
    orderDate: "2023-10-26",
    status: "Completed",
  },
  {
    id: "ORD002",
    customerName: "Bob Johnson",
    productName: "Smartwatch X",
    quantity: 1,
    total: 250.0,
    orderDate: "2023-10-25",
    status: "Processing",
  },
  {
    id: "ORD003",
    customerName: "Charlie Brown",
    productName: "Ergonomic Chair",
    quantity: 1,
    total: 300.0,
    orderDate: "2023-10-24",
    status: "Pending",
  },
  {
    id: "ORD004",
    customerName: "Diana Prince",
    productName: "Gaming Mouse",
    quantity: 2,
    total: 150.0,
    orderDate: "2023-10-23",
    status: "Completed",
  },
  {
    id: "ORD005",
    customerName: "Eve Adams",
    productName: "USB-C Hub",
    quantity: 1,
    total: 40.0,
    orderDate: "2023-10-22",
    status: "Cancelled",
  },
];

const Dashboard: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <h2 className="text-3xl font-bold text-text-light dark:text-text-dark">
        Dashboard Overview
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {dashboardStats.map((stat, index) => (
          <StatCard
            key={stat.title}
            {...stat}
            delay={0.1 + index * 0.1}
            changeType="increase"
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card delay={0.5} className="h-[400px] p-6">
          <Chart
            title="Sales & Revenue (Last 7 Months)"
            data={salesData}
            dataKeyX="month"
            lines={[
              { key: "sales", color: "#6366F1", type: "monotone" },
              { key: "revenue", color: "#EC4899", type: "monotone" },
            ]}
          />
        </Card>
        <Card delay={0.6} className="h-[400px] p-6">
          <Chart
            title="Monthly Sales Distribution"
            data={salesData}
            dataKeyX="month"
            bars={[{ key: "sales", color: "#818CF8" }]}
          />
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Table
          title="Top Selling Products"
          data={topProducts}
          columns={[
            { key: "name", header: "Product Name" },
            { key: "category", header: "Category" },
            {
              key: "price",
              header: "Price",
              render: (item) => `$${item.price.toFixed(2)}`,
            },
            { key: "stock", header: "Stock" },
            {
              key: "status",
              header: "Status",
              render: (item) => (
                <span
                  className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                    item.status === "In Stock"
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                      : item.status === "Low Stock"
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                        : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                  }`}
                >
                  {item.status}
                </span>
              ),
            },
          ]}
          delay={0.7}
        />
        <Table
          title="Recent Orders"
          data={recentOrders}
          columns={[
            { key: "id", header: "Order ID" },
            { key: "customerName", header: "Customer" },
            {
              key: "total",
              header: "Total",
              render: (item) => `$${item.total.toFixed(2)}`,
            },
            { key: "orderDate", header: "Date" },
            {
              key: "status",
              header: "Status",
              render: (item) => (
                <span
                  className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                    item.status === "Completed"
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                      : item.status === "Processing"
                        ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                        : item.status === "Pending"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                          : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                  }`}
                >
                  {item.status}
                </span>
              ),
            },
          ]}
          delay={0.8}
        />
      </div>
    </motion.div>
  );
};

export default Dashboard;
