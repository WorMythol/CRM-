import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { KanbanCard } from './KanbanCard';
import type { Client, KanbanColumn as KanbanColumnType } from '../../types';
import { cn } from '../../utils/cn';
import { t } from '../../utils/i18n';

const topBorder: Record<string, string> = {
  new:       'border-t-blue-500',
  in_review: 'border-t-amber-500',
  approved:  'border-t-emerald-500',
  rejected:  'border-t-red-500',
};

const countBg: Record<string, string> = {
  new:       'bg-blue-500/15 text-blue-500',
  in_review: 'bg-amber-500/15 text-amber-500',
  approved:  'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  rejected:  'bg-red-500/15 text-red-500',
};

const headerText: Record<string, string> = {
  new:       'text-blue-600 dark:text-blue-400',
  in_review: 'text-amber-600 dark:text-amber-400',
  approved:  'text-emerald-600 dark:text-emerald-400',
  rejected:  'text-red-600 dark:text-red-400',
};

interface KanbanColumnProps {
  column: KanbanColumnType;
  clients: Client[];
  isOver: boolean;
  onClientClick: (client: Client) => void;
}

export function KanbanColumn({ column, clients, isOver, onClientClick }: KanbanColumnProps) {
  const { setNodeRef } = useDroppable({ id: column.id });

  return (
    <div className="flex flex-col min-h-0">
      {/* Header */}
      <div className={cn(
        'flex items-center justify-between px-3.5 py-3 rounded-t-xl border-t-2 border-x border-app-border bg-app-card',
        topBorder[column.id]
      )}>
        <span className={cn('text-[13px] font-semibold', headerText[column.id])}>{column.label}</span>
        <span className={cn('text-[11px] font-bold px-2 py-0.5 rounded-full', countBg[column.id])}>
          {clients.length}
        </span>
      </div>

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        className={cn(
          'flex-1 border-b border-x border-app-border rounded-b-xl p-2 space-y-2 min-h-[200px] transition-all overflow-y-auto',
          isOver ? 'bg-blue-500/5 border-blue-500/30' : 'bg-app-bg'
        )}
      >
        <SortableContext items={clients.map(c => c.id)} strategy={verticalListSortingStrategy}>
          {clients.length === 0 ? (
            <div className="flex items-center justify-center h-24 text-[12px] text-app-dim border-2 border-dashed border-app-border rounded-lg">
              {t.dropHere}
            </div>
          ) : (
            clients.map(client => (
              <KanbanCard key={client.id} client={client} onClick={onClientClick} />
            ))
          )}
        </SortableContext>
      </div>
    </div>
  );
}
