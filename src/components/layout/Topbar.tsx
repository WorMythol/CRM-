import { Search, Sun, Moon, Bell, X } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useClients } from '../../contexts/ClientsContext';
import type { Page } from '../../types';
import { useState, useRef, useEffect } from 'react';
import { t } from '../../utils/i18n';
import { Badge } from '../ui/Badge';
import { formatCurrency } from '../../utils/formatters';

const pageMeta: Record<Page, { titleKey: keyof typeof t; subtitleKey: keyof typeof t; }> = {
  dashboard:    { titleKey: 'dashboard',    subtitleKey: 'dashboardSub' },
  clients:      { titleKey: 'clients',      subtitleKey: 'clientsSub' },
  applications: { titleKey: 'applications', subtitleKey: 'applicationsSub' },
  calculator:   { titleKey: 'calculator',   subtitleKey: 'calculatorSub' },
};

interface TopbarProps {
  page: Page;
}

export function Topbar({ page }: TopbarProps) {
  const { isDark, toggle } = useTheme();
  const { clients } = useClients();
  const [query, setQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const results = query.length > 1
    ? clients.filter(c =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.email.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  const pendingClients = clients.filter(c => c.status === 'pending').slice(0, 8);
  const pendingCount = pendingClients.length;
  const { titleKey, subtitleKey } = pageMeta[page];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    }
    if (showNotifications) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showNotifications]);

  return (
    <header className="h-[60px] bg-app-card/95 backdrop-blur-md border-b border-app-border flex items-center px-6 gap-4 shrink-0 sticky top-0 z-10">

      {/* Page title */}
      <div className="flex-1 min-w-0">
        <h1 className="text-[15px] font-semibold text-app-text leading-none">{String(t[titleKey])}</h1>
        <p className="text-[11px] text-app-muted mt-[3px] hidden sm:block">{String(t[subtitleKey])}</p>
      </div>

      {/* Search */}
      <div className="relative hidden md:block">
        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-app-dim pointer-events-none" />
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={query}
            onChange={e => { setQuery(e.target.value); setShowSearch(true); }}
            onFocus={() => setShowSearch(true)}
            onBlur={() => setTimeout(() => setShowSearch(false), 200)}
            className="pl-8 pr-4 py-[7px] text-[13px] bg-app-input border border-app-border focus:border-blue-500/50 rounded-lg w-48 focus:w-64 transition-all outline-none text-app-text placeholder-app-dim focus:ring-2 focus:ring-blue-500/10"
          />
        </div>
        {showSearch && results.length > 0 && (
          <div className="absolute top-full mt-1.5 right-0 w-72 bg-app-card rounded-xl shadow-2xl shadow-black/20 border border-app-border py-1.5 z-20">
            {results.map(c => (
              <div key={c.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-app-hover cursor-pointer transition-colors">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                  {c.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-[13px] font-medium text-app-text">{c.name}</p>
                  <p className="text-[11px] text-app-muted">{c.email}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="w-px h-5 bg-app-border hidden md:block" />

      {/* Notifications */}
      <div className="relative" ref={notifRef}>
        <button
          onClick={() => setShowNotifications(v => !v)}
          className="relative p-2 rounded-lg hover:bg-app-hover text-app-dim hover:text-app-text transition-colors"
        >
          <Bell size={16} />
          {pendingCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full ring-2 ring-app-card" />
          )}
        </button>

        {showNotifications && (
          <div className="absolute top-full mt-2 right-0 w-80 bg-app-card rounded-xl shadow-2xl shadow-black/20 border border-app-border z-30 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-app-border">
              <div>
                <p className="text-[13px] font-semibold text-app-text">{t.notifications}</p>
                {pendingCount > 0 && (
                  <p className="text-[11px] text-app-muted mt-0.5">{pendingCount} {t.pendingApplications}</p>
                )}
              </div>
              <button
                onClick={() => setShowNotifications(false)}
                className="p-1 rounded-lg hover:bg-app-hover text-app-dim hover:text-app-text transition-colors"
              >
                <X size={13} />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-72 overflow-y-auto">
              {pendingCount === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-[13px] text-app-muted">{t.noNotifications}</p>
                </div>
              ) : (
                pendingClients.map(client => (
                  <div key={client.id} className="flex items-center gap-3 px-4 py-3 border-b border-app-border last:border-b-0 hover:bg-app-hover transition-colors">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                      {client.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-medium text-app-text truncate">{client.name}</p>
                      <p className="text-[11px] text-app-muted">{formatCurrency(client.loanAmount)}</p>
                    </div>
                    <Badge status={client.status} />
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {pendingCount > 0 && (
              <div className="px-4 py-2.5 border-t border-app-border">
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-[12px] text-blue-500 hover:text-blue-400 font-medium transition-colors"
                >
                  {t.marksAsRead}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Theme toggle */}
      <button
        onClick={toggle}
        className="p-2 rounded-lg hover:bg-app-hover text-app-dim hover:text-app-text transition-colors"
        title={isDark ? 'Light mode' : 'Dark mode'}
      >
        {isDark ? <Sun size={16} /> : <Moon size={16} />}
      </button>
    </header>
  );
}
