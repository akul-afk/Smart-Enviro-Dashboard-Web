import React from 'react';
import { ChartBar as LucideChartBar } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const ChartBar = (props) => (
  <TacticalIcon icon={LucideChartBar} name="ChartBar" category="analytics" {...props} />
);

export default ChartBar;
