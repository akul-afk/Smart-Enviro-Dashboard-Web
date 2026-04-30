'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import styles from './data.module.css';
import TimeSeriesChart from '@/shared/components/charts/TimeSeriesChart';
import MapViewer from '@/shared/components/charts/MapViewer';
import BarChart from '@/shared/components/charts/BarChart';
import DeepDiveSidebar from '@/shared/components/ui/DeepDiveSidebar';
import StatBar from './StatBar';
import { METRIC_EXPLANATIONS } from './metricExplanations';
import { 
  Factory, 
  Zap, 
  TreeDeciduous, 
  Wind, 
  LineChart, 
  Map as MapIcon, 
  BarChart as BarChartIcon,
  RefreshCcw,
  Globe,
  ChartBar,
  Info
} from 'lucide-react';

const API_BASE = 'http://127.0.0.1:8000';

const FACTORS = {
  co2_per_capita:        { key: 'co2_per_capita',        label: 'CO₂ Emissions',   unit: 't CO₂/capita', color: '#EF4444', icon: <Factory size={20} /> },
  renewable_percentage:  { key: 'renewable_percentage',  label: 'Renewable Energy', unit: '% of total',   color: '#22C55E', icon: <Zap size={20} /> },
  forest_area_percentage:{ key: 'forest_area_percentage',label: 'Forest Coverage',  unit: '% of land',    color: '#10B981', icon: <TreeDeciduous size={20} /> },
  pm25:                  { key: 'pm25',                  label: 'Air Pollution',    unit: 'µg/m³ PM2.5',  color: '#F59E0B', icon: <Wind size={20} /> },
};

