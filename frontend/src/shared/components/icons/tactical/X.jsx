import React from 'react';
import { X as LucideX } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const X = (props) => (
  <TacticalIcon icon={LucideX} name="X" category="action" {...props} />
);

export default X;
