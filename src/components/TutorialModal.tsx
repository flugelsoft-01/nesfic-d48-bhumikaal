import React from 'react';
import {
  BookOpen,
  Calendar,
  FileText,
  GitBranch,
  GitCompare,
  Layers,
  X,
} from 'lucide-react';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TutorialModal: React.FC<TutorialModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-modal-title"
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full max-h-[88vh] overflow-y-auto">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-50 text-indigo-700">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2
                id="tutorial-modal-title"
                className="text-base font-bold text-slate-900"
              >
                How BhumiKaal Works — User Tutorial
              </h2>
              <p className="text-xs text-slate-500">
                NESFIC-D-48 · Land Record Time Machine for Assam
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="Close tutorial"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-xs text-slate-700 leading-relaxed">
          <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100">
            <h3 className="font-bold text-indigo-950 mb-1">
              What This Application Does
            </h3>
            <p className="text-indigo-900">
              <strong>BhumiKaal</strong> reconstructs the historical state of
              every <strong>Dag, Patta, Pattadar, area (Bigha-Katha-Lessa),
              land class, and cadastral map boundary</strong> as it existed on
              any user-selected past date by replaying an immutable bitemporal
              ledger of settlement, inheritance, sale mutation, Batwara
              partition, resurvey, and acquisition events.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 text-sm">
              Step-by-Step Guide
            </h3>

            <div className="flex gap-3 p-3 rounded-lg border border-slate-200">
              <Calendar className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-slate-900">
                  1. Pick a Historical Date or Milestone
                </div>
                <p className="text-slate-600 mt-0.5">
                  Use the <strong>Date Picker</strong>, drag the{' '}
                  <strong>Year Slider (1968–2026)</strong>, click any{' '}
                  <strong>Milestone Chip</strong> (e.g.,{' '}
                  <em>1986 · partition batwara</em>), or press{' '}
                  <strong>Play Timeline</strong> to watch the village evolve.
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-3 rounded-lg border border-slate-200">
              <Layers className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-slate-900">
                  2. Inspect the Cadastral Map &amp; Chitha
                </div>
                <p className="text-slate-600 mt-0.5">
                  Click any parcel (Dag) on the interactive map or in the{' '}
                  <strong>Village Chitha Register</strong> table below to view
                  its Pattadars, share percentages, area in B-K-L / m² / ha, and
                  supporting Mutation Order citation.
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-3 rounded-lg border border-slate-200">
              <GitCompare className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-slate-900">
                  3. Compare &ldquo;Then vs. Now&rdquo;
                </div>
                <p className="text-slate-600 mt-0.5">
                  Open the <strong>Then vs. Now Diff</strong> tab and select any
                  two dates (e.g., 1970 vs. 2026) to see every modified, split,
                  or retired Dag highlighted side by side.
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-3 rounded-lg border border-slate-200">
              <GitBranch className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-slate-900">
                  4. Trace Dag Lineage &amp; Export
                </div>
                <p className="text-slate-600 mt-0.5">
                  Use the <strong>Dag Lineage</strong> tab to trace a
                  present-day parcel (like Dag 102/402) back to its 1968 parent
                  Dag, or click <strong>Export Report</strong> in the Chitha
                  Inspector for a printable summary.
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-3 rounded-lg bg-amber-50 border border-amber-200">
              <FileText className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-amber-900">
                <strong>Authoritative Notice:</strong> Reconstructed views are
                indicative for verification and research and do not replace
                legally authenticated Dharitree/ILRMS certified copies.
              </div>
            </div>
          </div>
        </div>

        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 cursor-pointer"
          >
            Got It — Start Exploring
          </button>
        </div>
      </div>
    </div>
  );
};
