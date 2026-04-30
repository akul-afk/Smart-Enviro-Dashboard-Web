import React from 'react';
import { ArrowLeft as LucideArrowLeft } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const ArrowLeft = (props) => (
  <TacticalIcon icon={LucideArrowLeft} name="ArrowLeft" category="navigation" {...props} />
);

export default ArrowLeft;
