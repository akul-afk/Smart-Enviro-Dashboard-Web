'use client';

import React, { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts';

/**
 * Generic time-series chart that works for all 4 environmental metrics.
 * Receives pre-loaded timeseries data and renders for the selected country + metric.
 */
export default function TimeSeriesChart({
  tsData = {},
  metric = 'co2_per_capita',
  factor = {},
  selectedCountry = 'USA',
}) {
  // Get the series for the selected country
  const series = useMemo(() => {
    return tsData[metric]?.[selectedCountry] || [];
  }, [tsData, metric, selectedCountry]);

  const countryName = tsData._names?.[selectedCountry] || selectedCountry;

  // Convert to recharts format, filtering from 1990+
  const chartData = useMemo(() => {
    return series
      .filter(([year]) => year >= 1990)
      .map(([year, value]) => ({
        year: year.toString(),
        value: +value.toFixed(3),
      }));
  }, [series]);

  // Compute stats for annotations
  const stats = useMemo(() => {
    if (chartData.length === 0) return null;
    const values = chartData.map(d => d.value);
    const avg = values.reduce((s, v) => s + v, 0) / values.length;
    const max = Math.max(...values);
    const min = Math.min(...values);
    return { avg: +avg.toFixed(2), max, min };
  }, [chartData]);

  const accentColor = factor.color || 'var(--secondary)';

  if (!tsData || Object.keys(tsData).length === 0) {
    return (
      <div style={emptyStyle}>
        <p style={{ color: 'var(--on-surface-variant)', fontFamily: 'var(--font-inter)' }}>
          Loading timeseries data...
        </p>
      </div>
    );
  }

  if (chartData.length === 0) {
    return (
      <div style={emptyStyle}>
        <p style={{ color: 'var(--on-surface-variant)', fontFamily: 'var(--font-inter)' }}>
          No data available for {countryName} ({metric.replace(/_/g, ' ')})
        </p>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', flex: 1, minHeight: 400 }}>
      <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
        <AreaChart
          data={chartData}
          margin={{ top: 10, right: 30, left: 10, bottom: 0 }}
        >
          <defs>
            <linearGradient id={`grad-${metric}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={accentColor} stopOpacity={0.35} />
              <stop offset="95%" stopColor={accentColor} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="var(--outline-variant)"
            opacity={0.25}
          />
          <XAxis
            dataKey="year"
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'var(--on-surface-variant)', fontSize: 11, fontFamily: 'var(--font-fira-code)' }}
            dy={10}
            minTickGap={40}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'var(--on-surface-variant)', fontSize: 11, fontFamily: 'var(--font-fira-code)' }}
            dx={-10}
            tickFormatter={(v) => {
              if (v >= 1000) return `${(v / 1000).toFixed(1)}k`;
              return v.toFixed(1);
            }}
            label={{
              value: factor.unit || '',
              angle: -90,
              position: 'insideLeft',
              style: { fill: 'var(--on-surface-variant)', fontSize: 11, fontFamily: 'var(--font-space-grotesk)', fontWeight: 700 },
              offset: 5,
            }}
          />
          {/* Average reference line */}
          {stats && (
            <ReferenceLine
              y={stats.avg}
              stroke="var(--outline)"
              strokeDasharray="4 4"
              strokeOpacity={0.4}
              label={{
                value: `AVG ${stats.avg}`,
                position: 'right',
                style: {
                  fill: 'var(--on-surface-variant)',
                  fontSize: 10,
                  fontFamily: 'var(--font-fira-code)',
                  fontWeight: 600
                },
              }}
            />
          )}
          <Tooltip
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
            labelStyle={{ color: 'var(--primary)', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.25rem', fontFamily: 'var(--font-space-grotesk)' }}
            itemStyle={{ color: '#ffffff', opacity: 0.9 }}
            formatter={(val) => [`${val} ${factor.unit || ''}`, factor.label]}
            labelFormatter={(label) => `YEAR: ${label}`}
          />
          <Area
            type="monotone"
            dataKey="value"
            name={factor.label}
            stroke={accentColor}
            strokeWidth={3}
            fillOpacity={1}
            fill={`url(#grad-${metric})`}
            dot={false}
            activeDot={{ r: 6, fill: '#fff', stroke: accentColor, strokeWidth: 3 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

const emptyStyle = {
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};
