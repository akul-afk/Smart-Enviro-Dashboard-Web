import React from 'react';
import { AlertTriangle as LucideAlertTriangle } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const AlertTriangle = (props) => (
  <TacticalIcon icon={LucideAlertTriangle} name="AlertTriangle" category="status" {...props} />
);

export default AlertTriangle;
