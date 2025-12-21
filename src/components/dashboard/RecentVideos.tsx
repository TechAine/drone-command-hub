import { motion } from "framer-motion";
import { Play, Clock, MapPin, Calendar } from "lucide-react";
import { useState } from "react";
import { VideoPreviewModal } from "./VideoPreviewModal";

const recentVideos = [
  {
    id: 1,
    title: "Sector A-7 Patrol",
    location: "Sector A-7",
    duration: "12:34",
    date: "Today, 14:30",
    thumbnail: null,
    incidents: 2,
  },
  {
    id: 2,
    title: "Parking Lot Sweep",
    location: "Parking Lot B",
    duration: "08:45",
    date: "Today, 11:15",
    thumbnail: null,
    incidents: 0,
  },
  {
    id: 3,
    title: "Perimeter Check",
    location: "Perimeter East",
    duration: "15:22",
    date: "Yesterday, 18:00",
    thumbnail: null,
    incidents: 1,
  },
  {
    id: 4,
    title: "Gate C Monitoring",
    location: "Gate C-2",
    duration: "20:10",
    date: "Yesterday, 09:30",
    thumbnail: null,
    incidents: 3,
  },
];

export function RecentVideos() {
  const [selectedVideo, setSelectedVideo] = useState<typeof recentVideos[0] | null>(null);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            Recent Patrol Recordings
          </h3>
          <button className="text-xs text-primary hover:underline">View All</button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {recentVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              onClick={() => setSelectedVideo(video)}
              className="group cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="aspect-video rounded-xl overflow-hidden relative mb-2 border border-border/30 group-hover:border-primary/30 transition-colors">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/80 to-background flex items-center justify-center">
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `
                        linear-gradient(hsl(var(--primary) / 0.5) 1px, transparent 1px),
                        linear-gradient(90deg, hsl(var(--primary) / 0.5) 1px, transparent 1px)
                      `,
                      backgroundSize: "15px 15px",
                    }}
                  />
                  <div className="w-10 h-10 rounded-full border border-primary/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-background/80">
                    <Play className="w-4 h-4 text-primary ml-0.5" />
                  </div>
                </div>

                {/* Duration badge */}
                <div className="absolute bottom-2 right-2 glass px-1.5 py-0.5 rounded text-[10px] font-mono">
                  {video.duration}
                </div>

                {/* Incidents badge */}
                {video.incidents > 0 && (
                  <div className="absolute top-2 left-2">
                    <span className="status-badge danger text-[10px]">
                      {video.incidents} incident{video.incidents > 1 ? "s" : ""}
                    </span>
                  </div>
                )}
              </div>

              {/* Info */}
              <div>
                <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                  {video.title}
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {video.location}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {video.date}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <VideoPreviewModal
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
        video={selectedVideo}
      />
    </>
  );
}
