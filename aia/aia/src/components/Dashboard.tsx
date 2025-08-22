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
  TrendingUp,
  TrendingDown,
  Zap,
  Droplet,
  Leaf,
  AlertCircle,
  X
} from "lucide-react";

function classNames(...c: (string | boolean | undefined)[]): string { 
  return c.filter(Boolean).join(" ") 
}

// Mock data for energy, water, and CO2
const ENERGY_DATA = {
  current: 1247,
  predicted: 1580,
  saved: 333,
  trend: "down",
  unit: "kWh"
};

const WATER_DATA = {
  current: 89,
  predicted: 120,
  saved: 31,
  trend: "down",
  unit: "L"
};

const CO2_DATA = {
  current: 456,
  predicted: 580,
  saved: 124,
  trend: "down",
  unit: "kg"
};

// Generate live 24-hour data based on current time
const generateLiveData = () => {
  const now = new Date();
  const currentHour = now.getHours();
  const dataPoints = 24;
  
  // Generate realistic data with current time awareness
  const energyActual = Array.from({ length: dataPoints }, (_, i) => {
    const hour = (currentHour - 23 + i + 24) % 24; // Last 24 hours
    const baseValue = 1200;
    const peakHour = 14; // 2 PM peak
    const nightHour = 2; // 2 AM low
    
    if (hour === peakHour) return baseValue + 300 + Math.random() * 100;
    if (hour === nightHour) return baseValue - 200 + Math.random() * 50;
    if (hour >= 6 && hour <= 18) return baseValue + 100 + Math.random() * 150;
    return baseValue - 100 + Math.random() * 100;
  });
  
  const energyPredicted = energyActual.map(val => val + 150 + Math.random() * 100);
  
  const waterActual = Array.from({ length: dataPoints }, (_, i) => {
    const hour = (currentHour - 23 + i + 24) % 24;
    const baseValue = 90;
    const peakHour = 8; // Morning usage
    
    if (hour === peakHour) return baseValue + 20 + Math.random() * 10;
    if (hour >= 6 && hour <= 22) return baseValue + 10 + Math.random() * 15;
    return baseValue - 10 + Math.random() * 10;
  });
  
  const waterPredicted = waterActual.map(val => val + 15 + Math.random() * 10);
  
  const co2Actual = Array.from({ length: dataPoints }, (_, i) => {
    const hour = (currentHour - 23 + i + 24) % 24;
    const baseValue = 460;
    const peakHour = 14; // Afternoon peak
    
    if (hour === peakHour) return baseValue + 40 + Math.random() * 20;
    if (hour >= 8 && hour <= 18) return baseValue + 20 + Math.random() * 30;
    return baseValue - 20 + Math.random() * 20;
  });
  
  const co2Predicted = co2Actual.map(val => val + 30 + Math.random() * 20);
  
  return {
    energyActual: energyActual.map(val => Math.round(val)),
    energyPredicted: energyPredicted.map(val => Math.round(val)),
    waterActual: waterActual.map(val => Math.round(val)),
    waterPredicted: waterPredicted.map(val => Math.round(val)),
    co2Actual: co2Actual.map(val => Math.round(val)),
    co2Predicted: co2Predicted.map(val => Math.round(val))
  };
};

// Get current live data
const LIVE_DATA = generateLiveData();

const NAV = [
  { label: "Overview", icon: BarChart3, active: true, path: "/dashboard" },
  { label: "Control Panel", icon: Settings, active: false, path: "/control-panel" },
  { label: "Analytics", icon: TrendingUp, active: false, path: "/analytics" },
  { label: "Security & Auth", icon: Shield, active: false, path: "/security" },
];

// Mock alerts data
const ALERTS = [
  {
    id: 1,
    type: "critical",
    title: "Server Room Temperature Critical",
    message: "Temperature exceeded 25°C threshold",
    time: "2 min ago",
    floor: "Ground Floor"
  },
  {
    id: 2,
    type: "warning",
    title: "High Energy Consumption",
    message: "Open Workspace using 40% more energy than usual",
    time: "15 min ago",
    floor: "Ground Floor"
  },
  {
    id: 3,
    type: "info",
    title: "Maintenance Scheduled",
    message: "HVAC system maintenance in 2 hours",
    time: "1 hour ago",
    floor: "All Floors"
  }
];

