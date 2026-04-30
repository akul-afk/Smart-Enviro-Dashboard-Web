"use client";

import React from 'react';
import TacticalCard from '@/components/ui/TacticalCard';
import * as TacticalIcons from '@/components/icons/tactical';

export default function DesignSystemDemo() {
  const iconEntries = Object.entries(TacticalIcons).slice(0, 8); // Just show some

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-12 text-white">
      <header className="mb-12 border-b-4 border-white pb-6">
        <h1 className="text-6xl font-black uppercase tracking-tighter">
          Tactical <span className="text-[#22C55E]">Brutalism</span>
        </h1>
        <p className="mt-4 font-mono text-xl text-gray-400">
          DESIGN SYSTEM & COMPONENT PROTOCOL // VERSION 1.0.0
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Component Showcase */}
        <section>
          <h2 className="text-3xl font-black uppercase mb-8 flex items-center gap-3">
            <TacticalIcons.Zap size={32} />
            Interactive Card
          </h2>
          <TacticalCard 
            title="SYSTEM CORE" 
            description="Dynamic mouse-tracking gradients with multi-theme protocol switching capabilities."
          />
        </section>

        {/* Icon Showcase */}
        <section>
          <h2 className="text-3xl font-black uppercase mb-8 flex items-center gap-3">
            <TacticalIcons.LayoutDashboard size={32} />
            Tactical Icon Pack
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {iconEntries.map(([name, Icon]) => (
              <div key={name} className="w-full">
                <Icon />
              </div>
            ))}
          </div>
          <p className="mt-6 font-mono text-sm text-gray-500 uppercase">
            + 28 MORE INDUSTRIAL ASSETS IN @/components/icons/tactical
          </p>
        </section>
      </div>

      <footer className="mt-24 pt-8 border-t-4 border-gray-800 font-mono text-sm text-gray-600">
        <div className="flex justify-between">
          <span>PROJECT: SMART ENVIRONMENTAL DASHBOARD</span>
          <span>STATUS: OPERATIONAL</span>
          <span>COORD: 30.7333° N, 76.7794° E</span>
        </div>
      </footer>
    </div>
  );
}
