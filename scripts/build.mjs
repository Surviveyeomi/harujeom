import {build} from 'esbuild';
import {readFile,writeFile} from 'node:fs/promises';
await build({entryPoints:['src/app.js'],bundle:true,format:'iife',outfile:'dist/app.js',legalComments:'inline',charset:'utf8'});
const [html,css,js,license]=await Promise.all(['dist/index.html','dist/style.css','dist/app.js','dist/manseryeok-LICENSE.txt'].map(p=>readFile(p,'utf8')));
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const standalone=html.replace('<link rel="stylesheet" href="style.css">',()=>`<style>${css.replaceAll('</style','<\\/style')}</style>`).replace('  <script src="app.js" defer></script>\n','').replace('</body>',()=>`<details class="license"><summary>오픈소스 라이선스 · manseryeok 2.0.0 (MIT)</summary><pre>${escape(license)}</pre></details><script>${js.replaceAll('</script','<\\/script')}</script></body>`);
await writeFile('dist/harujeom.html',standalone);
console.log('Built dist/app.js and self-contained dist/harujeom.html');
