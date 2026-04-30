import React from 'react';
import { Trophy as LucideTrophy } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Trophy = (props) => (
  <TacticalIcon icon={LucideTrophy} name="Trophy" category="achievement" {...props} />
);

export default Trophy;
