import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { UserProfile } from "@/components/dashboard/UserProfile";

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      
      {/* Top bar with user profile */}
      <div className="fixed top-0 right-0 left-20 lg:left-64 z-40 p-4 flex justify-end">
        <UserProfile />
      </div>
      
      <main className="ml-20 lg:ml-64 min-h-screen pt-16">
        {children}
      </main>
    </div>
  );
}
