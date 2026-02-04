import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { BellRing, Lock, Palette, User } from "lucide-react";
import React, { useState } from "react";

const Settings: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);

  return (
    <motion.div
      className="p-4 md:p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark mb-8">
        Settings
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Settings */}
        <motion.div
          className="glass-effect rounded-xl p-6
                     bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark
                     shadow-glass-light dark:shadow-glass-dark
                     transition-all duration-400 ease-in-out"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <h2 className="text-2xl font-semibold text-text-primary-light dark:text-text-primary-dark mb-6 flex items-center gap-3">
            <User
              size={28}
              className="text-primary-light dark:text-primary-dark"
            />{" "}
            Profile Information
          </h2>
          <form className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-1"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                defaultValue="John Doe"
                className="w-full p-3 rounded-lg bg-background-light dark:bg-background-dark
                           border border-border-light dark:border-border-dark
                           text-text-primary-light dark:text-text-primary-dark
                           focus:outline-none focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark
                           transition-all duration-200"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-1"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                defaultValue="john.doe@example.com"
                className="w-full p-3 rounded-lg bg-background-light dark:bg-background-dark
                           border border-border-light dark:border-border-dark
                           text-text-primary-light dark:text-text-primary-dark
                           focus:outline-none focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark
                           transition-all duration-200"
              />
            </div>
            <motion.button
              type="submit"
              className="w-full bg-gradient-to-r from-primary-light to-accent-light dark:from-primary-dark dark:to-accent-dark
                         text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity duration-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Save Profile
            </motion.button>
          </form>
        </motion.div>

        {/* Security Settings */}
        <motion.div
          className="glass-effect rounded-xl p-6
                     bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark
                     shadow-glass-light dark:shadow-glass-dark
                     transition-all duration-400 ease-in-out"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h2 className="text-2xl font-semibold text-text-primary-light dark:text-text-primary-dark mb-6 flex items-center gap-3">
            <Lock
              size={28}
              className="text-primary-light dark:text-primary-dark"
            />{" "}
            Security
          </h2>
          <form className="space-y-5">
            <div>
              <label
                htmlFor="current-password"
                className="block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-1"
              >
                Current Password
              </label>
              <input
                type="password"
                id="current-password"
                className="w-full p-3 rounded-lg bg-background-light dark:bg-background-dark
                           border border-border-light dark:border-border-dark
                           text-text-primary-light dark:text-text-primary-dark
                           focus:outline-none focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark
                           transition-all duration-200"
              />
            </div>
            <div>
              <label
                htmlFor="new-password"
                className="block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-1"
              >
                New Password
              </label>
              <input
                type="password"
                id="new-password"
                className="w-full p-3 rounded-lg bg-background-light dark:bg-background-dark
                           border border-border-light dark:border-border-dark
                           text-text-primary-light dark:text-text-primary-dark
                           focus:outline-none focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark
                           transition-all duration-200"
              />
            </div>
            <motion.button
              type="submit"
              className="w-full bg-gradient-to-r from-primary-light to-accent-light dark:from-primary-dark dark:to-accent-dark
                         text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity duration-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Change Password
            </motion.button>
          </form>
        </motion.div>

        {/* Theme Settings */}
        <motion.div
          className="glass-effect rounded-xl p-6
                     bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark
                     shadow-glass-light dark:shadow-glass-dark
                     transition-all duration-400 ease-in-out"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2 className="text-2xl font-semibold text-text-primary-light dark:text-text-primary-dark mb-6 flex items-center gap-3">
            <Palette
              size={28}
              className="text-primary-light dark:text-primary-dark"
            />{" "}
            Appearance
          </h2>
          <div className="flex items-center justify-between">
            <span className="text-text-primary-light dark:text-text-primary-dark">
              Dark Mode
            </span>
            <motion.button
              onClick={toggleTheme}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300
                          ${theme === "dark" ? "bg-primary-dark" : "bg-gray-200 dark:bg-gray-700"}`}
              whileTap={{ scale: 0.95 }}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300
                            ${theme === "dark" ? "translate-x-6" : "translate-x-1"}`}
              />
            </motion.button>
          </div>
        </motion.div>

        {/* Notification Settings */}
        <motion.div
          className="glass-effect rounded-xl p-6
                     bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark
                     shadow-glass-light dark:shadow-glass-dark
                     transition-all duration-400 ease-in-out"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <h2 className="text-2xl font-semibold text-text-primary-light dark:text-text-primary-dark mb-6 flex items-center gap-3">
            <BellRing
              size={28}
              className="text-primary-light dark:text-primary-dark"
            />{" "}
            Notifications
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-text-primary-light dark:text-text-primary-dark">
                Email Notifications
              </span>
              <motion.button
                onClick={() => setEmailNotifications(!emailNotifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300
                            ${emailNotifications ? "bg-accent-light dark:bg-accent-dark" : "bg-gray-200 dark:bg-gray-700"}`}
                whileTap={{ scale: 0.95 }}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300
                              ${emailNotifications ? "translate-x-6" : "translate-x-1"}`}
                />
              </motion.button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-primary-light dark:text-text-primary-dark">
                SMS Notifications
              </span>
              <motion.button
                onClick={() => setSmsNotifications(!smsNotifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300
                            ${smsNotifications ? "bg-accent-light dark:bg-accent-dark" : "bg-gray-200 dark:bg-gray-700"}`}
                whileTap={{ scale: 0.95 }}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300
                              ${smsNotifications ? "translate-x-6" : "translate-x-1"}`}
                />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Settings;
