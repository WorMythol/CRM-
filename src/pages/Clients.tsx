import { useState } from 'react';
import { motion } from 'framer-motion';
import { ClientTable } from '../components/clients/ClientTable';
import { ClientModal } from '../components/clients/ClientModal';
import { AddClientModal } from '../components/clients/AddClientModal';
import type { Client } from '../types';
import { useClients } from '../contexts/ClientsContext';

export function Clients() {
  const { clients } = useClients();
  const [selected, setSelected] = useState<Client | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="max-w-[1400px]"
    >
      <ClientTable
        clients={clients}
        onSelect={setSelected}
        onAdd={() => setAddOpen(true)}
      />

      <ClientModal
        client={selected}
        onClose={() => setSelected(null)}
      />

      <AddClientModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
      />
    </motion.div>
  );
}
