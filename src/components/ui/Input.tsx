import React from 'react';
import { cn } from '../../utils/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string; error?: string; icon?: React.ReactNode; suffix?: string;
}

export function Input({ label, error, icon, suffix, className, id, ...props }: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="w-full">
      {label && <label htmlFor={inputId} className="block text-[12px] font-medium text-app-muted mb-1.5">{label}</label>}
      <div className="relative">
        {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-app-dim pointer-events-none">{icon}</div>}
        <input
          id={inputId}
          className={cn(
            'w-full rounded-lg border bg-app-input text-app-text placeholder-app-dim',
            'focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/60 transition-all',
            'text-[13px] py-2 px-3',
            error ? 'border-red-400 focus:ring-red-500/20' : 'border-app-border hover:border-app-muted/40',
            icon && 'pl-9',
            suffix && 'pr-10',
            className
          )}
          {...props}
        />
        {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-app-dim pointer-events-none">{suffix}</span>}
      </div>
      {error && <p className="mt-1 text-[11px] text-red-500">{error}</p>}
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string; error?: string; options: { value: string; label: string }[];
}

export function Select({ label, error, options, className, id, ...props }: SelectProps) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="w-full">
      {label && <label htmlFor={selectId} className="block text-[12px] font-medium text-app-muted mb-1.5">{label}</label>}
      <select
        id={selectId}
        className={cn(
          'w-full rounded-lg border bg-app-input text-app-text',
          'focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/60 transition-all',
          'text-[13px] py-2 px-3',
          error ? 'border-red-400' : 'border-app-border hover:border-app-muted/40',
          className
        )}
        {...props}
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {error && <p className="mt-1 text-[11px] text-red-500">{error}</p>}
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string; error?: string;
}

export function Textarea({ label, error, className, id, ...props }: TextareaProps) {
  const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="w-full">
      {label && <label htmlFor={textareaId} className="block text-[12px] font-medium text-app-muted mb-1.5">{label}</label>}
      <textarea
        id={textareaId}
        className={cn(
          'w-full rounded-lg border bg-app-input text-app-text placeholder-app-dim',
          'focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/60 transition-all',
          'text-[13px] py-2 px-3 resize-none',
          error ? 'border-red-400' : 'border-app-border hover:border-app-muted/40',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-[11px] text-red-500">{error}</p>}
    </div>
  );
}
