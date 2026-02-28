import DashboardLayout from "@/components/layout/DashboardLayout";
import MetricCard from "@/components/dashboard/MetricCard";
import EnergyChart from "@/components/dashboard/EnergyChart";
import AIInsightPanel from "@/components/dashboard/AIInsightPanel";
import AlertCard from "@/components/dashboard/AlertCard";
import BuildingRanking from "@/components/dashboard/BuildingRanking";
import EnergyByType from "@/components/dashboard/EnergyByType";
import RenewableGrid from "@/components/dashboard/RenewableGrid";
import QuickActions from "@/components/dashboard/QuickActions";
import { campusMetrics } from "@/lib/mock-data";
import { Activity, Zap, Sun, Leaf, IndianRupee } from "lucide-react";

const Dashboard = () => {
  return (
    <DashboardLayout title="Dashboard" breadcrumb="Campus Overview · Real-time">
      <div className="space-y-6 max-w-[1400px] mx-auto">
        {/* Top Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <MetricCard
            title="Net-Zero Progress"
            value={`${campusMetrics.netZeroProgress}%`}
            subtitle={`Target: ${campusMetrics.targetYear}`}
            icon={<Activity className="w-5 h-5 text-primary" />}
            progress={campusMetrics.netZeroProgress}
          />
          <MetricCard
            title="Live Energy"
            value={`${campusMetrics.liveEnergy.toLocaleString()} kW`}
            icon={<Zap className="w-5 h-5 text-primary" />}
            trend={-3.2}
          />
          <MetricCard
            title="Solar Today"
            value={`${(campusMetrics.solarToday / 1000).toFixed(1)} MWh`}
            subtitle={`Target: ${(campusMetrics.solarTarget / 1000).toFixed(0)} MWh`}
            icon={<Sun className="w-5 h-5 text-primary" />}
            progress={(campusMetrics.solarToday / campusMetrics.solarTarget) * 100}
          />
          <MetricCard
            title="Carbon Today"
            value={`${campusMetrics.carbonToday.toLocaleString()} kg`}
            icon={<Leaf className="w-5 h-5 text-primary" />}
            trend={-((1 - campusMetrics.carbonToday / campusMetrics.carbonYesterday) * 100)}
          />
          <MetricCard
            title="Cost Savings"
            value={`₹${(campusMetrics.costSavings / 1000).toFixed(0)}K`}
            icon={<IndianRupee className="w-5 h-5 text-primary" />}
            trend={-campusMetrics.costTrend}
          />
        </div>

        {/* Main Chart + Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-4">
          <EnergyChart />
          <div className="space-y-4">
            <AIInsightPanel />
          </div>
        </div>

        {/* Alerts */}
        <AlertCard />

        {/* System Health */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <BuildingRanking />
          <EnergyByType />
          <RenewableGrid />
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="font-semibold text-foreground mb-3">Quick Actions</h3>
          <QuickActions />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
