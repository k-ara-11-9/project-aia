import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Home, 
  BarChart3, 
  TrendingUp,
  ArrowLeft,
  Activity,
  Users,
  Calendar,
  Filter,
  User,
  Settings,
  LogOut,
  Sun,
  Moon,
  Bell,
  Droplets,
  TreePine,
  Thermometer,
  Wind,
  Gauge,
  Building,
  Layers,
  ChevronDown,
  Clock,
  Target,
  Download,
  RefreshCw
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

function classNames(...c: (string | boolean | undefined)[]): string { 
  return c.filter(Boolean).join(" ") 
}

// Navigation structure
const NAV = [
  { label: "Overview", icon: Home, active: false, path: "/dashboard" },
  { label: "Control Panel", icon: Settings, active: false, path: "/control-panel" },
  { label: "Analytics", icon: BarChart3, active: false, path: "/analytics" },
  { label: "Security & Auth", icon: Building, active: false, path: "/security" },
];

// Time period options
const TIME_PERIODS = [
  { value: "24h", label: "Last 24 Hours", icon: Clock },
  { value: "week", label: "Last Week", icon: Calendar },
  { value: "next7days", label: "Next 7 Days", icon: Calendar },
  { value: "month", label: "Past Month", icon: Calendar },
  { value: "year", label: "Past Year", icon: Calendar },
  { value: "overall", label: "Overall", icon: Target },
  { value: "custom", label: "Custom Range", icon: Filter }
];

// Building structure based on AdminBlock
const BUILDINGS = [
  {
    id: "main-tower",
    name: "Main Tower",
    floors: [
      { id: "mt-ground", name: "Ground Floor", rooms: 8 },
      { id: "mt-first", name: "First Floor", rooms: 6 },
      { id: "mt-second", name: "Second Floor", rooms: 7 },
      { id: "mt-third", name: "Third Floor", rooms: 5 }
    ]
  },
  {
    id: "science-complex",
    name: "Science Complex", 
    floors: [
      { id: "sc-ground", name: "Ground Floor", rooms: 6 },
      { id: "sc-first", name: "First Floor", rooms: 8 },
      { id: "sc-second", name: "Second Floor", rooms: 4 }
    ]
  },
  {
    id: "admin-block",
    name: "Admin Block",
    floors: [
      { id: "ab-ground", name: "Ground Floor", rooms: 8 },
      { id: "ab-first", name: "First Floor", rooms: 3 },
      { id: "ab-second", name: "Second Floor", rooms: 3 }
    ]
  }
];

