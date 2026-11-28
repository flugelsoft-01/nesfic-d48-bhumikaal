import React from 'react';
import { ArrowRight, GitCompare } from 'lucide-react';
import { formatBKL } from '../engine/area';
import { DagDiff } from '../engine/types';

interface DiffCompareViewProps {
  fromDate: string;
  toDate: string;
  onFromDateChange: (d: string) => void;
  onToDateChange: (d: string) => void;
  diffs: DagDiff[];
  onSelectDag: (dagNumber: string) => void;
}

const STATUS_BADGE: Record<DagDiff['status'], string> = {
  MODIFIED: 'bg-amber-100 text-amber-800 border-amber-200',
  SPLIT_OR_NEW: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  RETIRED: 'bg-rose-100 text-rose-800 border-rose-200',
  UNCHANGED: 'bg-slate-100 text-slate-600 border-slate-200',
};

export const DiffCompareView: React.FC<DiffCompareViewProps> = ({
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
  diffs,
  onSelectDag,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <GitCompare className="w-4 h-4 text-indigo-600" />
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Then vs. Now — Temporal Diff Comparison
            </h3>
            <p className="text-xs text-slate-500">
              Compare ownership, Patta, area, and land-class changes between any
              two historical dates
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <label className="font-medium text-slate-600">From:</label>
          <input
            type="date"
            value={fromDate}
            min="1968-04-01"
            max="2026-12-31"
            onChange={(e) => e.target.value && onFromDateChange(e.target.value)}
            className="px-2 py-1 border border-slate-300 rounded-md bg-white"
          />
          <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          <label className="font-medium text-slate-600">To:</label>
          <input
            type="date"
            value={toDate}
            min="1968-04-01"
            max="2026-12-31"
            onChange={(e) => e.target.value && onToDateChange(e.target.value)}
            className="px-2 py-1 border border-slate-300 rounded-md bg-white"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
            <tr>
              <th className="px-4 py-2.5 font-semibold">Dag No.</th>
              <th className="px-4 py-2.5 font-semibold">Status</th>
              <th className="px-4 py-2.5 font-semibold">State on {fromDate}</th>
              <th className="px-4 py-2.5 font-semibold">State on {toDate}</th>
              <th className="px-4 py-2.5 font-semibold">Detected Changes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {diffs.map((d) => (
              <tr
                key={d.dagNumber}
                onClick={() => d.toSnapshot && onSelectDag(d.dagNumber)}
                className="hover:bg-slate-50/80 cursor-pointer"
              >
                <td className="px-4 py-2.5 font-bold text-slate-900">
                  Dag {d.dagNumber}
                </td>
                <td className="px-4 py-2.5">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${STATUS_BADGE[d.status]}`}
                  >
                    {d.status.replace(/_/g, ' ')}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-slate-600">
                  {d.fromSnapshot ? (
                    <div>
                      <div className="font-medium text-slate-800">
                        Patta {d.fromSnapshot.pattaNumber} ·{' '}
                        {formatBKL(d.fromSnapshot.areaLessas)}
                      </div>
                      <div className="text-[11px]">
                        {d.fromSnapshot.pattadars.map((p) => p.name).join(', ')}
                      </div>
                    </div>
                  ) : (
                    <span className="text-slate-400 italic">Not yet created</span>
                  )}
                </td>
                <td className="px-4 py-2.5 text-slate-600">
                  {d.toSnapshot ? (
                    <div>
                      <div className="font-medium text-slate-800">
                        Patta {d.toSnapshot.pattaNumber} ·{' '}
                        {formatBKL(d.toSnapshot.areaLessas)}
                      </div>
                      <div className="text-[11px]">
                        {d.toSnapshot.pattadars.map((p) => p.name).join(', ')}
                      </div>
                    </div>
                  ) : (
                    <span className="text-slate-400 italic">Retired / Split</span>
                  )}
                </td>
                <td className="px-4 py-2.5">
                  {d.changes.length > 0 ? (
                    <ul className="list-disc list-inside space-y-0.5 text-slate-700">
                      {d.changes.map((c, idx) => (
                        <li key={idx}>{c}</li>
                      ))}
                    </ul>
                  ) : (
                    <span className="text-slate-400">No changes</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
