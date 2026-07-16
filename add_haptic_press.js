const fs = require('fs');

const pageTsxPath = 'frontend/app/dashboard/components/page.tsx';
let pageTsx = fs.readFileSync(pageTsxPath, 'utf8');

const code = fs.readFileSync('frontend/components/buttons/haptic-press-button.tsx', 'utf8');
const arrCode = code.split('\n').map(l => JSON.stringify(l));

// 1. Add import
pageTsx = pageTsx.replace(
  /import NeoSlideButton from "@\/components\/buttons\/neo-slide-button"/,
  `import NeoSlideButton from "@/components/buttons/neo-slide-button"\nimport HapticPressButton from "@/components/buttons/haptic-press-button"`
);

// 2. Add to ButtonPreview
pageTsx = pageTsx.replace(
  /if \(comp\.style === 'neo-slide'\) \{/,
  `if (comp.style === 'haptic-press') {
    return <HapticPressButton>Press Me</HapticPressButton>
  }
  if (comp.style === 'neo-slide') {`
);

// 3. Add to COMPONENT_DETAILS
const REPLACEMENT = `'haptic-press': {
    filename: 'HapticPressButton.tsx',
    deps: 'react · clsx · tailwind-merge',
    install: 'npm i clsx tailwind-merge',
    code: [
      ${arrCode.join(',\n      ')}
    ].join('\\n')
  },
  'neo-slide': {`;

pageTsx = pageTsx.replace(/'neo-slide': \{/, REPLACEMENT);

fs.writeFileSync(pageTsxPath, pageTsx);
