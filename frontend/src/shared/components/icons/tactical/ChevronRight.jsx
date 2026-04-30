import React from 'react';
import { ChevronRight as LucideChevronRight } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const ChevronRight = (props) => (
  <TacticalIcon icon={LucideChevronRight} name="ChevronRight" category="navigation" {...props} />
);

export default ChevronRight;
