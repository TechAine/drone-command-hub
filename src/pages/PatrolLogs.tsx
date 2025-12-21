import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { motion } from "framer-motion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MapPin, Clock, Route, Eye, Download, Filter } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { useState } from "react";
import { PatrolLogDetailModal } from "@/components/dashboard/PatrolLogDetailModal";

const patrolLogs = [
  {
    id: "PTR-001",
    date: "2024-01-15",
    startTime: "08:00",
    endTime: "10:30",
    duration: "2h 30m",
    area: "Sector A",
    distance: "12.4 km",
    incidents: 3,
    status: "completed",
  },
  {
    id: "PTR-002",
    date: "2024-01-15",
    startTime: "11:00",
    endTime: "13:15",
    duration: "2h 15m",
    area: "Sector B",
    distance: "10.8 km",
    incidents: 1,
    status: "completed",
  },
  {
    id: "PTR-003",
    date: "2024-01-15",
    startTime: "14:30",
    endTime: "-",
    duration: "2h 34m",
    area: "Sector A-7",
    distance: "8.2 km",
    incidents: 5,
    status: "active",
  },
  {
    id: "PTR-004",
    date: "2024-01-14",
    startTime: "09:00",
    endTime: "11:45",
    duration: "2h 45m",
    area: "Perimeter",
    distance: "15.6 km",
    incidents: 2,
    status: "completed",
  },
  {
    id: "PTR-005",
    date: "2024-01-14",
    startTime: "14:00",
    endTime: "16:30",
    duration: "2h 30m",
    area: "Sector C",
    distance: "11.2 km",
    incidents: 0,
    status: "completed",
  },
];

export default function PatrolLogs() {
  const [selectedLog, setSelectedLog] = useState<typeof patrolLogs[0] | null>(null);

  return (
    <DashboardLayout>
      <div className="p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-center justify-between"
        >
          <div>
            <h1 className="text-2xl font-bold mb-1">Patrol Logs</h1>
            <p className="text-muted-foreground text-sm">
              Historical patrol data and mission reports
            </p>
          </div>
          <div className="flex gap-3">
            <button className="control-pill flex items-center gap-2">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
            <button className="control-pill flex items-center gap-2 bg-primary/10 text-primary">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            title="Total Patrols"
            value="156"
            subtitle="This month"
            icon={Route}
            color="primary"
            delay={0.1}
          />
          <StatCard
            title="Total Distance"
            value="1,847 km"
            subtitle="This month"
            icon={MapPin}
            color="success"
            delay={0.15}
          />
          <StatCard
            title="Avg Duration"
            value="2h 24m"
            subtitle="Per patrol"
            icon={Clock}
            color="primary"
            delay={0.2}
          />
          <StatCard
            title="Incidents Detected"
            value="47"
            subtitle="This month"
            icon={Eye}
            trend="down"
            trendValue="12%"
            color="warning"
            delay={0.25}
          />
        </div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card"
        >
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border/50 hover:bg-transparent">
                <TableHead className="text-muted-foreground font-mono text-xs uppercase">
                  Patrol ID
                </TableHead>
                <TableHead className="text-muted-foreground font-mono text-xs uppercase">
                  Date
                </TableHead>
                <TableHead className="text-muted-foreground font-mono text-xs uppercase">
                  Time
                </TableHead>
                <TableHead className="text-muted-foreground font-mono text-xs uppercase">
                  Duration
                </TableHead>
                <TableHead className="text-muted-foreground font-mono text-xs uppercase">
                  Area
                </TableHead>
                <TableHead className="text-muted-foreground font-mono text-xs uppercase">
                  Distance
                </TableHead>
                <TableHead className="text-muted-foreground font-mono text-xs uppercase">
                  Incidents
                </TableHead>
                <TableHead className="text-muted-foreground font-mono text-xs uppercase">
                  Status
                </TableHead>
                <TableHead className="text-muted-foreground font-mono text-xs uppercase">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {patrolLogs.map((log) => (
                <TableRow
                  key={log.id}
                  className="border-b border-border/30 hover:bg-secondary/30 transition-colors"
                >
                  <TableCell className="font-mono text-primary">
                    {log.id}
                  </TableCell>
                  <TableCell className="font-mono text-sm">{log.date}</TableCell>
                  <TableCell className="font-mono text-sm">
                    {log.startTime} - {log.endTime}
                  </TableCell>
                  <TableCell className="font-mono text-sm">{log.duration}</TableCell>
                  <TableCell>{log.area}</TableCell>
                  <TableCell className="font-mono text-sm">{log.distance}</TableCell>
                  <TableCell>
                    <span
                      className={`font-mono ${
                        log.incidents > 2
                          ? "text-destructive"
                          : log.incidents > 0
                          ? "text-warning"
                          : "text-success"
                      }`}
                    >
                      {log.incidents}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`status-badge ${
                        log.status === "active" ? "success" : "warning"
                      }`}
                    >
                      {log.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <button 
                      onClick={() => setSelectedLog(log)}
                      className="p-2 rounded-lg hover:bg-secondary/50 transition-colors"
                    >
                      <Eye className="w-4 h-4 text-primary" />
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </motion.div>

        <PatrolLogDetailModal
          log={selectedLog}
          isOpen={!!selectedLog}
          onClose={() => setSelectedLog(null)}
        />
      </div>
    </DashboardLayout>
  );
}
