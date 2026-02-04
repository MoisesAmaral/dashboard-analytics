import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { Bell, Menu, Moon, Search, Sun } from "lucide-react";
import React from "react";

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.header
      className="sticky top-0 z-40 flex items-center justify-between p-4 md:p-6
                 bg-card-light dark:bg-card-dark border-b border-border-light dark:border-border-dark
                 transition-colors duration-400 ease-in-out shadow-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.1 }}
    >
      <div className="flex items-center gap-4">
        <motion.button
          onClick={toggleSidebar}
          className="md:hidden p-2 rounded-md text-text-primary-light dark:text-text-primary-dark
                     hover:bg-primary-light/10 dark:hover:bg-primary-dark/10 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Menu size={24} />
        </motion.button>
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary-light dark:text-text-secondary-dark"
            size={20}
          />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 rounded-lg bg-background-light dark:bg-background-dark
                       border border-border-light dark:border-border-dark
                       text-text-primary-light dark:text-text-primary-dark
                       focus:outline-none focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark
                       transition-all duration-300 w-40 md:w-64"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <motion.button
          onClick={toggleTheme}
          className="p-2 rounded-full text-text-primary-light dark:text-text-primary-dark
                     hover:bg-primary-light/10 dark:hover:bg-primary-dark/10 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {theme === "dark" ? <Sun size={24} /> : <Moon size={24} />}
        </motion.button>

        <motion.button
          className="relative p-2 rounded-full text-text-primary-light dark:text-text-primary-dark
                     hover:bg-primary-light/10 dark:hover:bg-primary-dark/10 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Bell size={24} />
          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-card-light dark:ring-card-dark"></span>
        </motion.button>

        <motion.div
          className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-light to-accent-light
                     dark:from-primary-dark dark:to-accent-dark flex items-center justify-center
                     text-white font-semibold cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          JD
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
