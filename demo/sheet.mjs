// Contact sheet for a quick visual check: node sheet.mjs out.png columns image...
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
const [, , out, cols, ...files] = process.argv;
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 2000, height: 800 } });
await p.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},1fr);gap:8px;background:#888;font:20px sans-serif;align-items:start">` + files.map((f) => `<div style="background:#fff"><b>${f.split('/').pop()}</b><br><img style="width:100%" src="data:image/png;base64,${readFileSync(f).toString('base64')}"></div>`).join(''));
await p.waitForTimeout(500);
await p.screenshot({ path: out, fullPage: true });
await b.close();
