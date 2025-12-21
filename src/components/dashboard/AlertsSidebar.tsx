import { motion } from "framer-motion";
import { AlertTriangle, User, Car, Package, Eye } from "lucide-react";
import { useState } from "react";
import { IncidentDetailModal } from "./IncidentDetailModal";

const alerts = [
  {
    id: 1,
    type: "person",
    title: "Person Detected",
    location: "Sector A-7",
    time: "2 min ago",
    status: "danger",
    confidence: 94,
  },
  {
    id: 2,
    type: "vehicle",
    title: "Vehicle Movement",
    location: "Parking Lot B",
    time: "5 min ago",
    status: "warning",
    confidence: 89,
  },
  {
    id: 3,
    type: "package",
    title: "Unattended Object",
    location: "Gate C-2",
    time: "12 min ago",
    status: "warning",
    confidence: 76,
  },
  {
    id: 4,
    type: "person",
    title: "Motion Detected",
    location: "Perimeter East",
    time: "18 min ago",
    status: "success",
    confidence: 98,
  },
  {
    id: 5,
    type: "vehicle",
    title: "Vehicle Entry",
    location: "Main Gate",
    time: "24 min ago",
    status: "success",
    confidence: 99,
  },
];

const iconMap = {
  person: User,
  vehicle: Car,
  package: Package,
};

export function AlertsSidebar() {
  const [selectedAlert, setSelectedAlert] = useState<typeof alerts[0] | null>(null);

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-warning" />
          <h3 className="font-semibold">Recent Incidents</h3>
        </div>
        <span className="text-xs text-muted-foreground">{alerts.length} alerts</span>
      </div>

      {/* Alerts List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin space-y-3 pr-1">
        {alerts.map((alert, index) => {
          const Icon = iconMap[alert.type as keyof typeof iconMap];
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-3 cursor-pointer group"
            >
              <div className="flex gap-3">
                {/* Thumbnail */}
                <div className="w-12 h-12 rounded-lg bg-secondary/50 flex items-center justify-center flex-shrink-0 border border-[hsl(var(--glass-border))]">
                  <Icon className="w-5 h-5 text-muted-foreground" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className={`status-badge ${alert.status}`}>
                      {alert.title}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate mb-1">
                    {alert.location}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="hud-text text-xs opacity-60">{alert.time}</span>
                    <span className="hud-text text-xs">
                      {alert.confidence}% conf
                    </span>
                  </div>
                </div>

                {/* View button */}
                <button 
                  onClick={() => setSelectedAlert(alert)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-lg hover:bg-secondary/50"
                >
                  <Eye className="w-4 h-4 text-primary" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <IncidentDetailModal
        alert={selectedAlert}
        isOpen={!!selectedAlert}
        onClose={() => setSelectedAlert(null)}
      />
    </div>
  );
}
