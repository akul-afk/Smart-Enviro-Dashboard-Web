import React from 'react';
import { BookOpen as LucideBookOpen } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const BookOpen = (props) => (
  <TacticalIcon icon={LucideBookOpen} name="BookOpen" category="education" {...props} />
);

export default BookOpen;
