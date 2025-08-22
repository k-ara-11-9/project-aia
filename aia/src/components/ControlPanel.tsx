import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  Settings,
  BarChart3,
  Shield,
  User,
  LogOut,
  Sun,
  Moon,
  ChevronDown,
  Activity,
  Droplets,
  TreePine,
  Thermometer,
  Wind,
  Gauge,
  ArrowRight,
} from "lucide-react";
import buildingBlueprint from "@/assets/building-blueprint.jpg";

function classNames(...c: (string | boolean | undefined)[]) { 
  return c.filter(Boolean).join(" ") 
}

const NAV = [
  { label: "Overview", icon: Home, active: false },
  { label: "Control Panel", icon: Settings, active: true },
  { label: "Analytics", icon: BarChart3, active: false },
  { label: "Security & Auth", icon: Shield, active: false },
];

const BUILDINGS = [
  {
    id: "building-a",
    name: "Tower A",
    position: { x: 15, y: 25 },
    stats: {
      energy: "1,234 kWh",
      water: "2,567 L",
      co2: "890 ppm",
      temperature: "22°C",
      humidity: "45%",
      aqi: "Good (28)"
    }
  },
  {
    id: "building-b", 
    name: "Wing B",
    position: { x: 45, y: 35 },
    stats: {
      energy: "956 kWh",
      water: "1,890 L", 
      co2: "765 ppm",
      temperature: "21°C",
      humidity: "48%",
      aqi: "Good (32)"
    }
  },
  {
    id: "building-c",
    name: "Annex C", 
    position: { x: 75, y: 20 },
    stats: {
      energy: "678 kWh",
      water: "1,234 L",
      co2: "720 ppm", 
      temperature: "23°C",
      humidity: "42%",
      aqi: "Excellent (18)"
    }
  }
];

const StatIcon = ({ type }: { type: string }) => {
  const icons = {
    energy: Activity,
    water: Droplets,
    co2: TreePine,
    temperature: Thermometer,
    humidity: Wind,
    aqi: Gauge
  };
  const Icon = icons[type as keyof typeof icons] || Activity;
  return <Icon className="h-4 w-4" />;
};

const BuildingMarker = ({ building, onHover, onLeave, onNavigate }: {
  building: typeof BUILDINGS[0];
  onHover: (building: typeof BUILDINGS[0]) => void;
  onLeave: () => void;
  onNavigate: (building: typeof BUILDINGS[0]) => void;
}) => (
  <motion.div
    className="absolute cursor-pointer group"
    style={{ 
      left: `${building.position.x}%`, 
      top: `${building.position.y}%`,
      transform: 'translate(-50%, -50%)'
    }}
    onMouseEnter={() => onHover(building)}
    onMouseLeave={onLeave}
    whileHover={{ scale: 1.1 }}
  >
    <div className="relative">
      <div className="w-8 h-8 rounded-full bg-neon-cyan shadow-glow-cyan flex items-center justify-center">
        <div className="w-4 h-4 rounded-full bg-foreground animate-pulse" />
      </div>
      <div className="absolute top-10 left-1/2 transform -translate-x-1/2 text-xs text-neon-cyan font-medium whitespace-nowrap">
        {building.name}
      </div>
    </div>
  </motion.div>
);

const BuildingTooltip = ({ building, onNavigate }: {
  building: typeof BUILDINGS[0];
  onNavigate: (building: typeof BUILDINGS[0]) => void;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 10 }}
    className="cyber-card p-4 min-w-72"
    style={{
      position: 'absolute',
      left: `${building.position.x}%`,
      top: `${building.position.y + 8}%`,
      transform: 'translateX(-50%)',
      zIndex: 50
    }}
  >
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-foreground font-semibold">{building.name}</h3>
        <div className="text-xs text-muted-foreground">Live Status</div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 text-sm">
        {Object.entries(building.stats).map(([key, value]) => (
          <div key={key} className="flex items-center gap-2">
            <StatIcon type={key} />
            <span className="text-muted-foreground capitalize">{key}:</span>
            <span className="text-foreground font-medium">{value}</span>
          </div>
        ))}
      </div>
      
      <button
        onClick={() => onNavigate(building)}
        className="cyber-button w-full px-3 py-2 text-foreground text-sm flex items-center justify-center gap-2"
      >
        Go to Building <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  </motion.div>
);

