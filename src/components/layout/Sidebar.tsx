import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, ClipboardList, Brain, Settings } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: ClipboardList, label: "Patrol Logs", path: "/patrol-logs" },
  { icon: Brain, label: "AI Analytics", path: "/ai-analytics" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 h-screen w-20 lg:w-64 glass border-r border-[hsl(var(--glass-border))] z-50 flex flex-col py-6">
      {/* Logo */}
      <div className="px-4 lg:px-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30 hud-glow">
            <span className="text-primary font-bold text-lg">D</span>
          </div>
          <span className="hidden lg:block font-semibold text-lg tracking-tight">
            Drone<span className="text-primary">Sec</span>
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 lg:px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink key={item.path} to={item.path}>
              <motion.div
                className={`nav-item ${isActive ? "active" : ""}`}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="hidden lg:block">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute left-0 w-1 h-8 bg-primary rounded-r-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.div>
            </NavLink>
          );
        })}
      </nav>

      {/* Status Indicator */}
      <div className="px-4 lg:px-6">
        <div className="glass-card p-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="hidden lg:block text-sm text-muted-foreground">System Online</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
