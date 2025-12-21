import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Maximize, X, MapPin, Clock, AlertTriangle } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Slider } from "@/components/ui/slider";

interface VideoPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  video: {
    id: number;
    title: string;
    location: string;
    duration?: string;
    status?: string;
    date?: string;
    incidents?: number;
  } | null;
}

export function VideoPreviewModal({ isOpen, onClose, video }: VideoPreviewModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState([0]);
  const [currentTime, setCurrentTime] = useState("00:00");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setProgress((prev) => {
          const newVal = Math.min(prev[0] + 0.5, 100);
          const minutes = Math.floor((newVal / 100) * 12);
          const seconds = Math.floor(((newVal / 100) * 12 * 60) % 60);
          setCurrentTime(`${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`);
          if (newVal >= 100) {
            setIsPlaying(false);
            return [0];
          }
          return [newVal];
        });
      }, 100);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying]);

  useEffect(() => {
    if (!isOpen) {
      setIsPlaying(false);
      setProgress([0]);
      setCurrentTime("00:00");
    }
  }, [isOpen]);

  if (!video) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden glass border-border/50 bg-background/95">
        <div className="relative">
          {/* Video Player */}
          <div className="relative aspect-video bg-gradient-to-br from-secondary to-background overflow-hidden">
            {/* Simulated video feed with grid */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `
                  linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px),
                  linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)
                `,
                backgroundSize: "30px 30px",
              }}
            />

            {/* Simulated scan line */}
            {isPlaying && (
              <motion.div
                className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"
                animate={{ top: ["0%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
            )}

            {/* Center content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center"
              >
                {!isPlaying && (
                  <button
                    onClick={() => setIsPlaying(true)}
                    className="w-20 h-20 rounded-full border-2 border-primary/50 flex items-center justify-center bg-background/50 hover:bg-primary/20 transition-colors group"
                  >
                    <Play className="w-8 h-8 text-primary ml-1 group-hover:scale-110 transition-transform" />
                  </button>
                )}
                {isPlaying && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-primary">
                      <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                      <span className="hud-text text-sm">LIVE SIMULATION</span>
                    </div>
                    <p className="text-muted-foreground text-sm">{video.location}</p>
                  </div>
                )}
              </motion.div>
            </div>

            {/* HUD overlay */}
            <div className="absolute top-4 left-4 space-y-1">
              <p className="hud-text text-xs">{video.title}</p>
              <p className="hud-text text-xs flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {video.location}
              </p>
            </div>

            <div className="absolute top-4 right-4">
              {video.status && (
                <span className={`status-badge ${video.status === "active" ? "success" : "warning"}`}>
                  {video.status}
                </span>
              )}
              {video.incidents !== undefined && video.incidents > 0 && (
                <span className="status-badge danger ml-2">
                  <AlertTriangle className="w-3 h-3 inline mr-1" />
                  {video.incidents} incident{video.incidents > 1 ? "s" : ""}
                </span>
              )}
            </div>

            <div className="absolute bottom-4 right-4">
              <p className="hud-text text-xs">{currentTime} / {video.duration || "12:34"}</p>
            </div>
          </div>

          {/* Controls */}
          <div className="p-4 bg-secondary/50 border-t border-border/30">
            {/* Progress bar */}
            <div className="mb-3">
              <Slider
                value={progress}
                onValueChange={setProgress}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            {/* Control buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center hover:bg-primary/30 transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 text-primary" />
                  ) : (
                    <Play className="w-4 h-4 text-primary ml-0.5" />
                  )}
                </button>
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="w-10 h-10 rounded-full bg-secondary/50 border border-border/30 flex items-center justify-center hover:bg-secondary transition-colors"
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
                <span className="text-sm text-muted-foreground">
                  {currentTime} / {video.duration || "12:34"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {video.date && (
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {video.date}
                  </span>
                )}
                <button className="w-10 h-10 rounded-full bg-secondary/50 border border-border/30 flex items-center justify-center hover:bg-secondary transition-colors">
                  <Maximize className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
