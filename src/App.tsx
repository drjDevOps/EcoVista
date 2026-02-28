import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Energy from "./pages/Energy";
import Renewables from "./pages/Renewables";
import Carbon from "./pages/Carbon";
import Insights from "./pages/Insights";
import KPIs from "./pages/KPIs";
import Finance from "./pages/Finance";
import Reports from "./pages/Reports";
import Roadmap from "./pages/Roadmap";
import Community from "./pages/Community";
import MissionControl from "./pages/MissionControl";
import ComingSoon from "./pages/ComingSoon";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/energy" element={<Energy />} />
          <Route path="/renewables" element={<Renewables />} />
          <Route path="/carbon" element={<Carbon />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/kpis" element={<KPIs />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/community" element={<Community />} />
          <Route path="/mission-control" element={<MissionControl />} />
          <Route path="/projects" element={<ComingSoon title="Campus Projects" breadcrumb="Planning · Projects" />} />
          <Route path="/leaderboard" element={<ComingSoon title="Leaderboard" breadcrumb="Engagement · Rankings" />} />
          <Route path="/challenges" element={<ComingSoon title="Eco Challenges" breadcrumb="Engagement · Challenges" />} />
          <Route path="/admin" element={<ComingSoon title="Admin Panel" breadcrumb="System · Admin" />} />
          <Route path="/settings" element={<ComingSoon title="Settings" breadcrumb="System · Settings" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
