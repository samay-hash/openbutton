const fs = require('fs');
const path = require('path');

const pageTsxPath = 'frontend/app/dashboard/components/page.tsx';
let pageTsx = fs.readFileSync(pageTsxPath, 'utf8');

const liquidMetalCode = fs.readFileSync('frontend/components/buttons/liquid-metal-button.tsx', 'utf8');
const arrLiquidMetal = liquidMetalCode.split('\n').map(l => JSON.stringify(l));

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

// Also add import
pageTsx = pageTsx.replace(
  /import DigitalHoverButton from "@\/components\/buttons\/digital-hover-button"/,
  `import DigitalHoverButton from "@/components/buttons/digital-hover-button"\nimport LiquidMetalButton from "@/components/buttons/liquid-metal-button"`
);

// Add to ButtonPreview
pageTsx = pageTsx.replace(
  /if \(comp\.style === 'premium-glow'\) \{/,
  `if (comp.style === 'liquid-metal') {
    return <LiquidMetalButton>{comp.name}</LiquidMetalButton>
  }
  if (comp.style === 'premium-glow') {`
);

fs.writeFileSync(pageTsxPath, pageTsx);
