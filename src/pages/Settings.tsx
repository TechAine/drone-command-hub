import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { motion } from "framer-motion";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  Shield,
  Wifi,
  Battery,
  Camera,
  Cpu,
  HardDrive,
  Volume2,
  Moon,
  Globe,
  Lock,
  RefreshCw,
  User,
  Mail,
  LogOut,
  Key,
} from "lucide-react";
import { useState } from "react";

interface SettingItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
}

function SettingItem({ icon, title, description, children }: SettingItemProps) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-border/30 last:border-0">
      <div className="flex items-center gap-4">
        <div className="p-2 rounded-xl bg-secondary/50">{icon}</div>
        <div>
          <p className="font-medium">{title}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

export default function Settings() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [aiShield, setAiShield] = useState(true);
  const [autoConnect, setAutoConnect] = useState(true);
  const [lowPowerMode, setLowPowerMode] = useState(false);
  const [audioAlerts, setAudioAlerts] = useState(true);
  const [nightVision, setNightVision] = useState(false);
  const [autoRecord, setAutoRecord] = useState(true);
  const [confidenceThreshold, setConfidenceThreshold] = useState([85]);
  const [streamQuality, setStreamQuality] = useState([80]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/auth");
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold mb-1">Settings</h1>
          <p className="text-muted-foreground text-sm">
            Configure drone behavior and system preferences
          </p>
        </motion.div>

        {/* User Account */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="glass-card"
          >
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <User className="w-4 h-4 text-primary" />
              Account
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 border border-border/30">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/30">
                  <User className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-lg">{user?.email?.split("@")[0] || "Commander"}</p>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mt-1">
                    <Mail className="w-4 h-4" />
                    <span>{user?.email || "No email"}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <Shield className="w-3 h-3 text-success" />
                    <span className="text-xs text-success">Authorized Commander</span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1 gap-2"
                  onClick={() => {}}
                >
                  <Key className="w-4 h-4" />
                  Change Password
                </Button>
                <Button
                  variant="destructive"
                  className="flex-1 gap-2"
                  onClick={handleSignOut}
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card"
          >
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <Bell className="w-4 h-4 text-primary" />
              Notifications
            </h2>
            <SettingItem
              icon={<Bell className="w-4 h-4 text-muted-foreground" />}
              title="Push Notifications"
              description="Receive alerts for detected threats"
            >
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </SettingItem>
            <SettingItem
              icon={<Volume2 className="w-4 h-4 text-muted-foreground" />}
              title="Audio Alerts"
              description="Play sound for critical incidents"
            >
              <Switch checked={audioAlerts} onCheckedChange={setAudioAlerts} />
            </SettingItem>
          </motion.div>

          {/* AI Configuration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-card"
          >
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-primary" />
              AI Configuration
            </h2>
            <SettingItem
              icon={<Shield className="w-4 h-4 text-muted-foreground" />}
              title="AI Shield"
              description="Automatic threat detection and response"
            >
              <Switch checked={aiShield} onCheckedChange={setAiShield} />
            </SettingItem>
            <div className="py-4 border-b border-border/30">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-2 rounded-xl bg-secondary/50">
                  <Cpu className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Confidence Threshold</p>
                  <p className="text-sm text-muted-foreground">
                    Minimum confidence level for alerts
                  </p>
                </div>
                <span className="hud-text text-sm w-12 text-right">
                  {confidenceThreshold}%
                </span>
              </div>
              <Slider
                value={confidenceThreshold}
                onValueChange={setConfidenceThreshold}
                max={100}
                min={50}
                step={5}
                className="w-full"
              />
            </div>
          </motion.div>

          {/* Drone Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card"
          >
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <Camera className="w-4 h-4 text-primary" />
              Drone Settings
            </h2>
            <SettingItem
              icon={<Wifi className="w-4 h-4 text-muted-foreground" />}
              title="Auto-Connect"
              description="Automatically connect when drone is in range"
            >
              <Switch checked={autoConnect} onCheckedChange={setAutoConnect} />
            </SettingItem>
            <SettingItem
              icon={<Battery className="w-4 h-4 text-muted-foreground" />}
              title="Low Power Mode"
              description="Reduce features to extend flight time"
            >
              <Switch checked={lowPowerMode} onCheckedChange={setLowPowerMode} />
            </SettingItem>
            <SettingItem
              icon={<Moon className="w-4 h-4 text-muted-foreground" />}
              title="Night Vision Mode"
              description="Enable infrared camera at night"
            >
              <Switch checked={nightVision} onCheckedChange={setNightVision} />
            </SettingItem>
            <SettingItem
              icon={<HardDrive className="w-4 h-4 text-muted-foreground" />}
              title="Auto Recording"
              description="Automatically record when patrolling"
            >
              <Switch checked={autoRecord} onCheckedChange={setAutoRecord} />
            </SettingItem>
            <div className="py-4">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-2 rounded-xl bg-secondary/50">
                  <Camera className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Stream Quality</p>
                  <p className="text-sm text-muted-foreground">
                    Video quality (affects bandwidth)
                  </p>
                </div>
                <span className="hud-text text-sm w-12 text-right">
                  {streamQuality}%
                </span>
              </div>
              <Slider
                value={streamQuality}
                onValueChange={setStreamQuality}
                max={100}
                min={30}
                step={10}
                className="w-full"
              />
            </div>
          </motion.div>

          {/* System */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="glass-card"
          >
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4 text-primary" />
              System
            </h2>
            <div className="space-y-3">
              <button className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-secondary/30 transition-colors text-left">
                <div className="p-2 rounded-xl bg-secondary/50">
                  <RefreshCw className="w-4 h-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium">Check for Updates</p>
                  <p className="text-sm text-muted-foreground">
                    Current version: 3.2.1
                  </p>
                </div>
              </button>
              <button className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-secondary/30 transition-colors text-left">
                <div className="p-2 rounded-xl bg-secondary/50">
                  <Lock className="w-4 h-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium">Security Settings</p>
                  <p className="text-sm text-muted-foreground">
                    Manage access and permissions
                  </p>
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
