import React from 'react';
import { Factory as LucideFactory } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Factory = (props) => (
  <TacticalIcon icon={LucideFactory} name="Factory" category="industry" {...props} />
);

export default Factory;
