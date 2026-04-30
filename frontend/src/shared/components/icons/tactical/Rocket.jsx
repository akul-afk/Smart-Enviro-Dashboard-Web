import React from 'react';
import { Rocket as LucideRocket } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Rocket = (props) => (
  <TacticalIcon icon={LucideRocket} name="Rocket" category="action" {...props} />
);

export default Rocket;
