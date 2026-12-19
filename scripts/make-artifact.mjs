// Inlines the artifact build (dist-artifact) into one HTML file for claude.ai.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'

const dir = 'dist-artifact/assets'
const files = readdirSync(dir)
const css = readFileSync(`${dir}/${files.find((f) => f.endsWith('.css'))}`, 'utf8')
const js = readFileSync(`${dir}/${files.find((f) => f.endsWith('.js'))}`, 'utf8').replace(/<\/script/gi, '<\\/script')

// Fit-to-screen (like Figma's presentation mode): every screen is drawn at the
// 393 × 852 design size and scaled with CSS zoom to fit the space claude.ai
// gives the page, so no screen ever needs scrolling. Desktop never scales up.
const hostCss = `
html, body { height: 100%; overflow: hidden; background: #1e1e1e; }
#root {
  height: 100% !important;
  min-height: 0 !important;
  padding: 0 !important;
  display: flex;
  align-items: center;
  justify-content: center;
}
.app-shell {
  flex-shrink: 0;
  width: 393px !important;
  height: 852px !important;
  max-height: none !important;
  zoom: var(--fit, 1);
  border-radius: 8px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}`

const fitScript = `(function () {
  function fit() {
    var w = window.innerWidth, h = window.innerHeight;
    var pad = w >= 500 ? 32 : 0;
    var s = Math.min((w - pad) / 393, (h - pad) / 852);
    if (w >= 500) s = Math.min(s, 1);
    document.documentElement.style.setProperty('--fit', Math.max(s, 0.3).toFixed(4));
  }
  fit();
  window.addEventListener('resize', fit);
})();`

const html = `<title>Purple Turtle Prototype 3</title>
<meta name="description" content="Purple Turtle prototype 3: new Home with onboarding tour">
<meta name="theme-color" content="#211b30">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap">
<style>
${css}
${hostCss}
</style>
<div id="root"></div>
<script>
${fitScript}
</script>
<script type="module">
${js}
</script>
`
mkdirSync('artifact', { recursive: true })
writeFileSync('artifact/purple-turtle-3.html', html)
console.log(`artifact/purple-turtle-3.html  ${(html.length / 1024).toFixed(0)} KB`)
