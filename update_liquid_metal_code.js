const fs = require('fs');
const path = require('path');

const pageTsxPath = 'frontend/app/dashboard/components/page.tsx';
let pageTsx = fs.readFileSync(pageTsxPath, 'utf8');

const liquidMetalCode = fs.readFileSync('frontend/components/buttons/liquid-metal-button.tsx', 'utf8');
const arrLiquidMetal = liquidMetalCode.split('\n').map(l => JSON.stringify(l));

// First, delete the existing liquid-metal entry
const regex = /'liquid-metal':\s*\{\s*filename: 'LiquidMetalButton\.tsx',[\s\S]*?code:\s*\[[\s\S]*?\]\.join\('\\n'\)\s*\},\s*/;
pageTsx = pageTsx.replace(regex, '');

const REPLACEMENT = `'liquid-metal': {
    filename: 'LiquidMetalButton.tsx',
    deps: '@paper-design/shaders-react · lucide-react · clsx · tailwind-merge',
    install: 'npm i @paper-design/shaders-react lucide-react clsx tailwind-merge',
    code: [
      ${arrLiquidMetal.join(',\n      ')}
    ].join('\\n')
  },
  'premium-glow': {`;

pageTsx = pageTsx.replace(/'premium-glow': \{/, REPLACEMENT);

fs.writeFileSync(pageTsxPath, pageTsx);
