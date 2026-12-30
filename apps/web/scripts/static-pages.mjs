// GitHub Pages serves directories, not history.pushState routes.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const read = name => readFileSync(`dist/${name}`, 'utf8');
const shell = read('index.html');
const items = JSON.parse(read('r/registry.json')).items;
const labels = {
  '/': 'Giao diện dịch vụ công và đại học', '/components': 'Thành phần',
  '/blocks': 'Khối nghiệp vụ', '/templates': 'Mẫu ứng dụng', '/icons': 'Biểu tượng',
  '/studios': 'Xưởng thực hành', '/skills': 'AI và MCP', '/releases': 'Phát hành',
};
const base = 'https://trungtien-org.github.io/gov-ui';
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const routes = Array.from(read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g), match => match[1].slice(base.length));
for (const route of [...routes, '/ai']) {
  const path = route === '/ai' ? '/skills' : route;
  const item = items.find(entry => `/docs/${entry.name}` === path);
  const label = labels[path] ?? item?.title;
  if (!label) throw new Error(`Missing page metadata: ${path}`);
  const title = escape(`${label} · Gov UI`);
  const description = escape(`${label} — Ví dụ và tài liệu React cho dịch vụ công và đại học.`);
  const html = shell.replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta\s+name="description"[^>]*>/, `<meta name="description" content="${description}" />`)
    .replace('</head>', `<link rel="canonical" href="${base}${path}" />\n    <meta property="og:title" content="${title}" />\n    <meta property="og:url" content="${base}${path}" />\n  </head>`);
  mkdirSync(`dist${route}`, { recursive: true });
  writeFileSync(`dist${route}/index.html`, html);
}
// Keep the original address and HTTP 404; render the app's not-found view in place.
writeFileSync('dist/404.html', shell.replace('</head>', '<meta name="robots" content="noindex" /></head>'));
console.log(`Static routes: ${routes.length} + /ai alias`);
