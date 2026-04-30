import React from 'react';
import { Wind as LucideWind } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Wind = (props) => (
  <TacticalIcon icon={LucideWind} name="Wind" category="environment" {...props} />
);

export default Wind;
