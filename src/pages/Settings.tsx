import Card from "@/components/Card";
import { useTheme } from "@/hooks/useTheme";
import { NotificationSettings, PrivacySettings, UserProfile } from "@/types";
import { motion } from "framer-motion";
import React, { useState } from "react";

const Settings: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  const [profile, setProfile] = useState<UserProfile>({
    name: "John Doe",
    email: "john.doe@example.com",
    bio: "Lead developer and analytics enthusiast.",
  });

  const [notifications, setNotifications] = useState<NotificationSettings>({
    email: true,
    push: false,
    sms: false,
  });

  const [privacy, setPrivacy] = useState<PrivacySettings>({
    dataSharing: true,
    activityTracking: false,
  });

  const handleProfileChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleNotificationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setNotifications((prev) => ({ ...prev, [name]: checked }));
  };

  const handlePrivacyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setPrivacy((prev) => ({ ...prev, [name]: checked }));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <h2 className="text-3xl font-bold text-text-light dark:text-text-dark">
        Settings
      </h2>

      {/* Profile Settings */}
      <Card delay={0.2}>
        <h3 className="mb-4 text-xl font-semibold text-text-light dark:text-text-dark">
          Profile Information
        </h3>
        <div className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="mb-1 block text-sm font-medium text-text-secondary"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              className="w-full rounded-md border border-border-light bg-background-light p-2 text-text-light focus:border-primary-light focus:ring-primary-light dark:border-border-dark dark:bg-background-dark dark:text-text-dark"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-text-secondary"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={profile.email}
              onChange={handleProfileChange}
              className="w-full rounded-md border border-border-light bg-background-light p-2 text-text-light focus:border-primary-light focus:ring-primary-light dark:border-border-dark dark:bg-background-dark dark:text-text-dark"
            />
          </div>
          <div>
            <label
              htmlFor="bio"
              className="mb-1 block text-sm font-medium text-text-secondary"
            >
              Bio
            </label>
            <textarea
              id="bio"
              name="bio"
              value={profile.bio}
              onChange={handleProfileChange}
              rows={3}
              className="w-full rounded-md border border-border-light bg-background-light p-2 text-text-light focus:border-primary-light focus:ring-primary-light dark:border-border-dark dark:bg-background-dark dark:text-text-dark"
            ></textarea>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-md bg-primary-light px-4 py-2 text-white shadow-md transition-colors hover:bg-primary-dark dark:bg-primary-dark dark:hover:bg-primary-light"
          >
            Save Profile
          </motion.button>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card delay={0.3}>
        <h3 className="mb-4 text-xl font-semibold text-text-light dark:text-text-dark">
          Notification Preferences
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label
              htmlFor="email-notifications"
              className="text-text-light dark:text-text-dark"
            >
              Email Notifications
            </label>
            <input
              type="checkbox"
              id="email-notifications"
              name="email"
              checked={notifications.email}
              onChange={handleNotificationChange}
              className="h-5 w-5 cursor-pointer rounded border-border-light bg-background-light text-primary-light focus:ring-primary-light dark:border-border-dark dark:bg-background-dark dark:text-primary-dark"
            />
          </div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="push-notifications"
              className="text-text-light dark:text-text-dark"
            >
              Push Notifications
            </label>
            <input
              type="checkbox"
              id="push-notifications"
              name="push"
              checked={notifications.push}
              onChange={handleNotificationChange}
              className="h-5 w-5 cursor-pointer rounded border-border-light bg-background-light text-primary-light focus:ring-primary-light dark:border-border-dark dark:bg-background-dark dark:text-primary-dark"
            />
          </div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="sms-notifications"
              className="text-text-light dark:text-text-dark"
            >
              SMS Notifications
            </label>
            <input
              type="checkbox"
              id="sms-notifications"
              name="sms"
              checked={notifications.sms}
              onChange={handleNotificationChange}
              className="h-5 w-5 cursor-pointer rounded border-border-light bg-background-light text-primary-light focus:ring-primary-light dark:border-border-dark dark:bg-background-dark dark:text-primary-dark"
            />
          </div>
        </div>
      </Card>

      {/* Privacy Settings */}
      <Card delay={0.4}>
        <h3 className="mb-4 text-xl font-semibold text-text-light dark:text-text-dark">
          Privacy Settings
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label
              htmlFor="data-sharing"
              className="text-text-light dark:text-text-dark"
            >
              Allow Data Sharing
            </label>
            <input
              type="checkbox"
              id="data-sharing"
              name="dataSharing"
              checked={privacy.dataSharing}
              onChange={handlePrivacyChange}
              className="h-5 w-5 cursor-pointer rounded border-border-light bg-background-light text-primary-light focus:ring-primary-light dark:border-border-dark dark:bg-background-dark dark:text-primary-dark"
            />
          </div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="activity-tracking"
              className="text-text-light dark:text-text-dark"
            >
              Enable Activity Tracking
            </label>
            <input
              type="checkbox"
              id="activity-tracking"
              name="activityTracking"
              checked={privacy.activityTracking}
              onChange={handlePrivacyChange}
              className="h-5 w-5 cursor-pointer rounded border-border-light bg-background-light text-primary-light focus:ring-primary-light dark:border-border-dark dark:bg-background-dark dark:text-primary-dark"
            />
          </div>
        </div>
      </Card>

      {/* Theme Settings */}
      <Card delay={0.5}>
        <h3 className="mb-4 text-xl font-semibold text-text-light dark:text-text-dark">
          Theme
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-text-light dark:text-text-dark">
            Current Theme: {theme === "light" ? "Light" : "Dark"}
          </span>
          <motion.button
            onClick={toggleTheme}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-md bg-primary-light px-4 py-2 text-white shadow-md transition-colors hover:bg-primary-dark dark:bg-primary-dark dark:hover:bg-primary-light"
          >
            Toggle Theme
          </motion.button>
        </div>
      </Card>
    </motion.div>
  );
};

export default Settings;
