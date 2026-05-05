import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { Home, Percent, Info, DollarSign } from 'lucide-react';
import { Card, CardHeader } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { calculateLoan } from '../utils/calculations';
import { formatCurrency, formatPercent } from '../utils/formatters';
import { cn } from '../utils/cn';
import { t } from '../utils/i18n';
import { useTheme } from '../contexts/ThemeContext';

interface AmortRow { year: number; balance: number; totalPaid: number; }

function buildAmortization(principal: number, monthlyRate: number, termYears: number): AmortRow[] {
  let balance = principal;
  const n = termYears * 12;
  const mp = monthlyRate === 0 ? principal / n
    : (principal * (monthlyRate * Math.pow(1 + monthlyRate, n))) / (Math.pow(1 + monthlyRate, n) - 1);

  const rows: AmortRow[] = [];
  let totalPaid = 0;
  for (let m = 1; m <= n; m++) {
    balance = Math.max(0, balance - (mp - balance * monthlyRate));
    totalPaid += mp;
    if (m % 12 === 0) rows.push({ year: m / 12, balance: Math.round(balance), totalPaid: Math.round(totalPaid) });
  }
  return rows;
}

interface ResultTileProps { label: string; value: string; sub?: string; highlight?: boolean; }

function ResultTile({ label, value, sub, highlight }: ResultTileProps) {
  return (
    <div className={cn(
      'p-4 rounded-xl border',
      highlight
        ? 'bg-gradient-to-br from-blue-600 to-blue-700 border-blue-500/60 shadow-lg shadow-blue-900/30'
        : 'bg-app-card border-app-border'
    )}>
      <p className={cn('text-[11px] font-semibold uppercase tracking-wider mb-1.5', highlight ? 'text-blue-200' : 'text-app-muted')}>
        {label}
      </p>
      <p className={cn('text-[20px] font-bold leading-none', highlight ? 'text-white' : 'text-app-text')}>
        {value}
      </p>
      {sub && <p className={cn('text-[11px] mt-1.5', highlight ? 'text-blue-200' : 'text-app-dim')}>{sub}</p>}
    </div>
  );
}

const tooltipStyle = {
  background: 'var(--app-card)',
  border: '1px solid var(--app-border)',
  borderRadius: 12,
  fontSize: 12,
  color: 'var(--app-text)',
};

