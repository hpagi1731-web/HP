import React from 'react';

interface SectionCardProps {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  filledCount?: number;
  totalCount?: number;
  children: React.ReactNode;
}

export function SectionCard({
  id,
  index,
  title,
  subtitle,
  filledCount,
  totalCount,
  children,
}: SectionCardProps) {
  return (
    <section
      id={id}
      className="print-section scroll-mt-24 rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
              {index}.
            </span>
            <h2 className="text-base font-bold tracking-tight text-slate-900">
              {title}
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>
        {typeof filledCount === 'number' && typeof totalCount === 'number' && (
          <span className="no-print font-mono text-xs text-slate-500 tabular-nums">
            {filledCount}/{totalCount} completed
          </span>
        )}
      </div>
      {children}
    </section>
  );
}

interface SubSectionProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  bordered?: boolean;
}

export function SubSection({
  title,
  description,
  action,
  children,
  bordered = true,
}: SubSectionProps) {
  return (
    <div className={bordered ? 'border-t border-slate-100 pt-5' : ''}>
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
          {description && (
            <p className="mt-0.5 text-xs text-slate-500">{description}</p>
          )}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

interface FieldProps {
  id: string;
  label: string;
  spanClass?: string;
  children: React.ReactNode;
}

export function Field({ id, label, spanClass = '', children }: FieldProps) {
  return (
    <div className={spanClass}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-medium text-slate-600"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

const BASE_INPUT_CLASSES =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors duration-150 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15';

interface TextInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'date' | 'tel' | 'email' | 'number';
  placeholder?: string;
  mono?: boolean;
  min?: string;
  step?: string;
}

export function TextInput({
  id,
  value,
  onChange,
  type = 'text',
  placeholder,
  mono = false,
  min,
  step,
}: TextInputProps) {
  return (
    <input
      id={id}
      name={id}
      type={type}
      value={value}
      min={min}
      step={step}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`${BASE_INPUT_CLASSES} ${mono ? 'font-mono tabular-nums' : ''}`}
    />
  );
}

interface TextAreaInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

export function TextAreaInput({
  id,
  value,
  onChange,
  placeholder,
  rows = 2,
}: TextAreaInputProps) {
  return (
    <textarea
      id={id}
      name={id}
      rows={rows}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`${BASE_INPUT_CLASSES} resize-y`}
    />
  );
}

interface SelectInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
}

export function SelectInput({
  id,
  value,
  onChange,
  options,
  placeholder = 'Select option',
}: SelectInputProps) {
  return (
    <select
      id={id}
      name={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={BASE_INPUT_CLASSES}
    >
      <option value="">{placeholder}</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
        <h3
          id="confirm-dialog-title"
          className="text-base font-bold text-slate-900"
        >
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{message}</p>
        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="whitespace-nowrap rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
