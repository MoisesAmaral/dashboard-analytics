import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  DollarSign,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingCart,
  Users,
} from "lucide-react";
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

interface NavItemProps {
  to: string;
  icon: React.ElementType;
  label: string;
  isExpanded: boolean;
}

const NavItem: React.FC<NavItemProps> = ({
  to,
  icon: Icon,
  label,
  isExpanded,
}) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link to={to} className="block">
      <motion.div
        whileHover={{
          scale: 1.02,
          backgroundColor: "rgba(var(--color-primary-light-rgb), 0.1)",
        }}
        whileTap={{ scale: 0.98 }}
        className={`flex items-center gap-3 rounded-lg p-3 transition-all duration-200 ${
          isActive
            ? "bg-primary-light text-white shadow-lg dark:bg-primary-dark"
            : "text-text-secondary hover:bg-card-light dark:hover:bg-card-dark"
        }`}
      >
        <Icon
          className={`h-5 w-5 ${isActive ? "text-white" : "text-primary-light dark:text-primary-dark"}`}
        />
        <motion.span
          initial={false}
          animate={{
            opacity: isExpanded ? 1 : 0,
            width: isExpanded ? "auto" : 0,
          }}
          transition={{ duration: 0.2 }}
          className={`whitespace-nowrap overflow-hidden ${isActive ? "font-semibold" : ""}`}
        >
          {label}
        </motion.span>
      </motion.div>
    </Link>
  );
};

const Sidebar: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(true);

  const toggleSidebar = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: isExpanded ? "250px" : "80px" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="relative flex h-screen flex-col border-r border-border-light bg-card-light p-4 shadow-lg transition-colors duration-300 dark:border-border-dark dark:bg-card-dark"
    >
      <div className="mb-8 flex items-center justify-between">
        <motion.h1
          initial={false}
          animate={{
            opacity: isExpanded ? 1 : 0,
            width: isExpanded ? "auto" : 0,
          }}
          transition={{ duration: 0.2 }}
          className="overflow-hidden whitespace-nowrap text-2xl font-bold text-primary-light dark:text-primary-dark"
        >
          DashPro
        </motion.h1>
        <motion.button
          onClick={toggleSidebar}
          className="rounded-full p-2 text-text-secondary hover:bg-border-light dark:hover:bg-border-dark"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isExpanded ? (
            <ChevronLeft className="h-5 w-5" />
          ) : (
            <ChevronRight className="h-5 w-5" />
          )}
        </motion.button>
      </div>

      <nav className="flex-1 space-y-2">
        <NavItem
          to="/"
          icon={LayoutDashboard}
          label="Dashboard"
          isExpanded={isExpanded}
        />
        <NavItem
          to="/products"
          icon={Package}
          label="Products"
          isExpanded={isExpanded}
        />
        <NavItem
          to="/customers"
          icon={Users}
          label="Customers"
          isExpanded={isExpanded}
        />
        <NavItem
          to="/orders"
          icon={ShoppingCart}
          label="Orders"
          isExpanded={isExpanded}
        />
        <NavItem
          to="/finance"
          icon={DollarSign}
          label="Finance"
          isExpanded={isExpanded}
        />
        <NavItem
          to="/settings"
          icon={Settings}
          label="Settings"
          isExpanded={isExpanded}
        />
      </nav>

      <motion.div
        className="mt-auto pt-4 border-t border-border-light dark:border-border-dark"
        initial={false}
        animate={{ opacity: isExpanded ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        {isExpanded && (
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-light to-secondary-light dark:from-primary-dark dark:to-secondary-dark flex items-center justify-center text-white font-semibold">
              JD
            </div>
            <div>
              <p className="text-sm font-medium">John Doe</p>
              <p className="text-xs text-text-secondary">Admin</p>
            </div>
          </div>
        )}
      </motion.div>
    </motion.aside>
  );
};

export default Sidebar;
