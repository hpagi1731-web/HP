import { Plus, Trash2 } from 'lucide-react';
import React from 'react';

export interface TableColumn<T> {
  key: keyof T;
  label: string;
  placeholder?: string;
  widthClass?: string;
  type?: 'text' | 'tel' | 'select';
  options?: string[];
  mono?: boolean;
  alignRight?: boolean;
}

interface DynamicTableProps<T extends { id: string }> {
  title: string;
  subtitle?: string;
  addLabel: string;
  emptyMessage: string;
  indexHeader?: string;
  formatIndex?: (idx: number) => string;
  columns: TableColumn<T>[];
  rows: T[];
  minTableWidthClass?: string;
  footer?: React.ReactNode;
  onAddRow: () => void;
  onRemoveRow: (id: string) => void;
  onUpdateRow: (id: string, key: keyof T, value: string) => void;
}

export function DynamicTable<T extends { id: string }>({
  title,
  subtitle,
  addLabel,
  emptyMessage,
  indexHeader = 'Sr.',
  formatIndex = (idx) => String(idx + 1),
  columns,
  rows,
  minTableWidthClass = 'min-w-[600px]',
  footer,
  onAddRow,
  onRemoveRow,
  onUpdateRow,
}: DynamicTableProps<T>) {
  return (
    <div>
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
        </div>
        <button
          type="button"
          onClick={onAddRow}
          className="no-print inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:border-blue-200 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{addLabel}</span>
        </button>
      </div>

      {rows.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50/70 px-4 py-6 text-center">
          <p className="text-xs text-slate-500">{emptyMessage}</p>
          <button
            type="button"
            onClick={onAddRow}
            className="no-print mt-3 inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{addLabel}</span>
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className={`w-full border-collapse text-left ${minTableWidthClass}`}>
            <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="w-20 border-b border-slate-200 px-3 py-2.5 whitespace-nowrap">
                  {indexHeader}
                </th>
                {columns.map((col) => (
                  <th
                    key={String(col.key)}
                    className={`border-b border-slate-200 px-2.5 py-2.5 whitespace-nowrap ${
                      col.widthClass ?? ''
                    } ${col.alignRight ? 'text-right' : ''}`}
                  >
                    {col.label}
                  </th>
                ))}
                <th className="no-print w-10 border-b border-slate-200 px-2 py-2.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {rows.map((row, idx) => (
                <tr key={row.id} className="transition-colors hover:bg-slate-50/70">
                  <td className="px-3 py-2 font-mono text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap">
                    {formatIndex(idx)}
                  </td>
                  {columns.map((col) => {
                    const cellVal = String(row[col.key] ?? '');
                    return (
                      <td key={String(col.key)} className="px-2 py-1.5">
                        {col.type === 'select' ? (
                          <select
                            aria-label={`${col.label} row ${idx + 1}`}
                            value={cellVal}
                            onChange={(e) => onUpdateRow(row.id, col.key, e.target.value)}
                            className="w-full rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-900 transition-colors focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                          >
                            <option value="">Select</option>
                            {(col.options ?? []).map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type={col.type ?? 'text'}
                            aria-label={`${col.label} row ${idx + 1}`}
                            value={cellVal}
                            placeholder={col.placeholder}
                            onChange={(e) => onUpdateRow(row.id, col.key, e.target.value)}
                            className={`w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15 ${
                              col.mono ? 'font-mono tabular-nums' : ''
                            } ${col.alignRight ? 'text-right' : ''}`}
                          />
                        )}
                      </td>
                    );
                  })}
                  <td className="no-print px-2 py-1.5 text-center">
                    <button
                      type="button"
                      onClick={() => onRemoveRow(row.id)}
                      aria-label={`Remove row ${idx + 1}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            {footer && (
              <tfoot className="border-t border-slate-200 bg-slate-50/90 text-xs font-semibold text-slate-800">
                {footer}
              </tfoot>
            )}
          </table>
        </div>
      )}
    </div>
  );
}
