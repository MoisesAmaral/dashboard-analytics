export type Theme = "light" | "dark";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "In Stock" | "Out of Stock" | "Low Stock";
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  registeredDate: string;
  status: "Active" | "Inactive" | "Pending";
}

export interface Order {
  id: string;
  customerName: string;
  productName: string;
  quantity: number;
  total: number;
  orderDate: string;
  status: string;
}

export interface FinanceData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface UserProfile {
  name: string;
  email: string;
  bio: string;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  sms: boolean;
}

export interface PrivacySettings {
  dataSharing: boolean;
  activityTracking: boolean;
}
