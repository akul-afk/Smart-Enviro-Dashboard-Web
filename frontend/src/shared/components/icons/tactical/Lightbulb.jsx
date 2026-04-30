import React from 'react';
import { Lightbulb as LucideLightbulb } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Lightbulb = (props) => (
  <TacticalIcon icon={LucideLightbulb} name="Lightbulb" category="idea" {...props} />
);

export default Lightbulb;
