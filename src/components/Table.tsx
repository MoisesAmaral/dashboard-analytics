import { motion } from "framer-motion";
import React from "react";

interface TableProps<T> {
  data: T[];
  columns: {
    key: keyof T;
    header: string;
    render?: (item: T) => React.ReactNode;
  }[];
  title?: string;
  delay?: number;
}

const Table = <T extends object>({
  data,
  columns,
  title,
  delay = 0,
}: TableProps<T>) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay }}
      className="overflow-x-auto rounded-xl border border-border-light bg-card-light shadow-md transition-colors duration-300 dark:border-border-dark dark:bg-card-dark"
    >
      {title && (
        <h3 className="p-5 text-lg font-semibold text-text-light dark:text-text-dark">
          {title}
        </h3>
      )}
      <table className="min-w-full divide-y divide-border-light dark:divide-border-dark">
        <thead className="bg-background-light dark:bg-background-dark">
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-light dark:divide-border-dark">
          {data.map((item, rowIndex) => (
            <tr
              key={rowIndex}
              className="hover:bg-background-light dark:hover:bg-background-dark"
            >
              {columns.map((col, colIndex) => (
                <td
                  key={String(col.key) + colIndex}
                  className="whitespace-nowrap px-6 py-4 text-sm text-text-light dark:text-text-dark"
                >
                  {col.render ? col.render(item) : String(item[col.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
};

export default Table;
