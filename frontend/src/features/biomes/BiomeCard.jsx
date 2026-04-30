'use client';

import React from 'react';
import { EducationalCard } from '@/shared/components/ui/EducationalCard';
import { getBiomeMetadata } from './biome-registry';
import { useRouter } from 'next/navigation';

/**
 * BiomeCard
 * A modular wrapper around EducationalCard specifically for Knowledge Biomes.
 * Handles metadata resolution and navigation logic.
 */
export function BiomeCard({ biome, progress }) {
  const router = useRouter();
  const metadata = getBiomeMetadata(biome.slug);
  const IconComponent = metadata.icon;

  return (
    <EducationalCard 
      title={biome.name}
      description={biome.short_description}
      icon={<IconComponent size={24} />}
      themeColor={biome.theme_color || 'var(--primary)'}
      slug={biome.slug}
      variant={metadata.variant}
      progress={progress?.percentage || 0}
      lessons={progress?.total || 5}
      label={metadata.label}
      duration={`${biome.estimated_minutes || 30} MIN`}
      onStart={() => router.push(`/biomes/${biome.slug}`)}
    />
  );
}
