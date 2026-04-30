import React from 'react';
import { ArrowRight as LucideArrowRight } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const ArrowRight = (props) => (
  <TacticalIcon icon={LucideArrowRight} name="ArrowRight" category="navigation" {...props} />
);

export default ArrowRight;
