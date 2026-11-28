import React from 'react';
import { Calendar, Pause, Play, RotateCcw } from 'lucide-react';
import { LandEvent } from '../engine/types';

interface TimeScrubberProps {
  targetDate: string;
  onDateChange: (date: string) => void;
  events: LandEvent[];
  isPlaying: boolean;
  onTogglePlay: () => void;
}

const MIN_YEAR = 1968;
const MAX_YEAR = 2026;

export const TimeScrubber: React.FC<TimeScrubberProps> = ({
  targetDate,
  onDateChange,
  events,
  isPlaying,
  onTogglePlay,
}) => {
  const currentYear = parseInt(targetDate.slice(0, 4), 10) || MAX_YEAR;

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-indigo-50 text-indigo-700">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Historical Time-Travel Selector
            </h2>
            <p className="text-xs text-slate-500">
              Scrub across 1968–2026 or pick any exact date to reconstruct the
              village &amp; parcel state
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="date"
            value={targetDate}
            min="1968-04-01"
            max="2026-12-31"
            onChange={(e) => e.target.value && onDateChange(e.target.value)}
            className="px-3 py-1.5 text-sm font-medium border border-slate-300 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="button"
            onClick={onTogglePlay}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" /> Pause
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" /> Play Timeline
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => onDateChange('2026-11-28')}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Reset to Present"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Present
          </button>
        </div>
      </div>

      {/* Year Slider */}
      <div className="px-1">
        <input
          type="range"
          min={MIN_YEAR}
          max={MAX_YEAR}
          value={currentYear}
          onChange={(e) => onDateChange(`${e.target.value}-12-31`)}
          className="w-full accent-indigo-600 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-400 font-mono">
          <span>1968</span>
          <span>1980</span>
          <span>1990</span>
          <span>2000</span>
          <span>2010</span>
          <span>2020</span>
          <span>2026</span>
        </div>
      </div>

      {/* Event Milestone Chips */}
      <div className="pt-1 border-t border-slate-100">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
          Recorded Historical Milestones (Click to Jump)
        </div>
        <div className="flex flex-wrap gap-1.5">
          {events.map((evt) => {
            const active = targetDate >= evt.effectiveDate;
            const exact = targetDate === evt.effectiveDate;
            return (
              <button
                key={evt.id}
                type="button"
                onClick={() => onDateChange(evt.effectiveDate)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  exact
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : active
                      ? 'bg-indigo-50 text-indigo-800 border-indigo-200 hover:bg-indigo-100'
                      : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                }`}
                title={evt.summary}
              >
                {evt.effectiveDate.slice(0, 4)} ·{' '}
                {evt.type.replace('_', ' ').toLowerCase()}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
