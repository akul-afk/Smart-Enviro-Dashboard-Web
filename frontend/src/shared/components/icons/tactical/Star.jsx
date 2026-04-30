import React from 'react';
import { Star as LucideStar } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Star = (props) => (
  <TacticalIcon icon={LucideStar} name="Star" category="achievement" {...props} />
);

export default Star;
