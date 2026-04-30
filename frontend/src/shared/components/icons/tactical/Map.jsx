import React from 'react';
import { Map as LucideMap } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Map = (props) => (
  <TacticalIcon icon={LucideMap} name="Map" category="navigation" {...props} />
);

export default Map;
