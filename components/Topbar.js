'use client';

import { useState, useRef, useEffect } from 'react';

export default function Topbar({ reports, selectedReportId, onReportChange }) {
  const [platformOpen, setPlatformOpen] = useState(false);
  const [monthOpen, setMonthOpen] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState('Facebook');
  const platformRef = useRef(null);
  const monthRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e) {
      if (platformRef.current && !platformRef.current.contains(e.target)) {
        setPlatformOpen(false);
      }
      if (monthRef.current && !monthRef.current.contains(e.target)) {
        setMonthOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const selectedReport = reports.find((r) => r.id === selectedReportId);
  const selectedLabel = selectedReport
    ? `${selectedReport.mes} ${selectedReport.year}`
    : 'Seleccionar mes';

  const platforms = [
    { id: 'facebook', label: 'Facebook', icon: '📘' },
    { id: 'instagram', label: 'Instagram', icon: '📸' },
  ];

  return (
    <header className="sticky top-0 z-40 px-6 py-4 flex items-center gap-4 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/10">
      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50 text-[20px]">
          search
        </span>
        <input
          type="text"
          placeholder="Buscar analíticas..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-highest/40 backdrop-blur-sm border border-outline-variant/10 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary/30 focus:ring-1 focus:ring-primary/20 transition-all"
        />
      </div>

      {/* Platform dropdown */}
      <div className="relative" ref={platformRef}>
        <button
          onClick={() => setPlatformOpen(!platformOpen)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-highest/40 backdrop-blur-sm border border-outline-variant/10 text-sm hover:border-outline-variant/30 transition-all"
        >
          <span>{platforms.find((p) => p.label === selectedPlatform)?.icon}</span>
          <span>{selectedPlatform}</span>
          <span className="material-symbols-outlined text-[16px] text-on-surface-variant ml-1">
            expand_more
          </span>
        </button>
        {platformOpen && (
          <div className="absolute top-full mt-2 right-0 w-44 glass-panel p-2 z-50">
            {platforms.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedPlatform(p.label);
                  setPlatformOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all
                  ${selectedPlatform === p.label ? 'bg-primary/15 text-primary' : 'hover:bg-surface-bright/50'}`}
              >
                <span>{p.icon}</span>
                <span>{p.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Month selector */}
      <div className="relative" ref={monthRef}>
        <button
          onClick={() => setMonthOpen(!monthOpen)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-highest/40 backdrop-blur-sm border border-outline-variant/10 text-sm hover:border-outline-variant/30 transition-all"
        >
          <span className="material-symbols-outlined text-[18px] text-secondary">calendar_month</span>
          <span>{selectedLabel}</span>
          <span className="material-symbols-outlined text-[16px] text-on-surface-variant ml-1">
            expand_more
          </span>
        </button>
        {monthOpen && (
          <div className="absolute top-full mt-2 right-0 w-52 glass-panel p-2 z-50 max-h-64 overflow-y-auto">
            {reports.map((report) => (
              <button
                key={report.id}
                onClick={() => {
                  onReportChange(report.id);
                  setMonthOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all
                  ${selectedReportId === report.id ? 'bg-primary/15 text-primary' : 'hover:bg-surface-bright/50'}`}
              >
                <span>{report.mes} {report.year}</span>
              </button>
            ))}
            {reports.length === 0 && (
              <p className="px-3 py-2 text-on-surface-variant/50 text-xs">Sin reportes disponibles</p>
            )}
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-2 ml-auto">
        <button className="p-2.5 rounded-xl hover:bg-surface-bright/50 transition-all text-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">notifications</span>
        </button>
        <button className="p-2.5 rounded-xl hover:bg-surface-bright/50 transition-all text-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">help</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-highest/60 border border-outline-variant/10 text-sm font-medium hover:bg-surface-bright/50 transition-all">
          <span className="material-symbols-outlined text-[18px]">download</span>
          Exportar
        </button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-surface text-sm font-bold ml-2 cursor-pointer">
          E
        </div>
      </div>
    </header>
  );
}
