import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { MapPin, Clock, Route, AlertTriangle, Camera, Play, Download, Battery, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PatrolLog {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: string;
  area: string;
  distance: string;
  incidents: number;
  status: string;
}

interface PatrolLogDetailModalProps {
  log: PatrolLog | null;
  isOpen: boolean;
  onClose: () => void;
}

export function PatrolLogDetailModal({ log, isOpen, onClose }: PatrolLogDetailModalProps) {
  if (!log) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg glass border-border/50 p-0 max-h-[calc(100vh-4rem)] overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-primary/20 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-primary/40 transition-colors">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <Route className="w-5 h-5 text-primary" />
            </div>
            Patrol {log.id}
            <span className={`status-badge ml-2 ${log.status === 'active' ? 'success' : 'warning'}`}>
              {log.status}
            </span>
          </DialogTitle>
        </DialogHeader>

        <div className="p-4 space-y-6">
          {/* Map Preview */}
          <div className="relative aspect-[2/1] rounded-xl bg-secondary/50 overflow-hidden border border-border/30">
            {/* Simulated map with route */}
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 to-secondary/60">
              <svg className="w-full h-full" viewBox="0 0 400 200">
                {/* Grid lines */}
                {Array.from({ length: 10 }).map((_, i) => (
                  <line
                    key={`h-${i}`}
                    x1="0"
                    y1={i * 20}
                    x2="400"
                    y2={i * 20}
                    stroke="hsl(var(--border))"
                    strokeWidth="0.5"
                    opacity="0.3"
                  />
                ))}
                {Array.from({ length: 20 }).map((_, i) => (
                  <line
                    key={`v-${i}`}
                    x1={i * 20}
                    y1="0"
                    x2={i * 20}
                    y2="200"
                    stroke="hsl(var(--border))"
                    strokeWidth="0.5"
                    opacity="0.3"
                  />
                ))}
                {/* Patrol route */}
                <motion.path
                  d="M 50 100 Q 100 50 150 80 T 250 60 T 350 100"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="3"
                  strokeDasharray="10 5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                {/* Start point */}
                <circle cx="50" cy="100" r="8" fill="hsl(var(--success))" />
                <circle cx="50" cy="100" r="4" fill="hsl(var(--background))" />
                {/* End point */}
                {log.status !== 'active' && (
                  <>
                    <circle cx="350" cy="100" r="8" fill="hsl(var(--destructive))" />
                    <circle cx="350" cy="100" r="4" fill="hsl(var(--background))" />
                  </>
                )}
                {/* Incident markers */}
                {log.incidents > 0 && (
                  <>
                    <circle cx="150" cy="80" r="6" fill="hsl(var(--warning))" />
                    {log.incidents > 1 && <circle cx="250" cy="60" r="6" fill="hsl(var(--warning))" />}
                    {log.incidents > 2 && <circle cx="200" cy="90" r="6" fill="hsl(var(--destructive))" />}
                  </>
                )}
              </svg>
            </div>

            {/* HUD overlay */}
            <div className="absolute top-3 left-3 hud-text text-xs">
              PATROL ROUTE: {log.area}
            </div>
            <div className="absolute top-3 right-3 hud-text text-xs">
              {log.distance}
            </div>
            <div className="absolute bottom-3 left-3 flex items-center gap-4">
              <div className="flex items-center gap-1 hud-text text-xs">
                <Battery className="w-3 h-3" /> 87%
              </div>
              <div className="flex items-center gap-1 hud-text text-xs">
                <Wifi className="w-3 h-3" /> CONNECTED
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-4 text-center">
              <Clock className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-xs text-muted-foreground mb-1">Duration</p>
              <p className="font-semibold hud-text">{log.duration}</p>
            </div>
            <div className="glass-card p-4 text-center">
              <Route className="w-5 h-5 text-success mx-auto mb-2" />
              <p className="text-xs text-muted-foreground mb-1">Distance</p>
              <p className="font-semibold hud-text">{log.distance}</p>
            </div>
            <div className="glass-card p-4 text-center">
              <MapPin className="w-5 h-5 text-warning mx-auto mb-2" />
              <p className="text-xs text-muted-foreground mb-1">Area</p>
              <p className="font-semibold">{log.area}</p>
            </div>
            <div className="glass-card p-4 text-center">
              <AlertTriangle className={`w-5 h-5 mx-auto mb-2 ${log.incidents > 2 ? 'text-destructive' : log.incidents > 0 ? 'text-warning' : 'text-success'
                }`} />
              <p className="text-xs text-muted-foreground mb-1">Incidents</p>
              <p className="font-semibold">{log.incidents}</p>
            </div>
          </div>

          {/* Timeline */}
          <div className="glass-card p-4">
            <h3 className="font-semibold mb-3">Patrol Timeline</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-success" />
                <span className="hud-text text-sm w-16">{log.startTime}</span>
                <span className="text-sm">Patrol started from base</span>
              </div>
              {log.incidents > 0 && (
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-warning" />
                  <span className="hud-text text-sm w-16">{log.startTime.split(':')[0]}:15</span>
                  <span className="text-sm">Motion detected in {log.area}</span>
                </div>
              )}
              {log.endTime !== '-' && (
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-destructive" />
                  <span className="hud-text text-sm w-16">{log.endTime}</span>
                  <span className="text-sm">Patrol completed</span>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 gap-2">
              <Camera className="w-4 h-4" />
              View Recording
            </Button>
            <Button variant="outline" className="flex-1 gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
            <Button className="flex-1" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
