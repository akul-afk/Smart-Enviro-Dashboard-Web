import React from 'react';
import { FileText as LucideFileText } from 'lucide-react';
import { TacticalIcon } from './TacticalIcon';

const FileText = (props) => (
  <TacticalIcon icon={LucideFileText} name="FileText" category="document" {...props} />
);

export default FileText;
