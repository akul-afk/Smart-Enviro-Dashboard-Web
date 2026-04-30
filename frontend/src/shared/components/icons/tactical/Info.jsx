import React from 'react';
import { Info as LucideInfo } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Info = (props) => (
  <TacticalIcon icon={LucideInfo} name="Info" category="general" {...props} />
);

export default Info;
