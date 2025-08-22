import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ControlPanel from "./components/ControlPanel";
import AdminBlock from "./components/AdminBlock";
import Dashboard from "./components/Dashboard";
import GroundClassroom from "./components/GroundClassroom";
import Analytics from "./components/Analytics";
import Security from "./components/Security";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Home page */}
          <Route path="/" element={<Index />} />

          {/* Control Panel */}
          <Route path="/control-panel" element={<ControlPanel />} />

          {/* Admin Block page (navigates when clicking "Go to Building" for Admin Block) */}
          <Route path="/admin-block" element={<AdminBlock />} />

          {/* Dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Analytics */}
          <Route path="/analytics" element={<Analytics />} />

          {/* Security */}
          <Route path="/security" element={<Security />} />

          {/* Ground Floor Classroom */}
          <Route path="/rooms/ground-classroom" element={<GroundClassroom />} />

          {/* Catch-all for undefined routes */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
