const fs = require('fs');
const path = require('path');

const pageTsxPath = 'frontend/app/dashboard/components/page.tsx';
let pageTsx = fs.readFileSync(pageTsxPath, 'utf8');

const asciiGlitchCode = fs.readFileSync('frontend/components/motion/ascii-glitch-ripple.tsx', 'utf8');
const arrAsciiGlitch = asciiGlitchCode.split('\n').map(l => JSON.stringify(l));

const REPLACEMENT = `'ascii-glitch': {
    filename: 'AsciiGlitchRipple.tsx',
    deps: 'react · clsx · tailwind-merge',
    install: 'npm i clsx tailwind-merge',
    code: [
      ${arrAsciiGlitch.join(',\n      ')}
    ].join('\\n')
  },
  'liquid-metal': {`;

pageTsx = pageTsx.replace(/'liquid-metal': \{/, REPLACEMENT);

// Add import
pageTsx = pageTsx.replace(
  /import LiquidMetalButton from "@\/components\/buttons\/liquid-metal-button"/,
  `import LiquidMetalButton from "@/components/buttons/liquid-metal-button"\nimport AsciiGlitchRipple from "@/components/motion/ascii-glitch-ripple"`
);

// Add to ButtonPreview
pageTsx = pageTsx.replace(
  /if \(comp\.style === 'liquid-metal'\) \{/,
  `if (comp.style === 'ascii-glitch') {
    return <AsciiGlitchRipple className="text-xl font-bold font-mono tracking-widest text-black dark:text-white px-8 py-4 bg-white/5 border border-white/10 rounded-xl">HOVER ME</AsciiGlitchRipple>
  }
  if (comp.style === 'liquid-metal') {`
);

// Fix filtering and add tabs UI
// Filter logic
pageTsx = pageTsx.replace(
  /const filtered = componentsList\.filter\(\(c\) => c\.category === "Buttons"\)/,
  `const filtered = componentsList.filter((c) => activeCategory === "All" || c.category === activeCategory)`
);

// Add Tabs UI above the grid
const tabsUI = `      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
        {['All', 'Buttons', 'Motion Effects'].map(cat => (
          <button 
            key={cat} 
            onClick={() => setActiveCategory(cat)}
            className={\`px-5 py-2 rounded-full text-sm font-medium transition-colors \${activeCategory === cat ? "bg-primary text-primary-foreground shadow-sm" : "bg-foreground/[0.03] text-foreground/70 hover:bg-foreground/10"}\`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Component grid */}`;

pageTsx = pageTsx.replace(/\{\/\* Component grid \*\/\}/, tabsUI);

// Fix header
pageTsx = pageTsx.replace(
  /<h1 className="text-xl font-bold tracking-tight sm:text-2xl">Premium Buttons<\/h1>/,
  `<h1 className="text-xl font-bold tracking-tight sm:text-2xl">Premium UI Library</h1>`
);
pageTsx = pageTsx.replace(
  /<p className="text-sm text-foreground\/50">Browse, preview, and unlock 30\+ interactive button components<\/p>/,
  `<p className="text-sm text-foreground/50">Browse, preview, and unlock premium interactive UI components</p>`
);

fs.writeFileSync(pageTsxPath, pageTsx);
