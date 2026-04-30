import { 
  Waves, 
  TreeDeciduous, 
  Zap, 
  RefreshCw, 
  ShieldAlert, 
  Globe,
  Snowflake,
  Mountain,
  Sun,
  Droplets
} from 'lucide-react';

/**
 * Biome Registry
 * Centralizes non-dynamic metadata for Knowledge Biomes.
 * Adding a new biome card is now as simple as adding an entry here.
 */
export const BIOME_REGISTRY = {
  blue_sphere: {
    icon: Waves,
    variant: 'waves',
    label: 'OCEANIC SYSTEMS',
    color: '#3B82F6'
  },
  green_lungs: {
    icon: TreeDeciduous,
    variant: 'tree',
    label: 'TERRESTRIAL BIOMES',
    color: '#22C55E'
  },
  energy_grid: {
    icon: Zap,
    variant: 'zap',
    label: 'POWER SYSTEMS',
    color: '#F59E0B'
  },
  circular_economy: {
    icon: RefreshCw,
    variant: 'refresh',
    label: 'MATERIAL CYCLES',
    color: '#8B5CF6'
  },
  atmospheric_shields: {
    icon: ShieldAlert,
    variant: 'shield',
    label: 'AERIAL DYNAMICS',
    color: '#06B6D4'
  },
  ice_caps: {
    icon: Snowflake,
    variant: 'zap',
    label: 'CRYOSPHERE',
    color: '#0EA5E9'
  },
  peak_ecosystems: {
    icon: Mountain,
    variant: 'zap',
    label: 'MONTANE ECOLOGY',
    color: '#6366F1'
  },
  urban_ecology: {
    icon: RefreshCw,
    variant: 'refresh',
    label: 'ANTHROPOCENE',
    color: '#EC4899'
  }
};

export const getBiomeMetadata = (slug) => {
  return BIOME_REGISTRY[slug] || {
    icon: Globe,
    variant: '',
    label: 'ECOLOGY'
  };
};
