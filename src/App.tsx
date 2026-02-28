import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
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
          <Route path="/energy" element={<ComingSoon title="Energy Monitoring" breadcrumb="Energy · Live" />} />
          <Route path="/renewables" element={<ComingSoon title="Renewable Energy" breadcrumb="Renewables · Solar & Wind" />} />
          <Route path="/carbon" element={<ComingSoon title="Carbon Tracking" breadcrumb="Carbon · Emissions" />} />
          <Route path="/insights" element={<ComingSoon title="AI Insights" breadcrumb="AI · Recommendations" />} />
          <Route path="/kpis" element={<ComingSoon title="Sustainability KPIs" breadcrumb="KPIs · Metrics" />} />
          <Route path="/finance" element={<ComingSoon title="Cost & Finance" breadcrumb="Finance · Overview" />} />
          <Route path="/reports" element={<ComingSoon title="Reports" breadcrumb="Reports · Generator" />} />
          <Route path="/roadmap" element={<ComingSoon title="Net-Zero Roadmap" breadcrumb="Planning · Roadmap" />} />
          <Route path="/projects" element={<ComingSoon title="Campus Projects" breadcrumb="Planning · Projects" />} />
          <Route path="/community" element={<ComingSoon title="Community" breadcrumb="Engagement · Community" />} />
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
