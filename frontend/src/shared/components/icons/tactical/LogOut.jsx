import React from 'react';
import { LogOut as LucideLogOut } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const LogOut = (props) => (
  <TacticalIcon icon={LucideLogOut} name="LogOut" category="action" {...props} />
);

export default LogOut;
