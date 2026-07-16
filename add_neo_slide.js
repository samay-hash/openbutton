const fs = require('fs');

const pageTsxPath = 'frontend/app/dashboard/components/page.tsx';
let pageTsx = fs.readFileSync(pageTsxPath, 'utf8');

const code = fs.readFileSync('frontend/components/buttons/neo-slide-button.tsx', 'utf8');
const arrCode = code.split('\n').map(l => JSON.stringify(l));

// 1. Add import
pageTsx = pageTsx.replace(
  /import AestheticGlossButton from "@\/components\/buttons\/aesthetic-gloss-button"/,
  `import AestheticGlossButton from "@/components/buttons/aesthetic-gloss-button"\nimport NeoSlideButton from "@/components/buttons/neo-slide-button"`
);

// 2. Add to ButtonPreview
pageTsx = pageTsx.replace(
  /if \(comp\.style === 'aesthetic-gloss'\) \{/,
  `if (comp.style === 'neo-slide') {
    return <NeoSlideButton />
  }
  if (comp.style === 'aesthetic-gloss') {`
);

// 3. Add to COMPONENT_DETAILS
const REPLACEMENT = `'neo-slide': {
    filename: 'NeoSlideButton.tsx',
    deps: 'react · clsx · tailwind-merge',
    install: 'npm i clsx tailwind-merge',
    code: [
      ${arrCode.join(',\n      ')}
    ].join('\\n')
  },
  'aesthetic-gloss': {`;

pageTsx = pageTsx.replace(/'aesthetic-gloss': \{/, REPLACEMENT);

fs.writeFileSync(pageTsxPath, pageTsx);
