const fs = require('fs');

const pageTsxPath = 'frontend/app/dashboard/components/page.tsx';
let pageTsx = fs.readFileSync(pageTsxPath, 'utf8');

const code = fs.readFileSync('frontend/components/buttons/aesthetic-gloss-button.tsx', 'utf8');
const arrCode = code.split('\n').map(l => JSON.stringify(l));

const REPLACEMENT = `'aesthetic-gloss': {
    filename: 'AestheticGlossButton.tsx',
    deps: 'react · clsx · tailwind-merge',
    install: 'npm i clsx tailwind-merge',
    code: [
      ${arrCode.join(',\n      ')}
    ].join('\\n')
  },
  'liquid-metal': {`;

pageTsx = pageTsx.replace(/'liquid-metal': \{/, REPLACEMENT);

// Add import
pageTsx = pageTsx.replace(
  /import LiquidMetalButton from "@\/components\/buttons\/liquid-metal-button"/,
  `import AestheticGlossButton from "@/components/buttons/aesthetic-gloss-button"\nimport LiquidMetalButton from "@/components/buttons/liquid-metal-button"`
);

// Add to ButtonPreview
pageTsx = pageTsx.replace(
  /if \(comp\.style === 'liquid-metal'\) \{/,
  `if (comp.style === 'aesthetic-gloss') {
    return <AestheticGlossButton>Action</AestheticGlossButton>
  }
  if (comp.style === 'liquid-metal') {`
);

fs.writeFileSync(pageTsxPath, pageTsx);
