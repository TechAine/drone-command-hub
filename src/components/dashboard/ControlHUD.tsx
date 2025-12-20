import { motion } from "framer-motion";
import { Plane, ArrowDown, RotateCcw, Shield, Pause, Play } from "lucide-react";
import { useState } from "react";

export function ControlHUD() {
  const [aiShieldActive, setAiShieldActive] = useState(true);
  const [isFlying, setIsFlying] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="glass rounded-full px-6 py-3 flex items-center gap-4 border border-[hsl(var(--glass-border))] shadow-2xl">
        {/* Take Off / Land */}
        <button
          onClick={() => setIsFlying(!isFlying)}
          className="control-pill flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary"
        >
          {isFlying ? (
            <>
              <ArrowDown className="w-4 h-4" />
              <span>Land</span>
            </>
          ) : (
            <>
              <Plane className="w-4 h-4" />
              <span>Take Off</span>
            </>
          )}
        </button>

        {/* Pause / Resume */}
        <button className="control-pill flex items-center gap-2 hover:bg-secondary/50">
          {isFlying ? (
            <>
              <Pause className="w-4 h-4" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              <span>Resume</span>
            </>
          )}
        </button>

        {/* Emergency Return */}
        <button className="control-pill flex items-center gap-2 bg-destructive/10 hover:bg-destructive/20 text-destructive">
          <RotateCcw className="w-4 h-4" />
          <span>Emergency Return</span>
        </button>

        {/* Divider */}
        <div className="w-px h-8 bg-border/50" />

        {/* AI Shield Toggle */}
        <button
          onClick={() => setAiShieldActive(!aiShieldActive)}
          className={`control-pill flex items-center gap-2 transition-all ${
            aiShieldActive
              ? "bg-success/10 border-success/30 text-success"
              : "bg-muted/20 text-muted-foreground"
          }`}
        >
          <Shield className="w-4 h-4" />
          <span>AI Shield {aiShieldActive ? "On" : "Off"}</span>
          <div
            className={`w-2 h-2 rounded-full transition-colors ${
              aiShieldActive ? "bg-success animate-pulse" : "bg-muted-foreground"
            }`}
          />
        </button>
      </div>
    </motion.div>
  );
}
