import { motion } from "framer-motion";
import { Signal, Battery, Gauge, MapPin } from "lucide-react";

export function VideoPlayer() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative aspect-video rounded-2xl overflow-hidden glass border border-[hsl(var(--glass-border))] group"
    >
      {/* Video Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/50 to-background">
        {/* Grid overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
        
        {/* Scan line effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-scan-line" />
        </div>

        {/* Center drone placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full border-2 border-primary/30 flex items-center justify-center animate-float">
              <div className="w-16 h-16 rounded-full border border-primary/50 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/70" />
              </div>
            </div>
            <p className="hud-text text-sm uppercase tracking-widest">Drone Feed Active</p>
          </div>
        </div>
      </div>

      {/* HUD Overlay - Top */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start">
        {/* Live indicator */}
        <div className="flex items-center gap-2 glass px-3 py-1.5 rounded-full">
          <div className="relative w-2 h-2">
            <div className="absolute inset-0 rounded-full bg-destructive animate-ping opacity-75" />
            <div className="relative w-2 h-2 rounded-full bg-destructive" />
          </div>
          <span className="hud-text text-xs uppercase">Live</span>
        </div>

        {/* Timestamp */}
        <div className="glass px-3 py-1.5 rounded-full">
          <span className="hud-text text-xs">
            {new Date().toLocaleTimeString("en-US", { hour12: false })}
          </span>
        </div>
      </div>

      {/* HUD Overlay - Bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="flex justify-between items-end">
          {/* Left stats */}
          <div className="flex gap-4">
            <div className="glass px-3 py-2 rounded-xl flex items-center gap-2">
              <Gauge className="w-4 h-4 text-primary" />
              <div>
                <p className="hud-text text-xs opacity-60 uppercase">Altitude</p>
                <p className="hud-text text-sm font-medium">127.4m</p>
              </div>
            </div>
            <div className="glass px-3 py-2 rounded-xl flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <div>
                <p className="hud-text text-xs opacity-60 uppercase">Speed</p>
                <p className="hud-text text-sm font-medium">34.2 km/h</p>
              </div>
            </div>
          </div>

          {/* Right stats */}
          <div className="flex gap-4">
            <div className="glass px-3 py-2 rounded-xl flex items-center gap-2">
              <Battery className="w-4 h-4 text-success" />
              <div>
                <p className="hud-text text-xs opacity-60 uppercase">Battery</p>
                <p className="hud-text text-sm font-medium">87%</p>
              </div>
            </div>
            <div className="glass px-3 py-2 rounded-xl flex items-center gap-2">
              <Signal className="w-4 h-4 text-primary" />
              <div>
                <p className="hud-text text-xs opacity-60 uppercase">Signal</p>
                <p className="hud-text text-sm font-medium">98%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Corner brackets */}
      <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary/50 rounded-tl-lg" />
      <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-primary/50 rounded-tr-lg" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-primary/50 rounded-bl-lg" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-primary/50 rounded-br-lg" />
    </motion.div>
  );
}
