'use client';

import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

function formatNumber(num) {
  if (num == null) return '0';
  if (num >= 1000000) return (num / 1000000).toFixed(2) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toLocaleString();
}

function KPISkeleton() {
  return (
    <div className="glass-panel p-5">
      <div className="skeleton h-3 w-20 mb-3"></div>
      <div className="skeleton h-8 w-28"></div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel p-3 text-xs">
        <p className="text-on-surface font-semibold mb-1">{label}</p>
        <p className="text-secondary">Engagement: {payload[0].value.toFixed(2)}%</p>
      </div>
    );
  }
  return null;
};

export default function Engagement({ report, content, loading }) {
  const stats = useMemo(() => {
    if (!content || content.length === 0) return { reactions: 0, comments: 0, shares: 0 };
    return content.reduce(
      (acc, c) => ({
        reactions: acc.reactions + (c.reactions || 0),
        comments: acc.comments + (c.comments || 0),
        shares: acc.shares + (c.shares || 0),
      }),
      { reactions: 0, comments: 0, shares: 0 }
    );
  }, [content]);

  const chartData = useMemo(() => {
    if (!content || content.length === 0) return [];
    const grouped = {};
    content.forEach((c) => {
      const tipo = c.tipo || 'other';
      if (!grouped[tipo]) grouped[tipo] = { tipo, totalEngagement: 0, count: 0 };
      grouped[tipo].totalEngagement += Number(c.engagement) || 0;
      grouped[tipo].count += 1;
    });
    return Object.values(grouped).map((g) => ({
      name: g.tipo.charAt(0).toUpperCase() + g.tipo.slice(1),
      engagement: g.count > 0 ? g.totalEngagement / g.count : 0,
    }));
  }, [content]);

  const barColors = ['#53ddfc', '#bd9dff', '#c180ff', '#4ade80'];

  return (
    <div className="space-y-6">
      <div className="glass-panel p-8">
        <h2 className="font-headline text-xl font-bold text-on-surface mb-2">Engagement</h2>
        <p className="text-on-surface-variant text-sm mb-8">Métricas de interacción del contenido publicado</p>

        {/* KPI Cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {loading ? (
            <>
              <KPISkeleton />
              <KPISkeleton />
              <KPISkeleton />
            </>
          ) : (
            <>
              <div className="glass-panel p-5">
                <p className="text-[11px] font-medium tracking-widest text-on-surface-variant uppercase mb-2">Total Reacciones</p>
                <p className="text-2xl font-headline font-bold text-secondary">{formatNumber(stats.reactions)}</p>
              </div>
              <div className="glass-panel p-5">
                <p className="text-[11px] font-medium tracking-widest text-on-surface-variant uppercase mb-2">Total Comentarios</p>
                <p className="text-2xl font-headline font-bold text-primary">{formatNumber(stats.comments)}</p>
              </div>
              <div className="glass-panel p-5">
                <p className="text-[11px] font-medium tracking-widest text-on-surface-variant uppercase mb-2">Total Compartidos</p>
                <p className="text-2xl font-headline font-bold text-on-surface">{formatNumber(stats.shares)}</p>
              </div>
            </>
          )}
        </div>

        {/* Chart */}
        {loading ? (
          <div className="skeleton h-64 w-full"></div>
        ) : chartData.length > 0 ? (
          <div>
            <h3 className="font-headline text-sm font-semibold text-on-surface mb-4 uppercase tracking-wider">
              Engagement promedio por tipo de contenido
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(60,73,90,0.2)" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#9eacc0', fontSize: 12 }}
                  axisLine={{ stroke: 'rgba(60,73,90,0.3)' }}
                />
                <YAxis
                  tick={{ fill: '#9eacc0', fontSize: 12 }}
                  axisLine={{ stroke: 'rgba(60,73,90,0.3)' }}
                  tickFormatter={(v) => v.toFixed(1) + '%'}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="engagement" radius={[8, 8, 0, 0]}>
                  {chartData.map((_, index) => (
                    <Cell key={index} fill={barColors[index % barColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-on-surface-variant text-sm text-center py-8">No hay datos de contenido para mostrar.</p>
        )}

        <p className="text-on-surface-variant/50 text-xs text-center mt-6">Más detalles próximamente</p>
      </div>
    </div>
  );
}
