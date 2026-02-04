import { motion } from "framer-motion";
import { Settings } from "lucide-react";
import { useState } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { useTheme } from "./hooks/useTheme";
import Analytics from "./pages/Analytics";

function App() {
  const { theme } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className={`${theme} font-sans`}>
      <Router>
        <div
          className="flex min-h-screen transition-colors duration-400 ease-in-out
                        bg-background-light dark:bg-background-dark"
        >
          <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
          <motion.div
            className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${
              isSidebarOpen ? "ml-0 md:ml-64" : "ml-0 md:ml-20"
            }`}
            initial={false}
            animate={{ marginLeft: isSidebarOpen ? "16rem" : "5rem" }} // Adjust based on sidebar width
            transition={{ duration: 0.3 }}
          >
            <Header toggleSidebar={toggleSidebar} />
            <main className="flex-1 p-4 md:p-6 overflow-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </main>
          </motion.div>
        </div>
      </Router>
    </div>
  );
}

export default App;