// Room data structure based on AdminBlock
const ROOM_DATA = {
  "ab-ground": [
    { id: "room-101", name: "Conference Room A", energy: 145, water: 234, co2: 89, occupancy: 8, type: "conference" },
    { id: "room-102", name: "Server Room", energy: 890, water: 123, co2: 456, occupancy: 0, type: "server" },
    { id: "room-103", name: "Classroom", energy: 234, water: 345, co2: 123, occupancy: 24, type: "lecture" },
    { id: "corridor-main", name: "Main Corridor", energy: 67, water: 89, co2: 34, occupancy: 0, type: "corridor" },
    { id: "room-104", name: "Kitchen & Break Area", energy: 178, water: 456, co2: 89, occupancy: 3, type: "kitchen" },
    { id: "room-105", name: "Stairs", energy: 23, water: 12, co2: 11, occupancy: 0, type: "stairs" },
    { id: "room-106", name: "Conference Room B", energy: 89, water: 167, co2: 67, occupancy: 0, type: "conference" },
    { id: "entrance-main", name: "Main Entrance", energy: 34, water: 45, co2: 23, occupancy: 0, type: "entrance" }
  ],
  "ab-first": [
    { id: "room-201", name: "Executive Office", energy: 89, water: 123, co2: 45, occupancy: 1, type: "office" },
    { id: "room-202", name: "Meeting Room", energy: 67, water: 89, co2: 34, occupancy: 0, type: "meeting" },
    { id: "room-203", name: "Research Lab", energy: 456, water: 234, co2: 189, occupancy: 3, type: "lab" }
  ],
  "ab-second": [
    { id: "room-301", name: "Data Center", energy: 1200, water: 89, co2: 567, occupancy: 0, type: "datacenter" },
    { id: "room-302", name: "Storage Room", energy: 45, water: 23, co2: 12, occupancy: 0, type: "storage" },
    { id: "room-303", name: "Lecture Hall", energy: 320, water: 456, co2: 234, occupancy: 0, type: "lecture" }
  ],
  // Add data for other buildings (simplified for demo)
  "mt-ground": [
    { id: "mt-101", name: "Main Lobby", energy: 123, water: 234, co2: 67, occupancy: 15, type: "lobby" },
    { id: "mt-102", name: "Cafeteria", energy: 345, water: 567, co2: 123, occupancy: 45, type: "cafeteria" },
    { id: "mt-103", name: "Library", energy: 234, water: 123, co2: 89, occupancy: 28, type: "library" },
    { id: "mt-104", name: "Study Room 1", energy: 89, water: 67, co2: 34, occupancy: 12, type: "study" },
    { id: "mt-105", name: "Study Room 2", energy: 78, water: 56, co2: 29, occupancy: 8, type: "study" },
    { id: "mt-106", name: "Computer Lab", energy: 456, water: 234, co2: 178, occupancy: 20, type: "lab" },
    { id: "mt-107", name: "Conference Hall", energy: 234, water: 345, co2: 123, occupancy: 0, type: "conference" },
    { id: "mt-108", name: "Reception", energy: 67, water: 89, co2: 34, occupancy: 3, type: "reception" }
  ],
  "sc-ground": [
    { id: "sc-101", name: "Chemistry Lab", energy: 567, water: 345, co2: 234, occupancy: 18, type: "lab" },
    { id: "sc-102", name: "Physics Lab", energy: 456, water: 234, co2: 189, occupancy: 15, type: "lab" },
    { id: "sc-103", name: "Biology Lab", energy: 345, water: 456, co2: 167, occupancy: 12, type: "lab" },
    { id: "sc-104", name: "Equipment Room", energy: 234, water: 123, co2: 89, occupancy: 2, type: "storage" },
    { id: "sc-105", name: "Faculty Office", energy: 123, water: 89, co2: 45, occupancy: 4, type: "office" },
    { id: "sc-106", name: "Student Lounge", energy: 178, water: 234, co2: 78, occupancy: 25, type: "lounge" }
  ]
};

// Scope options
const SCOPE_OPTIONS = [
  { value: "overall", label: "Overall", icon: Target },
  { value: "floors", label: "Floors", icon: Layers },
  { value: "rooms", label: "Rooms", icon: Users },
  { value: "custom", label: "Custom", icon: Filter }
];

// Mock data generators
const generateEnergyData = (period: string, customDays?: number) => {
  const dataPoints = period === "24h" ? 24 : 
                    period === "week" ? 7 : 
                    period === "next7days" ? 7 :
                    period === "month" ? 30 : 
                    period === "year" ? 12 : 
                    period === "custom" ? (customDays || 7) : 50;
  
  return Array.from({ length: dataPoints }, (_, i) => {
    const baseValue = 1200;
    const variation = Math.random() * 300;
    const trend = Math.sin(i / dataPoints * Math.PI) * 200;
    
    return {
      time: period === "24h" ? `${i}:00` : 
            period === "week" ? `Day ${i + 1}` :
            period === "next7days" ? `Day ${i + 1}` :
            period === "month" ? `Day ${i + 1}` :
            period === "year" ? `Month ${i + 1}` : 
            period === "custom" ? `Day ${i + 1}` : `Point ${i + 1}`,
      energy: Math.round(baseValue + variation + trend),
      predicted: Math.round(baseValue + variation + trend + 150),
      saved: Math.round(150 + Math.random() * 100)
    };
  });
};

