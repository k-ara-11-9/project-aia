import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Home, 
  Shield, 
  ArrowLeft,
  Lock,
  Eye,
  Key,
  Users,
  AlertTriangle,
  CheckCircle,
  User,
  Settings,
  LogOut,
  Sun,
  Moon,
  Bell
} from "lucide-react";

function classNames(...c: (string | boolean | undefined)[]): string { 
  return c.filter(Boolean).join(" ") 
}

export default function Security() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isDark, setIsDark] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <div className="relative min-h-screen">
        {/* Ambient glow effects */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-red-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-green-500/20 blur-3xl" />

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
                <Shield className="w-5 h-5 text-red-400" />
                <h1 className="font-semibold tracking-tight">Security & Authorization</h1>
              </div>
              <span className="ml-2 text-xs text-slate-400 hidden sm:inline">Access Control & Monitoring</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-sm text-slate-400 hidden md:block">
                {currentTime.toLocaleString()}
              </div>
              
              {/* Notifications */}
              <button className="h-9 w-9 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center hover:border-red-500 transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full text-xs flex items-center justify-center"></span>
              </button>
              
              {/* Profile Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="h-9 w-9 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center hover:border-red-500 transition-colors"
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Security & Authorization</h2>
                <p className="text-slate-400">Access control, monitoring, and security management</p>
              </div>
            </div>

            {/* Coming Soon Card */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-12 shadow-xl">
              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
                  <Shield className="w-8 h-8 text-red-400" />
                </div>
                <h3 className="text-2xl font-bold text-red-400">Security Features Coming Soon</h3>
                <p className="text-slate-400 max-w-md mx-auto">
                  Advanced security and authorization features are currently under development. This will include access control, 
                  user management, audit logs, and comprehensive security monitoring.
                </p>
                <div className="flex items-center justify-center gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Access Control
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    User Management
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    Audit Logs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
