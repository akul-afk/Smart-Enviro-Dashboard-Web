import React from 'react';
import { Flame as LucideFlame } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Flame = (props) => (
  <TacticalIcon icon={LucideFlame} name="Flame" category="energy" {...props} />
);

export default Flame;
