import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronUp, ChevronDown, ChevronsUpDown, UserPlus, SlidersHorizontal } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Input, Select } from '../ui/Input';
import { SkeletonRow } from '../ui/Skeleton';
import type { Client, ClientStatus } from '../../types';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { cn } from '../../utils/cn';
import { t } from '../../utils/i18n';

type SortKey = 'name' | 'loanAmount' | 'status' | 'createdAt' | 'creditScore';
type SortDir = 'asc' | 'desc';

function SortIcon({ field, sortKey, dir }: { field: SortKey; sortKey: SortKey; dir: SortDir }) {
  if (field !== sortKey) return <ChevronsUpDown size={12} className="text-app-dim" />;
  return dir === 'asc'
    ? <ChevronUp size={12} className="text-blue-400" />
    : <ChevronDown size={12} className="text-blue-400" />;
}

function ScorePill({ score }: { score: number }) {
  const color = score >= 740
    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/25'
    : score >= 680
    ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/25'
    : 'bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/25';
  return (
    <span className={cn('text-[11px] font-bold px-2 py-0.5 rounded-md border', color)}>
      {score}
    </span>
  );
}

interface ClientTableProps {
  clients: Client[];
  onSelect: (client: Client) => void;
  onAdd: () => void;
  loading?: boolean;
}

export function ClientTable({ clients, onSelect, onAdd, loading }: ClientTableProps) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ClientStatus | 'all'>('all');
  const [sortKey, setSortKey] = useState<SortKey>('createdAt');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const filtered = clients
    .filter(c => {
      const q = query.toLowerCase();
      const matchQ = query.length < 2 || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.phone.includes(q);
      return matchQ && (statusFilter === 'all' || c.status === statusFilter);
    })
    .sort((a, b) => {
      let av = a[sortKey] as string | number;
      let bv = b[sortKey] as string | number;
      if (typeof av === 'string') av = av.toLowerCase();
      if (typeof bv === 'string') bv = bv.toLowerCase();
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

  const cols: { key: SortKey; label: string; className?: string }[] = [
    { key: 'name',        label: t.client },
    { key: 'creditScore', label: t.score,      className: 'hidden lg:table-cell' },
    { key: 'loanAmount',  label: t.loanAmount, className: 'hidden md:table-cell' },
    { key: 'status',      label: t.status },
    { key: 'createdAt',   label: t.appliedDate, className: 'hidden lg:table-cell' },
  ];

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input placeholder={t.searchPlaceholder} value={query} onChange={e => setQuery(e.target.value)} icon={<Search size={14} />} />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <SlidersHorizontal size={14} className="text-app-dim hidden sm:block" />
          <Select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value as ClientStatus | 'all')}
            options={[
              { value: 'all',      label: t.allStatuses },
              { value: 'approved', label: t.statusApproved },
              { value: 'pending',  label: t.statusPending },
              { value: 'rejected', label: t.statusRejected },
            ]}
            className="w-40"
          />
          <Button variant="primary" icon={<UserPlus size={14} />} onClick={onAdd}>
            {t.addClient}
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-app-card rounded-xl border border-app-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-app-border bg-app-hover/50">
                {cols.map(col => (
                  <th key={col.key} className={cn('px-4 py-3 text-left', col.className)}>
                    <button
                      onClick={() => handleSort(col.key)}
                      className="flex items-center gap-1.5 text-[11px] font-semibold text-app-muted hover:text-app-text uppercase tracking-wider transition-colors"
                    >
                      {col.label}
                      <SortIcon field={col.key} sortKey={sortKey} dir={sortDir} />
                    </button>
                  </th>
                ))}
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {loading
                ? [...Array(6)].map((_, i) => <SkeletonRow key={i} />)
                : filtered.length === 0
                ? (
                  <tr>
                    <td colSpan={6} className="text-center py-16">
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-12 h-12 rounded-xl bg-app-hover flex items-center justify-center">
                          <Search size={20} className="text-app-dim" />
                        </div>
                        <p className="text-[13px] text-app-text2 font-medium">{t.noClientsFound}</p>
                        <p className="text-[12px] text-app-muted">{t.adjustSearch}</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  <AnimatePresence>
                    {filtered.map((client, i) => (
                      <motion.tr
                        key={client.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.12, delay: i * 0.015 }}
                        onClick={() => onSelect(client)}
                        className="border-b border-app-border hover:bg-app-hover cursor-pointer transition-colors group"
                      >
                        {/* Client */}
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                              {client.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <p className="text-[13px] font-medium text-app-text">{client.name}</p>
                              <p className="text-[11px] text-app-muted">{client.email}</p>
                            </div>
                          </div>
                        </td>
                        {/* Score */}
                        <td className="px-4 py-3 hidden lg:table-cell">
                          <ScorePill score={client.creditScore} />
                        </td>
                        {/* Loan amount */}
                        <td className="px-4 py-3 hidden md:table-cell">
                          <span className="text-[13px] font-semibold text-app-text2">{formatCurrency(client.loanAmount)}</span>
                        </td>
                        {/* Status */}
                        <td className="px-4 py-3">
                          <Badge status={client.status} />
                        </td>
                        {/* Date */}
                        <td className="px-4 py-3 hidden lg:table-cell">
                          <span className="text-[12px] text-app-muted">{formatDate(client.createdAt)}</span>
                        </td>
                        {/* Action */}
                        <td className="px-4 py-3 text-right">
                          <span className="text-[12px] text-blue-500 group-hover:text-blue-400 font-medium opacity-0 group-hover:opacity-100 transition-all">
                            Открыть →
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-2.5 border-t border-app-border text-[11px] text-app-muted">
          {t.showingOf(filtered.length, clients.length)}
        </div>
      </div>
    </div>
  );
}
