import {
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  FolderOpen,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import type { PDTab, SavedDraft } from '../types/drafts';
import {
  formatDraftTimestamp,
  getDraftSummaryMeta,
  getTabShortLabel,
} from '../utils/draftStorage';

type DraftFilter = 'all' | PDTab;

interface DraftsPanelProps {
  drafts: SavedDraft[];
  activeDraftId: string;
  activeTab: PDTab;
  onSelectDraft: (draft: SavedDraft) => void;
  onCreateDraft: (tab: PDTab) => void;
  onDuplicateDraft: (draft: SavedDraft) => void;
  onExportDraftPdf: (draft: SavedDraft) => void;
  onRequestDeleteDraft: (draft: SavedDraft) => void;
}

export const DraftsPanel: React.FC<DraftsPanelProps> = ({
  drafts,
  activeDraftId,
  activeTab,
  onSelectDraft,
  onCreateDraft,
  onDuplicateDraft,
  onExportDraftPdf,
  onRequestDeleteDraft,
}) => {
  const [expanded, setExpanded] = useState(true);
  const [filter, setFilter] = useState<DraftFilter>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    let salaried = 0;
    let business = 0;
    let cash_salary = 0;
    for (const d of drafts) {
      if (d.tab === 'salaried') salaried += 1;
      else if (d.tab === 'business') business += 1;
      else cash_salary += 1;
    }
    return {
      all: drafts.length,
      salaried,
      business,
      cash_salary,
    };
  }, [drafts]);

  const enrichedDrafts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return drafts
      .filter((d) => (filter === 'all' ? true : d.tab === filter))
      .map((draft) => ({ draft, meta: getDraftSummaryMeta(draft) }))
      .filter(({ meta }) => {
        if (!q) return true;
        return (
          meta.title.toLowerCase().includes(q) ||
          meta.appNo.toLowerCase().includes(q) ||
          meta.tabLabel.toLowerCase().includes(q)
        );
      });
  }, [drafts, filter, query]);

  const targetCreateTab: PDTab = filter === 'all' ? activeTab : filter;

  return (
    <section
      id="saved-drafts-panel"
      aria-label="Saved Drafts"
      className="no-print scroll-mt-20 rounded-xl border border-slate-200 bg-white"
    >
      {/* Panel Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <FolderOpen className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-2">
              <h2 className="text-sm font-bold tracking-tight text-slate-900">
                Saved Drafts
              </h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {drafts.length} {drafts.length === 1 ? 'form' : 'forms'}
              </span>
              <span className="hidden text-xs text-slate-400 sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden text-xs text-slate-500 sm:inline">
                Switch between forms anytime
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onCreateDraft(targetCreateTab);
              setExpanded(true);
            }}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>New {getTabShortLabel(targetCreateTab)}</span>
          </button>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls="saved-drafts-list"
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            <span>{expanded ? 'Hide' : 'Show'}</span>
            {expanded ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Filter & List Body */}
      {expanded && (
        <div id="saved-drafts-list" className="border-t border-slate-100">
          {/* Filters + Search */}
          <div className="flex flex-col gap-2.5 border-b border-slate-100 bg-slate-50/70 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div
              role="group"
              aria-label="Filter drafts by form type"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-0.5"
            >
              {(
                [
                  { key: 'all', label: 'All', count: counts.all },
                  { key: 'salaried', label: 'Salaried', count: counts.salaried },
                  { key: 'business', label: 'Business', count: counts.business },
                  {
                    key: 'cash_salary',
                    label: 'Cash Salary',
                    count: counts.cash_salary,
                  },
                ] as const
              ).map((item) => {
                const isSelected = filter === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFilter(item.key)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search applicant or app no..."
                aria-label="Search saved drafts"
                className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
              />
            </div>
          </div>

          {/* Draft Rows */}
          {enrichedDrafts.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 px-4 py-8 text-center">
              <p className="text-xs font-medium text-slate-600">
                No drafts match this filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  onCreateDraft(targetCreateTab);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Create {getTabShortLabel(targetCreateTab)} Draft</span>
              </button>
            </div>
          ) : (
            <ul className="max-h-72 divide-y divide-slate-100 overflow-y-auto">
              {enrichedDrafts.map(({ draft, meta }) => {
                const isActive = draft.id === activeDraftId;
                const updatedLabel = formatDraftTimestamp(draft.updatedAt);
                return (
                  <li
                    key={draft.id}
                    className={`flex items-center justify-between gap-3 px-4 py-2.5 transition-colors sm:px-5 ${
                      isActive ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectDraft(draft)}
                      className="min-w-0 flex-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 rounded-md"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span
                          className={`truncate text-sm font-semibold ${
                            isActive ? 'text-blue-900' : 'text-slate-900'
                          }`}
                        >
                          {meta.title}
                        </span>
                        {isActive && (
                          <span className="text-xs font-semibold text-blue-700">
                            · Open now
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                        <span className="font-medium text-slate-600">
                          {meta.tabShortLabel}
                        </span>
                        {meta.appNo && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {meta.appNo}
                            </span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {meta.percent}% ({meta.filled}/{meta.total})
                        </span>
                        {updatedLabel && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{updatedLabel}</span>
                          </>
                        )}
                      </div>
                    </button>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onExportDraftPdf(draft)}
                        title="Download PDF for this draft"
                        aria-label={`Download PDF for ${meta.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-slate-500 transition-colors hover:border-slate-200 hover:bg-white hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDuplicateDraft(draft)}
                        title="Duplicate draft"
                        aria-label={`Duplicate ${meta.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-slate-500 transition-colors hover:border-slate-200 hover:bg-white hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRequestDeleteDraft(draft)}
                        title="Delete draft"
                        aria-label={`Delete ${meta.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </section>
  );
};
