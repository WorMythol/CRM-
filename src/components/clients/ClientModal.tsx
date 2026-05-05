import { useState } from 'react';
import {
  Phone, Mail, MapPin, Briefcase, Calendar, CreditCard,
  Home, TrendingUp, CheckCircle, XCircle, Clock, Edit2, Trash2
} from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ClientTimeline } from './ClientTimeline';
import { EditClientModal } from './EditClientModal';
import type { Client, ClientStatus } from '../../types';
import { formatCurrency, formatDate, formatPercent } from '../../utils/formatters';
import { calculateLoan } from '../../utils/calculations';
import { useClients } from '../../contexts/ClientsContext';
import { useToast } from '../../contexts/ToastContext';
import { cn } from '../../utils/cn';
import { t } from '../../utils/i18n';

interface ClientModalProps {
  client: Client | null;
  onClose: () => void;
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-app-dim mt-0.5 shrink-0">{icon}</span>
      <div>
        <p className="text-[11px] text-app-muted mb-0.5">{label}</p>
        <p className="text-[13px] font-medium text-app-text">{value}</p>
      </div>
    </div>
  );
}

export function ClientModal({ client, onClose }: ClientModalProps) {
  const { updateStatus, deleteClient } = useClients();
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState<'overview' | 'timeline'>('overview');
  const [editOpen, setEditOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!client) return null;

  const calc = calculateLoan(client.propertyPrice, client.downPayment, client.interestRate, client.termYears);

  const handleStatus = (status: ClientStatus) => {
    updateStatus(client.id, status);
    addToast(
      t.toastStatusChanged(status === 'approved' ? t.statusApproved : status === 'rejected' ? t.statusRejected : t.statusPending),
      status === 'approved' ? 'success' : status === 'rejected' ? 'error' : 'info'
    );
  };

  const handleDelete = () => {
    if (!confirmDelete) { setConfirmDelete(true); setTimeout(() => setConfirmDelete(false), 3000); return; }
    deleteClient(client.id);
    addToast(t.toastDeleted, 'info');
    onClose();
  };

  return (
    <>
      <Modal
        open={!!client}
        onClose={onClose}
        size="xl"
        title={client.name}
        subtitle={`${t.appliedDate}: ${formatDate(client.createdAt)} · #${client.id.toUpperCase()}`}
        footer={
          <div className="flex items-center justify-between w-full">
            <Button
              variant={confirmDelete ? 'danger' : 'ghost'}
              size="sm"
              icon={<Trash2 size={13} />}
              onClick={handleDelete}
            >
              {confirmDelete ? t.confirmDelete : t.delete}
            </Button>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" icon={<Edit2 size={13} />} onClick={() => setEditOpen(true)}>
                {t.edit}
              </Button>
              <Button
                variant="danger"
                size="sm"
                icon={<XCircle size={13} />}
                onClick={() => handleStatus('rejected')}
                disabled={client.status === 'rejected'}
              >
                {t.reject}
              </Button>
              <Button
                variant="success"
                size="sm"
                icon={<CheckCircle size={13} />}
                onClick={() => handleStatus('approved')}
                disabled={client.status === 'approved'}
              >
                {t.approve}
              </Button>
            </div>
          </div>
        }
      >
        {/* Status bar */}
        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-app-border">
          <Badge status={client.status} />
          <button
            onClick={() => handleStatus('pending')}
            className={cn(
              'flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full border transition-colors',
              client.status === 'pending'
                ? 'border-amber-500/30 bg-amber-500/10 text-amber-500'
                : 'border-app-border text-app-muted hover:text-app-text'
            )}
          >
            <Clock size={10} /> {t.setPending}
          </button>
          <span className="ml-auto text-[13px] text-app-muted">
            {t.creditScore}:&nbsp;
            <span className={cn(
              'font-bold',
              client.creditScore >= 740 ? 'text-emerald-500' :
              client.creditScore >= 680 ? 'text-amber-500' : 'text-red-500'
            )}>
              {client.creditScore}
            </span>
          </span>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-5 bg-app-hover p-1 rounded-lg w-fit border border-app-border">
          {(['overview', 'timeline'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'px-4 py-1.5 rounded-md text-[12px] font-medium transition-all',
                activeTab === tab
                  ? 'bg-app-card text-app-text shadow-sm'
                  : 'text-app-muted hover:text-app-text'
              )}
            >
              {tab === 'overview' ? t.overview : t.timeline}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-[10px] font-semibold text-app-muted uppercase tracking-widest mb-3">
                {t.personalInfo}
              </p>
              <div className="space-y-3">
                <InfoRow icon={<Mail size={14} />}      label={t.email}       value={client.email} />
                <InfoRow icon={<Phone size={14} />}     label={t.phone}       value={client.phone} />
                <InfoRow icon={<Calendar size={14} />}  label={t.dateOfBirth} value={formatDate(client.dateOfBirth)} />
                <InfoRow icon={<MapPin size={14} />}    label={t.address}     value={client.address} />
                <InfoRow icon={<Briefcase size={14} />} label={t.occupation}  value={client.occupation} />
                <InfoRow icon={<TrendingUp size={14} />}label={t.annualIncome} value={formatCurrency(client.annualIncome)} />
              </div>
            </div>

            <div>
              <p className="text-[10px] font-semibold text-app-muted uppercase tracking-widest mb-3">
                {t.loanDetails}
              </p>
              <div className="space-y-3">
                <InfoRow icon={<Home size={14} />}       label={t.propertyPrice} value={formatCurrency(client.propertyPrice)} />
                <InfoRow icon={<CreditCard size={14} />} label={t.downPayment}   value={formatCurrency(client.downPayment)} />
                <InfoRow icon={<CreditCard size={14} />} label={t.loanAmount}    value={formatCurrency(client.loanAmount)} />
                <InfoRow icon={<TrendingUp size={14} />} label={t.interestRate}  value={formatPercent(client.interestRate)} />
                <InfoRow icon={<Calendar size={14} />}   label={t.term}          value={`${client.termYears} лет`} />
              </div>

              {/* Calculated */}
              <div className="mt-4 p-3 bg-app-hover border border-app-border rounded-xl space-y-2.5">
                {[
                  { label: t.monthlyPayment, value: formatCurrency(calc.monthlyPayment), highlight: true },
                  { label: t.totalPayment,   value: formatCurrency(calc.totalPayment) },
                  { label: t.ltvRatio,       value: formatPercent(calc.ltvRatio),
                    valueClass: calc.ltvRatio <= 70 ? 'text-emerald-500' : calc.ltvRatio <= 85 ? 'text-amber-500' : 'text-red-500' },
                ].map(row => (
                  <div key={row.label} className="flex justify-between items-center">
                    <span className="text-[12px] text-app-muted">{row.label}</span>
                    <span className={cn('text-[13px] font-bold', row.highlight ? 'text-blue-500' : row.valueClass ?? 'text-app-text2')}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {client.notes && (
              <div className="md:col-span-2">
                <p className="text-[10px] font-semibold text-app-muted uppercase tracking-widest mb-2">{t.notes}</p>
                <p className="text-[13px] text-app-text2 bg-app-hover border border-app-border p-3 rounded-lg leading-relaxed">
                  {client.notes}
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'timeline' && <ClientTimeline events={client.timeline} />}
      </Modal>

      <EditClientModal client={editOpen ? client : null} onClose={() => setEditOpen(false)} />
    </>
  );
}
