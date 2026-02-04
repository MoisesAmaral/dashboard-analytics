import Card from "@/components/Card";
import Table from "@/components/Table";
import { Product } from "@/types";
import { motion } from "framer-motion";
import React from "react";

const productsData: Product[] = [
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
  {
    id: "P006",
    name: "4K Monitor",
    category: "Electronics",
    price: 450.0,
    stock: 20,
    status: "Low Stock",
  },
  {
    id: "P007",
    name: "Mechanical Keyboard",
    category: "Peripherals",
    price: 110.0,
    stock: 100,
    status: "In Stock",
  },
  {
    id: "P008",
    name: "External SSD 1TB",
    category: "Storage",
    price: 90.0,
    stock: 70,
    status: "In Stock",
  },
  {
    id: "P009",
    name: "Webcam HD",
    category: "Peripherals",
    price: 60.0,
    stock: 0,
    status: "Out of Stock",
  },
  {
    id: "P010",
    name: "Noise Cancelling Earbuds",
    category: "Electronics",
    price: 99.0,
    stock: 120,
    status: "In Stock",
  },
  {
    id: "P011",
    name: "Portable Charger",
    category: "Accessories",
    price: 35.0,
    stock: 200,
    status: "In Stock",
  },
  {
    id: "P012",
    name: "Smart Home Speaker",
    category: "Smart Home",
    price: 80.0,
    stock: 45,
    status: "Low Stock",
  },
  {
    id: "P013",
    name: "Graphic Tablet",
    category: "Art & Design",
    price: 180.0,
    stock: 25,
    status: "In Stock",
  },
  {
    id: "P014",
    name: "VR Headset",
    category: "Gaming",
    price: 499.0,
    stock: 10,
    status: "Low Stock",
  },
  {
    id: "P015",
    name: "Fitness Tracker",
    category: "Wearables",
    price: 70.0,
    stock: 60,
    status: "In Stock",
  },
];

const Products: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <h2 className="text-3xl font-bold text-text-light dark:text-text-dark">
        Product Management
      </h2>

      <Card delay={0.2} className="p-0">
        <Table
          title="All Products"
          data={productsData}
          columns={[
            { key: "id", header: "ID" },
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
        />
      </Card>
    </motion.div>
  );
};

export default Products;
