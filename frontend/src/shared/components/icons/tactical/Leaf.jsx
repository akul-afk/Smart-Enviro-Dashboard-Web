import React from 'react';
import { Leaf as LucideLeaf } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Leaf = (props) => (
  <TacticalIcon icon={LucideLeaf} name="Leaf" category="environment" {...props} />
);

export default Leaf;
