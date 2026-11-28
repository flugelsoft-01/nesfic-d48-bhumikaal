import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Clock,
  Database,
  GitBranch,
  GitCompare,
  Layers,
  MapPin,
  Search,
} from 'lucide-react';
import { CadastralMap } from './components/CadastralMap';
import { ChithaInspector } from './components/ChithaInspector';
import { DiffCompareView } from './components/DiffCompareView';
import { LineageView } from './components/LineageView';
import { TimeScrubber } from './components/TimeScrubber';
import { TutorialModal } from './components/TutorialModal';
import { SAMPLE_EVENTS, SAMPLE_VILLAGE } from './data/assamVillageData';
import { formatBKL } from './engine/area';
import {
  buildDagLineage,
  diffVillageStates,
  reconstructVillageAtDate,
} from './engine/timeMachine';

type ActiveTab = 'map' | 'diff' | 'lineage' | 'ledger';

const TAB_SLUGS: Record<ActiveTab, string> = {
  map: 'cadastral-map',
  diff: 'temporal-diff',
  lineage: 'dag-lineage',
  ledger: 'event-ledger',
};

export function App() {
  const [targetDate, setTargetDate] = useState<string>('2026-11-28');
  const [selectedDag, setSelectedDag] = useState<string>('102/402');
  const [activeTab, setActiveTab] = useState<ActiveTab>('map');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isTutorialOpen, setIsTutorialOpen] = useState<boolean>(false);

  // Sync SEO & GEO-friendly URL parameters
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set('region', 'assam-dispur-beltola');
    params.set('view', TAB_SLUGS[activeTab]);
    params.set('date', targetDate);
    params.set('dag', selectedDag.replace('/', '-'));
    const nextUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState(null, '', nextUrl);
  }, [activeTab, targetDate, selectedDag]);

  // Diff tab dates
  const [fromDate, setFromDate] = useState<string>('1970-01-01');
  const [toDate, setToDate] = useState<string>('2026-11-28');

  const villageState = useMemo(
    () => reconstructVillageAtDate(SAMPLE_EVENTS, targetDate),
    [targetDate]
  );

  // Auto-select first available Dag if selectedDag does not exist on targetDate
  useEffect(() => {
    const exists = villageState.dags.some((d) => d.dagNumber === selectedDag);
    if (!exists && villageState.dags.length > 0) {
      // Try finding parent or child Dag if split/retired
      const prefix = selectedDag.split('/')[0];
      const related = villageState.dags.find(
        (d) => d.dagNumber === prefix || d.dagNumber.startsWith(`${prefix}/`)
      );
      setSelectedDag(related ? related.dagNumber : villageState.dags[0].dagNumber);
    }
  }, [villageState, selectedDag]);

  // Timeline animation player
  useEffect(() => {
    if (!isPlaying) return;
    const dates = SAMPLE_EVENTS.map((e) => e.effectiveDate);
    const timer = setInterval(() => {
      setTargetDate((prev) => {
        const next = dates.find((d) => d > prev);
        if (!next) {
          setIsPlaying(false);
          return prev;
        }
        return next;
      });
    }, 1400);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const activeDagSnapshot = useMemo(
    () => villageState.dags.find((d) => d.dagNumber === selectedDag),
    [villageState, selectedDag]
  );

  const filteredDags = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return villageState.dags;
    return villageState.dags.filter(
      (d) =>
        d.dagNumber.toLowerCase().includes(q) ||
        d.pattaNumber.toLowerCase().includes(q) ||
        d.pattadars.some((p) => p.name.toLowerCase().includes(q))
    );
  }, [villageState.dags, searchQuery]);

  const diffs = useMemo(
    () => diffVillageStates(SAMPLE_EVENTS, fromDate, toDate),
    [fromDate, toDate]
  );

  const lineageNodes = useMemo(
    () => buildDagLineage(SAMPLE_EVENTS, selectedDag),
    [selectedDag]
  );

  const handlePrintSummary = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Government / Prototype Header */}
      <header className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-inner">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold tracking-tight">
                  BhumiKaal — Land Record Time Machine
                </h1>
                <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30">
                  NESFIC-D-48 Prototype
                </span>
              </div>
              <p className="text-xs text-slate-300 flex items-center gap-1.5 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                {SAMPLE_VILLAGE.district} · {SAMPLE_VILLAGE.revenueCircle} ·{' '}
                {SAMPLE_VILLAGE.mouza} · {SAMPLE_VILLAGE.villageName}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <a
              href="#tutorial"
              onClick={(e) => {
                e.preventDefault();
                setIsTutorialOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors"
              title="Learn what BhumiKaal does and how to use it"
            >
              <BookOpen className="w-3.5 h-3.5" /> Tutorial &amp; Guide
            </a>
            <div className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700">
              <span className="text-slate-400">Active Date:</span>{' '}
              <span className="font-mono font-bold text-amber-300">
                {targetDate}
              </span>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700">
              <span className="text-slate-400">Dags:</span>{' '}
              <span className="font-bold text-white">
                {villageState.dags.length}
              </span>{' '}
              <span className="text-slate-400 ml-1">Area:</span>{' '}
              <span className="font-bold text-emerald-300">
                {formatBKL(villageState.totalAreaLessas)}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Authoritative Disclaimer Banner */}
      <div className="bg-amber-50 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>{SAMPLE_VILLAGE.disclaimer}</span>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 space-y-5 flex-1">
        <TimeScrubber
          targetDate={targetDate}
          onDateChange={setTargetDate}
          events={SAMPLE_EVENTS}
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying((p) => !p)}
        />

        {/* Navigation Tabs + Search */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 shadow-xs">
            <button
              type="button"
              onClick={() => setActiveTab('map')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'map'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Layers className="w-3.5 h-3.5" /> Cadastral Map &amp; Chitha
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('diff')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'diff'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" /> Then vs. Now Diff
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('lineage')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'lineage'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" /> Dag Lineage
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('ledger')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'ledger'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Database className="w-3.5 h-3.5" /> Event Ledger (
              {villageState.eventsApplied.length})
            </button>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Dag, Patta, or Pattadar..."
              className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Tab Views */}
        {activeTab === 'map' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7">
              <CadastralMap
                dags={villageState.dags}
                selectedDagNumber={selectedDag}
                onSelectDag={setSelectedDag}
              />
            </div>
            <div className="lg:col-span-5 space-y-5">
              <ChithaInspector
                dag={activeDagSnapshot}
                targetDate={targetDate}
                eventsApplied={villageState.eventsApplied}
                onPrintSummary={handlePrintSummary}
              />
            </div>

            {/* Full Village Reconstructed Chitha Table */}
            <div className="lg:col-span-12 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/80 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">
                  Village Chitha Register on {targetDate} ({filteredDags.length}{' '}
                  Dags)
                </h3>
                <span className="text-xs text-slate-500">
                  Click any row to highlight parcel on map
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-2 font-semibold">Dag No.</th>
                      <th className="px-4 py-2 font-semibold">Patta No.</th>
                      <th className="px-4 py-2 font-semibold">Patta Type</th>
                      <th className="px-4 py-2 font-semibold">Land Class</th>
                      <th className="px-4 py-2 font-semibold">Area (B-K-L)</th>
                      <th className="px-4 py-2 font-semibold">Pattadar(s)</th>
                      <th className="px-4 py-2 font-semibold">Last Updated</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredDags.map((d) => (
                      <tr
                        key={d.dagNumber}
                        onClick={() => setSelectedDag(d.dagNumber)}
                        className={`cursor-pointer transition-colors ${
                          d.dagNumber === selectedDag
                            ? 'bg-indigo-50/70 font-medium'
                            : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="px-4 py-2 font-bold text-slate-900">
                          {d.dagNumber}
                        </td>
                        <td className="px-4 py-2">{d.pattaNumber}</td>
                        <td className="px-4 py-2">{d.pattaType}</td>
                        <td className="px-4 py-2">{d.landClass}</td>
                        <td className="px-4 py-2 font-mono">
                          {formatBKL(d.areaLessas)}
                        </td>
                        <td className="px-4 py-2">
                          {d.pattadars
                            .map((p) => `${p.name} (${p.sharePercent}%)`)
                            .join(', ')}
                        </td>
                        <td className="px-4 py-2 font-mono text-slate-500">
                          {d.lastEventDate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'diff' && (
          <DiffCompareView
            fromDate={fromDate}
            toDate={toDate}
            onFromDateChange={setFromDate}
            onToDateChange={setToDate}
            diffs={diffs}
            onSelectDag={(dag) => {
              setSelectedDag(dag);
              setTargetDate(toDate);
              setActiveTab('map');
            }}
          />
        )}

        {activeTab === 'lineage' && (
          <LineageView
            selectedDag={selectedDag}
            nodes={lineageNodes}
            onJumpToDate={(date) => {
              setTargetDate(date);
              setActiveTab('map');
            }}
          />
        )}

        {activeTab === 'ledger' && (
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/80">
              <h3 className="text-sm font-semibold text-slate-900">
                Immutable Bitemporal Event Ledger (Applied up to {targetDate})
              </h3>
            </div>
            <div className="divide-y divide-slate-100">
              {villageState.eventsApplied.map((evt) => (
                <div key={evt.id} className="p-4 text-xs space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-slate-100 font-mono font-bold text-slate-800">
                        {evt.effectiveDate}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-semibold">
                        {evt.type}
                      </span>
                      <span className="font-semibold text-slate-900">
                        {evt.orderRef}
                      </span>
                    </div>
                    <span className="text-slate-500">{evt.sourceRecord}</span>
                  </div>
                  <p className="text-slate-700">{evt.summary}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer with Disclaimer, Lead Applicant & Flugelsoft Labs Copyright */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-4 text-xs">
          <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300 leading-relaxed">
            <strong className="text-amber-300">Disclaimer:</strong> BhumiKaal
            reconstructs historical land-record states from linked legacy
            Chitha, Jamabandi, and mutation event datasets for research,
            verification, and institutional memory. All reconstructed views are
            indicative and do not substitute for legally authenticated Records
            of Rights (RoR) or certified copies issued by Dharitree / ILRMS,
            Revenue &amp; Disaster Management Department, Government of Assam.
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-800">
            <div className="space-y-1">
              <div>
                <span className="text-slate-400">Lead Applicant:</span>{' '}
                <strong className="text-white">Kalyanjit Hatibaruah</strong>{' '}
                <span className="text-slate-500">·</span>{' '}
                <span className="text-indigo-300">NESFIC-D-48 (Assam)</span>
              </div>
              <div className="text-slate-400">
                &copy; {new Date().getFullYear()}{' '}
                <strong className="text-slate-200">Flugelsoft Labs</strong>. All
                rights reserved.
              </div>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-4 text-slate-400"
            >
              <a
                href="#cadastral-map"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveTab('map');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-white transition-colors"
              >
                Cadastral Map
              </a>
              <a
                href="#temporal-diff"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveTab('diff');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-white transition-colors"
              >
                Then vs. Now Diff
              </a>
              <a
                href="#dag-lineage"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveTab('lineage');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-white transition-colors"
              >
                Dag Lineage
              </a>
              <a
                href="#tutorial"
                onClick={(e) => {
                  e.preventDefault();
                  setIsTutorialOpen(true);
                }}
                className="hover:text-white transition-colors"
              >
                Tutorial
              </a>
            </nav>
          </div>
        </div>
      </footer>

      <TutorialModal
        isOpen={isTutorialOpen}
        onClose={() => setIsTutorialOpen(false)}
      />
    </div>
  );
}

export default App;
