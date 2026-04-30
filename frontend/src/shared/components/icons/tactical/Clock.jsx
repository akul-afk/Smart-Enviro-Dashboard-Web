import React from 'react';
import { Clock as LucideClock } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Clock = (props) => (
  <TacticalIcon icon={LucideClock} name="Clock" category="time" {...props} />
);

export default Clock;
