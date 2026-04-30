import React from 'react';
import { XCircle as LucideXCircle } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const XCircle = (props) => (
  <TacticalIcon icon={LucideXCircle} name="XCircle" category="status" {...props} />
);

export default XCircle;
