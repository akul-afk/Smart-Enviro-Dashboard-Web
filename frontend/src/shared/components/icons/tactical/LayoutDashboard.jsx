import React from 'react';
import { LayoutDashboard as LucideLayoutDashboard } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const LayoutDashboard = (props) => (
  <TacticalIcon icon={LucideLayoutDashboard} name="LayoutDashboard" category="navigation" {...props} />
);

export default LayoutDashboard;
