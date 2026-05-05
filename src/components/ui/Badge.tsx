import { cn } from '../../utils/cn';
import type { ClientStatus } from '../../types';
import { t } from '../../utils/i18n';

const styles: Record<ClientStatus, string> = {
  approved: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30',
  pending:  'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30',
  rejected: 'bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/30',
};

const dots: Record<ClientStatus, string> = {
  approved: 'bg-emerald-500',
  pending:  'bg-amber-500',
  rejected: 'bg-red-500',
};

const labels: Record<ClientStatus, string> = {
  approved: t.statusApproved,
  pending:  t.statusPending,
  rejected: t.statusRejected,
};

export function Badge({ status, className }: { status: ClientStatus; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2 py-[3px] rounded-full text-[11px] font-semibold', styles[status], className)}>
      <span className={cn('w-1.5 h-1.5 rounded-full', dots[status])} />
      {labels[status]}
    </span>
  );
}
