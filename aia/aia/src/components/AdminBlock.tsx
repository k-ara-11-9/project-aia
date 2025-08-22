import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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
  Power,
  PowerOff,
  Building,
  AlertTriangle,
  Layers,
  Bell,
  TrendingUp
} from "lucide-react";
import FloorPlan from "./FloorPlans";

function classNames(...c: (string | boolean | undefined)[]): string { 
  return c.filter(Boolean).join(" ") 
}

const NAV = [
  { label: "Overview", icon: Home, active: false, path: "/dashboard" },
  { label: "Control Panel", icon: Settings, active: false, path: "/control-panel" },
  { label: "Analytics", icon: BarChart3, active: false, path: "/analytics" },
  { label: "Security & Auth", icon: Shield, active: false, path: "/security" },
];

const FLOORS = [
  { id: "floor-1", name: "Ground Floor", rooms: 5, active: true },
  { id: "floor-2", name: "First Floor", rooms: 3, active: false },
  { id: "floor-3", name: "Second Floor", rooms: 3, active: false }
];

// Floor-specific room configurations with proper positioning
const FLOOR_ROOMS = {
  "floor-1": [
    {
      id: "room-101",
      name: "Conference Room A",
      type: "conference",
      position: { x: 30.5, y: 33.5 },
      status: "occupied",
      stats: {
        energy: "145 kWh",
        temperature: "22°C",
        humidity: "42%",
        occupancy: "8/12",
        lighting: "Auto",
        hvac: "Active"
      }
    },
    {
      id: "room-102", 
      name: "Server Room",
      type: "server",
      position: { x: 46, y: 20.5 },
      status: "not-occupied",
      stats: {
        energy: "890 kWh",
        temperature: "18°C",
        humidity: "35%",
        occupancy: "0/2",
        lighting: "24/7",
        hvac: "Cooling"
      }
    },
    {
      id: "room-103",
      name: "Classroom",
      type: "lecture", 
      position: { x: 73, y: 30 },
      status: "occupied",
      stats: {
        energy: "234 kWh",
        temperature: "23°C", 
        humidity: "45%",
        occupancy: "24/40",
        lighting: "Auto",
        hvac: "Active"
      }
    },
    {
      id: "corridor-main",
      name: "Main Corridor",
      type: "corridor",
      position: { x: 45, y: 56.5 },
      status: "not-occupied",
      stats: {
        energy: "67 kWh",
        temperature: "21°C",
        humidity: "43%",
        occupancy: "Transit",
        lighting: "Motion",
        hvac: "Minimal"
      }
    },
    {
      id: "room-104",
      name: "Kitchen & Break Area",
      type: "kitchen",
      position: { x: 69.8, y: 68 },
      status: "occupied",
      stats: {
        energy: "178 kWh",
        temperature: "24°C",
        humidity: "48%",
        occupancy: "3/15",
        lighting: "Manual",
        hvac: "Active"
      }
    },
    {
      id: "room-105",
      name: "Stairs",
      type: "stairs",
      position: { x: 36, y: 73 },
      status: "not-occupied",
      stats: {
        energy: "23 kWh",
        temperature: "20°C",
        humidity: "40%",
        occupancy: "Transit",
        lighting: "Auto",
        hvac: "Minimal"
      }
    },
    {
      id: "room-106",
      name: "Conference Room B",
      type: "conference",
      position: { x: 56.7, y: 75 },
      status: "not-occupied",
      stats: {
        energy: "89 kWh",
        temperature: "19°C",
        humidity: "38%",
        occupancy: "0/0",
        lighting: "Motion",
        hvac: "Minimal"
      }
    },
    {
      id: "entrance-main",
      name: "Main Entrance",
      type: "entrance",
      position: { x: 26, y: 78 },
      status: "not-occupied",
      stats: {
        energy: "34 kWh",
        temperature: "22°C",
        humidity: "45%",
        occupancy: "Transit",
        lighting: "24/7",
        hvac: "Active"
      }
    }
  ],
  "floor-2": [
    {
      id: "room-201",
      name: "Executive Office",
      type: "office",
      position: { x: 37.5, y: 41 },
      status: "occupied",
      stats: {
        energy: "89 kWh",
        temperature: "21°C",
        humidity: "40%",
        occupancy: "1/1",
        lighting: "Manual",
        hvac: "Active"
      }
    },
    {
      id: "room-202",
      name: "Meeting Room",
      type: "meeting",
      position: { x: 37.5, y: 85 },
      status: "not-occupied",
      stats: {
        energy: "67 kWh",
        temperature: "22°C",
        humidity: "45%",
        occupancy: "0/8",
        lighting: "Auto",
        hvac: "Standby"
      }
    },
    {
      id: "room-203",
      name: "Research Lab",
      type: "lab",
      position: { x: 63.5, y: 70 },
      status: "occupied",
      stats: {
        energy: "456 kWh",
        temperature: "20°C",
        humidity: "38%",
        occupancy: "3/6",
        lighting: "24/7",
        hvac: "Active"
      }
    }
  ],
  "floor-3": [
    {
      id: "room-301",
      name: "Data Center",
      type: "datacenter",
      position: { x: 55, y: 63 },
      status: "not-occupied",
      stats: {
        energy: "1200 kWh",
        temperature: "16°C",
        humidity: "30%",
        occupancy: "0/0",
        lighting: "24/7",
        hvac: "Cooling"
      }
    },
    {
      id: "room-302",
      name: "Storage Room",
      type: "storage",
      position: { x: 41, y: 83 },
      status: "not-occupied",
      stats: {
        energy: "45 kWh",
        temperature: "19°C",
        humidity: "35%",
        occupancy: "0/0",
        lighting: "Motion",
        hvac: "Minimal"
      }
    },
    {
      id: "room-303",
      name: "Lecture Hall",
      type: "lecture",
      position: { x: 60, y: 33 },
      status: "not-occupied",
      stats: {
        energy: "320 kWh",
        temperature: "22°C",
        humidity: "45%",
        occupancy: "0/150",
        lighting: "Auto",
        hvac: "Active"
      }
    }
  ]
};

