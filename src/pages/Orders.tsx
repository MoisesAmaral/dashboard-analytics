import Card from "@/components/Card";
import Table from "@/components/Table";
import { Order } from "@/types";
import { motion } from "framer-motion";
import React from "react";

const ordersData: Order[] = [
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
  {
    id: "ORD006",
    customerName: "Frank White",
    productName: "4K Monitor",
    quantity: 1,
    total: 450.0,
    orderDate: "2023-10-21",
    status: "Completed",
  },
  {
    id: "ORD007",
    customerName: "Grace Lee",
    productName: "Mechanical Keyboard",
    quantity: 1,
    total: 110.0,
    orderDate: "2023-10-20",
    status: "Processing",
  },
  {
    id: "ORD008",
    customerName: "Henry King",
    productName: "External SSD 1TB",
    quantity: 1,
    total: 90.0,
    orderDate: "2023-10-19",
    status: "Pending",
  },
  {
    id: "ORD009",
    customerName: "Ivy Queen",
    productName: "Noise Cancelling Earbuds",
    quantity: 1,
    total: 99.0,
    orderDate: "2023-10-18",
    status: "Completed",
  },
  {
    id: "ORD010",
    customerName: "Jack Black",
    productName: "Portable Charger",
    quantity: 2,
    total: 70.0,
    orderDate: "2023-10-17",
    status: "Completed",
  },
  {
    id: "ORD011",
    customerName: "Alice Smith",
    productName: "Smart Home Speaker",
    quantity: 1,
    total: 80.0,
    orderDate: "2023-10-16",
    status: "Processing",
  },
  {
    id: "ORD012",
    customerName: "Bob Johnson",
    productName: "Graphic Tablet",
    quantity: 1,
    total: 180.0,
    orderDate: "2023-10-15",
    status: "Pending",
  },
  {
    id: "ORD013",
    customerName: "Charlie Brown",
    productName: "VR Headset",
    quantity: 1,
    total: 499.0,
    orderDate: "2023-10-14",
    status: "Cancelled",
  },
  {
    id: "ORD014",
    customerName: "Diana Prince",
    productName: "Fitness Tracker",
    quantity: 1,
    total: 70.0,
    orderDate: "2023-10-13",
    status: "Completed",
  },
  {
    id: "ORD015",
    customerName: "Eve Adams",
    productName: "Gaming Mouse",
    quantity: 1,
    total: 75.0,
    orderDate: "2023-10-12",
    status: "Processing",
  },
];

const Orders: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <h2 className="text-3xl font-bold text-text-light dark:text-text-dark">
        Order Management
      </h2>

      <Card delay={0.2} className="p-0">
        <Table
          title="All Orders"
          data={ordersData}
          columns={[
            { key: "id", header: "Order ID" },
            { key: "customerName", header: "Customer" },
            { key: "productName", header: "Product" },
            { key: "quantity", header: "Qty" },
            {
              key: "total",
              header: "Total",
              render: (item) => `$${item.total.toFixed(2)}`,
            },
            { key: "orderDate", header: "Order Date" },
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
        />
      </Card>
    </motion.div>
  );
};

export default Orders;
