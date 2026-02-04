import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { Bell, Moon, Search, Sun } from "lucide-react";
import React, { useState } from "react";

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-10 flex items-center justify-between border-b border-border-light bg-card-light p-4 shadow-sm transition-colors duration-300 dark:border-border-dark dark:bg-card-dark md:px-6 lg:px-8"
    >
      <div className="relative flex-1 max-w-md">
        <motion.div
          className="relative flex items-center"
          initial={{ width: "auto" }}
          animate={{ width: isSearchOpen ? "100%" : "auto" }}
          transition={{ duration: 0.3 }}
        >
          <Search className="absolute left-3 h-5 w-5 text-text-secondary" />
          <input
            type="text"
            placeholder="Search..."
            className={`w-full rounded-lg border border-border-light bg-background-light py-2 pl-10 pr-4 text-text-light transition-all duration-300 focus:border-primary-light focus:ring-1 focus:ring-primary-light dark:border-border-dark dark:bg-background-dark dark:text-text-dark dark:focus:border-primary-dark dark:focus:ring-primary-dark ${
              isSearchOpen ? "block" : "hidden md:block"
            }`}
            onFocus={() => setIsSearchOpen(true)}
            onBlur={() => setIsSearchOpen(false)}
          />
          <motion.button
            className="md:hidden ml-2 p-2 rounded-full text-text-secondary hover:bg-border-light dark:hover:bg-border-dark"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Search className="h-5 w-5" />
          </motion.button>
        </motion.div>
      </div>

      <div className="flex items-center gap-4">
        <motion.button
          className="rounded-full p-2 text-text-secondary hover:bg-border-light dark:hover:bg-border-dark"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Bell className="h-5 w-5" />
        </motion.button>
        <motion.button
          onClick={toggleTheme}
          className="rounded-full p-2 text-text-secondary hover:bg-border-light dark:hover:bg-border-dark"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </motion.button>
        <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary-light to-secondary-light dark:from-primary-dark dark:to-secondary-dark flex items-center justify-center text-white font-semibold text-sm">
          JD
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
