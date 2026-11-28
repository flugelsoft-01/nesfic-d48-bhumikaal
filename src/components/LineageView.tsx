import React from 'react';
import { GitBranch } from 'lucide-react';
import { formatBKL } from '../engine/area';
import { LineageNode } from '../engine/types';

interface LineageViewProps {
  selectedDag: string;
  nodes: LineageNode[];
  onJumpToDate: (date: string) => void;
}

export const LineageView: React.FC<LineageViewProps> = ({
  selectedDag,
  nodes,
  onJumpToDate,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/80 flex items-center gap-2">
        <GitBranch className="w-4 h-4 text-indigo-600" />
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Dag Genealogy &amp; Mutation Lineage — Dag {selectedDag}
          </h3>
          <p className="text-xs text-slate-500">
            Complete parent-to-child chain of title, splits, and orders. Click
            any node to travel to that date.
          </p>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {nodes.map((node, i) => (
          <div
            key={`${node.eventId}-${node.dagNumber}-${i}`}
            onClick={() => onJumpToDate(node.eventDate)}
            className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="px-2.5 py-1 rounded-md bg-indigo-100 text-indigo-800 font-mono text-xs font-bold">
                {node.eventDate}
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">
                  Dag {node.dagNumber} · Patta {node.pattaNumber} (
                  {formatBKL(node.areaLessas)})
                </div>
                <div className="text-[11px] text-slate-600">
                  {node.eventType.replace(/_/g, ' ')} — {node.orderRef}
                </div>
              </div>
            </div>
            <div className="text-[11px] text-slate-500">
              {node.parents.length > 0 && (
                <span>From: Dag {node.parents.join(', ')}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
