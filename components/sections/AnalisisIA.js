'use client';

export default function AnalisisIA({ aiAnalysis, report, loading }) {
  if (loading) {
    return (
      <div className="glass-panel p-8">
        <div className="skeleton h-6 w-64 mb-4"></div>
        <div className="skeleton h-4 w-48 mb-8"></div>
        <div className="space-y-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="skeleton h-4" style={{ width: `${90 - i * 5}%` }}></div>
          ))}
        </div>
      </div>
    );
  }

  const analysisText = aiAnalysis?.analysis || '';
  const hasAnalysis = analysisText.trim().length > 0;

  // Parse blocks
  const renderAnalysis = () => {
    if (!hasAnalysis) {
      return (
        <div className="text-center py-12">
          <span className="material-symbols-outlined text-on-surface-variant/30 text-6xl mb-4 block">psychology</span>
          <p className="text-on-surface-variant text-lg">No hay análisis disponible para este mes.</p>
        </div>
      );
    }

    const blocks = analysisText.split('\n\n').filter((b) => b.trim());

    return blocks.map((block, i) => {
      const trimmed = block.trim();

      // Lines starting with # → heading
      if (trimmed.startsWith('#')) {
        const headingText = trimmed.replace(/^#+\s*/, '');
        return (
          <h3 key={i} className="font-headline text-lg font-bold text-on-surface mt-6 mb-3 flex items-center gap-2">
            <span className="w-1 h-5 bg-secondary rounded-full"></span>
            {headingText}
          </h3>
        );
      }

      // Lines starting with numbers → styled list
      const numberedLines = trimmed.split('\n').filter((l) => /^\d+[\.\)]/.test(l.trim()));
      if (numberedLines.length > 0) {
        return (
          <div key={i} className="space-y-3 my-4">
            {numberedLines.map((line, j) => {
              const cleaned = line.replace(/^\d+[\.\)]\s*/, '');
              return (
                <div key={j} className="flex gap-3 items-start">
                  <span className="w-2 h-2 rounded-full bg-secondary mt-2 flex-shrink-0"></span>
                  <p className="text-on-surface-variant text-[15px] leading-relaxed">{cleaned}</p>
                </div>
              );
            })}
          </div>
        );
      }

      // Regular paragraph
      return (
        <p key={i} className="text-on-surface-variant text-[15px] leading-relaxed mb-4">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="material-symbols-outlined text-secondary text-2xl">psychology</span>
          <h2 className="font-headline text-xl font-bold text-on-surface">Análisis Completo IA</h2>
        </div>
        {report && (
          <p className="text-on-surface-variant text-sm mb-8">
            Reporte de inteligencia artificial — {report.mes} {report.year}
          </p>
        )}

        <div className="border-t border-outline-variant/10 pt-6">
          {renderAnalysis()}
        </div>
      </div>
    </div>
  );
}
