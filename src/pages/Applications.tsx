import { useState } from 'react';
import { motion } from 'framer-motion';
import { Info, UserPlus } from 'lucide-react';
import { KanbanBoard } from '../components/kanban/KanbanBoard';
import { ClientModal } from '../components/clients/ClientModal';
import { AddClientModal } from '../components/clients/AddClientModal';
import { Button } from '../components/ui/Button';
import type { Client } from '../types';
import { t } from '../utils/i18n';

export function Applications() {
  const [selected, setSelected] = useState<Client | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col gap-4 h-full"
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[13px] text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/40 px-3 py-2 rounded-lg">
          <Info size={14} className="text-blue-500 shrink-0" />
          {t.kanbanHint}
        </div>
        <Button variant="primary" icon={<UserPlus size={15} />} onClick={() => setAddOpen(true)}>
          {t.addClient}
        </Button>
      </div>

      {/* Board */}
      <div className="flex-1 min-h-0">
        <KanbanBoard onClientClick={setSelected} />
      </div>

      <ClientModal client={selected} onClose={() => setSelected(null)} />
      <AddClientModal open={addOpen} onClose={() => setAddOpen(false)} />
    </motion.div>
  );
}
