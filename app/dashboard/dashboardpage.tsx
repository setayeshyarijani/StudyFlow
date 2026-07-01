import StatsCards from '@/components/dashboard/StatsCards';
import WeeklyHoursChart from '@/components/dashboard/WeeklyHoursChart';
import ProgressTrend from '@/components/dashboard/ProgressTrend';
import UpcomingDeadlines from '@/components/dashboard/UpcomingDeadlines';
import RecentActivity from '@/components/dashboard/RecentActivity';

export default function DashboardPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Welcome back, John! 👋</h2>
        <p className="text-gray-600">Here's your productivity overview</p>
      </div>
      
      <StatsCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <WeeklyHoursChart />
        <ProgressTrend />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <UpcomingDeadlines />
        <RecentActivity />
      </div>
    </div>
  );
}