const generateWaterData = (period: string, customDays?: number) => {
  const dataPoints = period === "24h" ? 24 : 
                    period === "week" ? 7 : 
                    period === "next7days" ? 7 :
                    period === "month" ? 30 : 
                    period === "year" ? 12 : 
                    period === "custom" ? (customDays || 7) : 50;
  
  return Array.from({ length: dataPoints }, (_, i) => {
    const baseValue = 90;
    const variation = Math.random() * 20;
    const trend = Math.sin(i / dataPoints * Math.PI) * 15;
    
    return {
      time: period === "24h" ? `${i}:00` : 
            period === "week" ? `Day ${i + 1}` :
            period === "next7days" ? `Day ${i + 1}` :
            period === "month" ? `Day ${i + 1}` :
            period === "year" ? `Month ${i + 1}` : 
            period === "custom" ? `Day ${i + 1}` : `Point ${i + 1}`,
      water: Math.round(baseValue + variation + trend),
      predicted: Math.round(baseValue + variation + trend + 15),
      saved: Math.round(15 + Math.random() * 10)
    };
  });
};

const generateCO2Data = (period: string, customDays?: number) => {
  const dataPoints = period === "24h" ? 24 : 
                    period === "week" ? 7 : 
                    period === "next7days" ? 7 :
                    period === "month" ? 30 : 
                    period === "year" ? 12 : 
                    period === "custom" ? (customDays || 7) : 50;
  
  return Array.from({ length: dataPoints }, (_, i) => {
    const baseValue = 460;
    const variation = Math.random() * 100;
    const trend = Math.sin(i / dataPoints * Math.PI) * 80;
    
    return {
      time: period === "24h" ? `${i}:00` : 
            period === "week" ? `Day ${i + 1}` :
            period === "next7days" ? `Day ${i + 1}` :
            period === "month" ? `Day ${i + 1}` :
            period === "year" ? `Month ${i + 1}` : 
            period === "custom" ? `Day ${i + 1}` : `Point ${i + 1}`,
      co2: Math.round(baseValue + variation + trend),
      predicted: Math.round(baseValue + variation + trend + 120),
      saved: Math.round(120 + Math.random() * 60)
    };
  });
};

const COLORS = {
  energy: "#3b82f6",
  water: "#06b6d4", 
  co2: "#10b981",
  predicted: "#8b5cf6",
  saved: "#f59e0b"
};

