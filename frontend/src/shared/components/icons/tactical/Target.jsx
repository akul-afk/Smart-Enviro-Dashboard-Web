import React from 'react';
import { Target as LucideTarget } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Target = (props) => (
  <TacticalIcon icon={LucideTarget} name="Target" category="goal" {...props} />
);

export default Target;
