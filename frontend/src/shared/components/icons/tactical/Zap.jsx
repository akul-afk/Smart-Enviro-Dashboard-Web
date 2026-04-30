import React from 'react';
import { Zap as LucideZap } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Zap = (props) => (
  <TacticalIcon icon={LucideZap} name="Zap" category="energy" {...props} />
);

export default Zap;
