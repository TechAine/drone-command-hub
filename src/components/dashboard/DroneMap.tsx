import { motion } from "framer-motion";
import { MapPin, Navigation, Radio, Zap, AlertTriangle } from "lucide-react";
import { useEffect, useState } from "react";

interface DronePosition {
  lat: number;
  lng: number;
  heading: number;
}

// Simulated patrol route points
const patrolRoute = [
  { lat: 34.0522, lng: -118.2437 },
  { lat: 34.0525, lng: -118.2430 },
  { lat: 34.0530, lng: -118.2425 },
  { lat: 34.0535, lng: -118.2420 },
  { lat: 34.0540, lng: -118.2425 },
  { lat: 34.0535, lng: -118.2430 },
  { lat: 34.0530, lng: -118.2435 },
  { lat: 34.0525, lng: -118.2440 },
];

export function DroneMap() {
  const [dronePosition, setDronePosition] = useState<DronePosition>({
    lat: patrolRoute[0].lat,
    lng: patrolRoute[0].lng,
    heading: 45,
  });
  const [routeIndex, setRouteIndex] = useState(0);
  const [alerts, setAlerts] = useState<{ x: number; y: number; type: string }[]>([]);

  // Simulate drone movement along patrol route
  useEffect(() => {
    const interval = setInterval(() => {
      setRouteIndex((prev) => {
        const next = (prev + 1) % patrolRoute.length;
        const target = patrolRoute[next];
        const current = patrolRoute[prev];
        
        // Calculate heading
        const dx = target.lng - current.lng;
        const dy = target.lat - current.lat;
        const heading = Math.atan2(dx, dy) * (180 / Math.PI);

        setDronePosition({
          lat: target.lat,
          lng: target.lng,
          heading: heading,
        });

        return next;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Simulate random alerts
  useEffect(() => {
    const alertInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newAlert = {
          x: 20 + Math.random() * 60,
          y: 20 + Math.random() * 60,
          type: Math.random() > 0.5 ? "motion" : "threat",
        };
        setAlerts((prev) => [...prev.slice(-3), newAlert]);
        
        // Remove alert after 3 seconds
        setTimeout(() => {
          setAlerts((prev) => prev.filter((a) => a !== newAlert));
        }, 3000);
      }
    }, 4000);

    return () => clearInterval(alertInterval);
  }, []);

  // Convert lat/lng to map coordinates (normalized 0-100)
  const getMapCoords = (lat: number, lng: number) => {
    const minLat = 34.0520;
    const maxLat = 34.0545;
    const minLng = -118.2445;
    const maxLng = -118.2415;
    
    return {
      x: ((lng - minLng) / (maxLng - minLng)) * 100,
      y: 100 - ((lat - minLat) / (maxLat - minLat)) * 100,
    };
  };

  const droneCoords = getMapCoords(dronePosition.lat, dronePosition.lng);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative w-full aspect-video rounded-xl overflow-hidden border border-border/30"
    >
      {/* Map background with grid */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary to-background">
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "25px 25px",
          }}
        />

        {/* Simulated map features */}
        <div className="absolute inset-4">
          {/* Buildings */}
          <div className="absolute top-[15%] left-[10%] w-12 h-8 bg-secondary/80 rounded border border-border/50" />
          <div className="absolute top-[40%] left-[20%] w-16 h-10 bg-secondary/80 rounded border border-border/50" />
          <div className="absolute top-[20%] right-[15%] w-14 h-12 bg-secondary/80 rounded border border-border/50" />
          <div className="absolute bottom-[25%] right-[25%] w-10 h-8 bg-secondary/80 rounded border border-border/50" />
          <div className="absolute bottom-[35%] left-[40%] w-20 h-6 bg-secondary/80 rounded border border-border/50" />

          {/* Roads */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-muted/50 -translate-y-1/2" />
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-muted/50 -translate-x-1/2" />
        </div>

        {/* Patrol route path */}
        <svg className="absolute inset-0 w-full h-full">
          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(180, 100%, 50%)" stopOpacity="0.2" />
              <stop offset="50%" stopColor="hsl(180, 100%, 50%)" stopOpacity="0.8" />
              <stop offset="100%" stopColor="hsl(180, 100%, 50%)" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            d={patrolRoute
              .map((point, i) => {
                const coords = getMapCoords(point.lat, point.lng);
                return `${i === 0 ? "M" : "L"} ${coords.x}% ${coords.y}%`;
              })
              .join(" ") + " Z"}
            fill="none"
            stroke="url(#routeGradient)"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
        </svg>

        {/* Alert indicators */}
        {alerts.map((alert, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute"
            style={{ left: `${alert.x}%`, top: `${alert.y}%` }}
          >
            <div className="relative">
              <div
                className={`absolute inset-0 rounded-full animate-ping ${
                  alert.type === "threat" ? "bg-destructive" : "bg-warning"
                }`}
                style={{ width: 20, height: 20, marginLeft: -10, marginTop: -10 }}
              />
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  alert.type === "threat" ? "bg-destructive" : "bg-warning"
                }`}
                style={{ marginLeft: -10, marginTop: -10 }}
              >
                <AlertTriangle className="w-3 h-3 text-background" />
              </div>
            </div>
          </motion.div>
        ))}

        {/* Drone indicator */}
        <motion.div
          className="absolute"
          animate={{
            left: `${droneCoords.x}%`,
            top: `${droneCoords.y}%`,
            rotate: dronePosition.heading,
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          style={{ marginLeft: -16, marginTop: -16 }}
        >
          {/* Drone range circle */}
          <div className="absolute w-24 h-24 rounded-full border border-primary/30 bg-primary/5 -left-8 -top-8 animate-pulse" />
          
          {/* Drone body */}
          <div className="relative w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/50">
            <Navigation className="w-4 h-4 text-primary-foreground" />
          </div>
        </motion.div>
      </div>

      {/* Map overlay info */}
      <div className="absolute top-3 left-3 space-y-1">
        <div className="glass px-2 py-1 rounded-lg flex items-center gap-2">
          <MapPin className="w-3 h-3 text-primary" />
          <span className="hud-text text-[10px]">
            {dronePosition.lat.toFixed(4)}, {dronePosition.lng.toFixed(4)}
          </span>
        </div>
        <div className="glass px-2 py-1 rounded-lg flex items-center gap-2">
          <Radio className="w-3 h-3 text-success" />
          <span className="text-[10px] text-success">Connected</span>
        </div>
      </div>

      <div className="absolute top-3 right-3">
        <div className="glass px-2 py-1 rounded-lg flex items-center gap-2">
          <Zap className="w-3 h-3 text-warning" />
          <span className="hud-text text-[10px]">47 min</span>
        </div>
      </div>

      <div className="absolute bottom-3 left-3 right-3">
        <div className="glass px-3 py-2 rounded-lg">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-muted-foreground">Patrol Route</span>
            <span className="hud-text">Sector A-7</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex-1 h-1 bg-secondary rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                animate={{ width: `${((routeIndex + 1) / patrolRoute.length) * 100}%` }}
              />
            </div>
            <span className="text-[10px] text-muted-foreground">
              {routeIndex + 1}/{patrolRoute.length}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
