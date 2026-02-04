import { LucideIcon } from "lucide-react";

export interface MetricCardProps {
  title: string;
  value: string;
  change: number; // Percentage change
  icon: LucideIcon;
  color: string; // Tailwind color class, e.g., 'text-green-500'
}

export interface Product {
  id: string;
  name: string;
  sales: number;
  progress: number; // 0-100
}

export type TransactionStatus = "Completed" | "Pending" | "Cancelled";

export interface Transaction {
  id: string;
  item: string;
  status: TransactionStatus;
  amount: number;
  date: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: any; // For multiple lines/bars
}

export interface NavItem {
  name: string;
  href: string;
  icon: LucideIcon;
}
