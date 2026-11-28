import React from 'react';
import { formatBKL } from '../engine/area';
import { DagSnapshot, LandClass } from '../engine/types';

interface CadastralMapProps {
  dags: DagSnapshot[];
  selectedDagNumber: string | null;
  onSelectDag: (dagNumber: string) => void;
  highlightedDags?: Set<string>;
}

const CLASS_COLORS: Record<
  LandClass,
  { fill: string; stroke: string; badge: string }
> = {
  Basti: { fill: '#fef3c7', stroke: '#d97706', badge: '#92400e' },
  Rupit: { fill: '#dcfce7', stroke: '#16a34a', badge: '#166534' },
  Sali: { fill: '#d1fae5', stroke: '#059669', badge: '#065f46' },
  Faringati: { fill: '#ffedd5', stroke: '#ea580c', badge: '#9a3412' },
  Jalashoy: { fill: '#dbeafe', stroke: '#2563eb', badge: '#1e40af' },
  'Govt Road': { fill: '#e2e8f0', stroke: '#475569', badge: '#1e293b' },
};

function getCentroid(points: { x: number; y: number }[]) {
  const n = points.length;
  const sum = points.reduce(
    (acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y }),
    { x: 0, y: 0 }
  );
  return { x: sum.x / n, y: sum.y / n };
}

export const CadastralMap: React.FC<CadastralMapProps> = ({
  dags,
  selectedDagNumber,
  onSelectDag,
  highlightedDags,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">
            Cadastral Map View (Mouza Beltola · Sheet No. 4)
          </h3>
          <p className="text-xs text-slate-500">
            Click any parcel (Dag) to inspect its reconstructed Chitha, Patta &amp;
            Pattadar details
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          {(Object.keys(CLASS_COLORS) as LandClass[]).map((cls) => (
            <span
              key={cls}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-slate-200 bg-white text-slate-700"
            >
              <span
                className="w-2.5 h-2.5 rounded-sm inline-block border"
                style={{
                  backgroundColor: CLASS_COLORS[cls].fill,
                  borderColor: CLASS_COLORS[cls].stroke,
                }}
              />
              {cls}
            </span>
          ))}
        </div>
      </div>

      <div className="p-3 bg-slate-50/40">
        <svg
          viewBox="0 0 700 460"
          className="w-full h-auto rounded-lg border border-slate-200 bg-[#fdfcf8]"
          role="img"
          aria-label="Interactive Assam Village Cadastral Map"
        >
          {/* Subtle survey grid */}
          <defs>
            <pattern
              id="surveyGrid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="700" height="460" fill="url(#surveyGrid)" />

          {/* Village Boundary */}
          <rect
            x="26"
            y="26"
            width="648"
            height="408"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            rx="4"
          />

          {/* Compass Rose */}
          <g transform="translate(658, 46)">
            <circle r="14" fill="white" stroke="#64748b" strokeWidth="1" />
            <path d="M 0 -10 L 3 2 L 0 -1 L -3 2 Z" fill="#0f172a" />
            <text
              x="0"
              y="10"
              textAnchor="middle"
              fontSize="7"
              fontWeight="bold"
              fill="#475569"
            >
              N
            </text>
          </g>

          {/* Dag Polygons */}
          {dags.map((dag) => {
            const isSelected = dag.dagNumber === selectedDagNumber;
            const isHighlighted = highlightedDags?.has(dag.dagNumber);
            const style = CLASS_COLORS[dag.landClass];
            const pointsAttr = dag.polygon
              .map((p) => `${p.x},${p.y}`)
              .join(' ');
            const center = getCentroid(dag.polygon);

            return (
              <g
                key={dag.dagNumber}
                onClick={() => onSelectDag(dag.dagNumber)}
                className="cursor-pointer transition-opacity hover:opacity-90"
              >
                <polygon
                  points={pointsAttr}
                  fill={style.fill}
                  stroke={
                    isSelected
                      ? '#1d4ed8'
                      : isHighlighted
                        ? '#dc2626'
                        : style.stroke
                  }
                  strokeWidth={isSelected ? 3.5 : isHighlighted ? 2.5 : 1.5}
                />
                {isSelected && (
                  <polygon
                    points={pointsAttr}
                    fill="rgba(37, 99, 235, 0.12)"
                    stroke="#1d4ed8"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                  />
                )}
                <text
                  x={center.x}
                  y={center.y - 10}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill="#0f172a"
                >
                  Dag {dag.dagNumber}
                </text>
                <text
                  x={center.x}
                  y={center.y + 6}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="600"
                  fill={style.badge}
                >
                  Patta {dag.pattaNumber} · {dag.landClass}
                </text>
                <text
                  x={center.x}
                  y={center.y + 20}
                  textAnchor="middle"
                  fontSize="9.5"
                  fill="#475569"
                >
                  {formatBKL(dag.areaLessas)}
                </text>
              </g>
            );
          })}

          {/* Scale Bar */}
          <g transform="translate(36, 444)">
            <line
              x1="0"
              y1="0"
              x2="80"
              y2="0"
              stroke="#334155"
              strokeWidth="2"
            />
            <line
              x1="0"
              y1="-4"
              x2="0"
              y2="4"
              stroke="#334155"
              strokeWidth="1.5"
            />
            <line
              x1="80"
              y1="-4"
              x2="80"
              y2="4"
              stroke="#334155"
              strokeWidth="1.5"
            />
            <text x="88" y="3" fontSize="9" fill="#475569">
              Scale 16&quot; = 1 Mile (Illustrative Cadastral Grid)
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};
