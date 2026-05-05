import { Plus, Edit2, ArrowRightLeft, MessageSquare } from 'lucide-react';
import type { TimelineEvent } from '../../types';
import { formatDate } from '../../utils/formatters';
import { cn } from '../../utils/cn';

const typeConfig: Record<TimelineEvent['type'], { icon: React.ReactNode; color: string; bg: string }> = {
  created:        { icon: <Plus size={11} />,           color: 'text-blue-500',    bg: 'bg-blue-500/15 border-blue-500/20' },
  status_changed: { icon: <ArrowRightLeft size={11} />, color: 'text-emerald-500', bg: 'bg-emerald-500/15 border-emerald-500/20' },
  edited:         { icon: <Edit2 size={11} />,          color: 'text-amber-500',   bg: 'bg-amber-500/15 border-amber-500/20' },
  note_added:     { icon: <MessageSquare size={11} />,  color: 'text-violet-500',  bg: 'bg-violet-500/15 border-violet-500/20' },
};

export function ClientTimeline({ events }: { events: TimelineEvent[] }) {
  const sorted = [...events].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <div className="space-y-1">
      {sorted.map((event, i) => {
        const cfg = typeConfig[event.type];
        return (
          <div key={event.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className={cn('w-6 h-6 rounded-full flex items-center justify-center shrink-0 border', cfg.bg, cfg.color)}>
                {cfg.icon}
              </div>
              {i < sorted.length - 1 && (
                <div className="w-px flex-1 bg-app-border mt-1 mb-1" />
              )}
            </div>
            <div className="pb-4 flex-1 min-w-0">
              <p className="text-[13px] text-app-text">{event.description}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[11px] text-app-muted">{formatDate(event.timestamp)}</span>
                <span className="text-app-dim">·</span>
                <span className="text-[11px] text-app-muted">{event.user}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
