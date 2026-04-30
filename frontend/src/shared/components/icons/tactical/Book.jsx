import React from 'react';
import { Book as LucideBook } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const Book = (props) => (
  <TacticalIcon icon={LucideBook} name="Book" category="education" {...props} />
);

export default Book;
