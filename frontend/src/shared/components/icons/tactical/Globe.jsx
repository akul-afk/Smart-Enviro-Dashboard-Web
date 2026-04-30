import React from 'react';
import { Globe as LucideGlobe } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Globe = (props) => (
  <TacticalIcon icon={LucideGlobe} name="Globe" category="general" {...props} />
);

export default Globe;
