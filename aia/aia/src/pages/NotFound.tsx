import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Home, BarChart3, User, Settings, LogOut, Sun, Moon, Bell } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const [isDark, setIsDark] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  const navigate = useNavigate();
  const [currentTime] = useState(new Date());

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header (consistent with other pages) */}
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
            <h1 className="font-semibold tracking-tight">Page Not Found</h1>
            <span className="ml-2 text-xs text-slate-400 hidden sm:inline">The page you requested does not exist</span>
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

      {/* Body */}
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold mb-4 text-slate-100">404</h1>
          <p className="text-lg text-slate-400 mb-6">Oops! Page not found</p>
          <div className="flex items-center justify-center gap-3">
            <button onClick={() => navigate('/dashboard')} className="px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 rounded-lg text-white text-sm">
              Go to Overview
            </button>
            <button onClick={() => navigate('/analytics')} className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/50 rounded-lg text-white text-sm">
              View Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