export default function DataExplorer() {
  // ── State ──
  const [viewMode, setViewMode] = useState('map');  // 'map' is default in desktop app
  const [metric, setMetric] = useState('co2_per_capita');
  const [envData, setEnvData] = useState([]);
  const [tsData, setTsData] = useState({});
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [insightText, setInsightText] = useState('');
  const [insightLoading, setInsightLoading] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('USA');
  const [isDeepDiveOpen, setIsDeepDiveOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  const insightAbort = useRef(null);
  const insightCache = useRef({}); // Caching for API cost reduction
  const factor = FACTORS[metric];

  // ── Load all data ──
  const fetchAll = useCallback(async () => {
    setLoading(true);
    insightCache.current = {}; // Clear cache when new data is loaded
    try {
      const [envRes, tsRes] = await Promise.all([
        fetch(`${API_BASE}/api/data/environmental`),
        fetch(`${API_BASE}/api/data/timeseries`),
      ]);
      if (envRes.ok) setEnvData(await envRes.json());
      if (tsRes.ok) setTsData(await tsRes.json());
    } catch (err) {
      console.error('Data fetch failed:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    fetchAll();
  }, [fetchAll]);

  // ── Sync Live Data ──
  const syncLiveData = async () => {
    setSyncing(true);
    try {
      const res = await fetch(`${API_BASE}/api/data/sync`);
      if (res.ok) {
        await fetchAll();
      }
    } catch (err) {
      console.error('Sync failed:', err);
    } finally {
      setSyncing(false);
    }
  };

  // ── Calculate Stats ──
  const stats = useMemo(() => {
    if (!envData.length) return null;
    const values = envData
      .map(r => r[metric])
      .filter(v => v != null);
    
    if (values.length === 0) return { count: 0, avg: '0.00', max_val: '0.00', min_val: '0.00' };

    const avg = values.reduce((s, v) => s + v, 0) / values.length;
    const maxVal = Math.max(...values);
    const minVal = Math.min(...values);

    return {
      count: values.length,
      avg: avg.toFixed(2),
      max_val: maxVal.toFixed(2),
      min_val: minVal.toFixed(2)
    };
  }, [envData, metric]);

  // ── Build a data summary for the insight engine ──
  const buildSummary = useCallback(() => {
    const key = metric;
    if (viewMode === 'map' || viewMode === 'bar') {
      const vals = envData
        .map(r => ({ val: r[key], name: r.country_name }))
        .filter(r => r.val != null);
      if (vals.length === 0) return null;

      const sorted = [...vals].sort((a, b) => b.val - a.val);
      const sum = sorted.reduce((s, r) => s + r.val, 0);
      return {
        count: sorted.length,
        avg: +(sum / sorted.length).toFixed(2),
        max_val: +sorted[0].val.toFixed(2),
        max_country: sorted[0].name,
        min_val: +sorted[sorted.length - 1].val.toFixed(2),
        min_country: sorted[sorted.length - 1].name,
        mode: viewMode === 'bar' ? 'top10' : undefined,
      };
    }

    // line view
    const series = tsData[key]?.[selectedCountry] || [];
    if (series.length === 0) return null;

    const countryName = tsData._names?.[selectedCountry] || selectedCountry;
    const firstVal = series[0][1];
    const lastVal = series[series.length - 1][1];
    let trend = 'stable';
    if (lastVal > firstVal * 1.05) trend = 'increasing';
    else if (lastVal < firstVal * 0.95) trend = 'decreasing';

    const globalVals = envData.map(r => r[key]).filter(v => v != null);
    const globalAvg = globalVals.length
      ? +(globalVals.reduce((s, v) => s + v, 0) / globalVals.length).toFixed(2)
      : null;
    const envSorted = envData.filter(r => r[key] != null).sort((a, b) => b[key] - a[key]);

    return {
      country: countryName,
      country_code: selectedCountry,
      trend,
      year_from: series[0][0],
      year_to: series[series.length - 1][0],
      data_points: series.length,
      first_val: +firstVal.toFixed(2),
      last_val: +lastVal.toFixed(2),
      avg: globalAvg,
      max_val: envSorted.length ? +envSorted[0][key].toFixed(2) : null,
      max_country: envSorted.length ? envSorted[0].country_name : null,
      min_val: envSorted.length ? +envSorted[envSorted.length - 1][key].toFixed(2) : null,
      min_country: envSorted.length ? envSorted[envSorted.length - 1].country_name : null,
    };
  }, [metric, viewMode, envData, tsData, selectedCountry]);

  // ── Fetch AI insight ──
  useEffect(() => {
    if (loading || envData.length === 0) return;

    const summary = buildSummary();
    if (!summary) {
      setInsightText('Explore the data to discover environmental patterns.');
      return;
    }

    // Cache key construction - unify map and bar as they share similar context
    const isComparison = viewMode === 'map' || viewMode === 'bar';
    const cacheKey = viewMode === 'line' 
      ? `${metric}-line-${selectedCountry}` 
      : `${metric}-comparison`;
    
    if (insightCache.current[cacheKey]) {
      setInsightText(insightCache.current[cacheKey]);
      setInsightLoading(false);
      return;
    }

    if (insightAbort.current) insightAbort.current.abort();
    const controller = new AbortController();
    insightAbort.current = controller;

    setInsightLoading(true);
    fetch(`${API_BASE}/api/data/insight`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        factor_key: metric,
        view_type: viewMode,
        data_summary: summary,
      }),
      signal: controller.signal,
    })
      .then(r => r.json())
      .then(data => {
        if (!controller.signal.aborted) {
          const text = data.insight || 'No insight available.';
          setInsightText(text);
          insightCache.current[cacheKey] = text; // Store in cache
          setInsightLoading(false);
        }
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          console.error('Insight fetch failed:', err);
          setInsightText('Explore the data to discover environmental patterns.');
          setInsightLoading(false);
        }
      });

    return () => controller.abort();
  }, [metric, viewMode, selectedCountry, loading, buildSummary, envData.length]);

  // ── Helpers ──
  const renderInsight = (text) => {
    if (!text) return '';
    return text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  };

  const chartTitle = factor.label + (viewMode === 'line' ? ' Over Time' : viewMode === 'map' ? ' Global View' : ' Ranking');

  return (
    <div className="page-container">
      <header className={styles.header}>
        <div>
          <div className={styles.networkTag}>
            <Globe size={14} /> PROTOCOL: REAL-TIME SYNC
          </div>
          <h1 className={styles.title}>Biosphere Data Explorer</h1>
          <p className={styles.subtitle}>Real-time Environmental Data & Global Insights</p>
        </div>
        <button 
          className="btn-primary" 
          onClick={syncLiveData} 
          disabled={syncing}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: 0 }}
        >
          <RefreshCcw size={16} className={syncing ? 'animate-spin' : ''} />
          {syncing ? 'Synchronizing...' : 'Refresh Global Data'}
        </button>
      </header>

      {/* Factor Tabs (Full Width) */}
      <nav className={styles.factorTabs}>
        {Object.entries(FACTORS).map(([key, f]) => (
          <button
            key={key}
            className={`${styles.factorTab} ${metric === key ? styles.factorTabActive : ''}`}
            onClick={() => setMetric(key)}
            style={metric === key ? { '--primary': f.color } : {}}
          >
            {f.icon}
            {f.label}
          </button>
        ))}
      </nav>

      <div className={styles.content}>
        <main className={styles.mainArea}>
          {/* Stat Bar */}
          <StatBar 
            stats={stats} 
            factor={factor} 
            onDeepDive={() => {}} // No longer needed as sidebar is open
          />

          {/* Toolbar / Parameters */}
          <div className={styles.toolbar}>
            <div className={styles.paramGroup}>
              <div className={styles.param}>
                <label>Visualization</label>
                <div className={styles.viewSwitcher}>
                  {[
                    { id: 'map',  label: 'Geospatial', icon: <Globe size={14} /> },
                    { id: 'line', label: 'Temporal',   icon: <LineChart size={14} /> },
                    { id: 'bar',  label: 'Comparative', icon: <BarChartIcon size={14} /> },
                  ].map(v => (
                    <button
                      key={v.id}
                      className={`${styles.viewTab} ${viewMode === v.id ? styles.viewTabActive : ''}`}
                      onClick={() => setViewMode(v.id)}
                    >
                      {v.icon}
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              {viewMode === 'line' && (
                <div className={styles.param}>
                  <label>Subject Country</label>
                  <select
                    className={styles.select}
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                  >
                    {Object.entries(tsData._names || {})
                      .sort((a, b) => a[1].localeCompare(b[1]))
                      .map(([code, name]) => (
                        <option key={code} value={code}>{name}</option>
                      ))}
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Chart Area */}
          <div className={styles.chartArea}>
            <h3 className={styles.chartTitle} style={{ color: factor.color }}>
              {viewMode === 'map' ? <Globe size={24} /> : viewMode === 'line' ? <LineChart size={24} /> : <BarChartIcon size={24} />}
              {chartTitle}
            </h3>

            <div className={styles.chartPlaceholder}>
              {loading ? (
                <div className={styles.loadingState}>
                  <div className={styles.spinner}></div>
                  <p className="font-mono">LOADING DATA...</p>
                </div>
              ) : viewMode === 'line' ? (
                <TimeSeriesChart
                  tsData={tsData}
                  metric={metric}
                  factor={factor}
                  selectedCountry={selectedCountry}
                  onCountryChange={setSelectedCountry}
                />
              ) : viewMode === 'map' ? (
                <MapViewer factorKey={metric} />
              ) : (
                <BarChart
                  envData={envData}
                  metric={metric}
                  factor={factor}
                />
              )}
            </div>
          </div>
        </main>

        {/* Permanent Right Sidebar: Deep Intelligence Hub */}
        <aside className={styles.analysisSidebar}>
          <div className={styles.sidebarSection}>
            <div className={styles.protocolHeader}>
              <div className={styles.protocolBadge}>DATA ANALYSIS</div>
              <h4 className={styles.sidebarHeading}>Analysis Summary</h4>
            </div>

            <section className={styles.insightPanel} style={{ '--accent': factor.color }}>
              <div className={styles.insightHeader}>
                <Zap size={14} />
                <span className={styles.insightLabel}>AI KEY INSIGHTS</span>
              </div>
              {insightLoading ? (
                <div className={styles.insightLoading}>
                  <div className={styles.pulseBar} style={{ width: '100%' }}></div>
                  <div className={styles.pulseBar} style={{ width: '85%' }}></div>
                  <div className={styles.pulseBar} style={{ width: '90%' }}></div>
                </div>
              ) : (
                <p 
                  className={styles.insightText} 
                  dangerouslySetInnerHTML={{ __html: renderInsight(insightText) }} 
                />
              )}
            </section>
          </div>

          <div className={styles.sidebarSection}>
            <h4 className={styles.sidebarHeading}>Metric Details</h4>
            <div className={styles.contextCard}>
              <div className={styles.contextTitle} style={{ color: factor.color }}>
                {factor.label.toUpperCase()}
              </div>
              <p className={styles.contextText}>
                {METRIC_EXPLANATIONS[metric]?.what || "Analyzing environmental indicators for global sustainability protocol."}
              </p>
              
              <div className={styles.importanceGrid}>
                {METRIC_EXPLANATIONS[metric]?.importance?.map((item, idx) => (
                  <div key={idx} className={styles.importanceItem}>
                    <span className={styles.dot} style={{ background: factor.color }}></span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.sidebarSection}>
            <h4 className={styles.sidebarHeading}>Recommended Actions</h4>
            <div className={styles.actionPlan}>
              <div 
                className={styles.solutionsList} 
                dangerouslySetInnerHTML={{ __html: METRIC_EXPLANATIONS[metric]?.solutions }} 
              />
            </div>
          </div>

          <div className={styles.sidebarSection} style={{ marginTop: 'auto' }}>
            <div className={styles.dykCard}>
              <div className={styles.dykHeader}>
                <Info size={14} />
                DID YOU KNOW?
              </div>
              <p 
                className={styles.dykText}
                dangerouslySetInnerHTML={{ __html: METRIC_EXPLANATIONS[metric]?.didYouKnow }}
              />
            </div>

            <div className={styles.systemStatus}>
              <div className={styles.statusDot}></div>
              <span>SYSTEM STATUS: ONLINE</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

// Helper to convert hex to rgb for CSS variables
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '255, 255, 255';
}
