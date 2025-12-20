import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { motion } from "framer-motion";
import { StatCard } from "@/components/dashboard/StatCard";
import {
  Brain,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Eye,
  Target,
  Activity,
  Zap,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from "recharts";

const confidenceData = [
  { time: "00:00", confidence: 94 },
  { time: "04:00", confidence: 96 },
  { time: "08:00", confidence: 98 },
  { time: "12:00", confidence: 97 },
  { time: "16:00", confidence: 99 },
  { time: "20:00", confidence: 98 },
];

const detectionData = [
  { category: "Person", count: 45, color: "hsl(0, 85%, 55%)" },
  { category: "Vehicle", count: 32, color: "hsl(45, 100%, 50%)" },
  { category: "Animal", count: 12, color: "hsl(150, 80%, 45%)" },
  { category: "Object", count: 8, color: "hsl(180, 100%, 50%)" },
];

const hourlyDetections = [
  { hour: "00", detections: 2 },
  { hour: "02", detections: 1 },
  { hour: "04", detections: 0 },
  { hour: "06", detections: 3 },
  { hour: "08", detections: 8 },
  { hour: "10", detections: 12 },
  { hour: "12", detections: 15 },
  { hour: "14", detections: 18 },
  { hour: "16", detections: 14 },
  { hour: "18", detections: 9 },
  { hour: "20", detections: 5 },
  { hour: "22", detections: 3 },
];

const recentModels = [
  { name: "Object Detection v3.2", accuracy: 98.7, status: "active" },
  { name: "Motion Tracking v2.1", accuracy: 97.2, status: "active" },
  { name: "Threat Assessment v1.8", accuracy: 94.5, status: "active" },
  { name: "Face Recognition v4.0", accuracy: 99.1, status: "training" },
];

export default function AIAnalytics() {
  return (
    <DashboardLayout>
      <div className="p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold mb-1">AI Analytics</h1>
          <p className="text-muted-foreground text-sm">
            Machine learning insights and model performance metrics
          </p>
        </motion.div>

        {/* Top Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            title="Avg Confidence"
            value="98.2%"
            subtitle="Last 24 hours"
            icon={Brain}
            trend="up"
            trendValue="1.2%"
            color="success"
            delay={0.1}
          />
          <StatCard
            title="Total Detections"
            value="1,247"
            subtitle="This week"
            icon={Target}
            color="primary"
            delay={0.15}
          />
          <StatCard
            title="False Positives"
            value="0.8%"
            subtitle="Industry avg: 2.1%"
            icon={AlertTriangle}
            trend="down"
            trendValue="0.3%"
            color="success"
            delay={0.2}
          />
          <StatCard
            title="Processing Speed"
            value="12ms"
            subtitle="Per frame"
            icon={Zap}
            color="primary"
            delay={0.25}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* Confidence Over Time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="col-span-12 lg:col-span-8 glass-card"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <h3 className="font-semibold">AI Confidence Over Time</h3>
              </div>
              <span className="hud-text text-xs">Last 24 hours</span>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={confidenceData}>
                  <defs>
                    <linearGradient id="confidenceGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(180, 100%, 50%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(180, 100%, 50%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 18%)" />
                  <XAxis
                    dataKey="time"
                    stroke="hsl(0, 0%, 55%)"
                    tick={{ fill: "hsl(0, 0%, 55%)", fontSize: 12 }}
                  />
                  <YAxis
                    domain={[90, 100]}
                    stroke="hsl(0, 0%, 55%)"
                    tick={{ fill: "hsl(0, 0%, 55%)", fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(0, 0%, 6%)",
                      border: "1px solid hsl(0, 0%, 18%)",
                      borderRadius: "0.5rem",
                    }}
                    labelStyle={{ color: "hsl(0, 0%, 55%)" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="confidence"
                    stroke="hsl(180, 100%, 50%)"
                    fill="url(#confidenceGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Detection Categories */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 }}
            className="col-span-12 lg:col-span-4 glass-card"
          >
            <div className="flex items-center gap-2 mb-4">
              <Eye className="w-4 h-4 text-primary" />
              <h3 className="font-semibold">Detection Categories</h3>
            </div>
            <div className="space-y-4">
              {detectionData.map((item, index) => (
                <div key={item.category}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">{item.category}</span>
                    <span className="hud-text text-sm">{item.count}</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(item.count / 50) * 100}%` }}
                      transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hourly Detections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="col-span-12 lg:col-span-6 glass-card"
          >
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-4 h-4 text-primary" />
              <h3 className="font-semibold">Hourly Detection Distribution</h3>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyDetections}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 18%)" />
                  <XAxis
                    dataKey="hour"
                    stroke="hsl(0, 0%, 55%)"
                    tick={{ fill: "hsl(0, 0%, 55%)", fontSize: 10 }}
                  />
                  <YAxis
                    stroke="hsl(0, 0%, 55%)"
                    tick={{ fill: "hsl(0, 0%, 55%)", fontSize: 10 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(0, 0%, 6%)",
                      border: "1px solid hsl(0, 0%, 18%)",
                      borderRadius: "0.5rem",
                    }}
                  />
                  <Bar
                    dataKey="detections"
                    fill="hsl(180, 100%, 50%)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Active Models */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="col-span-12 lg:col-span-6 glass-card"
          >
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-4 h-4 text-primary" />
              <h3 className="font-semibold">Active AI Models</h3>
            </div>
            <div className="space-y-3">
              {recentModels.map((model) => (
                <div
                  key={model.name}
                  className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 border border-border/30"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        model.status === "active"
                          ? "bg-success animate-pulse"
                          : "bg-warning"
                      }`}
                    />
                    <span className="text-sm">{model.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="hud-text text-sm">{model.accuracy}%</span>
                    <span
                      className={`status-badge ${
                        model.status === "active" ? "success" : "warning"
                      }`}
                    >
                      {model.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
