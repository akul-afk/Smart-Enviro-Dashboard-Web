import React from 'react';
import { Award as LucideAward } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Award = (props) => (
  <TacticalIcon icon={LucideAward} name="Award" category="achievement" {...props} />
);

export default Award;
