'use client';

function formatNumber(num) {
  if (num == null) return '—';
  if (num >= 1000000) return (num / 1000000).toFixed(2) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toLocaleString();
}

export default function Audiencia({ report, loading }) {
  return (
    <div className="space-y-6">
      <div className="glass-panel p-8">
        <h2 className="font-headline text-xl font-bold text-on-surface mb-2">Audiencia</h2>
        <p className="text-on-surface-variant text-sm mb-8">Información demográfica y de alcance</p>

        {/* Main KPI */}
        <div className="glass-panel p-8 text-center mb-8">
          {loading ? (
            <div className="flex flex-col items-center gap-3">
              <div className="skeleton h-4 w-24"></div>
              <div className="skeleton h-10 w-32"></div>
            </div>
          ) : (
            <>
              <p className="text-[11px] font-medium tracking-widest text-on-surface-variant uppercase mb-2">
                Alcance Total
              </p>
              <p className="text-5xl font-headline font-bold text-secondary">
                {formatNumber(report?.total_reach)}
              </p>
            </>
          )}
        </div>

        {/* Demographics Donut Placeholder */}
        <div className="grid grid-cols-2 gap-6">
          <div className="glass-panel p-6">
            <h3 className="font-headline text-sm font-semibold text-on-surface mb-4 uppercase tracking-wider">
              Distribución por Género
            </h3>
            {loading ? (
              <div className="skeleton h-48 w-48 mx-auto rounded-full"></div>
            ) : (
              <div className="flex items-center justify-center">
                <div className="relative w-48 h-48">
                  <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(189,157,255,0.2)" strokeWidth="14" />
                    <circle
                      cx="60" cy="60" r="50"
                      fill="none"
                      stroke="#53ddfc"
                      strokeWidth="14"
                      strokeDasharray={`${82 * 3.14} ${100 * 3.14}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-headline font-bold text-on-surface">82%</span>
                    <span className="text-[10px] tracking-[0.2em] text-on-surface-variant uppercase">Hombre</span>
                  </div>
                </div>
              </div>
            )}
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-secondary"></span>
                <span className="text-xs text-on-surface-variant">Hombre 82%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-primary"></span>
                <span className="text-xs text-on-surface-variant">Mujer 18%</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6">
            <h3 className="font-headline text-sm font-semibold text-on-surface mb-4 uppercase tracking-wider">
              Distribución por Edad
            </h3>
            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="skeleton h-6 w-full"></div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {[
                  { range: '18-24', pct: 8 },
                  { range: '25-34', pct: 22 },
                  { range: '35-44', pct: 35 },
                  { range: '45-54', pct: 25 },
                  { range: '55-64', pct: 10 },
                ].map((age, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-on-surface">{age.range}</span>
                      <span className="text-xs text-on-surface-variant">{age.pct}%</span>
                    </div>
                    <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-secondary to-primary rounded-full transition-all duration-1000"
                        style={{ width: `${age.pct}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <p className="text-on-surface-variant/50 text-xs text-center mt-6">Más detalles próximamente</p>
      </div>
    </div>
  );
}
