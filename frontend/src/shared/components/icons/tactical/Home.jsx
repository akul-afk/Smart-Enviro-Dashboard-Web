import React from 'react';
import { Home as LucideHome } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Home = (props) => (
  <TacticalIcon icon={LucideHome} name="Home" category="navigation" {...props} />
);

export default Home;
