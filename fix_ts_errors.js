const fs = require('fs');

const pageTsxPath = 'frontend/app/dashboard/backgrounds/page.tsx';
let pageTsx = fs.readFileSync(pageTsxPath, 'utf8');

// 1. Fix toast import
pageTsx = pageTsx.replace(
  /import \{ toast \} from "react-hot-toast"/,
  'import { toast } from "sonner"'
);

// 2. Fix data types
pageTsx = pageTsx.replace(
  /const data = await res\.json\(\)/,
  'const data = (await res.json()) as any'
);

pageTsx = pageTsx.replace(
  /const orderData = await orderRes\.json\(\)/,
  'const orderData = (await orderRes.json()) as any'
);

pageTsx = pageTsx.replace(
  /const verifyData = await verifyRes\.json\(\)/,
  'const verifyData = (await verifyRes.json()) as any'
);

// 3. Fix getPrice call
pageTsx = pageTsx.replace(
  /getPrice\(componentData\.price\)/g,
  "`${getPrice('component').symbol}${getPrice('component').value}`"
);

fs.writeFileSync(pageTsxPath, pageTsx);
