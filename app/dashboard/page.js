'use client';

import { useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';
import Resumen from '@/components/sections/Resumen';
import Engagement from '@/components/sections/Engagement';
import Audiencia from '@/components/sections/Audiencia';
import Contenido from '@/components/sections/Contenido';
import AnalisisIA from '@/components/sections/AnalisisIA';

export default function DashboardPage() {
  const [activeSection, setActiveSection] = useState('overview');
  const [reports, setReports] = useState([]);
  const [selectedReportId, setSelectedReportId] = useState(null);
  const [selectedReport, setSelectedReport] = useState(null);
  const [content, setContent] = useState([]);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all monthly reports
  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setError('Supabase no está configurado. Agrega las variables NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY en .env.local');
      setLoading(false);
      return;
    }

    async function fetchReports() {
      try {
        const { data, error: fetchError } = await supabase
          .from('monthly_reports')
          .select('*')
          .order('year', { ascending: false })
          .order('created_at', { ascending: false });

        if (fetchError) throw fetchError;

        setReports(data || []);
        if (data && data.length > 0) {
          setSelectedReportId(data[0].id);
          setSelectedReport(data[0]);
        } else {
          setLoading(false);
        }
      } catch (err) {
        setError('Error al cargar los reportes: ' + err.message);
        setLoading(false);
      }
    }

    fetchReports();
  }, []);

  // Fetch content and AI analysis when selected report changes
  useEffect(() => {
    if (!selectedReportId || !isSupabaseConfigured()) return;

    async function fetchReportData() {
      setLoading(true);
      setError(null);

      try {
        // Set selected report
        const report = reports.find((r) => r.id === selectedReportId);
        if (report) setSelectedReport(report);

        // Fetch content
        const { data: contentData, error: contentError } = await supabase
          .from('content')
          .select('*')
          .eq('report_id', selectedReportId);

        if (contentError) throw contentError;
        setContent(contentData || []);

        // Fetch AI analysis
        const { data: analysisData, error: analysisError } = await supabase
          .from('ai_analysis')
          .select('*')
          .eq('report_id', selectedReportId)
          .limit(1)
          .single();

        if (analysisError && analysisError.code !== 'PGRST116') {
          throw analysisError;
        }
        setAiAnalysis(analysisData || null);
      } catch (err) {
        setError('Error al cargar los datos: ' + err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchReportData();
  }, [selectedReportId, reports]);

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    window.location.reload();
  };

  const renderSection = () => {
    if (error) {
      return (
        <div className="glass-panel border-red-500/40 p-8 text-center">
          <span className="material-symbols-outlined text-red-400 text-4xl mb-4 block">error</span>
          <p className="text-red-400 mb-4">{error}</p>
          <button
            onClick={handleRetry}
            className="px-6 py-2 rounded-full bg-red-500/20 border border-red-500/40 text-red-300 hover:bg-red-500/30 transition-all"
          >
            Reintentar
          </button>
        </div>
      );
    }

    switch (activeSection) {
      case 'overview':
        return (
          <Resumen
            report={selectedReport}
            reports={reports}
            content={content}
            aiAnalysis={aiAnalysis}
            loading={loading}
          />
        );
      case 'engagement':
        return (
          <Engagement
            report={selectedReport}
            content={content}
            loading={loading}
          />
        );
      case 'demographics':
        return (
          <Audiencia
            report={selectedReport}
            loading={loading}
          />
        );
      case 'content':
        return (
          <Contenido
            content={content}
            loading={loading}
          />
        );
      case 'analysis':
        return (
          <AnalisisIA
            aiAnalysis={aiAnalysis}
            report={selectedReport}
            loading={loading}
          />
        );
      default:
        return (
          <Resumen
            report={selectedReport}
            content={content}
            aiAnalysis={aiAnalysis}
            loading={loading}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      <div className="flex-1 ml-[200px]">
        <Topbar
          reports={reports}
          selectedReportId={selectedReportId}
          onReportChange={setSelectedReportId}
        />
        <main className="p-6 pt-4">
          {renderSection()}
        </main>
        {/* Footer */}
        <footer className="px-6 py-8 text-center">
          <p className="text-on-surface-variant/50 text-xs tracking-widest uppercase">
            SocialIQ Motor de Inteligencia • {selectedReport ? `${selectedReport.mes} ${selectedReport.year}` : ''} Análisis • Confidencial
          </p>
        </footer>
      </div>
    </div>
  );
}
