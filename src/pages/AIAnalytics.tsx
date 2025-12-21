import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { motion } from "framer-motion";
import { StatCard } from "@/components/dashboard/StatCard";
import { AIChat } from "@/components/dashboard/AIChat";
import { Brain, TrendingUp, AlertTriangle, Eye, Target, Activity, Zap } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from "recharts";

const confidenceData = [
  { month: "Jan", confidence: 92, detections: 180 },
  { month: "Feb", confidence: 94, detections: 220 },
  { month: "Mar", confidence: 97, detections: 280 },
  { month: "Apr", confidence: 96, detections: 250 },
  { month: "May", confidence: 95, detections: 210 },
  { month: "Jun", confidence: 98, detections: 190 },
  { month: "Jul", confidence: 94, detections: 160 },
  { month: "Aug", confidence: 97, detections: 240 },
  { month: "Sep", confidence: 98, detections: 270 },
  { month: "Oct", confidence: 97, detections: 250 },
  { month: "Nov", confidence: 99, detections: 290 },
  { month: "Dec", confidence: 98, detections: 260 },
];

const detectionData = [
  { category: "Person", count: 45, color: "hsl(0, 85%, 55%)" },
  { category: "Vehicle", count: 32, color: "hsl(45, 100%, 50%)" },
  { category: "Animal", count: 12, color: "hsl(150, 80%, 45%)" },
  { category: "Object", count: 8, color: "hsl(180, 100%, 50%)" },
];

const recentModels = [
  { name: "Object Detection v3.2", accuracy: 98.7, status: "active" },
  { name: "Motion Tracking v2.1", accuracy: 97.2, status: "active" },
  { name: "Threat Assessment v1.8", accuracy: 94.5, status: "active" },
  { name: "Face Recognition v4.0", accuracy: 99.1, status: "training" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass px-4 py-3 rounded-xl border border-border/50">
        <p className="text-sm font-semibold mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-muted-foreground">{entry.name}:</span>
            <span className="hud-text">{entry.value}{entry.name === "confidence" ? "%" : ""}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function AIAnalytics() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-2xl font-bold mb-1">AI Analytics</h1>
          <p className="text-muted-foreground text-sm">Machine learning insights and model performance</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard title="Avg Confidence" value="98.2%" subtitle="Last 24 hours" icon={Brain} trend="up" trendValue="1.2%" color="success" delay={0.1} />
          <StatCard title="Total Detections" value="1,247" subtitle="This week" icon={Target} color="primary" delay={0.15} />
          <StatCard title="False Positives" value="0.8%" subtitle="Industry avg: 2.1%" icon={AlertTriangle} trend="down" trendValue="0.3%" color="success" delay={0.2} />
          <StatCard title="Processing Speed" value="12ms" subtitle="Per frame" icon={Zap} color="primary" delay={0.25} />
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Modern Line Chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="col-span-12 lg:col-span-8 glass-card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <h3 className="font-semibold">Performance Overview</h3>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-success" /><span className="text-muted-foreground">Confidence</span></div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-primary" /><span className="text-muted-foreground">Detections</span></div>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={confidenceData}>
                  <XAxis dataKey="month" stroke="hsl(0, 0%, 40%)" tick={{ fill: "hsl(0, 0%, 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="left" domain={[85, 100]} stroke="hsl(0, 0%, 40%)" tick={{ fill: "hsl(0, 0%, 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="right" orientation="right" domain={[0, 350]} stroke="hsl(0, 0%, 40%)" tick={{ fill: "hsl(0, 0%, 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line yAxisId="left" type="monotone" dataKey="confidence" stroke="hsl(150, 80%, 45%)" strokeWidth={2} dot={{ fill: "hsl(150, 80%, 45%)", r: 4 }} activeDot={{ r: 6, fill: "hsl(150, 80%, 45%)" }} />
                  <Line yAxisId="right" type="monotone" dataKey="detections" stroke="hsl(180, 100%, 50%)" strokeWidth={2} dot={{ fill: "hsl(180, 100%, 50%)", r: 4 }} activeDot={{ r: 6, fill: "hsl(180, 100%, 50%)" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Detection Categories */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }} className="col-span-12 lg:col-span-4 glass-card">
            <div className="flex items-center gap-2 mb-4"><Eye className="w-4 h-4 text-primary" /><h3 className="font-semibold">Detection Categories</h3></div>
            <div className="space-y-4">
              {detectionData.map((item, index) => (
                <div key={item.category}>
                  <div className="flex items-center justify-between mb-1"><span className="text-sm">{item.category}</span><span className="hud-text text-sm">{item.count}</span></div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${(item.count / 50) * 100}%` }} transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }} className="h-full rounded-full" style={{ backgroundColor: item.color }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Active Models */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="col-span-12 lg:col-span-6 glass-card">
            <div className="flex items-center gap-2 mb-4"><Brain className="w-4 h-4 text-primary" /><h3 className="font-semibold">Active AI Models</h3></div>
            <div className="space-y-3">
              {recentModels.map((model) => (
                <div key={model.name} className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 border border-border/30">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${model.status === "active" ? "bg-success animate-pulse" : "bg-warning"}`} />
                    <span className="text-sm">{model.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="hud-text text-sm">{model.accuracy}%</span>
                    <span className={`status-badge ${model.status === "active" ? "success" : "warning"}`}>{model.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* AI Chat */}
          <div className="col-span-12 lg:col-span-6">
            <AIChat />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
