import { NavItem } from "@/types";
import { motion } from "framer-motion";
import {
  BarChart,
  DollarSign,
  Home,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShoppingCart,
  Users,
} from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

const navItems: NavItem[] = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Analytics", href: "/analytics", icon: BarChart },
  { name: "Products", href: "/products", icon: Package },
  { name: "Customers", href: "/customers", icon: Users },
  { name: "Orders", href: "/orders", icon: ShoppingCart },
  { name: "Finance", href: "/finance", icon: DollarSign },
  { name: "Settings", href: "/settings", icon: Settings },
];

const sidebarVariants = {
  open: {
    width: "16rem", // 256px
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 14,
    },
  },
  closed: {
    width: "5rem", // 80px
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 14,
    },
  },
};

const linkVariants = {
  open: {
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.2,
      duration: 0.3,
    },
  },
  closed: {
    opacity: 0,
    x: -20,
    transition: {
      duration: 0.1,
    },
  },
};

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  return (
    <motion.aside
      className="fixed top-0 left-0 h-full z-50
                 bg-card-light dark:bg-card-dark
                 border-r border-border-light dark:border-border-dark
                 shadow-lg flex flex-col py-6 transition-colors duration-400 ease-in-out
                 overflow-hidden"
      initial={false}
      animate={isOpen ? "open" : "closed"}
      variants={sidebarVariants}
    >
      <div className="flex items-center justify-center h-16 mb-8">
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Home
            size={32}
            className="text-primary-light dark:text-primary-dark"
          />
          {isOpen && (
            <motion.span
              className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark whitespace-nowrap"
              variants={linkVariants}
            >
              DashPro
            </motion.span>
          )}
        </motion.div>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `flex items-center gap-4 p-3 rounded-lg text-text-secondary-light dark:text-text-secondary-dark
               hover:bg-primary-light/10 dark:hover:bg-primary-dark/10 transition-all duration-200 ease-in-out
               ${
                 isActive
                   ? "bg-primary-light/15 dark:bg-primary-dark/15 text-primary-light dark:text-primary-dark font-semibold"
                   : ""
               }`
            }
            end
          >
            <item.icon size={24} />
            {isOpen && (
              <motion.span
                className="whitespace-nowrap"
                variants={linkVariants}
              >
                {item.name}
              </motion.span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto px-4">
        <motion.button
          className="flex items-center gap-4 p-3 rounded-lg w-full text-red-500
                     hover:bg-red-500/10 transition-colors duration-200 ease-in-out"
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.95 }}
        >
          <LogOut size={24} />
          {isOpen && (
            <motion.span className="whitespace-nowrap" variants={linkVariants}>
              Logout
            </motion.span>
          )}
        </motion.button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
