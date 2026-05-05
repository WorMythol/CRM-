import { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input, Textarea } from '../ui/Input';
import type { Client } from '../../types';
import { useClients } from '../../contexts/ClientsContext';
import { useToast } from '../../contexts/ToastContext';
import { t } from '../../utils/i18n';

interface EditClientModalProps {
  client: Client | null;
  onClose: () => void;
}

export function EditClientModal({ client, onClose }: EditClientModalProps) {
  const { updateClient } = useClients();
  const { addToast } = useToast();

  const [form, setForm] = useState({
    name: '', email: '', phone: '', address: '', occupation: '',
    annualIncome: '', loanAmount: '', propertyPrice: '',
    downPayment: '', interestRate: '', termYears: '', notes: '',
  });

  useEffect(() => {
    if (client) {
      setForm({
        name: client.name, email: client.email, phone: client.phone,
        address: client.address, occupation: client.occupation,
        annualIncome: String(client.annualIncome),
        loanAmount: String(client.loanAmount),
        propertyPrice: String(client.propertyPrice),
        downPayment: String(client.downPayment),
        interestRate: String(client.interestRate),
        termYears: String(client.termYears),
        notes: client.notes,
      });
    }
  }, [client]);

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [key]: e.target.value }));

  const handleSave = () => {
    if (!client) return;
    updateClient(client.id, {
      name: form.name, email: form.email, phone: form.phone,
      address: form.address, occupation: form.occupation,
      annualIncome: Number(form.annualIncome),
      loanAmount: Number(form.loanAmount),
      propertyPrice: Number(form.propertyPrice),
      downPayment: Number(form.downPayment),
      interestRate: Number(form.interestRate),
      termYears: Number(form.termYears),
      notes: form.notes,
    });
    addToast(t.toastUpdated, 'success');
    onClose();
  };

  return (
    <Modal
      open={!!client}
      onClose={onClose}
      title={t.editTitle}
      subtitle={t.editSubtitle}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>{t.cancel}</Button>
          <Button variant="primary" onClick={handleSave}>{t.saveChanges}</Button>
        </>
      }
    >
      <div className="space-y-5">
        <div>
          <p className="text-[10px] font-semibold text-app-muted uppercase tracking-widest mb-3">{t.personalSection}</p>
          <div className="grid grid-cols-2 gap-3">
            <Input label={t.fullName} value={form.name} onChange={set('name')} className="col-span-2" />
            <Input label={t.email} type="email" value={form.email} onChange={set('email')} />
            <Input label={t.phone} value={form.phone} onChange={set('phone')} />
            <Input label={t.address} value={form.address} onChange={set('address')} className="col-span-2" />
            <Input label={t.occupation} value={form.occupation} onChange={set('occupation')} />
            <Input label={t.annualIncome} type="number" value={form.annualIncome} onChange={set('annualIncome')} suffix="€" />
          </div>
        </div>

        <div>
          <p className="text-[10px] font-semibold text-app-muted uppercase tracking-widest mb-3">{t.loanSection}</p>
          <div className="grid grid-cols-2 gap-3">
            <Input label={t.propertyPrice} type="number" value={form.propertyPrice} onChange={set('propertyPrice')} suffix="€" />
            <Input label={t.downPayment} type="number" value={form.downPayment} onChange={set('downPayment')} suffix="€" />
            <Input label={t.loanAmount} type="number" value={form.loanAmount} onChange={set('loanAmount')} suffix="€" />
            <Input label={t.interestRate} type="number" step="0.1" value={form.interestRate} onChange={set('interestRate')} suffix="%" />
            <Input label={t.term} type="number" value={form.termYears} onChange={set('termYears')} suffix="лет" />
          </div>
        </div>

        <Textarea label={t.notes} value={form.notes} onChange={set('notes')} rows={3} />
      </div>
    </Modal>
  );
}
