'use client';

import { useMemo } from 'react';

function formatNumber(num) {
  if (num == null) return '—';
  if (num >= 1000000) return (num / 1000000).toFixed(2) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toLocaleString();
}

export default function Contenido({ content, loading }) {
  const sortedContent = useMemo(() => {
    if (!content || content.length === 0) return [];
    return [...content].sort((a, b) => (b.engagement || 0) - (a.engagement || 0));
  }, [content]);

  if (loading) {
    return (
      <div className="glass-panel p-8">
        <div className="skeleton h-6 w-48 mb-6"></div>
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="skeleton h-12 w-full"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="glass-panel p-8 overflow-hidden">
        <h2 className="font-headline text-xl font-bold text-on-surface mb-2">Contenido</h2>
        <p className="text-on-surface-variant text-sm mb-6">
          Todo el contenido publicado del mes seleccionado, ordenado por engagement
        </p>

        {sortedContent.length === 0 ? (
          <p className="text-on-surface-variant text-center py-8">No hay contenido disponible para este período.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-outline-variant/20">
                  <th className="text-left py-3 px-3 text-[11px] font-medium tracking-widest text-on-surface-variant uppercase">Tipo</th>
                  <th className="text-left py-3 px-3 text-[11px] font-medium tracking-widest text-on-surface-variant uppercase">Mensaje</th>
                  <th className="text-right py-3 px-3 text-[11px] font-medium tracking-widest text-on-surface-variant uppercase">Vistas</th>
                  <th className="text-right py-3 px-3 text-[11px] font-medium tracking-widest text-on-surface-variant uppercase">Alcance</th>
                  <th className="text-right py-3 px-3 text-[11px] font-medium tracking-widest text-on-surface-variant uppercase">Reacciones</th>
                  <th className="text-right py-3 px-3 text-[11px] font-medium tracking-widest text-on-surface-variant uppercase">Comentarios</th>
                  <th className="text-right py-3 px-3 text-[11px] font-medium tracking-widest text-on-surface-variant uppercase">Compartidos</th>
                  <th className="text-right py-3 px-3 text-[11px] font-medium tracking-widest text-on-surface-variant uppercase">Engagement</th>
                </tr>
              </thead>
              <tbody>
                {sortedContent.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-outline-variant/10 hover:bg-surface-bright/30 transition-colors duration-200"
                  >
                    <td className="py-3 px-3">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase
                          ${item.tipo === 'reel'
                            ? 'bg-secondary/15 text-secondary'
                            : 'bg-primary/15 text-primary'
                          }`}
                      >
                        {item.tipo || '—'}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-on-surface max-w-[250px]">
                      <p className="truncate">{item.message || '—'}</p>
                    </td>
                    <td className="py-3 px-3 text-right text-on-surface-variant">{formatNumber(item.views)}</td>
                    <td className="py-3 px-3 text-right text-on-surface-variant">{formatNumber(item.reach)}</td>
                    <td className="py-3 px-3 text-right text-on-surface-variant">{formatNumber(item.reactions)}</td>
                    <td className="py-3 px-3 text-right text-on-surface-variant">{formatNumber(item.comments)}</td>
                    <td className="py-3 px-3 text-right text-on-surface-variant">{formatNumber(item.shares)}</td>
                    <td className="py-3 px-3 text-right">
                      <span className="text-secondary font-semibold">{(Number(item.engagement) || 0).toFixed(2)}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
