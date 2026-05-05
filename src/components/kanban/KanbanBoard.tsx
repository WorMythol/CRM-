import { useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core';
import { KanbanColumn } from './KanbanColumn';
import { KanbanCard } from './KanbanCard';
import type { Client, KanbanStatus, KanbanColumn as KanbanColumnType } from '../../types';
import { useClients } from '../../contexts/ClientsContext';
import { useToast } from '../../contexts/ToastContext';
import { t } from '../../utils/i18n';

const COLUMNS: KanbanColumnType[] = [
  { id: 'new',       label: t.colNew,      color: 'text-blue-600 dark:text-blue-400',    bgColor: 'bg-blue-50 dark:bg-blue-900/20' },
  { id: 'in_review', label: t.colInReview, color: 'text-amber-600 dark:text-amber-400',  bgColor: 'bg-amber-50 dark:bg-amber-900/20' },
  { id: 'approved',  label: t.colApproved, color: 'text-emerald-600 dark:text-emerald-400', bgColor: 'bg-emerald-50 dark:bg-emerald-900/20' },
  { id: 'rejected',  label: t.colRejected, color: 'text-red-600 dark:text-red-400',      bgColor: 'bg-red-50 dark:bg-red-900/20' },
];

interface KanbanBoardProps {
  onClientClick: (client: Client) => void;
}

export function KanbanBoard({ onClientClick }: KanbanBoardProps) {
  const { clients, updateKanbanStatus } = useClients();
  const { addToast } = useToast();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [overId, setOverId] = useState<KanbanStatus | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const activeClient = activeId ? clients.find(c => c.id === activeId) : null;

  const handleDragStart = ({ active }: DragStartEvent) => setActiveId(active.id as string);

  const handleDragOver = ({ over }: DragOverEvent) => {
    if (!over) { setOverId(null); return; }
    const id = over.id as string;
    const colIds: KanbanStatus[] = ['new', 'in_review', 'approved', 'rejected'];
    if (colIds.includes(id as KanbanStatus)) {
      setOverId(id as KanbanStatus);
    } else {
      const overClient = clients.find(c => c.id === id);
      if (overClient) setOverId(overClient.kanbanStatus);
    }
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveId(null);
    setOverId(null);
    if (!over) return;

    const draggedClient = clients.find(c => c.id === active.id);
    if (!draggedClient) return;

    const id = over.id as string;
    const colIds: KanbanStatus[] = ['new', 'in_review', 'approved', 'rejected'];
    let targetColumn: KanbanStatus | null = null;
    if (colIds.includes(id as KanbanStatus)) {
      targetColumn = id as KanbanStatus;
    } else {
      const overClient = clients.find(c => c.id === id);
      if (overClient) targetColumn = overClient.kanbanStatus;
    }

    if (targetColumn && targetColumn !== draggedClient.kanbanStatus) {
      updateKanbanStatus(draggedClient.id, targetColumn);
      const colLabel = COLUMNS.find(c => c.id === targetColumn)?.label ?? targetColumn;
      addToast(t.movedTo(colLabel), 'success');
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 h-full">
        {COLUMNS.map(col => {
          const colClients = clients.filter(c => c.kanbanStatus === col.id);
          return (
            <KanbanColumn
              key={col.id}
              column={col}
              clients={colClients}
              isOver={overId === col.id}
              onClientClick={onClientClick}
            />
          );
        })}
      </div>

      <DragOverlay>
        {activeClient && <KanbanCard client={activeClient} onClick={() => {}} isDragging />}
      </DragOverlay>
    </DndContext>
  );
}
