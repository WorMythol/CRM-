import React, { createContext, useContext, useCallback } from 'react';
import type { Client, ClientStatus, KanbanStatus, TimelineEvent } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { MOCK_CLIENTS } from '../utils/mockData';

interface ClientsContextValue {
  clients: Client[];
  addClient: (client: Client) => void;
  updateClient: (id: string, updates: Partial<Client>) => void;
  updateStatus: (id: string, status: ClientStatus, user?: string) => void;
  updateKanbanStatus: (id: string, kanbanStatus: KanbanStatus) => void;
  deleteClient: (id: string) => void;
  getClient: (id: string) => Client | undefined;
  resetToMock: () => void;
}

const ClientsContext = createContext<ClientsContextValue | null>(null);

function initClients(): Client[] {
  try {
    const stored = localStorage.getItem('crm-clients');
    if (stored) return JSON.parse(stored) as Client[];
  } catch {}
  return MOCK_CLIENTS;
}

export function ClientsProvider({ children }: { children: React.ReactNode }) {
  const [clients, setClients] = useLocalStorage<Client[]>('crm-clients', initClients());

  const addClient = useCallback((client: Client) => {
    setClients((prev) => [client, ...prev]);
  }, [setClients]);

  const updateClient = useCallback((id: string, updates: Partial<Client>) => {
    setClients((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              ...updates,
              updatedAt: new Date().toISOString(),
              timeline: [
                ...c.timeline,
                {
                  id: Math.random().toString(36).slice(2),
                  type: 'edited' as const,
                  description: 'Client information updated',
                  timestamp: new Date().toISOString(),
                  user: 'You',
                },
              ],
            }
          : c
      )
    );
  }, [setClients]);

  const updateStatus = useCallback(
    (id: string, status: ClientStatus, user = 'You') => {
      setClients((prev) =>
        prev.map((c) => {
          if (c.id !== id) return c;
          const event: TimelineEvent = {
            id: Math.random().toString(36).slice(2),
            type: 'status_changed',
            description: `Status changed to ${status.charAt(0).toUpperCase() + status.slice(1)}`,
            timestamp: new Date().toISOString(),
            user,
          };
          const kanbanStatus: KanbanStatus =
            status === 'approved' ? 'approved' : status === 'rejected' ? 'rejected' : 'in_review';
          return {
            ...c,
            status,
            kanbanStatus,
            updatedAt: new Date().toISOString(),
            timeline: [...c.timeline, event],
          };
        })
      );
    },
    [setClients]
  );

  const updateKanbanStatus = useCallback(
    (id: string, kanbanStatus: KanbanStatus) => {
      setClients((prev) =>
        prev.map((c) => {
          if (c.id !== id) return c;
          const statusMap: Record<KanbanStatus, ClientStatus> = {
            new: 'pending',
            in_review: 'pending',
            approved: 'approved',
            rejected: 'rejected',
          };
          return {
            ...c,
            kanbanStatus,
            status: statusMap[kanbanStatus],
            updatedAt: new Date().toISOString(),
          };
        })
      );
    },
    [setClients]
  );

  const deleteClient = useCallback((id: string) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  }, [setClients]);

  const getClient = useCallback(
    (id: string) => clients.find((c) => c.id === id),
    [clients]
  );

  const resetToMock = useCallback(() => {
    setClients(MOCK_CLIENTS);
  }, [setClients]);

  return (
    <ClientsContext.Provider
      value={{ clients, addClient, updateClient, updateStatus, updateKanbanStatus, deleteClient, getClient, resetToMock }}
    >
      {children}
    </ClientsContext.Provider>
  );
}

export function useClients() {
  const ctx = useContext(ClientsContext);
  if (!ctx) throw new Error('useClients must be used within ClientsProvider');
  return ctx;
}
