import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { User, Car, Package, MapPin, Clock, AlertTriangle, Camera, X, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Alert {
  id: number;
  type: string;
  title: string;
  location: string;
  time: string;
  status: string;
  confidence: number;
}

interface IncidentDetailModalProps {
  alert: Alert | null;
  isOpen: boolean;
  onClose: () => void;
}

const iconMap = {
  person: User,
  vehicle: Car,
  package: Package,
};

export function IncidentDetailModal({ alert, isOpen, onClose }: IncidentDetailModalProps) {
  if (!alert) return null;

  const Icon = iconMap[alert.type as keyof typeof iconMap] || AlertTriangle;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl glass border-border/50 max-h-[calc(100vh-4rem)] p-0 overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-primary/20 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-primary/40 transition-colors">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${
              alert.status === 'danger' ? 'bg-destructive/20' : 
              alert.status === 'warning' ? 'bg-warning/20' : 'bg-success/20'
            }`}>
              <Icon className={`w-5 h-5 ${
                alert.status === 'danger' ? 'text-destructive' : 
                alert.status === 'warning' ? 'text-warning' : 'text-success'
              }`} />
            </div>
            {alert.title}
          </DialogTitle>
        </DialogHeader>

        <div className="p-6 space-y-6">
          {/* Simulated Video Feed */}
          <div className="relative aspect-video rounded-xl bg-secondary/50 overflow-hidden border border-border/30">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Incident Recording</p>
              </div>
            </div>
            
            {/* Simulated HUD overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="status-badge danger flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                  REC
                </span>
              </div>
              <div className="absolute top-3 right-3 hud-text text-xs">
                {new Date().toLocaleTimeString()}
              </div>
              <div className="absolute bottom-3 left-3 hud-text text-xs">
                CAM: DRONE-01-MAIN
              </div>
              <div className="absolute bottom-3 right-3 hud-text text-xs">
                {alert.confidence}% CONFIDENCE
              </div>
            </div>

            {/* Play button overlay */}
            <motion.div 
              className="absolute inset-0 flex items-center justify-center cursor-pointer bg-background/30"
              whileHover={{ backgroundColor: 'hsl(var(--background) / 0.5)' }}
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 rounded-full bg-primary/80 flex items-center justify-center"
              >
                <Play className="w-8 h-8 text-primary-foreground ml-1" />
              </motion.div>
            </motion.div>
          </div>

          {/* Incident Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Location</span>
              </div>
              <p className="font-semibold">{alert.location}</p>
            </div>
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Clock className="w-4 h-4" />
                <span className="text-sm">Time</span>
              </div>
              <p className="font-semibold">{alert.time}</p>
            </div>
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-sm">Status</span>
              </div>
              <span className={`status-badge ${alert.status}`}>
                {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
              </span>
            </div>
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Camera className="w-4 h-4" />
                <span className="text-sm">Confidence</span>
              </div>
              <p className="font-semibold hud-text">{alert.confidence}%</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={onClose}>
              Dismiss
            </Button>
            <Button className="flex-1">
              Investigate
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