export default function Analytics() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isDark, setIsDark] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  // Analytics state
  const [selectedTimePeriod, setSelectedTimePeriod] = useState("24h");
  const [selectedScope, setSelectedScope] = useState("overall");
  const [selectedBuilding, setSelectedBuilding] = useState("");
  const [selectedFloor, setSelectedFloor] = useState("");
  const [energyData, setEnergyData] = useState(generateEnergyData("24h"));
  const [waterData, setWaterData] = useState(generateWaterData("24h"));
  const [co2Data, setCO2Data] = useState(generateCO2Data("24h"));
  
  // Custom time frame state
  const [showCustomTimeFrame, setShowCustomTimeFrame] = useState(false);
  const [customStartDate, setCustomStartDate] = useState("");
  const [customEndDate, setCustomEndDate] = useState("");

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Update data when time period changes
  useEffect(() => {
    setEnergyData(generateEnergyData(selectedTimePeriod));
    setWaterData(generateWaterData(selectedTimePeriod));
    setCO2Data(generateCO2Data(selectedTimePeriod));
  }, [selectedTimePeriod]);

  // Reset floor selection when building changes
  useEffect(() => {
    setSelectedFloor("");
  }, [selectedBuilding]);

  const refreshData = () => {
    setEnergyData(generateEnergyData(selectedTimePeriod));
    setWaterData(generateWaterData(selectedTimePeriod));
    setCO2Data(generateCO2Data(selectedTimePeriod));
  };

  const getCurrentData = () => {
    switch (selectedScope) {
      case "floors":
        if (!selectedBuilding) return [];
        const building = BUILDINGS.find(b => b.id === selectedBuilding);
        return building ? building.floors.map(floor => ({
          name: floor.name,
          energy: Math.floor(Math.random() * 500) + 200,
          water: Math.floor(Math.random() * 1000) + 500,
          co2: Math.floor(Math.random() * 300) + 150,
          rooms: floor.rooms
        })) : [];
      case "rooms":
        if (!selectedFloor) return [];
        return ROOM_DATA[selectedFloor] || [];
      default:
        return BUILDINGS.map(building => ({
          name: building.name,
          energy: Math.floor(Math.random() * 1000) + 500,
          water: Math.floor(Math.random() * 2000) + 1000,
          co2: Math.floor(Math.random() * 500) + 300,
          occupancy: Math.floor(Math.random() * 100) + 50
        }));
    }
  };

  const currentData = getCurrentData();

  const getAvailableFloors = () => {
    if (!selectedBuilding) return [];
    const building = BUILDINGS.find(b => b.id === selectedBuilding);
    return building ? building.floors : [];
  };

  // Navigation functions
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

  // Custom time frame handlers
  const handleCustomTimeFrameSubmit = () => {
    if (customStartDate && customEndDate) {
      // Generate data for custom time frame
      const startDate = new Date(customStartDate);
      const endDate = new Date(customEndDate);
      const daysDiff = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
      
      setEnergyData(generateEnergyData("custom", daysDiff));
      setWaterData(generateWaterData("custom", daysDiff));
      setCO2Data(generateCO2Data("custom", daysDiff));
      setShowCustomTimeFrame(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <div className="relative min-h-screen">
        {/* Ambient glow effects */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />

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
                onClick={() => navigate('/dashboard')}
                className="h-8 w-8 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 shadow-lg shadow-purple-500/50 flex items-center justify-center hover:shadow-purple-500/30 transition-all duration-300"
              >
                <ArrowLeft className="w-4 h-4 text-white" />
              </button>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-400" />
                <h1 className="font-semibold tracking-tight">Analytics</h1>
              </div>
              <span className="ml-2 text-xs text-slate-400 hidden sm:inline">Advanced Analytics & Reports</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-sm text-slate-400 hidden md:block">
                {currentTime.toLocaleString()}
              </div>
              
              {/* Notifications */}
              <button className="h-9 w-9 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center hover:border-purple-500 transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full text-xs flex items-center justify-center"></span>
              </button>
              
              {/* Profile Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="h-9 w-9 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center hover:border-purple-500 transition-colors"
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

        {/* MAIN CONTENT */}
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
            </div>
          </aside>

          {/* MAIN CONTENT AREA */}
          <main className="col-span-12 md:col-span-9 lg:col-span-10">
            <div className="space-y-6">
              {/* Page Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">Advanced Analytics</h2>
                  <p className="text-slate-400">Comprehensive insights and performance metrics</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    onClick={refreshData}
                    variant="outline"
                    size="sm"
                    className="border-slate-600 text-slate-300 hover:bg-slate-800"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-slate-600 text-slate-300 hover:bg-slate-800"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>

              {/* Controls */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Time Period Selector */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Time Period</label>
                  <Select value={selectedTimePeriod} onValueChange={(value) => {
                    setSelectedTimePeriod(value);
                    if (value === "custom") {
                      setShowCustomTimeFrame(true);
                    } else {
                      setShowCustomTimeFrame(false);
                    }
                  }}>
                    <SelectTrigger className="w-full bg-slate-800/60 border-slate-600 text-slate-300">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-600">
                      {TIME_PERIODS.map((period) => (
                        <SelectItem key={period.value} value={period.value} className="text-slate-300">
                          <div className="flex items-center gap-2">
                            <period.icon className="w-4 h-4" />
                            {period.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  {/* Custom Time Frame Modal */}
                  {showCustomTimeFrame && (
                    <div className="mt-3 p-4 bg-slate-800/80 border border-slate-600 rounded-lg">
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm text-slate-300">Start Date</label>
                          <input
                            type="date"
                            value={customStartDate}
                            onChange={(e) => setCustomStartDate(e.target.value)}
                            className="w-full mt-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white text-sm"
                          />
                        </div>
                        <div>
                          <label className="text-sm text-slate-300">End Date</label>
                          <input
                            type="date"
                            value={customEndDate}
                            onChange={(e) => setCustomEndDate(e.target.value)}
                            className="w-full mt-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white text-sm"
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button
                            onClick={handleCustomTimeFrameSubmit}
                            size="sm"
                            className="bg-purple-500 hover:bg-purple-600 text-white"
                          >
                            Apply
                          </Button>
                          <Button
                            onClick={() => {
                              setShowCustomTimeFrame(false);
                              setSelectedTimePeriod("24h");
                            }}
                            variant="outline"
                            size="sm"
                            className="border-slate-600 text-slate-300"
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Scope Selector */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Scope</label>
                  <Select value={selectedScope} onValueChange={setSelectedScope}>
                    <SelectTrigger className="w-full bg-slate-800/60 border-slate-600 text-slate-300">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-600">
                      {SCOPE_OPTIONS.map((scope) => (
                        <SelectItem key={scope.value} value={scope.value} className="text-slate-300">
                          <div className="flex items-center gap-2">
                            <scope.icon className="w-4 h-4" />
                            {scope.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Building Selector (for floors and rooms scope) */}
                {(selectedScope === "floors" || selectedScope === "rooms") && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Building</label>
                    <Select value={selectedBuilding} onValueChange={setSelectedBuilding}>
                      <SelectTrigger className="w-full bg-slate-800/60 border-slate-600 text-slate-300">
                        <SelectValue placeholder="Select Building" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-slate-600">
                        {BUILDINGS.map((building) => (
                          <SelectItem key={building.id} value={building.id} className="text-slate-300">
                            <div className="flex items-center gap-2">
                              <Building className="w-4 h-4" />
                              {building.name}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Floor Selector (for rooms scope) */}
                {selectedScope === "rooms" && selectedBuilding && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Floor</label>
                    <Select value={selectedFloor} onValueChange={setSelectedFloor}>
                      <SelectTrigger className="w-full bg-slate-800/60 border-slate-600 text-slate-300">
                        <SelectValue placeholder="Select Floor" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-slate-600">
                        {getAvailableFloors().map((floor) => (
                          <SelectItem key={floor.id} value={floor.id} className="text-slate-300">
                            <div className="flex items-center gap-2">
                              <Layers className="w-4 h-4" />
                              {floor.name}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Activity className="w-4 h-4 text-blue-400" />
                      Energy Consumption
                    </CardTitle>
                    <CardDescription className="text-slate-400 text-sm">
                      {selectedTimePeriod === "24h" ? "Last 24 hours" : 
                       selectedTimePeriod === "week" ? "Last week" :
                       selectedTimePeriod === "next7days" ? "Next 7 days" :
                       selectedTimePeriod === "month" ? "Past month" :
                       selectedTimePeriod === "year" ? "Past year" : 
                       selectedTimePeriod === "custom" ? "Custom range" : "Overall"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="text-2xl font-bold text-blue-400">
                      {energyData[energyData.length - 1]?.energy || 0} kWh
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/40 text-xs">
                        Saved: {energyData[energyData.length - 1]?.saved || 0} kWh
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Droplets className="w-4 h-4 text-cyan-400" />
                      Water Usage
                    </CardTitle>
                    <CardDescription className="text-slate-400 text-sm">
                      {selectedTimePeriod === "24h" ? "Last 24 hours" : 
                       selectedTimePeriod === "week" ? "Last week" :
                       selectedTimePeriod === "next7days" ? "Next 7 days" :
                       selectedTimePeriod === "month" ? "Past month" :
                       selectedTimePeriod === "year" ? "Past year" : 
                       selectedTimePeriod === "custom" ? "Custom range" : "Overall"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="text-2xl font-bold text-cyan-400">
                      {waterData[waterData.length - 1]?.water || 0} L
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/40 text-xs">
                        Saved: {waterData[waterData.length - 1]?.saved || 0} L
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <TreePine className="w-4 h-4 text-green-400" />
                      CO₂ Emissions
                    </CardTitle>
                    <CardDescription className="text-slate-400 text-sm">
                      {selectedTimePeriod === "24h" ? "Last 24 hours" : 
                       selectedTimePeriod === "week" ? "Last week" :
                       selectedTimePeriod === "next7days" ? "Next 7 days" :
                       selectedTimePeriod === "month" ? "Past month" :
                       selectedTimePeriod === "year" ? "Past year" : 
                       selectedTimePeriod === "custom" ? "Custom range" : "Overall"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="text-2xl font-bold text-green-400">
                      {co2Data[co2Data.length - 1]?.co2 || 0} kg
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/40 text-xs">
                        Saved: {co2Data[co2Data.length - 1]?.saved || 0} kg
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Charts Grid */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Energy Chart */}
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Activity className="w-4 h-4 text-blue-400" />
                      Energy Consumption Trend
                    </CardTitle>
                    <CardDescription className="text-sm">Actual vs Predicted energy usage over time</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={energyData} margin={{ top: 10, right: 10, left: 10, bottom: 40 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                          <XAxis 
                            dataKey="time" 
                            stroke="#9ca3af" 
                            fontSize={11}
                            tick={{ fontSize: 11 }}
                            angle={-45}
                            textAnchor="end"
                            height={60}
                          />
                          <YAxis 
                            stroke="#9ca3af" 
                            fontSize={11}
                            tick={{ fontSize: 11 }}
                          />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: '#1f2937', 
                              border: '1px solid #374151',
                              borderRadius: '8px',
                              fontSize: '12px'
                            }}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="energy" 
                            stroke={COLORS.energy} 
                            strokeWidth={2}
                            name="Actual (kWh)"
                            dot={{ r: 2 }}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="predicted" 
                            stroke={COLORS.predicted} 
                            strokeWidth={2}
                            strokeDasharray="5 5"
                            name="Predicted (kWh)"
                            dot={{ r: 2 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Water Chart */}
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Droplets className="w-4 h-4 text-cyan-400" />
                      Water Usage Trend
                    </CardTitle>
                    <CardDescription className="text-sm">Actual vs Predicted water consumption over time</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={waterData} margin={{ top: 10, right: 10, left: 10, bottom: 40 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                          <XAxis 
                            dataKey="time" 
                            stroke="#9ca3af" 
                            fontSize={11}
                            tick={{ fontSize: 11 }}
                            angle={-45}
                            textAnchor="end"
                            height={60}
                          />
                          <YAxis 
                            stroke="#9ca3af" 
                            fontSize={11}
                            tick={{ fontSize: 11 }}
                          />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: '#1f2937', 
                              border: '1px solid #374151',
                              borderRadius: '8px',
                              fontSize: '12px'
                            }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="water" 
                            stroke={COLORS.water} 
                            fill={COLORS.water}
                            fillOpacity={0.3}
                            strokeWidth={2}
                            name="Actual (L)"
                          />
                          <Area 
                            type="monotone" 
                            dataKey="predicted" 
                            stroke={COLORS.predicted} 
                            fill={COLORS.predicted}
                            fillOpacity={0.1}
                            strokeWidth={2}
                            strokeDasharray="5 5"
                            name="Predicted (L)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* CO2 Chart */}
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <TreePine className="w-4 h-4 text-green-400" />
                      CO₂ Emissions Trend
                    </CardTitle>
                    <CardDescription className="text-sm">Actual vs Predicted CO₂ emissions over time</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={co2Data} margin={{ top: 10, right: 10, left: 10, bottom: 40 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                          <XAxis 
                            dataKey="time" 
                            stroke="#9ca3af" 
                            fontSize={11}
                            tick={{ fontSize: 11 }}
                            angle={-45}
                            textAnchor="end"
                            height={60}
                          />
                          <YAxis 
                            stroke="#9ca3af" 
                            fontSize={11}
                            tick={{ fontSize: 11 }}
                          />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: '#1f2937', 
                              border: '1px solid #374151',
                              borderRadius: '8px',
                              fontSize: '12px'
                            }}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="co2" 
                            stroke={COLORS.co2} 
                            strokeWidth={2}
                            name="Actual (kg)"
                            dot={{ r: 2 }}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="predicted" 
                            stroke={COLORS.predicted} 
                            strokeWidth={2}
                            strokeDasharray="5 5"
                            name="Predicted (kg)"
                            dot={{ r: 2 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Scope-based Chart */}
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-purple-400" />
                      {selectedScope === "floors" ? "Floors Comparison" :
                       selectedScope === "rooms" ? "Rooms Comparison" : "Overall Comparison"}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {selectedScope === "floors" ? `Energy consumption by floors in ${BUILDINGS.find(b => b.id === selectedBuilding)?.name || 'Building'}` :
                       selectedScope === "rooms" ? `Energy consumption by rooms in ${BUILDINGS.find(b => b.id === selectedBuilding)?.name || 'Building'}` : "Energy consumption overview"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={currentData} margin={{ top: 10, right: 10, left: 10, bottom: 60 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                          <XAxis 
                            dataKey="name" 
                            stroke="#9ca3af" 
                            angle={-45}
                            textAnchor="end"
                            height={80}
                            interval={0}
                            tick={{ fontSize: 10 }}
                          />
                          <YAxis 
                            stroke="#9ca3af" 
                            fontSize={11}
                            tick={{ fontSize: 11 }}
                          />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: '#1f2937', 
                              border: '1px solid #374151',
                              borderRadius: '8px',
                              fontSize: '12px'
                            }}
                          />
                          <Bar dataKey="energy" fill={COLORS.energy} name="Energy (kWh)" />
                          <Bar dataKey="water" fill={COLORS.water} name="Water (L)" />
                          <Bar dataKey="co2" fill={COLORS.co2} name="CO₂ (kg)" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Additional Analytics */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Efficiency Metrics */}
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Gauge className="w-4 h-4 text-yellow-400" />
                      Efficiency Metrics
                    </CardTitle>
                    <CardDescription className="text-sm">Performance indicators and savings</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 text-sm">Energy Efficiency</span>
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/40">92%</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 text-sm">Water Efficiency</span>
                        <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/40">88%</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 text-sm">CO₂ Reduction</span>
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/40">15%</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 text-sm">Cost Savings</span>
                        <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/40">$2,450</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Occupancy Analytics */}
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Users className="w-4 h-4 text-cyan-400" />
                      Occupancy Analytics
                    </CardTitle>
                    <CardDescription className="text-sm">Space utilization and occupancy patterns</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={currentData.filter(item => item.occupancy && item.occupancy > 0)}
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            dataKey="occupancy"
                            nameKey="name"
                          >
                            {currentData.filter(item => item.occupancy && item.occupancy > 0).map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={Object.values(COLORS)[index % Object.values(COLORS).length]} />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: '#1f2937', 
                              border: '1px solid #374151',
                              borderRadius: '8px',
                              fontSize: '12px'
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}