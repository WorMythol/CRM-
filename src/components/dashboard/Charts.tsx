import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { Card, CardHeader } from '../ui/Card';
import { MONTHLY_CHART_DATA } from '../../utils/mockData';
import { useClients } from '../../contexts/ClientsContext';
import { useTheme } from '../../contexts/ThemeContext';
import { t } from '../../utils/i18n';

const C = { approved: '#10b981', pending: '#f59e0b', rejected: '#ef4444', apps: '#3b82f6' };

function useChartColors(isDark: boolean) {
  return {
    tick: isDark ? '#94a3b8' : '#475569',
    grid: isDark ? '#ffffff0d' : '#00000010',
    tooltipStyle: {
      background: 'var(--app-card)',
      border: '1px solid var(--app-border)',
      borderRadius: 12,
      fontSize: 12,
      color: 'var(--app-text)',
    } as React.CSSProperties,
  };
}

function Tip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: 'var(--app-card)',
        border: '1px solid var(--app-border)',
        borderRadius: 12,
        fontSize: 12,
        color: 'var(--app-text)',
      }}
      className="px-4 py-3 shadow-2xl"
    >
      <p className="font-semibold text-app-text2 mb-1.5">{label}</p>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-app-muted capitalize">{p.name}:</span>
          <span className="font-semibold text-app-text">{p.value}</span>
        </div>
      ))}
    </div>
  );
}

export function ApplicationsBarChart() {
  const { isDark } = useTheme();
  const { tick, grid } = useChartColors(isDark);
  return (
    <Card>
      <CardHeader title={t.monthlyApplications} subtitle={t.last6Months} />
      <ResponsiveContainer width="100%" height={210}>
        <BarChart data={MONTHLY_CHART_DATA} barGap={3} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: tick }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: tick }} axisLine={false} tickLine={false} width={28} />
          <Tooltip content={<Tip />} cursor={{ fill: 'var(--app-hover)' }} />
          <Bar dataKey="applications" fill={C.apps}     radius={[3,3,0,0]} name={t.applicationsLabel} maxBarSize={20} />
          <Bar dataKey="approved"     fill={C.approved} radius={[3,3,0,0]} name={t.approvedLabel}     maxBarSize={20} />
          <Bar dataKey="rejected"     fill={C.rejected} radius={[3,3,0,0]} name={t.rejectedLabel}     maxBarSize={20} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}

export function ApprovalTrendChart() {
  const { isDark } = useTheme();
  const { tick, grid } = useChartColors(isDark);
  const trend = MONTHLY_CHART_DATA.map(d => ({
    month: d.month,
    rate: Math.round((d.approved / d.applications) * 100),
  }));
  return (
    <Card>
      <CardHeader title={t.approvalRateTitle} subtitle={t.approvalRateSub} />
      <ResponsiveContainer width="100%" height={210}>
        <AreaChart data={trend}>
          <defs>
            <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"  stopColor="#10b981" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#10b981" stopOpacity={0}  />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: tick }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: tick }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} domain={[40, 80]} width={36} />
          <Tooltip content={<Tip />} />
          <Area type="monotone" dataKey="rate" name={t.approvalRateTitle} stroke="#10b981" strokeWidth={2} fill="url(#aGrad)" dot={{ fill: '#10b981', r: 3, strokeWidth: 0 }} activeDot={{ r: 5 }} />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}

function PieTip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div
      style={{
        background: 'var(--app-card)',
        border: '1px solid var(--app-border)',
        borderRadius: 10,
        fontSize: 12,
        padding: '8px 14px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
      }}
    >
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: d.payload.color }} />
        <span className="text-app-muted">{d.name}:</span>
        <span className="font-bold text-app-text ml-1">{d.value}</span>
      </div>
    </div>
  );
}

export function StatusPieChart() {
  const { clients } = useClients();
  const { isDark } = useTheme();
  const { tick } = useChartColors(isDark);

  const data = [
    { name: t.approvedLabel, value: clients.filter(c => c.status === 'approved').length, color: C.approved },
    { name: t.pendingLabel,  value: clients.filter(c => c.status === 'pending').length,  color: C.pending  },
    { name: t.rejectedLabel, value: clients.filter(c => c.status === 'rejected').length, color: C.rejected },
  ].filter(d => d.value > 0);

  return (
    <Card>
      <CardHeader title={t.statusDistribution} subtitle={t.currentPortfolio} />
      <ResponsiveContainer width="100%" height={210}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={52} outerRadius={80} paddingAngle={4} dataKey="value" strokeWidth={0}>
            {data.map((e, i) => <Cell key={i} fill={e.color} />)}
          </Pie>
          <Tooltip content={<PieTip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={v => <span style={{ color: tick, fontSize: 11, fontWeight: 500 }}>{v}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}
