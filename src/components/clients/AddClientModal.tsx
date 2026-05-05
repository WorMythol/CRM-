import { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input, Textarea } from '../ui/Input';
import type { Client } from '../../types';
import { useClients } from '../../contexts/ClientsContext';
import { useToast } from '../../contexts/ToastContext';
import { t } from '../../utils/i18n';

interface AddClientModalProps {
  open: boolean;
  onClose: () => void;
}

interface FormState {
  name: string; email: string; phone: string; address: string;
  occupation: string; dateOfBirth: string; annualIncome: string;
  creditScore: string; propertyPrice: string; downPayment: string;
  loanAmount: string; interestRate: string; termYears: string; notes: string;
}

const defaultForm: FormState = {
  name: '', email: '', phone: '', address: '', occupation: '',
  dateOfBirth: '', annualIncome: '', creditScore: '',
  propertyPrice: '', downPayment: '', loanAmount: '',
  interestRate: '3.5', termYears: '20', notes: '',
};

export function AddClientModal({ open, onClose }: AddClientModalProps) {
  const { addClient } = useClients();
  const { addToast } = useToast();
  const [form, setForm] = useState<FormState>(defaultForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim())                                    errs.name = 'Обязательное поле';
    if (!form.email.trim())                                   errs.email = 'Обязательное поле';
    else if (!/\S+@\S+\.\S+/.test(form.email))               errs.email = 'Неверный email';
    if (!form.phone.trim())                                   errs.phone = 'Обязательное поле';
    if (!form.loanAmount || Number(form.loanAmount) <= 0)     errs.loanAmount = 'Введите сумму';
    if (!form.propertyPrice || Number(form.propertyPrice) <= 0) errs.propertyPrice = 'Введите цену';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const now = new Date().toISOString();
    const client: Client = {
      id: `c${Date.now()}`,
      name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(),
      address: form.address.trim() || 'Не указан',
      occupation: form.occupation.trim() || 'Не указана',
      dateOfBirth: form.dateOfBirth || '1990-01-01',
      annualIncome: Number(form.annualIncome) || 0,
      creditScore: Number(form.creditScore) || 700,
      propertyPrice: Number(form.propertyPrice),
      downPayment: Number(form.downPayment) || 0,
      loanAmount: Number(form.loanAmount),
      interestRate: Number(form.interestRate) || 3.5,
      termYears: Number(form.termYears) || 20,
      status: 'pending', kanbanStatus: 'new',
      notes: form.notes.trim(),
      createdAt: now, updatedAt: now,
      timeline: [{ id: `tl-${Date.now()}`, type: 'created', description: t.tlCreated, timestamp: now, user: 'Вы' }],
    };
    addClient(client);
    addToast(t.toastAdded(client.name), 'success');
    setForm(defaultForm);
    setErrors({});
    onClose();
  };

  const handleClose = () => { setForm(defaultForm); setErrors({}); onClose(); };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={t.addNewClient}
      subtitle={t.newApplication}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={handleClose}>{t.cancel}</Button>
          <Button variant="primary" onClick={handleSubmit}>{t.addBtn}</Button>
        </>
      }
    >
      <div className="space-y-5">
        <div>
          <p className="text-[10px] font-semibold text-app-muted uppercase tracking-widest mb-3">{t.personalSection}</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <Input label={t.fullName} placeholder={t.fullNamePlaceholder} value={form.name} onChange={set('name')} error={errors.name} />
            </div>
            <Input label={t.emailLabel} type="email" placeholder={t.emailPlaceholder} value={form.email} onChange={set('email')} error={errors.email} />
            <Input label={t.phoneLabel} placeholder={t.phonePlaceholder} value={form.phone} onChange={set('phone')} error={errors.phone} />
            <div className="col-span-2">
              <Input label={t.addressLabel} placeholder={t.addressPlaceholder} value={form.address} onChange={set('address')} />
            </div>
            <Input label={t.occupationLabel} placeholder={t.occupationPlaceholder} value={form.occupation} onChange={set('occupation')} />
            <Input label={t.dateOfBirth} type="date" value={form.dateOfBirth} onChange={set('dateOfBirth')} />
            <Input label={t.annualIncomeLabel} type="number" placeholder="70000" value={form.annualIncome} onChange={set('annualIncome')} suffix="€" />
            <Input label={t.creditScoreLabel} type="number" placeholder="720" min="300" max="850" value={form.creditScore} onChange={set('creditScore')} />
          </div>
        </div>

        <div>
          <p className="text-[10px] font-semibold text-app-muted uppercase tracking-widest mb-3">{t.loanSection}</p>
          <div className="grid grid-cols-2 gap-3">
            <Input label={t.propertyPriceLabel} type="number" placeholder="350000" value={form.propertyPrice} onChange={set('propertyPrice')} error={errors.propertyPrice} suffix="€" />
            <Input label={t.downPaymentLabel} type="number" placeholder="70000" value={form.downPayment} onChange={set('downPayment')} suffix="€" />
            <Input label={t.loanAmountLabel} type="number" placeholder="280000" value={form.loanAmount} onChange={set('loanAmount')} error={errors.loanAmount} suffix="€" />
            <Input label={t.interestRateLabel} type="number" step="0.1" value={form.interestRate} onChange={set('interestRate')} suffix="%" />
            <Input label={t.termYearsLabel} type="number" value={form.termYears} onChange={set('termYears')} suffix="лет" />
          </div>
        </div>

        <Textarea label={t.notesLabel} placeholder={t.notesPlaceholder} value={form.notes} onChange={set('notes')} rows={3} />
      </div>
    </Modal>
  );
}
