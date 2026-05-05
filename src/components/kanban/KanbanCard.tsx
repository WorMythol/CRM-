import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import { Badge } from '../ui/Badge';
import type { Client, ClientStatus } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { cn } from '../../utils/cn';

const leftBorder: Record<ClientStatus, string> = {
  approved: 'border-l-emerald-500/60',
  pending:  'border-l-amber-500/60',
  rejected: 'border-l-red-500/60',
};

interface KanbanCardProps {
  client: Client;
  onClick: (client: Client) => void;
  isDragging?: boolean;
}

export function KanbanCard({ client, onClick, isDragging }: KanbanCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging: isSortableDragging } =
    useSortable({ id: client.id });

  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group bg-app-card rounded-xl border border-l-2 border-app-border p-3 select-none transition-all',
        leftBorder[client.status],
        isDragging || isSortableDragging
          ? 'opacity-40 scale-[0.98] shadow-2xl ring-1 ring-blue-500/40'
          : 'hover:border-app-muted/30 hover:-translate-y-px hover:shadow-lg hover:shadow-black/10'
      )}
    >
      <div className="flex items-start gap-2">
        {/* Drag handle */}
        <button
          {...listeners}
          {...attributes}
          className="mt-0.5 text-app-dim hover:text-app-muted cursor-grab active:cursor-grabbing transition-colors shrink-0"
          onClick={e => e.stopPropagation()}
        >
          <GripVertical size={13} />
        </button>

        <div className="flex-1 min-w-0" onClick={() => onClick(client)}>
          {/* Name */}
          <div className="flex items-center gap-2 mb-2">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-[9px] font-bold text-white shrink-0">
              {client.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            <p className="text-[13px] font-semibold text-app-text truncate">{client.name}</p>
          </div>

          {/* Amount */}
          <p className="text-[12px] font-bold text-blue-500 mb-1.5">
            {formatCurrency(client.loanAmount)}
          </p>

          {/* Occupation */}
          <p className="text-[11px] text-app-muted mb-2.5 truncate">{client.occupation}</p>

          {/* Footer */}
          <div className="flex items-center justify-between">
            <Badge status={client.status} />
            <span className={cn(
              'text-[11px] font-bold px-1.5 py-0.5 rounded-md border',
              client.creditScore >= 740 ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' :
              client.creditScore >= 680 ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' :
                                         'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20'
            )}>
              {client.creditScore}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
