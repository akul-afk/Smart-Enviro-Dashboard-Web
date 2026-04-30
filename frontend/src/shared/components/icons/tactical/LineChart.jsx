import React from 'react';
import { LineChart as LucideLineChart } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const LineChart = (props) => (
  <TacticalIcon icon={LucideLineChart} name="LineChart" category="analytics" {...props} />
);

export default LineChart;
