'use client';

import { useMemo, useState } from 'react';

// Format large numbers: 1470000 → "1.47M", 37100 → "37.1K"
function formatNumber(num) {
  if (num == null) return '—';
  if (num >= 1000000) return (num / 1000000).toFixed(2).replace(/\.?0+$/, '') + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return num.toLocaleString();
}

function formatSmallNumber(num) {
  if (num == null) return '0';
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return num.toString();
}

// KPI Skeleton
function KPISkeleton() {
  return (
    <div className="glass-panel p-5">
      <div className="skeleton h-3 w-20 mb-3"></div>
      <div className="skeleton h-8 w-28 mb-2"></div>
      <div className="skeleton h-3 w-16"></div>
    </div>
  );
}

// Text Skeleton
function TextSkeleton({ lines = 3 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="skeleton h-3" style={{ width: `${85 - i * 15}%` }}></div>
      ))}
    </div>
  );
}

// Card Skeleton for reels
function ReelSkeleton() {
  return (
    <div className="glass-panel overflow-hidden">
      <div className="skeleton h-64 rounded-none rounded-t-4xl"></div>
      <div className="p-5 space-y-3">
        <div className="skeleton h-4 w-3/4"></div>
        <div className="skeleton h-3 w-1/2"></div>
        <div className="skeleton h-3 w-2/3"></div>
      </div>
    </div>
  );
}

