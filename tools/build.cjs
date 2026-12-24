// 게임 전체를 HTML 파일 하나(dist/index.html)로 묶는다. 인터넷 없이 파일로 보낼 때만 쓴다.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const inline = file => 'data:image/' + (file.endsWith('.jpg') ? 'jpeg' : 'webp') + ';base64,' + fs.readFileSync(path.join(root, file)).toString('base64');

const css = read('style.css').replace(/url\((assets\/[\w-]+\.(?:webp|jpg))\)/g, (_, file) => 'url(' + inline(file) + ')');
const art = {};
for (const file of fs.readdirSync(path.join(root, 'assets/live')))
  art[file] = inline('assets/live/' + file);

const html = read('index.html')
  .replace(/<link rel="stylesheet" href="style\.css[^"]*">/, () => '<style>\n' + css + '</style>')
  .replace(/<script src="(js\/[\w-]+\.js)[^"]*"><\/script>/g, (_, file) => '<script>\n' + (file === 'js/art.js'
    ? read(file).replace(/const liveArt = .*/, () => 'const LIVE = ' + JSON.stringify(art) + ', liveArt = (kind, a) => LIVE[kind + a + ".webp"];')
    : read(file)) + '</script>');
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist/index.html'), html);
console.log('생성 완료: dist/index.html (' + (html.length / 1e6).toFixed(1) + ' MB)');
