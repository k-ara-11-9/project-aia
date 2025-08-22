import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
	Home,
	BarChart3,
	Building,
	User,
	Settings,
	LogOut,
	Sun,
	Moon,
	Thermometer,
	Wind,
	Gauge,
	Power,
	PowerOff,
	AlertTriangle,
	Monitor,
	Video,
	Bell
} from "lucide-react";
import { Switch } from "@/components/ui/switch";

function classNames(...c: (string | boolean | undefined)[]): string {
	return c.filter(Boolean).join(" ")
}

const NAV = [
  { label: "Overview", icon: Home, active: false, path: "/dashboard" },
  { label: "Control Panel", icon: Settings, active: false, path: "/control-panel" },
  { label: "Analytics", icon: BarChart3, active: false, path: "/analytics" },
  { label: "Security & Auth", icon: Building, active: false, path: "/security" },
];

const FLOORS = [
  { id: "floor-1", name: "Ground Floor", rooms: 8, active: true },
  { id: "floor-2", name: "First Floor", rooms: 3, active: false },
  { id: "floor-3", name: "Second Floor", rooms: 3, active: false }
];

type Zone = {
	id: string;
	name: string;
	row: number; // 0 or 1
	col: number; // 0..2
	occupancy: { current: number; capacity: number };
	isOn: boolean;
};

type DeviceType = "light" | "fan" | "ac" | "projector";

type Device = {
	id: string;
	name: string;
	type: DeviceType;
	on: boolean;
	position: { row: number; col: number; x: number; y: number };
};

const initialZones: Zone[] = [
	{ id: "z1", name: "Zone A", row: 0, col: 0, occupancy: { current: 6, capacity: 12 }, isOn: true },
	{ id: "z2", name: "Zone B", row: 0, col: 1, occupancy: { current: 4, capacity: 12 }, isOn: true },
	{ id: "z3", name: "Zone C", row: 0, col: 2, occupancy: { current: 2, capacity: 12 }, isOn: true },
	{ id: "z4", name: "Zone D", row: 1, col: 0, occupancy: { current: 5, capacity: 12 }, isOn: true },
	{ id: "z5", name: "Zone E", row: 1, col: 1, occupancy: { current: 3, capacity: 12 }, isOn: false },
	{ id: "z6", name: "Zone F", row: 1, col: 2, occupancy: { current: 4, capacity: 12 }, isOn: true },
];

const ROOM_ALERTS = [
	{ id: 1, type: "warning", title: "High noise levels", time: "4 min ago" },
	{ id: 2, type: "info", title: "Filter maintenance due tomorrow", time: "1 hr ago" },
	{ id: 3, type: "critical", title: "Projector overheating detected", time: "Just now" },
];

// Ground floor rooms available for quick navigation (no new pages created)
const GROUND_FLOOR_ROOMS = [
	{ id: "room-103", name: "Classroom" },
	{ id: "room-101", name: "Conference Room A" },
	{ id: "room-102", name: "Server Room" },
	{ id: "corridor-main", name: "Main Corridor" },
	{ id: "room-104", name: "Kitchen & Break Area" },
	{ id: "room-105", name: "Stairs" },
	{ id: "room-106", name: "Conference Room B" },
	{ id: "entrance-main", name: "Main Entrance" },
];

