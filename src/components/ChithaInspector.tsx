import React from 'react';
import { FileText, Printer, UserCheck } from 'lucide-react';
import { formatBKL, toHectares, toSqMeters } from '../engine/area';
import { DagSnapshot, LandEvent } from '../engine/types';

interface ChithaInspectorProps {
  dag: DagSnapshot | undefined;
  targetDate: string;
  eventsApplied: LandEvent[];
  onPrintSummary: () => void;
}

export const ChithaInspector: React.FC<ChithaInspectorProps> = ({
  dag,
  targetDate,
  eventsApplied,
  onPrintSummary,
}) => {
  if (!dag) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 text-center text-sm text-slate-500">
        Select a Dag on the cadastral map or from the Chitha register below to
        inspect its historical record as of <strong>{targetDate}</strong>.
      </div>
    );
  }

  const lastEvt = eventsApplied.find((e) => e.id === dag.lastEventId);

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-indigo-600" />
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Reconstructed Chitha &amp; Jamabandi — Dag {dag.dagNumber}
            </h3>
            <p className="text-xs text-slate-500">
              As of <span className="font-mono font-semibold">{targetDate}</span>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onPrintSummary}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" /> Export Report
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
            <div className="text-[11px] text-slate-500">Dag Number</div>
            <div className="text-base font-bold text-slate-900">
              {dag.dagNumber}
            </div>
            {dag.parentDagNumber && (
              <div className="text-[10px] text-indigo-600">
                Parent Dag: {dag.parentDagNumber}
              </div>
            )}
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
            <div className="text-[11px] text-slate-500">Patta No. &amp; Type</div>
            <div className="text-base font-bold text-slate-900">
              {dag.pattaNumber}
            </div>
            <div className="text-[10px] text-slate-600">{dag.pattaType}</div>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
            <div className="text-[11px] text-slate-500">Area (B-K-L)</div>
            <div className="text-base font-bold text-slate-900">
              {formatBKL(dag.areaLessas)}
            </div>
            <div className="text-[10px] text-slate-600">
              {toSqMeters(dag.areaLessas)} m² ({toHectares(dag.areaLessas)} ha)
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
            <div className="text-[11px] text-slate-500">Land Class &amp; Rev.</div>
            <div className="text-base font-bold text-slate-900">
              {dag.landClass}
            </div>
            <div className="text-[10px] text-slate-600">
              ₹{dag.revenueInr.toFixed(2)} / yr
            </div>
          </div>
        </div>

        {/* Pattadars */}
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2">
            <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
            Recorded Pattadar(s) on {targetDate}
          </div>
          <div className="border border-slate-200 rounded-lg divide-y divide-slate-100">
            {dag.pattadars.map((p) => (
              <div
                key={p.id}
                className="px-3 py-2 flex items-center justify-between text-xs"
              >
                <div>
                  <span className="font-semibold text-slate-900">{p.name}</span>
                  <span className="text-slate-500 ml-2">({p.guardianName})</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold">
                  {p.sharePercent}% share
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Provenance / Source Citation */}
        {lastEvt && (
          <div className="p-3 rounded-lg bg-indigo-50/60 border border-indigo-100 text-xs space-y-1">
            <div className="font-semibold text-indigo-900">
              Provenance &amp; Supporting Order ({lastEvt.id})
            </div>
            <div className="text-indigo-800">{lastEvt.summary}</div>
            <div className="text-[11px] text-indigo-700 flex flex-wrap gap-x-4 gap-y-1 pt-1">
              <span>
                <strong>Order Ref:</strong> {lastEvt.orderRef}
              </span>
              <span>
                <strong>Source:</strong> {lastEvt.sourceRecord}
              </span>
              <span>
                <strong>Effective:</strong> {lastEvt.effectiveDate} |{' '}
                <strong>Recorded:</strong> {lastEvt.recordedDate}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
