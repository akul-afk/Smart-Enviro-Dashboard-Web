import React from 'react';
import { FlaskConical as LucideFlaskConical } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const FlaskConical = (props) => (
  <TacticalIcon icon={LucideFlaskConical} name="FlaskConical" category="science" {...props} />
);

export default FlaskConical;