// Modal for viewing Facebook embedded video
function VideoModal({ reel, onClose }) {
  if (!reel) return null;

  const encodedUrl = encodeURIComponent(reel.permalink_url);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative w-full max-w-2xl glass-panel overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'modalIn 0.3s ease-out' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-outline-variant/20">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-secondary/15 text-secondary">
              Reel
            </span>
            <span className="text-on-surface-variant text-sm">
              {reel.created_time
                ? new Date(reel.created_time).toLocaleDateString('es-ES', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })
                : ''}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-surface-container-highest/60 flex items-center justify-center hover:bg-surface-bright/60 transition-colors"
          >
            <span className="material-symbols-outlined text-on-surface-variant text-[18px]">close</span>
          </button>
        </div>

        {/* Embedded video */}
        <div className="w-full bg-black/40">
          <iframe
            src={`https://www.facebook.com/plugins/video.php?href=${encodedUrl}&show_text=false&width=560`}
            width="100%"
            height="400"
            style={{ border: 'none', overflow: 'hidden' }}
            scrolling="no"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Info */}
        <div className="p-5 space-y-4">
          <p className="text-on-surface text-sm leading-relaxed line-clamp-3">
            {reel.message || 'Sin descripción'}
          </p>

          <div className="flex items-center gap-5 text-xs text-on-surface-variant">
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">visibility</span>
              {formatNumber(reel.views)} vistas
            </span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">favorite</span>
              {formatNumber(reel.reactions)}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">chat_bubble</span>
              {formatNumber(reel.comments)}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">share</span>
              {formatNumber(reel.shares)}
            </span>
            <span className="ml-auto text-secondary font-semibold">
              {(Number(reel.engagement) || 0).toFixed(2)}% engagement
            </span>
          </div>

          <a
            href={reel.permalink_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-surface-container-highest/60 border border-outline-variant/20 text-on-surface-variant text-sm hover:text-secondary hover:border-secondary/30 transition-all duration-300"
          >
            <span className="material-symbols-outlined text-[16px]">open_in_new</span>
            Abrir en Facebook
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Resumen({ report, reports, content, aiAnalysis, loading }) {
  const [selectedReel, setSelectedReel] = useState(null);

  // Find previous report for comparison chronologically
  const previousReport = useMemo(() => {
    if (!reports || !report || !report.mes || !report.year) return null;
    
    const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    const currentMesIndex = meses.indexOf(report.mes.toLowerCase());
    
    if (currentMesIndex === -1) return null;

    let prevMesIndex = currentMesIndex - 1;
    let prevYear = report.year;
    
    if (prevMesIndex < 0) {
      prevMesIndex = 11;
      prevYear -= 1;
    }
    
    const prevMesNombre = meses[prevMesIndex];
    return reports.find(r => r.mes.toLowerCase() === prevMesNombre && r.year === prevYear) || null;
  }, [reports, report]);

  // Handle comparison calculation
  const getComparison = (current, previous) => {
    if (previous == null || previous === 0) {
      return { text: '0%', isPositive: true };
    }
    const diff = current - previous;
    const percentChange = (diff / previous) * 100;
    
    const isPositive = percentChange >= 0;
    const sign = isPositive ? '+' : '';
    
    return {
      text: `${sign}${percentChange.toFixed(1)}%`,
      isPositive
    };
  };

  // Compute derived data
  const topReels = useMemo(() => {
    if (!content || content.length === 0) return [];
    return content
      .filter((c) => c.tipo === 'reel')
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 3);
  }, [content]);

  const reelReachPercent = useMemo(() => {
    if (!content || !report) return 0;
    const reelMetric = content
      .filter((c) => c.tipo === 'reel')
      .reduce((sum, c) => sum + (c.views || c.reach || 0), 0);
    const totalMetric = report.total_views || 1;
    return ((reelMetric / totalMetric) * 100).toFixed(0);
  }, [content, report]);

  const postReachPercent = useMemo(() => {
    if (!content || !report) return 0;
    const postMetric = content
      .filter((c) => c.tipo !== 'reel')
      .reduce((sum, c) => sum + (c.views || c.reach || 0), 0);
    const totalMetric = report.total_views || 1;
    return ((postMetric / totalMetric) * 100).toFixed(0);
  }, [content, report]);

  // Parse executive summary (first paragraph)
  const executiveSummary = useMemo(() => {
    if (!aiAnalysis?.analysis) return '';
    const paragraphs = aiAnalysis.analysis.split('\n\n');
    return paragraphs[0] || '';
  }, [aiAnalysis]);

  // Parse recommendations (lines starting with numbers or bullets)
  const recommendations = useMemo(() => {
    if (!aiAnalysis?.analysis) return [];
    const lines = aiAnalysis.analysis.split('\n');
    const recLines = lines.filter((l) => /^\d+[\.\)]/.test(l.trim()) || /^[-•●]/.test(l.trim()));
    if (recLines.length >= 3) return recLines.slice(0, 3);
    // Fallback: first 3 sentences
    const sentences = aiAnalysis.analysis.split(/[.!?]+/).filter((s) => s.trim().length > 20);
    return sentences.slice(0, 3).map((s) => s.trim() + '.');
  }, [aiAnalysis]);

  // Parse strategic conclusion (last paragraph)
  const strategicConclusion = useMemo(() => {
    if (!aiAnalysis?.analysis) return '';
    const paragraphs = aiAnalysis.analysis.split('\n\n').filter((p) => p.trim());
    return paragraphs[paragraphs.length - 1] || '';
  }, [aiAnalysis]);

  // Highlight key phrases in conclusion
  function highlightText(text) {
    const keywords = ['LATAM', 'engagement', 'reels', 'Reels', 'followers', 'seguidores', 'crecimiento', 'alcance', 'impacto', 'estrategia', 'México', 'Colombia'];
    let result = text;
    keywords.forEach((kw) => {
      result = result.replace(new RegExp(`(${kw})`, 'gi'), `<span class="text-secondary font-semibold">$1</span>`);
    });
    return result;
  }

  // KPI data
  const kpis = useMemo(() => {
    if (!report) return [];
    
    return [
      { 
        label: 'SEGUIDORES', 
        value: formatNumber(report.followers), 
        color: 'text-on-surface',
        badge: getComparison(report.followers, previousReport?.followers)
      },
      { 
        label: 'VISTAS', 
        value: formatNumber(report.total_views), 
        color: 'text-secondary',
        badge: getComparison(report.total_views, previousReport?.total_views)
      },
      { 
        label: 'ALCANCE', 
        value: formatNumber(report.total_reach), 
        color: 'text-on-surface',
        badge: getComparison(report.total_reach, previousReport?.total_reach)
      },
      { 
        label: 'INTERACCIONES', 
        value: formatNumber(report.total_interacciones), 
        color: 'text-on-surface',
        badge: getComparison(report.total_interacciones, previousReport?.total_interacciones)
      },
      { 
        label: 'ENGAGEMENT', 
        value: (report.avg_engagement || 0).toFixed(2) + '%', 
        color: 'text-secondary',
        badge: getComparison(report.avg_engagement, previousReport?.avg_engagement)
      },
    ];
  }, [report, previousReport]);

  // Countries placeholder data
  const countries = [
    { name: 'México', percent: 30.5, color: 'bg-secondary' },
    { name: 'Colombia', percent: 9.9, color: 'bg-primary' },
    { name: 'Perú', percent: 8.3, color: 'bg-primary' },
    { name: 'EE.UU.', percent: 5.6, color: 'bg-secondary' },
    { name: 'Argentina', percent: 5.3, color: 'bg-primary' },
  ];

  // Reel gradient variants for visual diversity
  const reelGradients = [
    'bg-gradient-to-br from-[#0a1628] via-[#0f2847] to-[#061a30]',
    'bg-gradient-to-br from-[#0d1f3c] via-[#132d4f] to-[#081929]',
    'bg-gradient-to-br from-[#0b1a30] via-[#112840] to-[#071525]',
  ];

  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-5 gap-4">
        {loading
          ? Array.from({ length: 5 }).map((_, i) => <KPISkeleton key={i} />)
          : kpis.map((kpi, i) => (
              <div key={i} className="glass-panel p-5 hover:border-outline-variant/30 transition-all duration-300 group">
                <p className="text-[11px] font-medium tracking-widest text-on-surface-variant uppercase mb-2">
                  {kpi.label}
                </p>
                <p className={`text-2xl font-headline font-bold ${kpi.color} ${kpi.badge ? 'mb-1' : ''}`}>
                  {kpi.value}
                </p>
                {kpi.badge && (
                  <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                    kpi.badge.isPositive 
                      ? 'text-emerald-400 bg-emerald-400/10' 
                      : 'text-red-400 bg-red-400/10'
                  }`}>
                    {kpi.badge.text}
                  </span>
                )}
              </div>
            ))}
      </div>

      {/* Executive Summary */}
      <div className="glass-panel p-8">
        {loading ? (
          <TextSkeleton lines={4} />
        ) : (
          <>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-4">Resumen Ejecutivo</h2>
            <p className="text-on-surface-variant leading-relaxed text-[15px]">
              {executiveSummary || 'No hay resumen ejecutivo disponible.'}
            </p>
            <div className="flex gap-3 mt-5">
              <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-primary/20 to-primary/5 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
                Fase de Crecimiento: Viral
              </span>
              <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-secondary/20 to-secondary/5 border border-secondary/20 text-secondary text-xs font-semibold uppercase tracking-wider">
                Objetivo: LATAM Hombre 35-64
              </span>
            </div>
          </>
        )}
      </div>

      {/* Demographics + Content Format Engine */}
      <div className="grid grid-cols-2 gap-6">
        {/* Demographics Card */}
        <div className="glass-panel p-8">
          {loading ? (
            <TextSkeleton lines={5} />
          ) : (
            <>
              <h3 className="font-headline text-lg font-bold text-on-surface mb-6">Demografía</h3>
              <div className="flex items-center gap-8">
                {/* Donut chart */}
                <div className="relative w-40 h-40 flex-shrink-0">
                  <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                    {/* Background circle */}
                    <circle
                      cx="60" cy="60" r="50"
                      fill="none"
                      stroke="rgba(189,157,255,0.2)"
                      strokeWidth="12"
                    />
                    {/* Male segment (82%) */}
                    <circle
                      cx="60" cy="60" r="50"
                      fill="none"
                      stroke="#53ddfc"
                      strokeWidth="12"
                      strokeDasharray={`${82 * 3.14} ${100 * 3.14}`}
                      strokeLinecap="round"
                      className="drop-shadow-[0_0_8px_rgba(83,221,252,0.4)]"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-headline font-bold text-on-surface">82%</span>
                    <span className="text-[10px] tracking-[0.2em] text-on-surface-variant uppercase">Hombre</span>
                  </div>
                </div>

                {/* Bars */}
                <div className="flex-1 space-y-4">
                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-on-surface">Hombre</span>
                      <span className="text-sm font-semibold text-on-surface">82%</span>
                    </div>
                    <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
                      <div className="h-full bg-secondary rounded-full transition-all duration-1000" style={{ width: '82%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-on-surface">Mujer</span>
                      <span className="text-sm font-semibold text-on-surface">18%</span>
                    </div>
                    <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: '18%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Content Format Engine */}
        <div className="glass-panel p-8">
          {loading ? (
            <TextSkeleton lines={6} />
          ) : (
            <>
              <div className="flex justify-between items-start mb-6">
                <h3 className="font-headline text-lg font-bold text-on-surface">Motor de Formato de Contenido</h3>
                <span className="text-[11px] font-bold tracking-widest text-secondary uppercase">Dominio de Reels</span>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Left: Percentages */}
                <div className="space-y-6">
                  <div>
                    <p className="text-[11px] tracking-widest text-on-surface-variant uppercase mb-1">Alcance Reels</p>
                    <p className="text-4xl font-headline font-bold text-secondary">{reelReachPercent}%</p>
                    <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                      Los Reels siguen siendo el vehículo principal de descubrimiento, contribuyendo a {formatNumber(report?.total_reach)} del total de vistas este mes.
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] tracking-widest text-on-surface-variant uppercase mb-1">Alcance Posts Estáticos</p>
                    <p className="text-4xl font-headline font-bold text-primary">{postReachPercent}%</p>
                    <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                      El engagement se mantiene alto pero el descubrimiento orgánico a través de posts estáticos se ha desacelerado.
                    </p>
                  </div>
                </div>

                {/* Right: Top Countries */}
                <div>
                  <div className="flex justify-between mb-3">
                    <p className="text-[11px] tracking-widest text-on-surface-variant uppercase">Países Principales</p>
                    <p className="text-[11px] tracking-widest text-on-surface-variant uppercase">Alcance %</p>
                  </div>
                  <div className="space-y-2.5">
                    {countries.map((country, i) => (
                      <div key={i}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs text-on-surface">{country.name}</span>
                          <span className="text-xs text-on-surface-variant">{country.percent}%</span>
                        </div>
                        <div className="h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                          <div
                            className={`h-full ${country.color} rounded-full transition-all duration-1000`}
                            style={{ width: `${country.percent * 3}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Top Performing Reels */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="font-headline text-xl font-bold text-on-surface">Reels con Mejor Rendimiento</h3>
            <p className="text-sm text-on-surface-variant mt-1">Contenido filosófico de alta retención</p>
          </div>
          <button
            className="text-sm text-secondary hover:text-secondary/80 flex items-center gap-1 transition-all"
          >
            Ver Todo el Contenido
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <ReelSkeleton key={i} />)
            : topReels.map((reel, i) => {
                const engVal = Number(reel.engagement) || 0;
                const insight =
                  engVal > 10
                    ? 'Alto engagement. Formato de alto impacto para la audiencia.'
                    : engVal > 5
                    ? 'Buen rendimiento. Contenido resonando con la audiencia objetivo.'
                    : 'Rendimiento estándar. Oportunidad de optimizar el hook inicial.';

                return (
                  <div
                    key={reel.id}
                    className={`glass-panel overflow-hidden group hover:border-outline-variant/30 transition-all duration-300 ${reel.permalink_url ? 'cursor-pointer' : ''}`}
                    onClick={() => reel.permalink_url && setSelectedReel(reel)}
                  >
                    {/* Image area with CSS gradient */}
                    <div className={`relative h-64 ${reelGradients[i % 3]} flex items-center justify-center overflow-hidden`}>
                      {/* Decorative elements */}
                      <div className="absolute inset-0 opacity-30">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-secondary/20"></div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-primary/10"></div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-secondary/5"></div>
                      </div>
                      {/* Reel badge */}
                      <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface/60 backdrop-blur-sm text-xs">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span className="font-semibold uppercase tracking-wider">Reel</span>
                      </div>
                      {/* Play icon */}
                      <div className={`transition-opacity duration-300 ${reel.permalink_url ? 'opacity-60 group-hover:opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                          <span className="material-symbols-outlined text-white text-3xl ml-1">play_arrow</span>
                        </div>
                      </div>
                      {/* "Tiene video" indicator */}
                      {reel.permalink_url && (
                        <div className="absolute bottom-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/20 backdrop-blur-sm text-xs text-secondary">
                          <span className="material-symbols-outlined text-[14px]">play_circle</span>
                          Ver video
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h4 className="font-headline font-semibold text-on-surface mb-3 leading-snug">
                        &ldquo;{reel.message ? reel.message.slice(0, 60) + (reel.message.length > 60 ? '...' : '') : 'Sin título'}&rdquo;
                      </h4>

                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-[10px] tracking-widest text-on-surface-variant uppercase mb-1">Retención</p>
                          <p className="text-lg font-bold text-emerald-400 leading-none">{engVal.toFixed(0)}%</p>
                        </div>
                        <div>
                          <p className="text-[10px] tracking-widest text-on-surface-variant uppercase mb-1">País Principal</p>
                          <p className="text-lg font-semibold text-on-surface leading-none">México</p>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="flex items-center gap-3 mb-4 text-xs text-on-surface-variant">
                        <span>👁️ {formatSmallNumber(reel.views)}</span>
                        <span>💬 {formatSmallNumber(reel.comments)}</span>
                        <span>🔄 {formatSmallNumber(reel.shares)}</span>
                        <span>❤️ {formatSmallNumber(reel.reactions)}</span>
                      </div>

                      {/* Insight */}
                      <div className="bg-surface-container-low/60 rounded-xl p-3">
                        <p className="text-[11px]">
                          <span className="text-secondary font-semibold">Insight: </span>
                          <span className="text-on-surface-variant">{insight}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
          {!loading && topReels.length === 0 && (
            <div className="col-span-3 glass-panel p-8 text-center">
              <p className="text-on-surface-variant">No hay reels disponibles para este período.</p>
            </div>
          )}
        </div>
      </div>

      {/* Video Modal for Top Reels */}
      {selectedReel && (
        <VideoModal reel={selectedReel} onClose={() => setSelectedReel(null)} />
      )}

      {/* AI Recommendations + Strategic Conclusion */}
      <div className="grid grid-cols-12 gap-6">
        {/* AI Recommendations */}
        <div className="col-span-7 glass-panel p-8">
          {loading ? (
            <TextSkeleton lines={6} />
          ) : (
            <>
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-secondary text-2xl animate-pulse">auto_awesome</span>
                <h3 className="font-headline text-lg font-bold text-on-surface">Recomendaciones IA</h3>
              </div>

              <div className="space-y-5">
                {recommendations.map((rec, i) => {
                  // Parse numbered recommendation
                  const cleaned = rec.replace(/^\d+[\.\)]\s*/, '').replace(/^[-•●]\s*/, '');
                  const parts = cleaned.split(/[.:](.+)/);
                  const title = parts[0] || cleaned;
                  const desc = parts[1] || '';

                  return (
                    <div key={i} className="flex gap-4">
                      <div className={`w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 ${i % 2 === 0 ? 'bg-secondary' : 'bg-primary'}`}></div>
                      <div>
                        <p className="font-semibold text-on-surface text-sm">{title}</p>
                        {desc && <p className="text-on-surface-variant text-sm mt-1 leading-relaxed">{desc.trim()}</p>}
                      </div>
                    </div>
                  );
                })}
                {recommendations.length === 0 && (
                  <p className="text-on-surface-variant text-sm">No hay recomendaciones disponibles.</p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Strategic Conclusion */}
        <div className="col-span-5 glass-panel p-8">
          {loading ? (
            <TextSkeleton lines={5} />
          ) : (
            <>
              <h3 className="font-headline text-lg font-bold text-on-surface mb-4">Conclusión Estratégica</h3>
              <p
                className="text-on-surface-variant text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: highlightText(strategicConclusion || 'No hay conclusión disponible.') }}
              />
              <button className="mt-6 w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-surface-container-highest/60 border border-secondary/30 text-secondary text-sm font-semibold hover:bg-secondary/10 transition-all duration-300">
                <span className="material-symbols-outlined text-[18px]">description</span>
                Generar Reporte Completo (PDF)
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
