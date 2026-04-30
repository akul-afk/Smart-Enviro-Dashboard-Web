'use client';

import React, { useState, useMemo } from 'react';
import {
  BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts';

/**
 * Interactive horizontal bar chart showing Top/Bottom 10 countries
 * for the selected environmental metric.
 */
export default function BarChart({
  envData = [],
  metric = 'co2_per_capita',
  factor = {},
}) {
  const [mode, setMode] = useState('top10');   // 'top10' | 'bottom10'
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const accentColor = factor.color || '#57dfff';

  // Filter, sort, and slice data
  const chartData = useMemo(() => {
    const valid = envData
      .filter(r => r[metric] != null && r[metric] > 0)
      .map(r => ({
        name: r.country_name?.length > 18
          ? r.country_name.substring(0, 18) + '…'
          : r.country_name || r.country_code,
        fullName: r.country_name,
        value: +r[metric].toFixed(2),
        code: r.country_code,
      }));

    const sorted = [...valid].sort((a, b) => b.value - a.value);

    if (mode === 'top10') return sorted.slice(0, 10);
    return sorted.slice(-10).reverse();
  }, [envData, metric, mode]);

  // Global average for reference
  const globalAvg = useMemo(() => {
    const vals = envData.map(r => r[metric]).filter(v => v != null);
    if (vals.length === 0) return 0;
    return +(vals.reduce((s, v) => s + v, 0) / vals.length).toFixed(2);
  }, [envData, metric]);

  if (envData.length === 0) {
    return (
      <div style={emptyStyle}>
        <p style={{ color: 'var(--on-surface-variant)' }}>Loading data...</p>
      </div>
    );
  }

  if (chartData.length === 0) {
    return (
      <div style={emptyStyle}>
        <p style={{ color: 'var(--on-surface-variant)' }}>
          No data available for {factor.label}
        </p>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Toggle controls */}
      <div style={controlsStyle}>
        <button
          style={mode === 'top10' ? activeBtnStyle(accentColor) : btnStyle}
          onClick={() => setMode('top10')}
        >
          ▲ Top 10
        </button>
        <button
          style={mode === 'bottom10' ? activeBtnStyle(accentColor) : btnStyle}
          onClick={() => setMode('bottom10')}
        >
          ▼ Bottom 10
        </button>
        <span style={avgLabelStyle}>
          Global Avg: <strong style={{ color: accentColor }}>{globalAvg} {factor.unit}</strong>
        </span>
      </div>

      {/* Chart */}
      <div style={{ flex: 1, minHeight: 400, width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
          <RechartsBarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 5, right: 60, left: 0, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              horizontal={false}
              stroke="var(--outline-variant)"
              opacity={0.2}
            />
            <XAxis
              type="number"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--on-surface-variant)', fontSize: 10, fontFamily: 'var(--font-fira-code)' }}
              tickFormatter={(v) => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}
            />
            <YAxis
              type="category"
              dataKey="name"
              axisLine={false}
              tickLine={false}
              width={140}
              tick={(props) => {
                const { x, y, payload, index } = props;
                const isHovered = hoveredIdx === index;
                return (
                  <g transform={`translate(${x},${y})`}>
                    <text
                      x={-10}
                      y={0}
                      dy={4}
                      textAnchor="end"
                      fill={isHovered ? '#ffffff' : 'var(--on-surface-variant)'}
                      fontSize={isHovered ? 15 : 12}
                      fontFamily="var(--font-space-grotesk)"
                      fontWeight={isHovered ? 900 : 600}
                      style={{ transition: 'all 0.2s ease' }}
                    >
                      {payload.value}
                    </text>
                  </g>
                );
              }}
            />
            <Tooltip
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
              contentStyle={{
                backgroundColor: 'var(--surface-container-high)',
                border: 'none',
                borderRadius: 0,
                fontFamily: 'var(--font-fira-code)',
                fontSize: '0.8rem',
                boxShadow: 'none',
                padding: '0.75rem',
                color: '#ffffff',
              }}
              itemStyle={{ color: '#ffffff', opacity: 0.9 }}
              labelStyle={{ color: 'var(--primary)', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.25rem', fontFamily: 'var(--font-space-grotesk)' }}
              formatter={(val, name, props) => {
                return [`${val} ${factor.unit || ''}`, props.payload.fullName || name];
              }}
              labelFormatter={(label) => label}
            />
            <Bar
              dataKey="value"
              name={factor.label}
              radius={0}
              onMouseEnter={(_, idx) => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              label={(props) => {
                const { x, y, width, value, index } = props;
                const isHovered = hoveredIdx === index;
                return (
                  <text
                    x={x + width + 5}
                    y={y + 12}
                    fill={isHovered ? '#ffffff' : 'var(--on-surface-variant)'}
                    fontSize={isHovered ? 14 : 11}
                    fontFamily="var(--font-fira-code)"
                    fontWeight={isHovered ? 900 : 500}
                    style={{ transition: 'all 0.2s ease' }}
                  >
                    {value.toFixed(1)}
                  </text>
                );
              }}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={entry.code}
                  fill={hoveredIdx === index ? '#ffffff' : accentColor}
                  fillOpacity={hoveredIdx === index ? 1 : 0.8}
                />
              ))}
            </Bar>
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ── Inline styles (matching Tactical Brutalism) ── */

const emptyStyle = {
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const controlsStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  marginBottom: '0.75rem',
  flexWrap: 'wrap',
};

const btnStyle = {
  padding: '0.4rem 0.9rem',
  background: 'transparent',
  color: 'var(--on-surface-variant)',
  border: '1px solid var(--outline-variant)',
  borderRadius: 0,
  cursor: 'pointer',
  fontFamily: 'var(--font-inter)',
  fontWeight: 600,
  fontSize: '0.8rem',
  transition: 'all 0.15s ease',
};

const activeBtnStyle = (color) => ({
  ...btnStyle,
  background: color,
  color: '#000',
  borderColor: color,
});

const avgLabelStyle = {
  marginLeft: 'auto',
  color: 'var(--on-surface-variant)',
  fontSize: '0.8rem',
  fontFamily: 'var(--font-fira)',
};
