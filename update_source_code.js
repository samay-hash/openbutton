const fs = require('fs');

const pageTsxPath = 'frontend/app/dashboard/components/page.tsx';
let pageTsx = fs.readFileSync(pageTsxPath, 'utf8');

const newCode = fs.readFileSync('frontend/components/buttons/aesthetic-gloss-button.tsx', 'utf8');
const arrCode = newCode.split('\n').map(l => JSON.stringify(l));

const oldBlock = /'aesthetic-gloss': \{[\s\S]*?filename: 'GlassToggleButton\.tsx'[\s\S]*?code: \[[\s\S]*?\]\.join\('\\n'\)\s*\}/;

const newBlock = `'aesthetic-gloss': {
    filename: 'GlassToggleButton.tsx',
    deps: 'react · clsx · tailwind-merge',
    install: 'npm i clsx tailwind-merge',
    code: [
      ${arrCode.join(',\n      ')}
    ].join('\\n')
  }`;

pageTsx = pageTsx.replace(oldBlock, newBlock);
fs.writeFileSync(pageTsxPath, pageTsx);
