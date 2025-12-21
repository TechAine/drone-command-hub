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
  Settings as SettingsIcon,
  CreditCard,
  Trash2,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { PasswordModal } from "@/components/settings/PasswordModal";

interface SettingItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  children?: React.ReactNode;
  onClick?: () => void;
  actionLabel?: string;
}

function SettingItem({ icon, title, description, children, onClick, actionLabel }: SettingItemProps) {
  return (
    <div 
      className={`flex items-center justify-between py-4 border-b border-border/30 last:border-0 ${onClick ? 'cursor-pointer hover:bg-secondary/20 -mx-4 px-4 transition-colors' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-4">
        <div className="p-2 rounded-xl bg-secondary/50">{icon}</div>
        <div>
          <p className="font-medium">{title}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      {children}
      {actionLabel && (
        <div className="flex items-center gap-2 text-muted-foreground">
          <span className="text-sm">{actionLabel}</span>
          <ChevronRight className="w-4 h-4" />
        </div>
      )}
    </div>
  );
}

type SettingsTab = 'profile' | 'security' | 'notifications' | 'drone' | 'ai' | 'billing';

export default function Settings() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
  const [notifications, setNotifications] = useState(true);
  const [aiShield, setAiShield] = useState(true);
  const [autoConnect, setAutoConnect] = useState(true);
  const [lowPowerMode, setLowPowerMode] = useState(false);
  const [audioAlerts, setAudioAlerts] = useState(true);
  const [nightVision, setNightVision] = useState(false);
  const [autoRecord, setAutoRecord] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [confidenceThreshold, setConfidenceThreshold] = useState([85]);
  const [streamQuality, setStreamQuality] = useState([80]);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate("/auth");
  };

  const tabs: { id: SettingsTab; label: string; icon: React.ReactNode }[] = [
    { id: 'profile', label: 'My Profile', icon: <User className="w-4 h-4" /> },
    { id: 'security', label: 'Security', icon: <Shield className="w-4 h-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
    { id: 'drone', label: 'Drone Settings', icon: <Camera className="w-4 h-4" /> },
    { id: 'ai', label: 'AI Configuration', icon: <Cpu className="w-4 h-4" /> },
    { id: 'billing', label: 'Billing', icon: <CreditCard className="w-4 h-4" /> },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-xl font-semibold mb-1">My Profile</h2>
              <p className="text-muted-foreground text-sm">Manage your profile information</p>
            </div>
            
            <div className="glass-card p-6">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/30">
                  <User className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-xl">{user?.email?.split("@")[0] || "Commander"}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Shield className="w-3 h-3 text-success" />
                    <span className="text-sm text-success">Authorized Commander</span>
                  </div>
                </div>
              </div>
              
              <SettingItem
                icon={<Mail className="w-4 h-4 text-muted-foreground" />}
                title="Email address"
                description="The email associated with your account"
                actionLabel={user?.email || "Not set"}
              />
              
              <SettingItem
                icon={<User className="w-4 h-4 text-muted-foreground" />}
                title="Display Name"
                description="Your public display name"
                actionLabel={user?.email?.split("@")[0] || "Commander"}
              />
              
              <SettingItem
                icon={<Globe className="w-4 h-4 text-muted-foreground" />}
                title="Timezone"
                description="Your local timezone for scheduling"
                actionLabel="UTC+0"
              />
            </div>
          </motion.div>
        );

      case 'security':
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-xl font-semibold mb-1">Security</h2>
              <p className="text-muted-foreground text-sm">Manage your account security settings</p>
            </div>
            
            <div className="glass-card p-6">
              <SettingItem
                icon={<Mail className="w-4 h-4 text-muted-foreground" />}
                title="Email address"
                description="The email associated with your account"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">{user?.email}</span>
                  <span className="text-xs text-warning">Unverified</span>
                  <Button variant="outline" size="sm" className="gap-1">
                    Edit
                  </Button>
                </div>
              </SettingItem>
              
              <SettingItem
                icon={<Key className="w-4 h-4 text-muted-foreground" />}
                title="Password"
                description="Set a unique password to protect your account"
              >
                <Button variant="outline" size="sm" onClick={() => setShowPasswordModal(true)}>
                  Change Password
                </Button>
              </SettingItem>
              
              <SettingItem
                icon={<Shield className="w-4 h-4 text-muted-foreground" />}
                title="2-step verification"
                description="Make your account extra secure. Along with your password, you'll need to enter a code"
              >
                <Switch checked={twoFactor} onCheckedChange={setTwoFactor} />
              </SettingItem>
              
              <SettingItem
                icon={<Lock className="w-4 h-4 text-muted-foreground" />}
                title="Restricted Members"
                description="This will shut down your account. Your account will be reactive when you sign in again."
                actionLabel="None"
              />
            </div>
            
            <div className="glass-card p-6">
              <h3 className="font-semibold text-destructive mb-4">Danger Zone</h3>
              <SettingItem
                icon={<Lock className="w-4 h-4 text-muted-foreground" />}
                title="Deactivate my account"
                description="This will shut down your account. Your account will be reactive when you sign in again."
              >
                <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                  Deactivate
                </Button>
              </SettingItem>
              
              <SettingItem
                icon={<Trash2 className="w-4 h-4 text-destructive" />}
                title="Delete Account"
                description="This will delete your account. Your account will be permanently deleted."
              >
                <Button variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                  Delete
                </Button>
              </SettingItem>
            </div>
          </motion.div>
        );

      case 'notifications':
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-xl font-semibold mb-1">Notifications</h2>
              <p className="text-muted-foreground text-sm">Configure how you receive alerts and updates</p>
            </div>
            
            <div className="glass-card p-6">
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
              <SettingItem
                icon={<Mail className="w-4 h-4 text-muted-foreground" />}
                title="Email Notifications"
                description="Receive daily summary reports via email"
              >
                <Switch checked={true} onCheckedChange={() => {}} />
              </SettingItem>
            </div>
          </motion.div>
        );

      case 'drone':
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-xl font-semibold mb-1">Drone Settings</h2>
              <p className="text-muted-foreground text-sm">Configure drone behavior and preferences</p>
            </div>
            
            <div className="glass-card p-6">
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
            </div>
          </motion.div>
        );

      case 'ai':
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-xl font-semibold mb-1">AI Configuration</h2>
              <p className="text-muted-foreground text-sm">Configure AI detection and response settings</p>
            </div>
            
            <div className="glass-card p-6">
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
            </div>
          </motion.div>
        );

      case 'billing':
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-xl font-semibold mb-1">Billing</h2>
              <p className="text-muted-foreground text-sm">Manage your subscription and payment methods</p>
            </div>
            
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="font-semibold">Pro Plan</p>
                  <p className="text-sm text-muted-foreground">$49/month</p>
                </div>
                <span className="status-badge success">Active</span>
              </div>
              
              <SettingItem
                icon={<CreditCard className="w-4 h-4 text-muted-foreground" />}
                title="Payment Method"
                description="Visa ending in 4242"
                actionLabel="Update"
              />
              
              <SettingItem
                icon={<RefreshCw className="w-4 h-4 text-muted-foreground" />}
                title="Next Billing Date"
                description="Your next payment will be processed on this date"
                actionLabel="Jan 15, 2025"
              />
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold mb-1">Account Settings</h1>
          <p className="text-muted-foreground text-sm">
            Manage your account and preferences
          </p>
        </motion.div>

        <div className="flex gap-8">
          {/* Sidebar Navigation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-56 flex-shrink-0"
          >
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
              
              <div className="pt-4 mt-4 border-t border-border/30">
                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </nav>
          </motion.div>

          {/* Content */}
          <div className="flex-1 max-w-3xl">
            {renderTabContent()}
          </div>
        </div>

        <PasswordModal
          isOpen={showPasswordModal}
          onClose={() => setShowPasswordModal(false)}
        />
      </div>
    </DashboardLayout>
  );
}
