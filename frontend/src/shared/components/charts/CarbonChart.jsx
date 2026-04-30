'use client';

import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function CarbonChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/data/timeseries');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const result = await response.json();
        
        // Use 'WLD' for global data
        const co2Wld = result.co2?.WLD || [];
        const renewableWld = result.renewable?.WLD || [];
        
        // Create a map of year -> data
        const yearMap = {};
        
        co2Wld.forEach(([year, value]) => {
          if (!yearMap[year]) yearMap[year] = { year: year.toString(), global: 0, renewable: 0 };
          yearMap[year].global = value;
        });
        
        renewableWld.forEach(([year, value]) => {
          if (!yearMap[year]) yearMap[year] = { year: year.toString(), global: 0, renewable: 0 };
          yearMap[year].renewable = value * 1000; // Just for visual scale vs CO2
        });
        
        // Convert to array and sort by year
        const chartData = Object.values(yearMap).sort((a, b) => parseInt(a.year) - parseInt(b.year));
        
        // Filter down to every 5 years or so to make it cleaner, or just use all
        setData(chartData.filter(d => parseInt(d.year) >= 1990));
      } catch (error) {
        console.error('Error fetching timeseries data:', error);
      } finally {
        setLoading(false);
      }
    }
    
    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--on-surface-variant)', fontFamily: 'var(--font-inter)' }}>Loading chart data...</p>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--on-surface-variant)', fontFamily: 'var(--font-inter)' }}>No data available</p>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="colorGlobal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorRenewable" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--outline-variant)" opacity={0.3} />
          <XAxis 
            dataKey="year" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: 'var(--on-surface-variant)', fontSize: 12 }} 
            dy={10}
            minTickGap={30}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: 'var(--on-surface-variant)', fontSize: 12 }}
            dx={-10}
            tickFormatter={(value) => `${Math.round(value / 1000)}k`}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'var(--surface-lowest)', 
              borderRadius: '8px',
              border: '1px solid var(--outline-variant)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              fontFamily: 'var(--font-inter)',
            }}
            itemStyle={{
              color: 'var(--on-surface)',
              fontWeight: 600
            }}
          />
          <Area 
            type="monotone" 
            dataKey="global" 
            name="CO2 Emissions (kt)"
            stroke="var(--secondary)" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorGlobal)" 
          />
          <Area 
            type="monotone" 
            dataKey="renewable" 
            name="Renewable % (scaled)"
            stroke="var(--primary)" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorRenewable)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