const StatIcon = ({ type }: { type: string }) => {
  const icons: Record<string, React.ComponentType<{ className?: string }>> = {
    energy: Activity,
    temperature: Thermometer,
    humidity: Wind,
    occupancy: User,
    lighting: Sun,
    hvac: Gauge
  };
  const IconComponent = icons[type] || Activity;
  return <IconComponent className="w-4 h-4" />;
};

const getRoomStatusColor = (status: string) => {
  switch (status) {
    case "occupied": return "bg-amber-500";
    case "not-occupied": return "bg-slate-500";
    default: return "bg-slate-500";
  }
};

const RoomMarker = ({ room, imageBounds, onHover, onLeave, onNavigate, onShutdown, onTooltipHover, onTooltipLeave }: {
  room: any;
  imageBounds: { left: number; top: number; width: number; height: number };
  onHover: (room: any) => void;
  onLeave: () => void;
  onNavigate: (room: any) => void;
  onShutdown: (room: any) => void;
  onTooltipHover: () => void;
  onTooltipLeave: () => void;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isTooltipHovered, setIsTooltipHovered] = useState(false);

  // Calculate position within the image bounds
  const markerLeft = (room.position.x / 100) * imageBounds.width;
  const markerTop = (room.position.y / 100) * imageBounds.height;

  const handleMouseEnter = () => {
    setIsHovered(true);
    onHover(room);
  };

  const handleMouseLeave = () => {
    // Small delay to allow interaction with tooltip
    setTimeout(() => {
      if (!isTooltipHovered) {
        setIsHovered(false);
        onLeave();
      }
    }, 20000);
  };

  const handleTooltipHover = () => {
    setIsTooltipHovered(true);
    onTooltipHover();
  };

  const handleTooltipLeave = () => {
    setIsTooltipHovered(false);
    onTooltipLeave();
    // Hide marker and tooltip when leaving tooltip
    setIsHovered(false);
    onLeave();
  };

  return (
    <div
      className={`absolute cursor-pointer group z-10 transition-all duration-300 ${
        isHovered ? 'scale-125' : 'scale-100'
      }`}
      style={{ 
        left: markerLeft,
        top: markerTop,
        transform: 'translate(-50%, -50%)',
        transformOrigin: 'center center'
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative">
        {/* Main marker */}
        <div className={`w-10 h-10 rounded-full ${getRoomStatusColor(room.status)} shadow-lg shadow-cyan-400/50 flex items-center justify-center border-2 border-white/20`}>
          <div className="w-5 h-5 rounded-full bg-white/90 animate-pulse" />
        </div>
        
        {/* Glow effect */}
        <div className={`absolute inset-0 w-10 h-10 rounded-full ${getRoomStatusColor(room.status)} opacity-30 blur-md animate-pulse`} />
        
        {/* Room name label */}
        <div className="absolute top-12 left-1/2 transform -translate-x-1/2 text-xs text-white font-semibold whitespace-nowrap bg-black/60 backdrop-blur px-3 py-1 rounded-lg border border-white/10 shadow-lg">
          {room.name}
        </div>
      </div>
    </div>
  );
};

const RoomTooltip = ({ room, imageBounds, onNavigate, onShutdown, onTooltipHover, onTooltipLeave }: {
  room: any;
  imageBounds: { left: number; top: number; width: number; height: number };
  onNavigate: (room: any) => void;
  onShutdown: (room: any) => void;
  onTooltipHover: () => void;
  onTooltipLeave: () => void;
}) => {
  const getTooltipPosition = () => {
    const x = room.position.x;
    const y = room.position.y;
    
    // Calculate positions within image bounds
    const markerLeft = (x / 100) * imageBounds.width;
    const markerTop = (y / 100) * imageBounds.height;
    
    // Fixed positioning to prevent vibration
    if (x > 75) {
      return {
        left: markerLeft - 120, // 120px to the left
        top: markerTop,
        transform: 'translateY(-50%)'
      };
    } else if (x < 25) {
      return {
        left: markerLeft + 20,
        top: markerTop,
        transform: 'translateY(-50%)'
      };
    } else if (y > 70) {
      return {
        left: markerLeft,
        top: markerTop - 80, // 80px above
        transform: 'translateX(-50%)'
      };
    } else {
      return {
        left: markerLeft,
        top: markerTop + 20,
        transform: 'translateX(-50%)'
      };
    }
  };

  return (
    <div
      className="absolute bg-slate-800/95 backdrop-blur border border-cyan-500/30 rounded-xl p-4 min-w-80 z-50 shadow-xl shadow-cyan-500/20 animate-in fade-in duration-300"
      style={getTooltipPosition()}
      onMouseEnter={onTooltipHover}
      onMouseLeave={onTooltipLeave}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-white font-semibold">{room.name}</h3>
          <div className={`text-xs px-2 py-1 rounded-full ${
            room.status === 'critical' ? 'bg-red-500/20 text-red-400' :
            room.status === 'occupied' ? 'bg-amber-500/20 text-amber-400' :
            'bg-cyan-500/20 text-cyan-400'
          }`}>
            {room.status.toUpperCase()}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 text-sm">
          {Object.entries(room.stats).map(([key, value]) => (
            <div key={key} className="flex items-center gap-2">
              <StatIcon type={key} />
              <span className="text-slate-400 capitalize">{key}:</span>
              <span className="text-white font-medium">{String(value)}</span>
            </div>
          ))}
        </div>
        
        <div className="flex gap-2 pt-2">
          <button
            onClick={() => onNavigate(room)}
            className="px-3 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 rounded-lg text-white text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            Go to Room
          </button>
          <button
            onClick={() => onShutdown(room)}
            className="px-3 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg text-red-400 text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <PowerOff className="w-4 h-4" />
            Shutdown
          </button>
        </div>
      </div>
    </div>
  );
};

export default function AdminBlock() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isDark, setIsDark] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [selectedFloor, setSelectedFloor] = useState(FLOORS[0]);
  const [hoveredRoom, setHoveredRoom] = useState<any>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleNavigateToRoom = (room: any) => {
    const isGroundClassroom = selectedFloor.id === 'floor-1' && String(room.name).toLowerCase().includes('classroom');
    if (isGroundClassroom) {
      navigate('/rooms/ground-classroom');
      return;
    }
    alert(`Navigating to ${room.name} (demo)`);
  };

  const handleShutdownRoom = (room: any) => {
    alert(`Shutting down ${room.name} (demo)`);
  };

  const handleShutdownFloor = () => {
    alert(`Shutting down ${selectedFloor.name} (demo)`);
  };

  const handleNavigateToDashboard = () => {
    navigate('/dashboard');
  };

  const handleNavigateToControlPanel = () => {
    navigate('/control-panel');
  };

  const handleNavigateToAnalytics = () => {
    navigate('/analytics');
  };

  const handleNavigateToSecurity = () => {
    navigate('/security');
  };

  const [imageBounds, setImageBounds] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

  const FloorImage = () => (
    <FloorPlan floorId={selectedFloor.id} onBoundsChange={setImageBounds} />
  );

  const currentRooms = FLOOR_ROOMS[selectedFloor.id as keyof typeof FLOOR_ROOMS] || [];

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
              <div className="flex items-center gap-2">
                <Building className="w-5 h-5 text-cyan-400" />
                <h1 className="font-semibold tracking-tight">Admin Block</h1>
              </div>
              <span className="ml-2 text-xs text-slate-400 hidden sm:inline">Building Management</span>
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
          {/* SIDEBAR - Navigation */}
          <aside className="col-span-12 md:col-span-3 lg:col-span-2">
            <div className="space-y-4">
              {/* Main Navigation */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" />
                    NAVIGATION
                  </h3>
                  <nav className="space-y-1">
                    {NAV.map((item) => {
                      const IconComponent = item.icon;
                      return (
                        <button
                          key={item.label}
                          onClick={() => {
                            if (item.label === "Overview") handleNavigateToDashboard();
                            else if (item.label === "Control Panel") handleNavigateToControlPanel();
                            else if (item.label === "Analytics") handleNavigateToAnalytics();
                            else if (item.label === "Security & Auth") handleNavigateToSecurity();
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors group hover:bg-slate-700 text-slate-400 hover:text-white"
                        >
                          <IconComponent className="w-4 h-4 flex-shrink-0" />
                          <span className="flex-1 text-left">{item.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </div>

              {/* Floor Navigation */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 h-max sticky top-24">
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    FLOORS
                  </h3>
                <nav className="space-y-1">
                  {FLOORS.map((floor) => (
                    <button
                      key={floor.id}
                      onClick={() => setSelectedFloor(floor)}
                      className={classNames(
                        "w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg transition-colors group",
                        selectedFloor.id === floor.id
                          ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30" 
                          : "hover:bg-slate-700 text-slate-400 hover:text-white"
                      )}
                    >
                      <span className="flex-1 text-left">{floor.name}</span>
                      <span className="text-xs opacity-60 ml-4">{floor.rooms} rooms</span>
                    </button>
                  ))}
                </nav>
              </div>
              
              <div className="border-t border-slate-600 pt-4">
                <button
                  onClick={handleShutdownFloor}
                  className="w-full px-3 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg text-red-400 text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <PowerOff className="w-4 h-4" />
                  Shutdown Floor
                </button>
              </div>
            </div>
          </div>
        </aside>

          {/* MAIN CONTENT */}
          <main className="col-span-12 md:col-span-9 lg:col-span-10">
            <div className="space-y-6">
              {/* Page Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">Admin Block - {selectedFloor.name}</h2>
                  <p className="text-slate-400">Monitor and control floor infrastructure</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-sm text-slate-400">
                    {currentRooms.length} spaces active
                  </div>
                  <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                </div>
              </div>

              {/* Floor Plan View */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold">Floor Plan - {selectedFloor.name}</h3>
                  <div className="flex items-center gap-4">
                    <div className="text-sm text-slate-400">Live Status</div>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-amber-500" />
                        <span className="text-slate-400">Occupied</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-slate-500" />
                        <span className="text-slate-400">Not Occupied</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floor Plan Container */}
                <div className="relative">
                  {/* Floor Plan Image */}
                  <div className="relative overflow-hidden rounded-xl border border-slate-600 bg-slate-900">
                    <div className="h-96">
                      <FloorImage />
                    </div>
                    
                    {/* Room Markers - constrained to the displayed image bounds to prevent misalignment */}
                    {imageBounds && (
                      <div
                        className="absolute"
                        style={{
                          left: imageBounds.left,
                          top: imageBounds.top,
                          width: imageBounds.width,
                          height: imageBounds.height,
                        }}
                      >
                        {currentRooms.map((room) => (
                          <RoomMarker
                            key={room.id}
                            room={room}
                            imageBounds={imageBounds}
                            onHover={setHoveredRoom}
                            onLeave={() => setHoveredRoom(null)}
                            onNavigate={handleNavigateToRoom}
                            onShutdown={handleShutdownRoom}
                            onTooltipHover={() => setHoveredRoom(room)}
                            onTooltipLeave={() => setHoveredRoom(null)}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {/* Tooltips container */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="pointer-events-auto">
                      {hoveredRoom && imageBounds && (
                        <div
                          className="absolute"
                          style={{
                            left: imageBounds.left,
                            top: imageBounds.top,
                            width: imageBounds.width,
                            height: imageBounds.height,
                          }}
                        >
                          <RoomTooltip
                            room={hoveredRoom}
                            imageBounds={imageBounds}
                            onNavigate={handleNavigateToRoom}
                            onShutdown={handleShutdownRoom}
                            onTooltipHover={() => setHoveredRoom(hoveredRoom)}
                            onTooltipLeave={() => setHoveredRoom(null)}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 text-sm text-slate-400">
                  Hover over room markers to view real-time statistics and controls. Tooltips are interactive and stay visible while hovering.
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cyan-500/20">
                      <Activity className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Total Energy</p>
                      <p className="text-xl font-semibold">
                        {currentRooms.reduce((sum, room) => {
                          const energy = parseInt(room.stats.energy.split(' ')[0]);
                          return sum + energy;
                        }, 0)} kWh
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-amber-500/20">
                      <User className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Occupancy</p>
                      <p className="text-xl font-semibold">
                        {currentRooms.reduce((sum, room) => {
                          if (room.stats.occupancy.includes('/')) {
                            const current = parseInt(room.stats.occupancy.split('/')[0]);
                            return sum + current;
                          }
                          return sum;
                        }, 0)} / {currentRooms.reduce((sum, room) => {
                          if (room.stats.occupancy.includes('/')) {
                            const total = parseInt(room.stats.occupancy.split('/')[1]);
                            return sum + total;
                          }
                          return sum;
                        }, 0)}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cyan-500/20">
                      <Thermometer className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Avg Temperature</p>
                      <p className="text-xl font-semibold">
                        {Math.round(currentRooms.reduce((sum, room) => {
                          const temp = parseInt(room.stats.temperature.split('°')[0]);
                          return sum + temp;
                        }, 0) / currentRooms.length)}°C
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}