import { Transaction, TransactionStatus } from "@/types";
import { motion } from "framer-motion";
import React from "react";

interface TransactionsTableProps {
  transactions: Transaction[];
}

const getStatusColor = (status: TransactionStatus) => {
  switch (status) {
    case "Completed":
      return "bg-green-500/20 text-green-600 dark:text-green-400";
    case "Pending":
      return "bg-yellow-500/20 text-yellow-600 dark:text-yellow-400";
    case "Cancelled":
      return "bg-red-500/20 text-red-600 dark:text-red-400";
    default:
      return "bg-gray-500/20 text-gray-600 dark:text-gray-400";
  }
};

const TransactionsTable: React.FC<TransactionsTableProps> = ({
  transactions,
}) => {
  return (
    <motion.div
      className="glass-effect rounded-xl p-6 flex flex-col
                 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark
                 shadow-glass-light dark:shadow-glass-dark
                 transition-all duration-400 ease-in-out overflow-x-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }}
      whileHover={{ scale: 1.005, boxShadow: "0 10px 20px rgba(0,0,0,0.15)" }}
    >
      <h3 className="text-xl font-semibold text-text-primary-light dark:text-text-primary-dark mb-6">
        Recent Transactions
      </h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-border-light dark:divide-border-dark">
          <thead>
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Transaction ID
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Item
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Amount
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light dark:divide-border-dark">
            {transactions.map((transaction, index) => (
              <motion.tr
                key={transaction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * index + 0.5 }}
                className="hover:bg-background-light/50 dark:hover:bg-background-dark/50 transition-colors"
              >
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                  {transaction.id}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-text-secondary-light dark:text-text-secondary-dark">
                  {transaction.item}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                      transaction.status,
                    )}`}
                  >
                    {transaction.status}
                  </span>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-text-primary-light dark:text-text-primary-dark">
                  ${transaction.amount.toLocaleString()}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-text-secondary-light dark:text-text-secondary-dark">
                  {transaction.date}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default TransactionsTable;
