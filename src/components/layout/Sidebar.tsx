import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  Kanban,
  Calculator,
  Building2,
  RotateCcw,
} from 'lucide-react';
import type { Page } from '../../types';
import { cn } from '../../utils/cn';
import { useClients } from '../../contexts/ClientsContext';
import { useToast } from '../../contexts/ToastContext';
import { t } from '../../utils/i18n';

interface SidebarProps {
  current: Page;
  onChange: (page: Page) => void;
}

const navItems: { id: Page; labelKey: keyof typeof t; icon: React.ReactNode }[] = [
  { id: 'dashboard',    labelKey: 'dashboard',    icon: <LayoutDashboard size={17} /> },
  { id: 'clients',      labelKey: 'clients',      icon: <Users size={17} /> },
  { id: 'applications', labelKey: 'applications', icon: <Kanban size={17} /> },
  { id: 'calculator',   labelKey: 'calculator',   icon: <Calculator size={17} /> },
];

export function Sidebar({ current, onChange }: SidebarProps) {
  const { resetToMock, clients } = useClients();
  const { addToast } = useToast();
  const pendingCount = clients.filter(c => c.status === 'pending').length;

  return (
    <aside className="w-[220px] shrink-0 flex flex-col h-screen sticky top-0 bg-[#0d1117] border-r border-white/[0.06]">
      {/* Logo */}
      <div className="px-5 py-[18px] border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/30 shrink-0">
            <Building2 size={15} className="text-white" />
          </div>
          <div>
            <p className="text-white font-semibold text-[13px] leading-none tracking-tight">LoanDesk</p>
            <p className="text-slate-500 text-[11px] mt-[3px] font-medium">CRM Platform</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="px-2.5 text-[10px] font-semibold text-slate-600 uppercase tracking-widest mb-3">
          {t.menu}
        </p>
        {navItems.map((item) => {
          const active = current === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={cn(
                'relative w-full flex items-center justify-between px-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-150 group',
                active
                  ? 'text-white'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.05]'
              )}
            >
              {active && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-600/25 to-blue-600/5 border border-blue-500/20"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
                />
              )}
              {active && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-blue-500 rounded-r-full" />
              )}
              <div className="relative flex items-center gap-2.5">
                <span className={cn('transition-colors', active ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300')}>
                  {item.icon}
                </span>
                {String(t[item.labelKey])}
              </div>
              {item.id === 'applications' && pendingCount > 0 && (
                <span className="relative ml-auto text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 px-1.5 py-0.5 rounded-full">
                  {pendingCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 pb-4 space-y-1 border-t border-white/[0.06] pt-3">
        <button
          onClick={() => { resetToMock(); addToast(t.toastReset, 'info'); }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12px] text-slate-500 hover:bg-white/[0.05] hover:text-slate-300 transition-all"
        >
          <RotateCcw size={13} />
          {t.resetDemo}
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.05] mt-1">
          <div className="relative shrink-0">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center text-[10px] font-bold text-white">
              AS
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#0d1117]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-semibold text-slate-200 truncate leading-none">Anna Schmidt</p>
            <p className="text-[10px] text-slate-500 mt-[3px] truncate">{t.seniorAdvisor}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