export function Calculator() {
  const { isDark } = useTheme();
  const TICK = isDark ? '#94a3b8' : '#475569';
  const GRID = isDark ? '#ffffff0d' : '#00000010';
  const [propertyPrice, setPropertyPrice] = useState(350000);
  const [downPayment, setDownPayment]     = useState(70000);
  const [interestRate, setInterestRate]   = useState(3.5);
  const [termYears, setTermYears]         = useState(20);

  const result = useMemo(() => calculateLoan(propertyPrice, downPayment, interestRate, termYears),
    [propertyPrice, downPayment, interestRate, termYears]);

  const principal   = Math.max(0, propertyPrice - downPayment);
  const downPercent = propertyPrice > 0 ? (downPayment / propertyPrice) * 100 : 0;
  const amortData   = useMemo(() =>
    principal > 0 && termYears > 0 ? buildAmortization(principal, interestRate / 100 / 12, termYears) : [],
    [principal, interestRate, termYears]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="max-w-5xl space-y-5"
    >
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* ── Inputs ─────────────────────────────────── */}
        <Card className="lg:col-span-2">
          <CardHeader title={t.loanParams} subtitle={t.adjustValues} />
          <div className="space-y-4">
            <Input
              label={t.propertyPrice}
              type="number"
              value={propertyPrice}
              onChange={e => setPropertyPrice(Number(e.target.value))}
              icon={<Home size={14} />}
              suffix="€"
            />

            <div>
              <Input
                label={t.downPayment}
                type="number"
                value={downPayment}
                onChange={e => setDownPayment(Number(e.target.value))}
                icon={<DollarSign size={14} />}
                suffix="€"
              />
              <div className="mt-2 flex justify-between items-center mb-1">
                <span className="text-[11px] text-app-muted">{t.downPaymentRatio}</span>
                <span className={cn('text-[11px] font-bold', downPercent >= 20 ? 'text-emerald-500' : 'text-amber-500')}>
                  {formatPercent(downPercent)}
                </span>
              </div>
              <div className="h-1 bg-app-border rounded-full overflow-hidden">
                <div
                  className={cn('h-full rounded-full transition-all duration-300', downPercent >= 20 ? 'bg-emerald-500' : 'bg-amber-500')}
                  style={{ width: `${Math.min(downPercent, 100)}%` }}
                />
              </div>
            </div>

            <Input
              label={t.interestRate}
              type="number"
              step="0.1"
              min="0.1"
              max="20"
              value={interestRate}
              onChange={e => setInterestRate(Number(e.target.value))}
              icon={<Percent size={14} />}
              suffix="%"
            />

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[12px] font-medium text-app-muted">{t.term}</label>
                <span className="text-[13px] font-bold text-blue-500">{termYears} лет</span>
              </div>
              <input
                type="range"
                min="5"
                max="35"
                step="1"
                value={termYears}
                onChange={e => setTermYears(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-app-dim mt-1">
                <span>5 лет</span><span>35 лет</span>
              </div>
            </div>

            {downPayment >= propertyPrice && (
              <div className="flex items-start gap-2 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[12px] text-amber-500">
                <Info size={13} className="shrink-0 mt-0.5" />
                {t.downPaymentWarning}
              </div>
            )}
          </div>
        </Card>

        {/* ── Results ────────────────────────────────── */}
        <div className="lg:col-span-3 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <ResultTile
              label={t.monthlyPayment}
              value={formatCurrency(result.monthlyPayment)}
              sub={t.forYears(termYears)}
              highlight
            />
            <ResultTile
              label={t.loanAmountResult}
              value={formatCurrency(principal)}
              sub={`${formatPercent(result.ltvRatio)} LTV`}
            />
            <ResultTile
              label={t.totalInterest}
              value={formatCurrency(result.totalInterest)}
              sub={t.costOfBorrowing}
            />
            <ResultTile
              label={t.totalPayment}
              value={formatCurrency(result.totalPayment)}
              sub={t.principalPlusInterest}
            />
          </div>

          {/* LTV bar */}
          <Card>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[13px] font-semibold text-app-text">{t.ltvRatio}</span>
              <span className={cn('text-[13px] font-bold',
                result.ltvRatio <= 70 ? 'text-emerald-500' :
                result.ltvRatio <= 85 ? 'text-amber-500' : 'text-red-500'
              )}>
                {formatPercent(result.ltvRatio)}
              </span>
            </div>
            <div className="h-2.5 bg-app-border rounded-full overflow-hidden">
              <motion.div
                className={cn('h-full rounded-full',
                  result.ltvRatio <= 70 ? 'bg-emerald-500' :
                  result.ltvRatio <= 85 ? 'bg-amber-500' : 'bg-red-500'
                )}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(result.ltvRatio, 100)}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>
            <div className="flex justify-between text-[10px] mt-2 font-medium">
              <span className="text-app-dim">0%</span>
              <span className="text-emerald-600 dark:text-emerald-500">{t.ltvIdeal}</span>
              <span className="text-amber-600 dark:text-amber-500">{t.ltvOk}</span>
              <span className="text-red-600 dark:text-red-500">{t.ltvRisky}</span>
              <span className="text-app-dim">100%</span>
            </div>
          </Card>
        </div>
      </div>

      {/* Amortization Chart */}
      {amortData.length > 0 && (
        <Card>
          <CardHeader title={t.amortSchedule} subtitle={t.amortSub} />
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={amortData}>
              <defs>
                <linearGradient id="balG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#ef4444" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity={0}   />
                </linearGradient>
                <linearGradient id="paidG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
              <XAxis dataKey="year" tickFormatter={v => `${v} г`} tick={{ fontSize: 11, fill: TICK }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={v => `€${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: TICK }} axisLine={false} tickLine={false} width={44} />
              <Tooltip
                formatter={(v: number, n: string) => [formatCurrency(v), n]}
                contentStyle={tooltipStyle}
              />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, color: TICK }} />
              <Area type="monotone" dataKey="balance"   name={t.remainingBalance} stroke="#ef4444" strokeWidth={2} fill="url(#balG)"  dot={false} />
              <Area type="monotone" dataKey="totalPaid" name={t.totalPaid}        stroke="#3b82f6" strokeWidth={2} fill="url(#paidG)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      )}
    </motion.div>
  );
}
