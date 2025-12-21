import { ReactNode, useState } from "react";
import { Sidebar } from "./Sidebar";
import { UserProfile } from "@/components/dashboard/UserProfile";
import { NotificationPanel } from "./NotificationPanel";
import { Bell } from "lucide-react";
import { motion } from "framer-motion";

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = 2; // Mock unread count

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      
      {/* Top bar with user profile and notifications */}
      <div className="fixed top-0 right-0 left-20 lg:left-64 z-40 p-4 flex justify-end items-center gap-3">
        {/* Notification Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          onClick={() => setShowNotifications(true)}
          className="relative p-2.5 glass-card cursor-pointer"
        >
          <Bell className="w-5 h-5 text-muted-foreground" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </motion.button>
        
        <UserProfile />
      </div>
      
      <main className="ml-20 lg:ml-64 min-h-screen pt-16">
        {children}
      </main>

      <NotificationPanel
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
      />
    </div>
  );
}