export default function ControlPanel() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isDark, setIsDark] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [hoveredBuilding, setHoveredBuilding] = useState<typeof BUILDINGS[0] | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleNavigateToBuilding = (building: typeof BUILDINGS[0]) => {
    alert(`Navigating to ${building.name} (demo)`);
  };

  return (
    <div className={classNames(isDark ? "dark" : "", "min-h-screen")}>
      <div className="relative min-h-screen bg-gradient-to-br from-background via-glass-dark to-background text-foreground">
        {/* Ambient glow effects */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-neon-cyan/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-neon-purple/20 blur-3xl" />

        {/* HEADER */}
        <header className="sticky top-0 z-40 border-b border-glass-border bg-glass-dark/70 backdrop-blur">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-xl bg-gradient-neon shadow-glow-cyan" />
              <h1 className="font-semibold tracking-tight">Smart Building Control</h1>
              <span className="ml-2 text-xs text-muted-foreground hidden sm:inline">Management Panel</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground hidden md:block">
                {currentTime.toLocaleString()}
              </div>
              
              {/* Profile Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="h-9 w-9 rounded-full bg-glass-medium border border-glass-border flex items-center justify-center hover:border-neon-cyan transition-colors"
                >
                  <User className="h-5 w-5" />
                </button>
                
                {showProfileMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute right-0 top-12 w-48 cyber-card p-2"
                  >
                    <div className="space-y-1">
                      <button
                        onClick={() => setIsDark(!isDark)}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-glass-light transition-colors"
                      >
                        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                        {isDark ? "Light" : "Dark"} Mode
                      </button>
                      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-glass-light transition-colors">
                        <User className="h-4 w-4" />
                        Profile
                      </button>
                      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-glass-light transition-colors">
                        <Settings className="h-4 w-4" />
                        Settings
                      </button>
                      <div className="border-t border-glass-border my-1" />
                      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-destructive/10 text-destructive transition-colors">
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* MAIN LAYOUT */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-12 gap-6">
          {/* SIDEBAR */}
          <aside className="col-span-12 md:col-span-3 lg:col-span-2">
            <div className="cyber-card neon-glow p-4 h-max sticky top-24">
              <nav className="space-y-1">
                {NAV.map(({ label, icon: Icon, active }) => (
                  <a
                    key={label}
                    href="#"
                    className={classNames(
                      "cyber-nav-item",
                      active && "active"
                    )}
                  >
                    <Icon className="h-5 w-5 text-muted-foreground group-hover:text-foreground" />
                    <span className="text-sm">{label}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <main className="col-span-12 md:col-span-9 lg:col-span-10">
            <div className="space-y-6">
              {/* Page Header */}
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Building Control Panel</h2>
                <p className="text-muted-foreground">Monitor and control your smart building infrastructure</p>
              </div>

              {/* Blueprint View */}
              <div className="cyber-card neon-glow p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold">Campus Blueprint</h3>
                  <div className="text-sm text-muted-foreground">Live Status</div>
                </div>
                
                <div className="relative overflow-hidden rounded-xl border border-glass-border">
                  <img 
                    src={buildingBlueprint}
                    alt="Building Blueprint"
                    className="w-full h-96 object-cover building-blueprint"
                  />
                  
                  {/* Building Markers */}
                  {BUILDINGS.map((building) => (
                    <BuildingMarker
                      key={building.id}
                      building={building}
                      onHover={setHoveredBuilding}
                      onLeave={() => setHoveredBuilding(null)}
                      onNavigate={handleNavigateToBuilding}
                    />
                  ))}
                  
                  {/* Building Tooltip */}
                  {hoveredBuilding && (
                    <BuildingTooltip
                      building={hoveredBuilding}
                      onNavigate={handleNavigateToBuilding}
                    />
                  )}
                </div>
                
                <div className="mt-4 text-sm text-muted-foreground">
                  Hover over building markers to view real-time statistics
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}