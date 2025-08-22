import React, { useEffect, useState } from "react";
import { 
  Home, 
  Settings, 
  BarChart3, 
  Shield, 
  User, 
  LogOut, 
  Sun, 
  Moon, 
  Activity, 
  Droplets, 
  TreePine, 
  Thermometer, 
  Wind, 
  Gauge, 
  ArrowRight,
  Bell
} from "lucide-react";
import buildingBlueprint from "@/assets/building-blueprint.jpg";
import { useNavigate } from "react-router-dom";

function classNames(...c) { 
  return c.filter(Boolean).join(" ") 
}

const NAV = [
  { label: "Overview", icon: Home, active: false, path: "/dashboard" },
  { label: "Control Panel", icon: Settings, active: true, path: "/control-panel" },
  { label: "Analytics", icon: BarChart3, active: false, path: "/analytics" },
  { label: "Security & Auth", icon: Shield, active: false, path: "/security" },
];
/*import { useNavigate } from "react-router-dom";

const navigate = useNavigate();

const handleNavigateToBuilding = (building) => {
  if (building.name === "Admin Block") {
    navigate("/admin-block");
  }
};*/

// Updated positions to match the isometric blueprint layout
const BUILDINGS = [
  {
    id: "building-a",
    name: "Main Tower",
    position: { x: 25, y: 42 }, // Left building position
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
    name: "Science Complex",
    position: { x: 56, y: 47 }, // Center-right building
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
    name: "Admin Block", 
    position: { x: 38, y: 54 }, // Center-bottom building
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

const StatIcon = ({ type }) => {
  const icons = {
    energy: Activity,
    water: Droplets,
    co2: TreePine,
    temperature: Thermometer,
    humidity: Wind,
    aqi: Gauge
  };
  const IconComponent = icons[type] || Activity;
  return <IconComponent className="w-4 h-4" />;
};

const BuildingMarker = ({ building, onHover, onLeave, onNavigate }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    onHover(building);
  };

  const handleMouseLeave = () => {
  // Add a small delay before hiding to allow moving to tooltip
    setTimeout(() => {
      setIsHovered(false);
      onLeave();
    }, 20000); // 200ms delay
  };

  return (
    <div
      className={`absolute cursor-pointer group z-10 transition-transform duration-200 ${
        isHovered ? 'scale-110' : 'scale-100'
      }`}
      style={{ 
        left: `${building.position.x}%`, 
        top: `${building.position.y}%`,
        transform: 'translate(-50%, -50%)',
        transformOrigin: 'center center'
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative">
        <div className="w-8 h-8 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50 flex items-center justify-center">
          <div className="w-4 h-4 rounded-full bg-white animate-pulse" />
        </div>
        <div className="absolute top-10 left-1/2 transform -translate-x-1/2 text-xs text-white font-medium whitespace-nowrap bg-black/35 px-2 py-1 rounded">
          {building.name}
        </div>
      </div>
    </div>
  );
};

const BuildingTooltip = ({ building, onNavigate }) => {
  // Calculate position to prevent clipping
  const getTooltipPosition = () => {
    const x = building.position.x;
    const y = building.position.y;
    
    // If building is on right side, show tooltip on left
    if (x > 70) {
      return {
        left: `${x - 25}%`,
        top: `${y}%`,
        transform: 'translate(-100%, -50%)'
      };
    }
    // If building is on left side, show tooltip on right
    else if (x < 30) {
      return {
        left: `${x + 15}%`,
        top: `${y}%`,
        transform: 'translateY(-50%)'
      };
    }
    // Default: show below
    else {
      return {
        left: `${x}%`,
        top: `${y + 12}%`,
        transform: 'translateX(-50%)'
      };
    }
  };

  return (
    <div
      className="absolute bg-slate-800/95 backdrop-blur border border-cyan-500/30 rounded-xl p-4 min-w-72 z-50 shadow-xl shadow-cyan-500/20 animate-in fade-in duration-200"
      style={getTooltipPosition()}
      onMouseEnter={() => {/* Keep tooltip visible when hovering over it */}}
      onMouseLeave={() => {/* You might want to handle this too */}}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-white font-semibold">{building.name}</h3>
          <div className="text-xs text-cyan-300">Live Status</div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 text-sm">
          {Object.entries(building.stats).map(([key, value]) => (
            <div key={key} className="flex items-center gap-2">
              <StatIcon type={key} />
              <span className="text-slate-400 capitalize">{key}:</span>
              <span className="text-white font-medium">{String(value)}</span>
            </div>
          ))}
        </div>
        
        <button
          onClick={() => onNavigate(building)}
          className="w-full px-3 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 rounded-lg text-white text-sm flex items-center justify-center gap-2 transition-colors"
        >
          Go to Building <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default function ControlPanel() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isDark, setIsDark] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [hoveredBuilding, setHoveredBuilding] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleNavigateToBuilding = (building) => {
    if (building.name === "Admin Block") {
      navigate("/admin-block");
    } else {
      alert(`Navigating to ${building.name} (demo)`);
    }
  };

  // Blueprint Image component
  const BlueprintImage = () => (
    <img 
      src={buildingBlueprint} 
      alt="Building Blueprint" 
      className="w-full h-full object-cover"
    />
  );

  return (
    <div className={classNames(isDark ? "dark" : "", "min-h-screen bg-slate-900 text-white")}>
      <div className="relative min-h-screen">
        {/* Ambient glow effects */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

        {/* HEADER */}
        <header className="sticky top-0 z-40 border-b border-slate-700/50 bg-slate-900/70 backdrop-blur">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/dashboard')}
                className="h-8 w-8 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 shadow-lg shadow-cyan-500/50 flex items-center justify-center hover:shadow-cyan-500/30 transition-all duration-300"
              >
                <Home className="w-4 h-4 text-white" />
              </button>
              <button
                onClick={() => navigate('/analytics')}
                className="h-8 w-8 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 shadow-lg shadow-purple-500/50 flex items-center justify-center hover:shadow-purple-500/30 transition-all duration-300"
              >
                <BarChart3 className="w-4 h-4 text-white" />
              </button>
              <h1 className="font-semibold tracking-tight">Smart Building Control</h1>
              <span className="ml-2 text-xs text-slate-400 hidden sm:inline">Management Panel</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-sm text-slate-400 hidden md:block">
                {currentTime.toLocaleString()}
              </div>
              
              {/* Notifications */}
              <button className="h-9 w-9 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center hover:border-cyan-500 transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full text-xs flex items-center justify-center"></span>
              </button>
              
              {/* Profile Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="h-9 w-9 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center hover:border-cyan-500 transition-colors"
                >
                  <User className="w-5 h-5" />
                </button>
                
                {showProfileMenu && (
                  <div className="absolute right-0 top-12 w-48 bg-slate-800/95 backdrop-blur border border-slate-600 rounded-xl p-2 shadow-xl">
                    <div className="space-y-1">
                      <button
                        onClick={() => setIsDark(!isDark)}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-slate-700 transition-colors"
                      >
                        {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                        {isDark ? "Light" : "Dark"} Mode
                      </button>
                      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-slate-700 transition-colors">
                        <User className="w-4 h-4" />
                        Profile
                      </button>
                      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-slate-700 transition-colors">
                        <Settings className="w-4 h-4" />
                        Settings
                      </button>
                      <div className="border-t border-slate-600 my-1" />
                      <button className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-red-500/10 text-red-400 transition-colors">
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* MAIN LAYOUT */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-12 gap-6">
          {/* SIDEBAR */}
          <aside className="col-span-12 md:col-span-3 lg:col-span-2">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 h-max sticky top-24">
              <nav className="space-y-1">
                {NAV.map(({ label, icon: IconComponent, active, path }) => (
                  <button
                    key={label}
                    onClick={() => navigate(path)}
                    className={classNames(
                      "flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors group w-full text-left",
                      active 
                        ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30" 
                        : "hover:bg-slate-700 text-slate-400 hover:text-white"
                    )}
                  >
                    <IconComponent className="w-5 h-5" />
                    <span>{label}</span>
                  </button>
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
                <p className="text-slate-400">Monitor and control your smart building infrastructure</p>
              </div>

              {/* Blueprint View */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold">Campus Blueprint</h3>
                  <div className="text-sm text-slate-400">Live Status</div>
                </div>
                
                {/* Blueprint Container */}
                <div className="relative">
                  {/* Blueprint Image */}
                  <div className="relative overflow-hidden rounded-xl border border-slate-600 bg-slate-900">
                    <div className="h-96">
                      <BlueprintImage />
                    </div>
                    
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
                  </div>
                  
                  {/* Tooltips container */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="pointer-events-auto">
                      {hoveredBuilding && (
                        <BuildingTooltip
                          building={hoveredBuilding}
                          onNavigate={handleNavigateToBuilding}
                        />
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 text-sm text-slate-400">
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