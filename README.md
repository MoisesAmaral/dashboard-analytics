# 🚀 DashPro: Modern Analytics Dashboard

![Dashboard Screenshot](https://via.placeholder.com/1200x700/6366f1/ffffff?text=DashPro+Analytics+Dashboard)
_(Replace this with a real screenshot or GIF of your deployed project!)_

## ✨ Overview

DashPro is a sleek, interactive, and highly responsive analytics dashboard built with cutting-edge frontend technologies. Designed as a portfolio piece, it showcases a professional UI/UX, smooth animations, and a robust architecture, making it an ideal project to impress recruiters.

This dashboard provides a comprehensive overview of key business metrics, including sales, orders, customer acquisition, and conversion rates, presented through engaging charts and tables.

## 🌟 Features

- **Modern UI/UX:** Clean, intuitive design with a focus on readability and user experience.
- **Glassmorphism Effects:** Subtle blur and transparency effects for a contemporary look.
- **Dark/Light Theme:** Seamless theme switching with persistence, adapting to user preferences.
- **Smooth Animations:** Powered by `Framer Motion` for delightful micro-interactions and transitions.
- **Interactive Charts:** Dynamic line and bar charts using `Recharts` to visualize data trends.
- **Responsive Design:** Fully adaptable layout for optimal viewing on desktops, tablets, and mobile devices.
- **Component-Based Architecture:** Reusable and well-structured components for maintainability and scalability.
- **TypeScript:** Strong typing throughout the project for enhanced code quality and developer experience.
- **Efficient Tooling:** Built with `Vite` for a lightning-fast development server and optimized builds.
- **Tailwind CSS:** Utility-first CSS framework for rapid and consistent styling.
- **Lucide React Icons:** Modern, customizable icons for a polished visual appeal.
- **Custom Hooks:** Example of `useTheme` hook for managing global state.
- **Routing:** Implemented with `React Router DOM` for navigation between dashboard sections.

## 🛠️ Tech Stack

- **Framework:** React (v18)
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS, PostCSS, Autoprefixer
- **Animations:** Framer Motion
- **Charting:** Recharts
- **Icons:** Lucide React
- **Routing:** React Router DOM

## 📂 Project Structure

.
├── public/
├── src/
│ ├── assets/ # Static assets (e.g., images, logos)
│ ├── components/ # Reusable UI components
│ │ ├── BarChartCard.tsx
│ │ ├── ChartCard.tsx
│ │ ├── Dashboard.tsx
│ │ ├── Header.tsx
│ │ ├── MetricCard.tsx
│ │ ├── Sidebar.tsx
│ │ ├── TopProducts.tsx
│ │ └── TransactionsTable.tsx
│ ├── hooks/ # Custom React hooks
│ │ └── useTheme.tsx
│ ├── pages/ # Main application pages
│ │ ├── Analytics.tsx
│ │ ├── Settings.tsx
│ │ └── ...
│ ├── styles/ # Global styles and Tailwind CSS setup
│ │ └── globals.css
│ ├── types/ # TypeScript type definitions
│ │ └── index.ts
│ ├── App.tsx # Main application component and routing
│ └── main.tsx
