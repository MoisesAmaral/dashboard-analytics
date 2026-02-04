import Card from "@/components/Card";
import Table from "@/components/Table";
import { Customer } from "@/types";
import { motion } from "framer-motion";
import React from "react";

const customersData: Customer[] = [
  {
    id: "C001",
    name: "Alice Smith",
    email: "alice@example.com",
    phone: "555-1234",
    country: "USA",
    registeredDate: "2022-01-15",
    status: "Active",
  },
  {
    id: "C002",
    name: "Bob Johnson",
    email: "bob@example.com",
    phone: "555-5678",
    country: "Canada",
    registeredDate: "2022-03-20",
    status: "Active",
  },
  {
    id: "C003",
    name: "Charlie Brown",
    email: "charlie@example.com",
    phone: "555-9012",
    country: "UK",
    registeredDate: "2022-05-10",
    status: "Inactive",
  },
  {
    id: "C004",
    name: "Diana Prince",
    email: "diana@example.com",
    phone: "555-3456",
    country: "Germany",
    registeredDate: "2022-07-01",
    status: "Active",
  },
  {
    id: "C005",
    name: "Eve Adams",
    email: "eve@example.com",
    phone: "555-7890",
    country: "France",
    registeredDate: "2022-09-22",
    status: "Pending",
  },
  {
    id: "C006",
    name: "Frank White",
    email: "frank@example.com",
    phone: "555-1122",
    country: "USA",
    registeredDate: "2022-11-05",
    status: "Active",
  },
  {
    id: "C007",
    name: "Grace Lee",
    email: "grace@example.com",
    phone: "555-3344",
    country: "Australia",
    registeredDate: "2023-01-01",
    status: "Active",
  },
  {
    id: "C008",
    name: "Henry King",
    email: "henry@example.com",
    phone: "555-5566",
    country: "Japan",
    registeredDate: "2023-02-14",
    status: "Inactive",
  },
  {
    id: "C009",
    name: "Ivy Queen",
    email: "ivy@example.com",
    phone: "555-7788",
    country: "Brazil",
    registeredDate: "2023-04-03",
    status: "Active",
  },
  {
    id: "C010",
    name: "Jack Black",
    email: "jack@example.com",
    phone: "555-9900",
    country: "Mexico",
    registeredDate: "2023-06-18",
    status: "Pending",
  },
];

const Customers: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <h2 className="text-3xl font-bold text-text-light dark:text-text-dark">
        Customer Management
      </h2>

      <Card delay={0.2} className="p-0">
        <Table
          title="All Customers"
          data={customersData}
          columns={[
            { key: "id", header: "ID" },
            { key: "name", header: "Name" },
            { key: "email", header: "Email" },
            { key: "phone", header: "Phone" },
            { key: "country", header: "Country" },
            { key: "registeredDate", header: "Registered Date" },
            {
              key: "status",
              header: "Status",
              render: (item) => (
                <span
                  className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                    item.status === "Active"
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                      : item.status === "Inactive"
                        ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                        : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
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

export default Customers;