export default function GroundClassroom() {
	const navigate = useNavigate();
	const [currentTime, setCurrentTime] = useState(new Date());
	const [isDark, setIsDark] = useState(true);
	const [showProfileMenu, setShowProfileMenu] = useState(false);
	const [selectedRoomId, setSelectedRoomId] = useState<string>("room-103");
	const [selectedFloor, setSelectedFloor] = useState(FLOORS[0]);
	const [zones, setZones] = useState<Zone[]>(initialZones);
	const [hoveredZoneId, setHoveredZoneId] = useState<string | null>(null);
	const [isRoomOn, setIsRoomOn] = useState(true);
	const [projectionOn, setProjectionOn] = useState(false);
	
	// Store previous state for room restoration
	const [previousZoneStates, setPreviousZoneStates] = useState<Zone[]>(initialZones);
	const [previousDeviceStates, setPreviousDeviceStates] = useState<Device[]>([
		// 7 lights
		{ id: "light-1", name: "Light 1", type: "light", on: true, 	position: { row: 0, col: 0, x: 0.20, y: 0.20 } },
		{ id: "light-2", name: "Light 2", type: "light", on: true, 	position: { row: 0, col: 0, x: 0.80, y: 0.80 } },
		{ id: "light-3", name: "Light 3", type: "light", on: true, 	position: { row: 0, col: 1, x: 0.20, y: 0.20 } },
		{ id: "light-4", name: "Light 4", type: "light", on: false, position: { row: 0, col: 1, x: 0.80, y: 0.80 } },
		{ id: "light-5", name: "Light 5", type: "light", on: true, 	position: { row: 0, col: 2, x: 0.50, y: 0.50 } },
		{ id: "light-6", name: "Light 6", type: "light", on: false, position: { row: 1, col: 0, x: 0.20, y: 0.20 } },
		{ id: "light-7", name: "Light 7", type: "light", on: true, 	position: { row: 1, col: 2, x: 0.50, y: 0.50 } },
		// Added to satisfy mapping: extra lights in Zone E and Zone D
		{ id: "light-8", name: "Light 8", type: "light", on: true,  position: { row: 1, col: 1, x: 0.20, y: 0.20 } },
		{ id: "light-9", name: "Light 9", type: "light", on: true,  position: { row: 1, col: 1, x: 0.80, y: 0.80 } },
		{ id: "light-10", name: "Light 10", type: "light", on: true, position: { row: 1, col: 0, x: 0.80, y: 0.80 } },

		// 4 fans
		{ id: "fan-1", name: "Fan 1", type: "fan", on: true, 	position: { row: 0, col: 0, x: 0.50, y: 0.50 } },
		{ id: "fan-2", name: "Fan 2", type: "fan", on: false, position: { row: 0, col: 1, x: 0.50, y: 0.50 } },
		{ id: "fan-3", name: "Fan 3", type: "fan", on: true, 	position: { row: 1, col: 0, x: 0.50, y: 0.50 } },
		{ id: "fan-4", name: "Fan 4", type: "fan", on: true, 	position: { row: 0, col: 2, x: 0.50, y: 0.50 } },
		// Added extra fan for Zone E
		{ id: "fan-5", name: "Fan 5", type: "fan", on: true,  position: { row: 1, col: 1, x: 0.50, y: 0.50 } },

		// 1 AC
		{ id: "ac-1", name: "AC", type: "ac", on: true, position: { row: 1, col: 1, x: 0.85, y: 0.20 } },

		// 1 projector
		{ id: "proj-1", name: "Projector", type: "projector", on: false, position: { row: 0, col: 2, x: 0.90, y: 0.90 } },
	]);

	const selectedRoomName = useMemo(() => (GROUND_FLOOR_ROOMS.find(r => r.id === selectedRoomId)?.name) || "Classroom", [selectedRoomId]);
	const isInteractiveRoom = selectedRoomId === "room-103";

	// Devices on the right
	const [devices, setDevices] = useState<Device[]>([
		// 7 lights
		{ id: "light-1", name: "Light 1", type: "light", on: true, 	position: { row: 0, col: 0, x: 0.20, y: 0.20 } },
		{ id: "light-2", name: "Light 2", type: "light", on: true, 	position: { row: 0, col: 0, x: 0.80, y: 0.80 } },
		{ id: "light-3", name: "Light 3", type: "light", on: true, 	position: { row: 0, col: 1, x: 0.20, y: 0.20 } },
		{ id: "light-4", name: "Light 4", type: "light", on: false, position: { row: 0, col: 1, x: 0.80, y: 0.80 } },
		{ id: "light-5", name: "Light 5", type: "light", on: true, 	position: { row: 0, col: 2, x: 0.50, y: 0.50 } },
		{ id: "light-6", name: "Light 6", type: "light", on: false, position: { row: 1, col: 0, x: 0.20, y: 0.20 } },
		{ id: "light-7", name: "Light 7", type: "light", on: true, 	position: { row: 1, col: 2, x: 0.50, y: 0.50 } },
		// Added to satisfy mapping: extra lights in Zone E and Zone D
		{ id: "light-8", name: "Light 8", type: "light", on: true,  position: { row: 1, col: 1, x: 0.20, y: 0.20 } },
		{ id: "light-9", name: "Light 9", type: "light", on: true,  position: { row: 1, col: 1, x: 0.80, y: 0.80 } },
		{ id: "light-10", name: "Light 10", type: "light", on: true, position: { row: 1, col: 0, x: 0.80, y: 0.80 } },

		// 4 fans
		{ id: "fan-1", name: "Fan 1", type: "fan", on: true, 	position: { row: 0, col: 0, x: 0.50, y: 0.50 } },
		{ id: "fan-2", name: "Fan 2", type: "fan", on: false, position: { row: 0, col: 1, x: 0.50, y: 0.50 } },
		{ id: "fan-3", name: "Fan 3", type: "fan", on: true, 	position: { row: 1, col: 0, x: 0.50, y: 0.50 } },
		{ id: "fan-4", name: "Fan 4", type: "fan", on: true, 	position: { row: 0, col: 2, x: 0.50, y: 0.50 } },
		// Added extra fan for Zone E
		{ id: "fan-5", name: "Fan 5", type: "fan", on: true,  position: { row: 1, col: 1, x: 0.50, y: 0.50 } },

		// 1 AC
		{ id: "ac-1", name: "AC", type: "ac", on: true, position: { row: 1, col: 1, x: 0.85, y: 0.20 } },

		// 1 projector
		{ id: "proj-1", name: "Projector", type: "projector", on: false, position: { row: 0, col: 2, x: 0.90, y: 0.90 } },
	]);

	// Recently toggled device for highlight pulse
	const [activeDeviceId, setActiveDeviceId] = useState<string | null>(null);

	useEffect(() => {
		const t = setInterval(() => setCurrentTime(new Date()), 1000);
		return () => clearInterval(t);
	}, []);

	const roomTemperature = 22;
	const roomAQI = 38; // good
	const roomHumidity = 45;

	const totalOccupancy = useMemo(() => zones.reduce((s, z) => s + z.occupancy.current, 0), [zones]);
	const totalCapacity = useMemo(() => zones.reduce((s, z) => s + z.occupancy.capacity, 0), [zones]);

	const toggleZone = (zoneId: string, newState: boolean) => {
		setZones(prev => prev.map(z => z.id === zoneId ? { ...z, isOn: newState } : z));
		// Linkage: when a zone is turned off, switch off devices in that zone
		if (!newState) {
			setDevices(prev => prev.map(d => {
				const zone = zones.find(z => z.id === zoneId);
				if (!zone) return d;
				const isInZone = d.position.row === zone.row && d.position.col === zone.col;
				return isInZone ? { ...d, on: false } : d;
			}));
		}
	};

	const toggleDevice = (deviceId: string, newState: boolean) => {
		setDevices(prev => prev.map(d => d.id === deviceId ? { ...d, on: newState } : d));
		setActiveDeviceId(deviceId);
		window.setTimeout(() => setActiveDeviceId(cur => (cur === deviceId ? null : cur)), 1200);
	};

	const gridCellStyle = (row: number, col: number) => {
		return {
			left: `${(col / 3) * 100}%`,
			top: `${(row / 2) * 100}%`,
			width: `${(1 / 3) * 100}%`,
			height: `${(1 / 2) * 100}%`,
		} as React.CSSProperties;
	};

	const devicePositionStyle = (d: Device) => {
		return {
			left: `${((d.position.col + d.position.x) / 3) * 100}%`,
			top: `${((d.position.row + d.position.y) / 2) * 100}%`,
		} as React.CSSProperties;
	};

	// Aggregated group states reflect if any device of that type is off
	const allLightsOn = useMemo(() => devices.filter(d => d.type === "light").every(d => d.on), [devices]);
	const allFansOn = useMemo(() => devices.filter(d => d.type === "fan").every(d => d.on), [devices]);
	const allAcOn = useMemo(() => devices.filter(d => d.type === "ac").every(d => d.on), [devices]);
	const allProjectorOn = useMemo(() => devices.filter(d => d.type === "projector").every(d => d.on), [devices]);

	const getZoneForDevice = (d: Device): Zone | undefined => {
		return zones.find(z => z.row === d.position.row && z.col === d.position.col);
	};

	const isDeviceZoneOn = (d: Device): boolean => {
		const z = getZoneForDevice(d);
		return z ? z.isOn : true;
	};

	const setAllByType = (type: DeviceType, on: boolean) => {
		setDevices(prev => prev.map(d => {
			if (d.type !== type) return d;
			// Respect zone linkage: cannot turn on devices if their zone is off
			if (on && !isDeviceZoneOn(d)) return d;
			return { ...d, on };
		}));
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

	const handleNavigateToAdminBlock = () => {
		navigate('/admin-block');
	};

	return (
		<div className={classNames(isDark ? "dark" : "", "min-h-screen bg-slate-900 text-white")}> 
			<div className="relative min-h-screen">
				{/* Ambient glow */}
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
								<h1 className="font-semibold tracking-tight">{selectedFloor.name} — {selectedRoomName}</h1>
							</div>
							<span className="ml-2 text-xs text-slate-400 hidden sm:inline">Room Management</span>
						</div>

						<div className="flex items-center gap-4">
							<div className="text-sm text-slate-400 hidden md:block">{currentTime.toLocaleString()}</div>
							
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
					{/* LEFT SIDEBAR - Navigation */}
					<aside className="col-span-12 lg:col-span-2">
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
							<div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
								<div className="mb-4">
									<h3 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
										<Building className="w-4 h-4" />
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
										onClick={handleNavigateToAdminBlock}
										className="w-full px-3 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 rounded-lg text-cyan-400 text-sm flex items-center justify-center gap-2 transition-colors"
									>
										<Building className="w-4 h-4" />
										Go to Admin Block
									</button>
								</div>
							</div>

							{/* Room Alerts */}
							<div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
								<div className="mb-4">
									<h3 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
										<AlertTriangle className="w-4 h-4" />
										ROOM ALERTS
									</h3>
									<div className="space-y-2">
										{ROOM_ALERTS.slice(0, 3).map((alert) => (
											<div
												key={alert.id}
												className={`p-2 rounded-lg text-xs border ${
													alert.type === "critical" 
														? "bg-red-500/20 border-red-500/30 text-red-300"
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
					<main className="col-span-12 lg:col-span-7 space-y-6">
						{/* Header row */}
						<div className="flex items-center justify-between">
							<div>
								<h2 className="text-2xl font-bold tracking-tight">{selectedRoomName} — {selectedFloor.name}</h2>
								<p className="text-slate-400">{isInteractiveRoom ? "Zone controls, environment, and devices" : "Preview only — controls disabled for this room"}</p>
							</div>
							<div className="flex items-center gap-2">
								<button
									onClick={() => {
										const newProjectionState = !projectionOn;
										setProjectionOn(newProjectionState);
										// Wire projection toggle to projector device
										toggleDevice('proj-1', newProjectionState);
									}}
									className={classNames(
										"px-3 py-2 rounded-lg border text-sm transition-colors",
										projectionOn ? "bg-purple-500/20 border-purple-500/40 text-purple-300" : "bg-slate-800/60 border-slate-600 text-slate-300 hover:bg-slate-700"
									)}
								>
									<Monitor className="w-4 h-4" />
									<span className="ml-2">{projectionOn ? "Disable Projection" : "Enable Projection"}</span>
								</button>
								<button
									onClick={() => {
										const newRoomState = !isRoomOn;
										setIsRoomOn(newRoomState);
										
										if (!newRoomState) {
											// Store current state before shutdown
											setPreviousZoneStates([...zones]);
											setPreviousDeviceStates([...devices]);
											// Turn off all zones and devices when room is shut down
											setZones(prevZones => prevZones.map(zone => ({ ...zone, isOn: false })));
											setDevices(prevDevices => prevDevices.map(device => ({ ...device, on: false })));
										} else {
											// Restore previous state when turning room back on
											setZones(previousZoneStates);
											setDevices(previousDeviceStates);
										}
									}}
									className={classNames(
										"px-3 py-2 rounded-lg border text-sm transition-colors",
										isRoomOn ? "bg-red-500/20 border-red-500/40 text-red-300" : "bg-green-500/20 border-green-500/40 text-green-300"
									)}
								>
									{isRoomOn ? <PowerOff className="w-4 h-4" /> : <Power className="w-4 h-4" />}
									<span className="ml-2">{isRoomOn ? "Shutdown Room" : "Restore Room"}</span>
								</button>
							</div>
						</div>

						{/* Environment stats */}
						<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
							<div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
								<div className="flex items-center gap-3">
									<div className="p-2 rounded-lg bg-cyan-500/20"><Thermometer className="w-5 h-5 text-cyan-400" /></div>
									<div>
										<p className="text-sm text-slate-400">Temperature</p>
										<p className="text-xl font-semibold">{roomTemperature}°C</p>
										<p className="text-xs text-slate-500">Optimal: 20-24°C</p>
									</div>
								</div>
							</div>
							<div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
								<div className="flex items-center gap-3">
									<div className="p-2 rounded-lg bg-green-500/20"><Wind className="w-5 h-5 text-green-400" /></div>
									<div>
										<p className="text-sm text-slate-400">Air Quality</p>
										<p className="text-xl font-semibold">{roomAQI}</p>
										<p className="text-xs text-green-400">Good</p>
									</div>
								</div>
							</div>
							<div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
								<div className="flex items-center gap-3">
									<div className="p-2 rounded-lg bg-blue-500/20"><Gauge className="w-5 h-5 text-blue-400" /></div>
									<div>
										<p className="text-sm text-slate-400">Humidity</p>
										<p className="text-xl font-semibold">{roomHumidity}%</p>
										<p className="text-xs text-slate-500">Optimal: 40-60%</p>
									</div>
								</div>
							</div>
							<div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
								<div className="flex items-center gap-3">
									<div className="p-2 rounded-lg bg-purple-500/20"><Gauge className="w-5 h-5 text-purple-400" /></div>
									<div>
										<p className="text-sm text-slate-400">Energy Usage</p>
										<p className="text-xl font-semibold">{devices.filter(d => d.on).length * 45}W</p>
										<p className="text-xs text-slate-500">Active devices</p>
									</div>
								</div>
							</div>
						</div>

						{/* Room map with 6 zones */}
						<div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 shadow-xl">
							<div className="flex items-center justify-between mb-4">
								<div>
									<h3 className="text-lg font-semibold">Room Map — 6 Zones</h3>
									<p className="text-sm text-slate-400">Interactive zone control and device management</p>
								</div>
								<div className="flex items-center gap-4">
									<div className="text-sm text-slate-400">Occupancy: {totalOccupancy}/{totalCapacity}</div>
									<div className="flex items-center gap-2">
										<div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
										<span className="text-xs text-slate-400">Live</span>
									</div>
								</div>
							</div>
							<div className="relative overflow-hidden rounded-xl border border-slate-600 bg-slate-900">
								<div className="aspect-video w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative">
									{/* Grid lines for better visual reference */}
									<div className="absolute inset-0 opacity-20">
										<div className="absolute top-1/2 left-0 right-0 h-px bg-cyan-500/30"></div>
										<div className="absolute left-1/3 top-0 bottom-0 w-px bg-cyan-500/30"></div>
										<div className="absolute right-1/3 top-0 bottom-0 w-px bg-cyan-500/30"></div>
									</div>
								</div>
								{/* Zones overlay */}
								<div className="absolute inset-0">
									{zones.map((z) => (
										<div
											key={z.id}
											className={classNames(
												"absolute border border-slate-600/60 hover:border-cyan-500 group cursor-pointer",
												z.isOn ? "bg-cyan-500/5" : "bg-slate-700/40"
											)}
											style={gridCellStyle(z.row, z.col)}
											onMouseEnter={() => setHoveredZoneId(z.id)}
											onMouseLeave={() => setHoveredZoneId(cur => cur === z.id ? null : cur)}
										>
											{/* label */}
											<div className="absolute top-2 left-2 text-xs text-slate-300 bg-black/40 px-2 py-0.5 rounded-md border border-white/10">
												{z.name}
											</div>
											{/* hover card */}
											{hoveredZoneId === z.id && (
												<div className="absolute z-30 top-2 right-2 bg-slate-800/95 backdrop-blur border border-cyan-500/30 rounded-lg p-4 min-w-56 shadow-xl shadow-cyan-500/20">
													<div className="flex items-center justify-between mb-3">
														<div>
															<div className="text-sm font-semibold text-white">{z.name}</div>
															<div className="text-xs text-slate-400">Zone Control Panel</div>
														</div>
														<div className={`w-3 h-3 rounded-full ${z.isOn ? 'bg-cyan-400 animate-pulse' : 'bg-slate-500'}`}></div>
													</div>
													
													<div className="space-y-3">
														<div className="flex items-center justify-between">
															<span className="text-xs text-slate-400">Occupancy</span>
															<span className="text-sm font-medium text-white">{z.occupancy.current}/{z.occupancy.capacity}</span>
														</div>
														
														<div className="flex items-center justify-between">
															<span className="text-xs text-slate-400">Zone Power</span>
															<Switch checked={z.isOn} onCheckedChange={(v) => toggleZone(z.id, Boolean(v))} />
														</div>
														
														<div className="pt-2 border-t border-slate-600">
															<div className="text-xs text-slate-400 mb-1">Active Devices</div>
															<div className="flex gap-1">
																{devices.filter(d => d.position.row === z.row && d.position.col === z.col && d.on).map(device => (
																	<div key={device.id} className="w-6 h-6 rounded bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
																		{device.type === "light" && <Sun className="w-3 h-3 text-amber-300" />}
																		{device.type === "fan" && <Wind className="w-3 h-3 text-cyan-300" />}
																		{device.type === "ac" && <Thermometer className="w-3 h-3 text-blue-300" />}
																		{device.type === "projector" && <Video className="w-3 h-3 text-purple-300" />}
																	</div>
																))}
															</div>
														</div>
													</div>
												</div>
											)}
										</div>
									))}
								</div>
								{/* Devices overlay */}
								<div className="absolute inset-0 z-20 pointer-events-none">
									{devices.map(d => (
										<button
											key={d.id}
											title={`${d.name}`}
											className={classNames(
												"absolute -translate-x-1/2 -translate-y-1/2 rounded-full border backdrop-blur px-1.5 py-1.5 pointer-events-auto",
												d.on ? "border-white/30 bg-white/10" : "border-slate-600/60 bg-slate-900/60",
												!d.on && !isDeviceZoneOn(d) ? "opacity-50 cursor-not-allowed" : "",
												!isInteractiveRoom ? "opacity-60 cursor-not-allowed" : ""
											)}
											style={devicePositionStyle(d)}
											onClick={() => {
												if (!isInteractiveRoom) return;
												if (!d.on && !isDeviceZoneOn(d)) return;
												toggleDevice(d.id, !d.on)
											}}
										>
											<span className="relative flex items-center justify-center">
												{activeDeviceId === d.id && (
													<span className="absolute inline-flex h-5 w-5 rounded-full bg-cyan-400/30 animate-ping" />
												)}
												{/* icon */}
												{d.type === "light" && <Sun className={classNames("w-4 h-4", d.on ? "text-amber-300" : "text-slate-500")} />}
												{d.type === "fan" && <Wind className={classNames("w-4 h-4", d.on ? "text-cyan-300" : "text-slate-500")} />}
												{d.type === "ac" && <Thermometer className={classNames("w-4 h-4", d.on ? "text-blue-300" : "text-slate-500")} />}
												{d.type === "projector" && <Video className={classNames("w-4 h-4", d.on ? "text-purple-300" : "text-slate-500")} />}
											</span>
										</button>
									))}
								</div>
							</div>
						</div>
					</main>

					{/* RIGHT SIDEBAR */}
					<aside className="col-span-12 lg:col-span-3 space-y-6">
						{/* Room Status Overview */}
						<div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
							<div className="flex items-center justify-between mb-3">
								<h3 className="text-sm font-semibold text-slate-400">ROOM STATUS</h3>
								<div className="text-xs text-slate-500">{selectedFloor.name}</div>
							</div>
							<div className="grid grid-cols-2 gap-2 mb-3">
								<div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-2">
									<div className="text-xs text-cyan-400">Active Zones</div>
									<div className="text-lg font-semibold text-white">{zones.filter(z => z.isOn).length}</div>
								</div>
								<div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2">
									<div className="text-xs text-amber-400">Total Occupancy</div>
									<div className="text-lg font-semibold text-white">{totalOccupancy}</div>
								</div>
							</div>
						</div>

						{/* Rooms navigation */}
						<div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
							<h3 className="text-sm font-semibold text-slate-400 mb-3">ROOMS — Ground Floor</h3>
							<div className="space-y-1">
								{GROUND_FLOOR_ROOMS.map((room) => (
									<button
										key={room.id}
										onClick={() => setSelectedRoomId(room.id)}
										className={classNames(
											"w-full text-left px-3 py-2 text-sm rounded-lg transition-colors",
											selectedRoomId === room.id ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30" : "hover:bg-slate-700 text-slate-300"
										)}
									>
										{room.name}
									</button>
								))}
							</div>
						</div>

						{/* Alerts */}
						<div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
							<h3 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> ROOM ALERTS</h3>
							<div className="space-y-2">
								{ROOM_ALERTS.map(a => (
									<div key={a.id} className={classNames(
										"p-2 rounded-lg text-xs border",
										a.type === "critical" ? "bg-red-500/20 border-red-500/30 text-red-300" : a.type === "warning" ? "bg-amber-500/20 border-amber-500/30 text-amber-300" : "bg-blue-500/20 border-blue-500/30 text-blue-300"
									)}>
										<div className="font-medium">{a.title}</div>
										<div className="opacity-80">{a.time}</div>
									</div>
								))}
							</div>
						</div>

						{/* Devices */}
						<div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
							<div className="flex items-center justify-between mb-4">
								<h3 className="text-sm font-semibold text-slate-400">DEVICES</h3>
								<div className="text-xs text-slate-500">{devices.filter(d => d.on).length}/{devices.length} Active</div>
							</div>
							
							{/* Device Type Summary */}
							<div className="grid grid-cols-2 gap-2 mb-4">
								<div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2">
									<div className="text-xs text-amber-400">Lights</div>
									<div className="text-sm font-semibold text-white">{devices.filter(d => d.type === "light" && d.on).length}/{devices.filter(d => d.type === "light").length}</div>
								</div>
								<div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-2">
									<div className="text-xs text-cyan-400">Fans</div>
									<div className="text-sm font-semibold text-white">{devices.filter(d => d.type === "fan" && d.on).length}/{devices.filter(d => d.type === "fan").length}</div>
								</div>
							</div>
							
							{/* Device Categories */}
							<div className="space-y-4">
								{/* Lights Section */}
								<div>
									<div className="flex items-center justify-between mb-2">
										<div className="flex items-center gap-2">
											<Sun className="w-4 h-4 text-amber-400" />
											<span className="text-sm font-medium text-slate-300">Lights</span>
										</div>
										<Switch 
											checked={allLightsOn} 
											onCheckedChange={(v) => isInteractiveRoom && setAllByType("light", Boolean(v))} 
											disabled={!isInteractiveRoom}
										/>
									</div>
									<div className="space-y-2 ml-6">
										{devices.filter(d => d.type === "light").map(d => (
											<div key={d.id} className="flex items-center justify-between text-sm">
												<span className={classNames("text-slate-400", !isInteractiveRoom && "text-slate-500")}>{d.name}</span>
												<Switch
													checked={d.on}
													onCheckedChange={(v) => {
														if (!isInteractiveRoom) return;
														const next = Boolean(v);
														if (next && !isDeviceZoneOn(d)) return;
														toggleDevice(d.id, next);
													}}
													disabled={!isInteractiveRoom}
												/>
											</div>
										))}
									</div>
								</div>

								{/* Fans Section */}
								<div>
									<div className="flex items-center justify-between mb-2">
										<div className="flex items-center gap-2">
											<Wind className="w-4 h-4 text-cyan-400" />
											<span className="text-sm font-medium text-slate-300">Fans</span>
										</div>
										<Switch 
											checked={allFansOn} 
											onCheckedChange={(v) => isInteractiveRoom && setAllByType("fan", Boolean(v))} 
											disabled={!isInteractiveRoom}
										/>
									</div>
									<div className="space-y-2 ml-6">
										{devices.filter(d => d.type === "fan").map(d => (
											<div key={d.id} className="flex items-center justify-between text-sm">
												<span className={classNames("text-slate-400", !isInteractiveRoom && "text-slate-500")}>{d.name}</span>
												<Switch
													checked={d.on}
													onCheckedChange={(v) => {
														if (!isInteractiveRoom) return;
														const next = Boolean(v);
														if (next && !isDeviceZoneOn(d)) return;
														toggleDevice(d.id, next);
													}}
													disabled={!isInteractiveRoom}
												/>
											</div>
										))}
									</div>
								</div>

								{/* AC Section */}
								<div>
									<div className="flex items-center justify-between mb-2">
										<div className="flex items-center gap-2">
											<Thermometer className="w-4 h-4 text-blue-400" />
											<span className="text-sm font-medium text-slate-300">Climate Control</span>
										</div>
										<Switch 
											checked={allAcOn} 
											onCheckedChange={(v) => isInteractiveRoom && setAllByType("ac", Boolean(v))} 
											disabled={!isInteractiveRoom}
										/>
									</div>
									<div className="space-y-2 ml-6">
										{devices.filter(d => d.type === "ac").map(d => (
											<div key={d.id} className="flex items-center justify-between text-sm">
												<span className={classNames("text-slate-400", !isInteractiveRoom && "text-slate-500")}>{d.name}</span>
												<Switch
													checked={d.on}
													onCheckedChange={(v) => {
														if (!isInteractiveRoom) return;
														const next = Boolean(v);
														if (next && !isDeviceZoneOn(d)) return;
														toggleDevice(d.id, next);
													}}
													disabled={!isInteractiveRoom}
												/>
											</div>
										))}
									</div>
								</div>

								{/* Projector Section */}
								<div>
									<div className="flex items-center justify-between mb-2">
										<div className="flex items-center gap-2">
											<Video className="w-4 h-4 text-purple-400" />
											<span className="text-sm font-medium text-slate-300">AV Equipment</span>
										</div>
										<Switch 
											checked={allProjectorOn} 
											onCheckedChange={(v) => isInteractiveRoom && setAllByType("projector", Boolean(v))} 
											disabled={!isInteractiveRoom}
										/>
									</div>
									<div className="space-y-2 ml-6">
										{devices.filter(d => d.type === "projector").map(d => (
											<div key={d.id} className="flex items-center justify-between text-sm">
												<span className={classNames("text-slate-400", !isInteractiveRoom && "text-slate-500")}>{d.name}</span>
												<Switch
													checked={d.on}
													onCheckedChange={(v) => {
														if (!isInteractiveRoom) return;
														const next = Boolean(v);
														if (next && !isDeviceZoneOn(d)) return;
														toggleDevice(d.id, next);
													}}
													disabled={!isInteractiveRoom}
												/>
											</div>
										))}
									</div>
								</div>
							</div>
						</div>
					</aside>
				</div>
			</div>
		</div>
	);
}


