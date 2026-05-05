import { motion } from 'framer-motion';
import { StatsCards } from '../components/dashboard/StatsCards';
import { ApplicationsBarChart, ApprovalTrendChart, StatusPieChart } from '../components/dashboard/Charts';
import { RecentActivity } from '../components/dashboard/RecentActivity';

export function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6 max-w-[1400px]"
    >
      <StatsCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <ApplicationsBarChart />
        </div>
        <StatusPieChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
        <ApprovalTrendChart />
      </div>
    </motion.div>
  );
}
