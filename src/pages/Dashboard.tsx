import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { VideoPlayer } from "@/components/dashboard/VideoPlayer";
import { AlertsSidebar } from "@/components/dashboard/AlertsSidebar";
import { ControlHUD } from "@/components/dashboard/ControlHUD";
import { StatCard } from "@/components/dashboard/StatCard";
import { LivePreviews } from "@/components/dashboard/LivePreviews";
import { RecentVideos } from "@/components/dashboard/RecentVideos";
import { DroneMap } from "@/components/dashboard/DroneMap";
import { Clock, Brain, HeartPulse, Zap, Radio, Shield, Map } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="p-6 pb-28">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold mb-1">Command Center</h1>
          <p className="text-muted-foreground text-sm">
            Real-time drone surveillance and AI-powered threat detection
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-12 gap-4 lg:gap-6">
          {/* Video Player - Main Hero */}
          <div className="col-span-12 xl:col-span-8">
            <VideoPlayer />
            
            {/* Live Previews and Map */}
            <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card"
              >
                <LivePreviews />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="glass-card"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Map className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold">Drone Tracker</h3>
                </div>
                <DroneMap />
              </motion.div>
            </div>
          </div>

          {/* Alerts Sidebar */}
          <div className="col-span-12 xl:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card h-full min-h-[400px] xl:min-h-0"
            >
              <AlertsSidebar />
            </motion.div>
          </div>

          {/* Stats Row */}
          <div className="col-span-6 lg:col-span-4 xl:col-span-2">
            <StatCard
              title="Active Patrol"
              value="02:34:18"
              subtitle="Started at 14:30"
              icon={Clock}
              color="primary"
              delay={0.3}
            />
          </div>

          <div className="col-span-6 lg:col-span-4 xl:col-span-2">
            <StatCard
              title="AI Confidence"
              value="98.2%"
              subtitle="Last 24 hours avg"
              icon={Brain}
              trend="up"
              trendValue="2.3%"
              color="success"
              delay={0.35}
            />
          </div>

          <div className="col-span-6 lg:col-span-4 xl:col-span-2">
            <StatCard
              title="Drone Health"
              value="Optimal"
              subtitle="All systems nominal"
              icon={HeartPulse}
              color="success"
              delay={0.4}
            />
          </div>

          <div className="col-span-6 lg:col-span-4 xl:col-span-2">
            <StatCard
              title="Power Mode"
              value="Standard"
              subtitle="Est. 47 min remaining"
              icon={Zap}
              color="primary"
              delay={0.45}
            />
          </div>

          <div className="col-span-6 lg:col-span-4 xl:col-span-2">
            <StatCard
              title="Connection"
              value="Strong"
              subtitle="Latency: 12ms"
              icon={Radio}
              trend="neutral"
              trendValue="stable"
              color="primary"
              delay={0.5}
            />
          </div>

          <div className="col-span-6 lg:col-span-4 xl:col-span-2">
            <StatCard
              title="AI Shield"
              value="Active"
              subtitle="12 threats blocked"
              icon={Shield}
              color="success"
              delay={0.55}
            />
          </div>

          {/* Recent Videos - Full Width */}
          <div className="col-span-12">
            <RecentVideos />
          </div>
        </div>
      </div>

      {/* Floating Control HUD */}
      <ControlHUD />
    </DashboardLayout>
  );
}
