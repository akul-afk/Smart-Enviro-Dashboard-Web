'use client';

import React, { useState, useEffect, useRef } from 'react';

/**
 * MapViewer — Renders the backend-generated choropleth map in an iframe.
 * Forces a full reload when factorKey changes by using a keyed iframe.
 */
export default function MapViewer({ factorKey = 'co2_per_capita' }) {
  const [loading, setLoading] = useState(true);
  const [mapUrl, setMapUrl] = useState(`http://127.0.0.1:8000/api/maps/choropleth/${factorKey}`);
  
  useEffect(() => {
    // Bust cache on client side only to prevent hydration mismatch
    setMapUrl(`http://127.0.0.1:8000/api/maps/choropleth/${factorKey}?t=${Date.now()}`);
  }, [factorKey]);

  return (
    <div style={{
      width: '100%',
      height: '100%',
      minHeight: 500,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {loading && (
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'var(--surface-container-lowest)',
          zIndex: 2,
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.75rem',
          }}>
            <div style={{
              width: 36,
              height: 36,
              border: '3px solid var(--surface-container-highest)',
              borderTopColor: 'var(--primary)',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
            }} />
            <span style={{
              color: 'var(--on-surface-variant)',
              fontFamily: 'var(--font-inter)',
              fontSize: '0.85rem',
            }}>
              Loading map...
            </span>
          </div>
        </div>
      )}
      {/* Key forces React to remount iframe on metric change, avoiding stale maps */}
      <iframe
        key={factorKey}
        src={mapUrl}
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          display: loading ? 'none' : 'block',
        }}
        title={`Global Map — ${factorKey}`}
        sandbox="allow-scripts allow-same-origin"
        onLoad={() => setLoading(false)}
      />
    </div>
  );
}
