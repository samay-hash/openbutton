const fs = require('fs');

const pageTsxPath = 'frontend/app/dashboard/components/page.tsx';
let pageTsx = fs.readFileSync(pageTsxPath, 'utf8');

const code = fs.readFileSync('frontend/components/buttons/cyber-rocker-toggle.tsx', 'utf8');
const arrCode = code.split('\n').map(l => JSON.stringify(l));

// 1. Add import
pageTsx = pageTsx.replace(
  /import HapticPressButton from "@\/components\/buttons\/haptic-press-button"/,
  `import HapticPressButton from "@/components/buttons/haptic-press-button"\nimport CyberRockerToggle from "@/components/buttons/cyber-rocker-toggle"`
);

// 2. Add to ButtonPreview
pageTsx = pageTsx.replace(
  /if \(comp\.style === 'haptic-press'\) \{/,
  `if (comp.style === 'cyber-rocker') {
    return <CyberRockerToggle />
  }
  if (comp.style === 'haptic-press') {`
);

// 3. Add to COMPONENT_DETAILS
const REPLACEMENT = `'cyber-rocker': {
    filename: 'CyberRockerToggle.tsx',
    deps: 'react · clsx · tailwind-merge',
    install: 'npm i clsx tailwind-merge',
    code: [
      ${arrCode.join(',\n      ')}
    ].join('\\n')
  },
  'haptic-press': {`;

pageTsx = pageTsx.replace(/'haptic-press': \{/, REPLACEMENT);

fs.writeFileSync(pageTsxPath, pageTsx);
