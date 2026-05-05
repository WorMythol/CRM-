import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';
import type { ToastType } from '../../types';
import { cn } from '../../utils/cn';

const icons: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle size={15} className="text-emerald-500 shrink-0" />,
  error:   <XCircle size={15} className="text-red-500 shrink-0" />,
  info:    <Info size={15} className="text-blue-500 shrink-0" />,
  warning: <AlertTriangle size={15} className="text-amber-500 shrink-0" />,
};

const stripes: Record<ToastType, string> = {
  success: 'bg-emerald-500', error: 'bg-red-500', info: 'bg-blue-500', warning: 'bg-amber-500',
};

export function ToastContainer() {
  const { toasts, removeToast } = useToast();
  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="pointer-events-auto relative overflow-hidden flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border border-app-border min-w-[280px] max-w-sm bg-app-card"
          >
            <div className={cn('absolute left-0 top-0 bottom-0 w-[3px]', stripes[toast.type])} />
            {icons[toast.type]}
            <p className="text-[13px] text-app-text flex-1 pl-1">{toast.message}</p>
            <button onClick={() => removeToast(toast.id)} className="p-0.5 rounded hover:bg-app-hover text-app-dim hover:text-app-text transition-colors">
              <X size={13} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
