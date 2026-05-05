import { Card, CardHeader } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { useClients } from '../../contexts/ClientsContext';
import { formatCurrency, formatRelativeTime } from '../../utils/formatters';
import { t } from '../../utils/i18n';

export function RecentActivity() {
  const { clients } = useClients();

  const recent = [...clients]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 8);

  return (
    <Card padding={false}>
      <div className="px-5 pt-5 pb-4 border-b border-app-border">
        <CardHeader title={t.recentActivity} subtitle={t.latestUpdates} />
      </div>
      <div>
        {recent.map((client, i) => {
          const lastEvent = client.timeline[client.timeline.length - 1];
          return (
            <div
              key={client.id}
              className={`flex items-center justify-between px-5 py-3 hover:bg-app-hover transition-colors ${
                i < recent.length - 1 ? 'border-b border-app-border' : ''
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                  {client.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-app-text truncate">{client.name}</p>
                  <p className="text-[11px] text-app-muted truncate">{lastEvent?.description ?? t.tlCreated}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0 ml-4">
                <span className="text-[12px] text-app-muted hidden sm:block font-medium">
                  {formatCurrency(client.loanAmount)}
                </span>
                <Badge status={client.status} />
                <span className="text-[11px] text-app-dim hidden lg:block w-14 text-right">
                  {formatRelativeTime(client.updatedAt)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
