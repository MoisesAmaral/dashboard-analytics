import { Product } from "@/types";
import { motion } from "framer-motion";
import React from "react";

interface TopProductsProps {
  products: Product[];
}

const TopProducts: React.FC<TopProductsProps> = ({ products }) => {
  return (
    <motion.div
      className="glass-effect rounded-xl p-6 flex flex-col
                 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark
                 shadow-glass-light dark:shadow-glass-dark
                 transition-all duration-400 ease-in-out h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
      whileHover={{ scale: 1.01, boxShadow: "0 10px 20px rgba(0,0,0,0.15)" }}
    >
      <h3 className="text-xl font-semibold text-text-primary-light dark:text-text-primary-dark mb-6">
        Top Products
      </h3>
      <div className="space-y-4">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            className="flex flex-col gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 * index + 0.3 }}
          >
            <div className="flex justify-between items-center">
              <span className="text-text-primary-light dark:text-text-primary-dark font-medium">
                {product.name}
              </span>
              <span className="text-text-secondary-light dark:text-text-secondary-dark text-sm">
                ${product.sales.toLocaleString()}
              </span>
            </div>
            <div className="w-full bg-border-light dark:bg-border-dark rounded-full h-2.5">
              <motion.div
                className="bg-gradient-to-r from-primary-light to-accent-light dark:from-primary-dark dark:to-accent-dark h-2.5 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${product.progress}%` }}
                transition={{
                  duration: 1,
                  delay: 0.1 * index + 0.5,
                  ease: "easeOut",
                }}
              ></motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default TopProducts;