// Enhanced line chart component with full width and proper scaling
const LineChart = ({ 
  actualData, 
  predictedData, 
  actualColor, 
  predictedColor, 
  height = 120,
  unit = ""
}: { 
  actualData: number[], 
  predictedData: number[], 
  actualColor: string, 
  predictedColor: string, 
  height?: number,
  unit?: string
}) => {
  const [clickedPoint, setClickedPoint] = useState<{ x: number; y: number; value: number; time: string; type: string } | null>(null);
  const allData = [...actualData, ...predictedData];
  const max = Math.max(...allData);
  const min = Math.min(...allData);
  const range = max - min;
  
  // Use viewBox for proper scaling and responsiveness
  const viewBoxWidth = 800;
  const viewBoxHeight = height;
  const leftPadding = 60;
  const rightPadding = 20;
  const topPadding = 20;
  const bottomPadding = 30;
  
  const chartWidth = viewBoxWidth - leftPadding - rightPadding;
  const chartHeight = viewBoxHeight - topPadding - bottomPadding;
  
  // Generate points for actual data
  const actualPoints = actualData.map((value, index) => {
    const x = leftPadding + (index / (actualData.length - 1)) * chartWidth;
    const y = topPadding + (range === 0 ? chartHeight / 2 : ((max - value) / range) * chartHeight);
    return `${x},${y}`;
  }).join(' ');

  // Generate points for predicted data
  const predictedPoints = predictedData.map((value, index) => {
    const x = leftPadding + (index / (predictedData.length - 1)) * chartWidth;
    const y = topPadding + (range === 0 ? chartHeight / 2 : ((max - value) / range) * chartHeight);
    return `${x},${y}`;
  }).join(' ');

  // Generate Y-axis labels
  const yLabels = [max, Math.round(max - range * 0.25), Math.round(max - range * 0.5), Math.round(max - range * 0.75), min].map((value, index) => {
    const y = topPadding + (index * chartHeight / 4);
    return (
      <g key={index}>
        <text
          x={leftPadding - 15}
          y={y + 4}
          fontSize="11"
          fill="#94a3b8"
          textAnchor="end"
          dominantBaseline="middle"
          fontWeight="500"
        >
          {Math.round(value).toLocaleString()}
        </text>
        <text
          x={leftPadding - 15}
          y={y + 18}
          fontSize="9"
          fill="#64748b"
          textAnchor="end"
          dominantBaseline="middle"
        >
          {unit}
        </text>
      </g>
    );
  });

  // Generate time for any data point
  const getTimeForIndex = (index: number) => {
    const now = new Date();
    const currentHour = now.getHours();
    const hour = (currentHour - 23 + index + 24) % 24;
    return `${hour.toString().padStart(2, '0')}:00`;
  };

  // Generate dynamic X-axis labels for each 4 hours
  const generateTimeLabels = () => {
    const now = new Date();
    const currentHour = now.getHours();
    const dataPoints = actualData.length;
    
    const labels = [];
    for (let i = 0; i < dataPoints; i += 4) { // Show every 4 hours
      const hour = (currentHour - 23 + i + 24) % 24;
      const x = leftPadding + (i / (dataPoints - 1)) * chartWidth;
      
      labels.push({
        time: `${hour.toString().padStart(2, '0')}:00`,
        x: x
      });
    }
    
    return labels;
  };

  const timeLabels = generateTimeLabels().map((label, index) => (
    <text
      key={index}
      x={label.x}
      y={viewBoxHeight - 8}
      fontSize="11"
      fill="#94a3b8"
      textAnchor="middle"
      dominantBaseline="middle"
      fontWeight="500"
    >
      {label.time}
    </text>
  ));

  // Generate grid lines
  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
    const y = topPadding + (ratio * chartHeight);
    return (
      <line
        key={index}
        x1={leftPadding}
        y1={y}
        x2={leftPadding + chartWidth}
        y2={y}
        stroke="#475569"
        strokeWidth="1"
        opacity="0.3"
      />
    );
  });

  return (
    <div className="w-full">
      <svg 
        width="100%" 
        height={height} 
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        className="overflow-visible"
        preserveAspectRatio="none"
      >
                 {/* Grid lines */}
         {gridLines}
        
                 {/* Y-axis */}
         <line
           x1={leftPadding}
           y1={topPadding}
           x2={leftPadding}
           y2={viewBoxHeight - bottomPadding}
           stroke="#475569"
           strokeWidth="1.5"
         />
         
         {/* X-axis */}
         <line
           x1={leftPadding}
           y1={viewBoxHeight - bottomPadding}
           x2={leftPadding + chartWidth}
           y2={viewBoxHeight - bottomPadding}
           stroke="#475569"
           strokeWidth="1.5"
         />
        
        {/* Y-axis labels */}
        {yLabels}
        
        {/* X-axis labels */}
        {timeLabels}
        
                 {/* Predicted data line (behind actual) */}
         <polyline
           fill="none"
           stroke={predictedColor}
           strokeWidth="2.5"
           strokeDasharray="8,4"
           points={predictedPoints}
           vectorEffect="non-scaling-stroke"
           opacity="0.8"
         />
         
         {/* Actual data line */}
         <polyline
           fill="none"
           stroke={actualColor}
           strokeWidth="3"
           points={actualPoints}
           vectorEffect="non-scaling-stroke"
           strokeLinecap="round"
           strokeLinejoin="round"
         />
        
                 {/* Data points for actual line */}
         {actualData.map((value, index) => {
           const x = leftPadding + (index / (actualData.length - 1)) * chartWidth;
           const y = topPadding + (range === 0 ? chartHeight / 2 : ((max - value) / range) * chartHeight);
           return (
             <circle
               key={index}
               cx={x}
               cy={y}
               r="4"
               fill={actualColor}
               style={{ cursor: 'pointer' }}
               onClick={() => setClickedPoint({ x, y, value, time: getTimeForIndex(index), type: 'Actual' })}
             />
           );
         })}
         
         {/* Data points for predicted line */}
         {predictedData.map((value, index) => {
           const x = leftPadding + (index / (predictedData.length - 1)) * chartWidth;
           const y = topPadding + (range === 0 ? chartHeight / 2 : ((max - value) / range) * chartHeight);
           return (
             <circle
               key={index}
               cx={x}
               cy={y}
               r="4"
               fill={predictedColor}
               style={{ cursor: 'pointer' }}
               onClick={() => setClickedPoint({ x, y, value, time: getTimeForIndex(index), type: 'Predicted' })}
             />
           );
         })}
         
         {/* Click tooltip */}
         {clickedPoint && (
           <g>
             {/* Vertical line */}
             <line
               x1={clickedPoint.x}
               y1={topPadding}
               x2={clickedPoint.x}
               y2={viewBoxHeight - bottomPadding}
               stroke="#64748b"
               strokeWidth="1"
               strokeDasharray="3,3"
               opacity="0.5"
             />
             {/* Tooltip background */}
             <rect
               x={clickedPoint.x + 10}
               y={clickedPoint.y - 30}
               width="120"
               height="60"
               fill="#1e293b"
               stroke="#475569"
               strokeWidth="1"
               rx="4"
             />
             {/* Tooltip text */}
             <text
               x={clickedPoint.x + 15}
               y={clickedPoint.y - 15}
               fontSize="10"
               fill="#e2e8f0"
               fontWeight="bold"
             >
               {clickedPoint.time}
             </text>
             <text
               x={clickedPoint.x + 15}
               y={clickedPoint.y}
               fontSize="10"
               fill={clickedPoint.type === 'Actual' ? actualColor : predictedColor}
             >
               {clickedPoint.type}: {Math.round(clickedPoint.value)}{unit}
             </text>
             {/* Close button */}
             <circle
               cx={clickedPoint.x + 125}
               cy={clickedPoint.y - 25}
               r="8"
               fill="#ef4444"
               stroke="#dc2626"
               strokeWidth="1"
               style={{ cursor: 'pointer' }}
               onClick={(e) => {
                 e.stopPropagation();
                 setClickedPoint(null);
               }}
             />
             <text
               x={clickedPoint.x + 125}
               y={clickedPoint.y - 25}
               fontSize="8"
               fill="white"
               textAnchor="middle"
               dominantBaseline="middle"
               style={{ cursor: 'pointer' }}
               onClick={(e) => {
                 e.stopPropagation();
                 setClickedPoint(null);
               }}
             >
               ×
             </text>
           </g>
         )}
      </svg>
    </div>
  );
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isDark, setIsDark] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showCriticalAlert, setShowCriticalAlert] = useState(false);
  const [activeMenu, setActiveMenu] = useState("overview");
  const [liveData, setLiveData] = useState(generateLiveData());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Update live data every 5 minutes
  useEffect(() => {
    const dataTimer = setInterval(() => {
      setLiveData(generateLiveData());
    }, 5 * 60 * 1000); // 5 minutes
    return () => clearInterval(dataTimer);
  }, []);

  // Check for critical alerts - DISABLED automatic popup
  // useEffect(() => {
  //   const criticalAlerts = ALERTS.filter(alert => alert.type === "critical");
  //   if (criticalAlerts.length > 0) {
  //     setShowCriticalAlert(true);
  //   }
  // }, []);

  const handleNavigateToControlPanel = () => {
    navigate('/control-panel');
  };

  const handleNavigateToAnalytics = () => {
    navigate('/analytics');
  };

  const handleNavigateToSecurity = () => {
    navigate('/security');
  };

  const hasNotifications = ALERTS.length > 0;
  const criticalAlertsCount = ALERTS.filter(alert => alert.type === "critical").length;

  return (
    <div className={classNames(isDark ? "dark" : "", "min-h-screen bg-slate-900 text-white")}>
      <div className="relative min-h-screen">
        {/* Ambient glow effects */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

        {/* Critical Alert Overlay */}
        {showCriticalAlert && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center">
            <div className="bg-red-900/95 border border-red-500/50 rounded-xl p-6 max-w-md mx-4">
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle className="w-6 h-6 text-red-400" />
                <h3 className="text-xl font-bold text-red-100">Critical Alert!</h3>
              </div>
              <p className="text-red-200 mb-4">
                Server Room temperature has exceeded critical threshold. Immediate action required.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowCriticalAlert(false)}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white font-medium transition-colors"
                >
                  Acknowledge
                </button>
                <button
                  onClick={() => setShowCriticalAlert(false)}
                  className="px-4 py-2 bg-slate-600 hover:bg-slate-700 rounded-lg text-white font-medium transition-colors"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}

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
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-cyan-400" />
                <h1 className="font-semibold tracking-tight">Dashboard</h1>
              </div>
              <span className="ml-2 text-xs text-slate-400 hidden sm:inline">Building Overview</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-sm text-slate-400 hidden md:block">
                {currentTime.toLocaleString()}
              </div>
              
              {/* Notification Bell */}
              <div className="relative">
                <button 
                  onClick={() => {
                    if (criticalAlertsCount > 0) {
                      setShowCriticalAlert(true);
                    }
                  }}
                  className="h-9 w-9 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center hover:border-cyan-500 transition-colors relative"
                >
                  <Bell className="w-5 h-5" />
                  {hasNotifications && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                  )}
                </button>
                {criticalAlertsCount > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-xs font-bold flex items-center justify-center animate-pulse">
                    {criticalAlertsCount}
                  </div>
                )}
              </div>
              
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
                            if (item.label === "Control Panel") handleNavigateToControlPanel();
                            else if (item.label === "Analytics") handleNavigateToAnalytics();
                            else if (item.label === "Security & Auth") handleNavigateToSecurity();
                            else setActiveMenu(item.label.toLowerCase().replace(" & ", "-"));
                          }}
                          className={classNames(
                            "w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors group",
                            activeMenu === item.label.toLowerCase().replace(" & ", "-")
                              ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30" 
                              : "hover:bg-slate-700 text-slate-400 hover:text-white"
                          )}
                        >
                          <IconComponent className="w-4 h-4 flex-shrink-0" />
                          <span className="flex-1 text-left">{item.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </div>

              {/* Active Alerts */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    ACTIVE ALERTS
                  </h3>
                  <div className="space-y-2">
                    {ALERTS.slice(0, 3).map((alert) => (
                      <div
                        key={alert.id}
                        onClick={() => {
                          if (alert.type === "critical") {
                            setShowCriticalAlert(true);
                          }
                        }}
                        className={`p-2 rounded-lg text-xs border cursor-pointer transition-colors ${
                          alert.type === "critical" 
                            ? "bg-red-500/20 border-red-500/30 text-red-300 hover:bg-red-500/30"
                            : alert.type === "warning"
                            ? "bg-amber-500/20 border-amber-500/30 text-amber-300"
                            : "bg-blue-500/20 border-blue-500/30 text-blue-300"
                        }`}
                      >
                        <div className="font-medium">{alert.title}</div>
                        <div className="text-xs opacity-80">{alert.time}</div>
                      </div>
                    ))}
                  </div>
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
                  <h2 className="text-2xl font-bold tracking-tight">Building Overview</h2>
                  <p className="text-slate-400">Monitor energy, water, and CO2 consumption across all floors</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-sm text-slate-400">
                    {ALERTS.length} active alerts
                  </div>
                  <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                </div>
              </div>

                             {/* Quick Stats */}
               <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                 <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                   <div className="flex items-center gap-3">
                     <div className="p-2 rounded-lg bg-cyan-500/20">
                       <Building className="w-5 h-5 text-cyan-400" />
                     </div>
                     <div>
                       <p className="text-sm text-slate-400">Total Floors</p>
                       <p className="text-xl font-semibold">3</p>
                     </div>
                   </div>
                 </div>
                 
                 <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                   <div className="flex items-center gap-3">
                     <div className="p-2 rounded-lg bg-amber-500/20">
                       <User className="w-5 h-5 text-amber-400" />
                     </div>
                     <div>
                       <p className="text-sm text-slate-400">Total Rooms</p>
                       <p className="text-xl font-semibold">14</p>
                     </div>
                   </div>
                 </div>
                 
                 <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                   <div className="flex items-center gap-3">
                     <div className="p-2 rounded-lg bg-green-500/20">
                       <Activity className="w-5 h-5 text-green-400" />
                     </div>
                     <div>
                       <p className="text-sm text-slate-400">Efficiency</p>
                       <p className="text-xl font-semibold">87%</p>
                     </div>
                   </div>
                 </div>
                 
                 <div 
                   onClick={() => {
                     if (criticalAlertsCount > 0) {
                       setShowCriticalAlert(true);
                     }
                   }}
                   className={`bg-slate-800/50 border border-slate-700 rounded-xl p-4 cursor-pointer transition-colors ${
                     criticalAlertsCount > 0 ? "hover:bg-red-500/10 hover:border-red-500/30" : ""
                   }`}
                 >
                   <div className="flex items-center gap-3">
                     <div className="p-2 rounded-lg bg-red-500/20">
                       <AlertTriangle className="w-5 h-5 text-red-400" />
                     </div>
                     <div>
                       <p className="text-sm text-slate-400">Critical Alerts</p>
                       <p className="text-xl font-semibold">{criticalAlertsCount}</p>
                     </div>
                   </div>
                 </div>
               </div>

               {/* Resource Cards */}
               <div className="space-y-6">
                 {/* Energy Card */}
                 <div 
                   onClick={handleNavigateToAnalytics}
                   className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 shadow-xl cursor-pointer hover:bg-slate-800/70 hover:border-cyan-500/30 transition-all duration-300"
                 >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="p-4 rounded-xl bg-amber-500/20">
                        <Zap className="w-8 h-8 text-amber-400" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold">Energy Consumption</h3>
                        <p className="text-lg text-slate-400">Current vs Predicted Usage</p>
                      </div>
                    </div>
                    <div className={`p-3 rounded-xl ${ENERGY_DATA.trend === "down" ? "bg-green-500/20" : "bg-red-500/20"}`}>
                      {ENERGY_DATA.trend === "down" ? (
                        <TrendingDown className="w-6 h-6 text-green-400" />
                      ) : (
                        <TrendingUp className="w-6 h-6 text-red-400" />
                      )}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-8 mb-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-amber-400">{ENERGY_DATA.current}</div>
                      <div className="text-lg text-slate-400">Current (kWh)</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-slate-400">{ENERGY_DATA.predicted}</div>
                      <div className="text-lg text-slate-400">Predicted (kWh)</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-green-400">+{ENERGY_DATA.saved}</div>
                      <div className="text-lg text-slate-400">Saved (kWh)</div>
                    </div>
                  </div>
                  
                  <div className="mb-4 w-full h-48 bg-slate-900/50 rounded-lg p-4">
                    <LineChart 
                      actualData={liveData.energyActual} 
                      predictedData={liveData.energyPredicted}
                      actualColor="#f59e0b" 
                      predictedColor="#64748b"
                      height={180}
                      unit=""
                    />
                  </div>
                  
                  <div className="text-center text-lg text-slate-400">
                    Energy usage trend (24 hours - Today)
                  </div>
                </div>

                                 {/* Water Card */}
                 <div 
                   onClick={handleNavigateToAnalytics}
                   className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 shadow-xl cursor-pointer hover:bg-slate-800/70 hover:border-cyan-500/30 transition-all duration-300"
                 >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="p-4 rounded-xl bg-blue-500/20">
                        <Droplet className="w-8 h-8 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold">Water Usage</h3>
                        <p className="text-lg text-slate-400">Current vs Predicted Usage</p>
                      </div>
                    </div>
                    <div className={`p-3 rounded-xl ${WATER_DATA.trend === "down" ? "bg-green-500/20" : "bg-red-500/20"}`}>
                      {WATER_DATA.trend === "down" ? (
                        <TrendingDown className="w-6 h-6 text-green-400" />
                      ) : (
                        <TrendingUp className="w-6 h-6 text-red-400" />
                      )}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-8 mb-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-blue-400">{WATER_DATA.current}</div>
                      <div className="text-lg text-slate-400">Current (L)</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-slate-400">{WATER_DATA.predicted}</div>
                      <div className="text-lg text-slate-400">Predicted (L)</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-green-400">+{WATER_DATA.saved}</div>
                      <div className="text-lg text-slate-400">Saved (L)</div>
                    </div>
                  </div>
                  
                  <div className="mb-4 w-full h-48 bg-slate-900/50 rounded-lg p-4">
                    <LineChart 
                      actualData={liveData.waterActual} 
                      predictedData={liveData.waterPredicted}
                      actualColor="#3b82f6" 
                      predictedColor="#64748b"
                      height={180}
                      unit=""
                    />
                  </div>
                  
                  <div className="text-center text-lg text-slate-400">
                    Water usage trend (24 hours - Today)
                  </div>
                </div>

                                 {/* CO2 Card */}
                 <div 
                   onClick={handleNavigateToAnalytics}
                   className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 shadow-xl cursor-pointer hover:bg-slate-800/70 hover:border-cyan-500/30 transition-all duration-300"
                 >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="p-4 rounded-xl bg-green-500/20">
                        <Leaf className="w-8 h-8 text-green-400" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold">CO2 Emissions</h3>
                        <p className="text-lg text-slate-400">Current vs Predicted Emissions</p>
                      </div>
                    </div>
                    <div className={`p-3 rounded-xl ${CO2_DATA.trend === "down" ? "bg-green-500/20" : "bg-red-500/20"}`}>
                      {CO2_DATA.trend === "down" ? (
                        <TrendingDown className="w-6 h-6 text-green-400" />
                      ) : (
                        <TrendingUp className="w-6 h-6 text-red-400" />
                      )}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-8 mb-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-green-400">{CO2_DATA.current}</div>
                      <div className="text-lg text-slate-400">Current (kg)</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-slate-400">{CO2_DATA.predicted}</div>
                      <div className="text-lg text-slate-400">Predicted (kg)</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-green-400">+{CO2_DATA.saved}</div>
                      <div className="text-lg text-slate-400">Saved (kg)</div>
                    </div>
                  </div>
                  
                  <div className="mb-4 w-full h-48 bg-slate-900/50 rounded-lg p-4">
                    <LineChart 
                      actualData={liveData.co2Actual} 
                      predictedData={liveData.co2Predicted}
                      actualColor="#10b981" 
                      predictedColor="#64748b"
                      height={180}
                      unit=""
                    />
                  </div>
                  
                  <div className="text-center text-lg text-slate-400">
                    CO2 emissions trend (24 hours - Today)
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