import { motion } from 'framer-motion';
import { Users, CheckCircle2, Clock, XCircle, TrendingUp } from 'lucide-react';
import { useClients } from '../../contexts/ClientsContext';
import { formatCurrency } from '../../utils/formatters';
import { t } from '../../utils/i18n';

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon: React.ReactNode;
  accent: string;
  accentText: string;
  gradient: string;
  trend?: string;
  trendUp?: boolean;
  delay?: number;
}

function StatCard({ label, value, sub, icon, accent, accentText, gradient, trend, trendUp, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className="relative overflow-hidden rounded-xl border border-app-border bg-app-card p-5 group hover:border-app-muted/30 transition-colors"
    >
      <div className={`absolute top-0 left-0 right-0 h-[2px] ${accent} opacity-80`} />
      <div className={`absolute inset-0 ${gradient} opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`} />

      <div className="relative flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-[12px] font-medium text-app-muted uppercase tracking-wider">{label}</p>
          <p className="text-[26px] font-bold text-app-text mt-1.5 leading-none tracking-tight">{value}</p>
          {sub && <p className="text-[11px] text-app-dim mt-1.5">{sub}</p>}
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <span className={`text-[11px] font-semibold ${trendUp ? 'text-emerald-500' : 'text-app-dim'}`}>
                {trendUp ? '↑' : '→'} {trend}
              </span>
            </div>
          )}
        </div>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${accent} bg-opacity-20 border border-current/20`}>
          <span className={accentText}>{icon}</span>
        </div>
      </div>
    </motion.div>
  );
}

export function StatsCards() {
  const { clients } = useClients();

  const total    = clients.length;
  const approved = clients.filter(c => c.status === 'approved').length;
  const pending  = clients.filter(c => c.status === 'pending').length;
  const rejected = clients.filter(c => c.status === 'rejected').length;
  const volume   = clients.filter(c => c.status === 'approved').reduce((s, c) => s + c.loanAmount, 0);
  const rate     = total > 0 ? Math.round((approved / total) * 100) : 0;

  return (
    <div className="grid grid-cols-2 xl:grid-cols-5 gap-3">
      <StatCard
        label={t.totalClients}
        value={total}
        sub={t.allApplications}
        icon={<Users size={18} />}
        accent="bg-blue-500"
        accentText="text-blue-400"
        gradient="bg-gradient-to-br from-blue-600/5 to-transparent"
        trend={t.thisMonth}
        trendUp
        delay={0}
      />
      <StatCard
        label={t.approved}
        value={approved}
        sub={`${rate}% ${t.approvalRate}`}
        icon={<CheckCircle2 size={18} />}
        accent="bg-emerald-500"
        accentText="text-emerald-400"
        gradient="bg-gradient-to-br from-emerald-600/5 to-transparent"
        delay={0.05}
      />
      <StatCard
        label={t.pending}
        value={pending}
        sub={t.awaitingReview}
        icon={<Clock size={18} />}
        accent="bg-amber-500"
        accentText="text-amber-400"
        gradient="bg-gradient-to-br from-amber-600/5 to-transparent"
        delay={0.1}
      />
      <StatCard
        label={t.rejected}
        value={rejected}
        sub={t.didNotQualify}
        icon={<XCircle size={18} />}
        accent="bg-red-500"
        accentText="text-red-400"
        gradient="bg-gradient-to-br from-red-600/5 to-transparent"
        delay={0.15}
      />
      <div className="col-span-2 xl:col-span-1">
        <StatCard
          label={t.approvedVolume}
          value={formatCurrency(volume)}
          sub={t.totalLoans}
          icon={<TrendingUp size={18} />}
          accent="bg-violet-500"
          accentText="text-violet-400"
          gradient="bg-gradient-to-br from-violet-600/5 to-transparent"
          delay={0.2}
        />
      </div>
    </div>
  );
}
