import React from 'react';
import { BarChart as LucideBarChart } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const BarChart = (props) => (
  <TacticalIcon icon={LucideBarChart} name="BarChart" category="analytics" {...props} />
);

export default BarChart;
