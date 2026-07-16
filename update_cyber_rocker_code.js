const fs = require('fs');

const pageTsxPath = 'frontend/app/dashboard/components/page.tsx';
let pageTsx = fs.readFileSync(pageTsxPath, 'utf8');

const code = fs.readFileSync('frontend/components/buttons/cyber-rocker-toggle.tsx', 'utf8');
const arrCode = code.split('\n').map(l => JSON.stringify(l));

// Find the block for 'cyber-rocker' and replace the code array
const regex = /('cyber-rocker': \{\s*filename: 'CyberRockerToggle\.tsx',\s*deps: 'react · clsx · tailwind-merge',\s*install: 'npm i clsx tailwind-merge',\s*code: )\[.*?\](\.join\('\\n'\)\s*\})/s;

const REPLACEMENT = `$1[\n      ${arrCode.join(',\n      ')}\n    ]$2`;

pageTsx = pageTsx.replace(regex, REPLACEMENT);

fs.writeFileSync(pageTsxPath, pageTsx);
