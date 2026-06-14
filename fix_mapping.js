const fs = require('fs');
const filePath = 'frontend/app/dashboard/components/page.tsx';
let content = fs.readFileSync(filePath, 'utf-8');

content = content.replace(/COMPONENT_DETAILS\[viewSource \|\| ''\]/g, "COMPONENT_DETAILS[activeComp?.style || '']");
fs.writeFileSync(filePath, content);
