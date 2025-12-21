import { motion } from "framer-motion";
import { Play, MapPin } from "lucide-react";
import { useState } from "react";
import { VideoPreviewModal } from "./VideoPreviewModal";

const liveFeeds = [
  { id: 1, name: "Drone Alpha", location: "Sector A-7", status: "active" },
  { id: 2, name: "Drone Beta", location: "Parking Lot B", status: "active" },
  { id: 3, name: "Drone Gamma", location: "Perimeter East", status: "standby" },
];

export function LivePreviews() {
  const [selectedVideo, setSelectedVideo] = useState<(typeof liveFeeds[0] & { title?: string }) | null>(null);

  return (
    <>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold flex items-center gap-2">
            <div className="relative w-2 h-2">
              <div className="absolute inset-0 rounded-full bg-destructive animate-ping opacity-75" />
              <div className="relative w-2 h-2 rounded-full bg-destructive" />
            </div>
            Live Feeds
          </h3>
          <span className="text-xs text-muted-foreground">{liveFeeds.length} active</span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {liveFeeds.map((feed, index) => (
            <motion.div
              key={feed.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedVideo({ ...feed, title: feed.name })}
              className="glass-card p-0 overflow-hidden aspect-video relative group cursor-pointer"
            >
              {/* Video placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/80 to-background flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `
                      linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px),
                      linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)
                    `,
                    backgroundSize: "20px 20px",
                  }}
                />
                <div className="w-8 h-8 rounded-full border border-primary/50 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Play className="w-4 h-4 text-primary ml-0.5" />
                </div>
              </div>

              {/* Overlay info */}
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-background/90 to-transparent">
                <p className="text-xs font-medium truncate">{feed.name}</p>
                <p className="text-xs text-muted-foreground truncate flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {feed.location}
                </p>
              </div>

              {/* Status badge */}
              <div className="absolute top-2 right-2">
                <span
                  className={`status-badge text-[10px] ${
                    feed.status === "active" ? "success" : "warning"
                  }`}
                >
                  {feed.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <VideoPreviewModal
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
        video={selectedVideo ? { ...selectedVideo, title: selectedVideo.name } : null}
      />
    </>
  );
}
