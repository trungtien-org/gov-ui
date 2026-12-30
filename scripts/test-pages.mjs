// Run against the production build on a real static server, without SPA fallback.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = process.argv[2] || 'http://127.0.0.1:4777/gov-ui';
const registry = JSON.parse(readFileSync('apps/web/dist/r/registry.json', 'utf8'));
const sections = {
  '/': 'Giao diện cho', '/components': 'Thành phần UI', '/blocks': 'Khối nghiệp vụ',
  '/icons': 'Biểu tượng', '/skills': 'MCP', '/ai': 'MCP', '/templates': 'Mẫu',
  '/studios': 'Xưởng', '/releases': 'Phát hành',
};
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on('pageerror', e => errors.push(`${page.url()}: ${e.message}`));
  await page.route('**/*', route => route.request().url().startsWith(root) ? route.continue() : route.abort());
  const paths = [...Object.keys(sections), ...registry.items.map(item => `/docs/${item.name}`)];
  for (const path of paths) {
    const response = await page.goto(root + path, { waitUntil: 'domcontentloaded' });
    assert.equal(response.status(), 200, path);
    const canonical = 'https://trungtien-org.github.io/gov-ui' + (path === '/ai' ? '/skills' : path);
    assert.ok((await response.text()).includes(`rel="canonical" href="${canonical}"`), path);
    if (sections[path]) {
      assert.ok((await page.locator('main h1').first().innerText()).includes(sections[path]), path);
    } else {
      await page.locator(`article[data-doc="${path.slice(6)}"] > header h1`).waitFor();
    }
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), canonical);
  }
  for (const path of ['/missing', '/docs/not-a-component']) {
    assert.equal((await page.goto(root + path)).status(), 404);
  }
  await page.goto(root + '/');
  await page.getByRole('radio', { name: '08:30' }).check();
  await page.getByText('Xác nhận giờ hẹn', { exact: true }).click();
  await page.getByText(/Lịch mẫu: 08:30/).waitFor();
  await page.getByText('Đổi giờ', { exact: true }).click();
  assert.ok(await page.getByRole('radio', { name: /09:00/ }).isDisabled());
  await page.getByRole('button', { name: 'Thành phần UI' }).click();
  const search = page.getByPlaceholder(/Tìm theo tên/);
  const first = page.locator('main article h2 a').first();
  await search.fill('nut bam');
  assert.equal(await first.getAttribute('href'), '/gov-ui/docs/button');
  await search.fill('modal');
  assert.equal(await first.getAttribute('href'), '/gov-ui/docs/dialog');
  await search.fill('Button');
  assert.equal(await first.getAttribute('href'), '/gov-ui/docs/button');
  await first.click();
  await page.locator('[data-doc="button"]').waitFor();
  await page.goBack();
  assert.equal(await search.inputValue(), 'Button');
  await page.goForward();
  await page.getByLabel('Switch to English').click();
  await page.getByText('Usage', { exact: true }).waitFor();
  assert.equal((await page.reload()).status(), 200);
  await page.getByText('Usage', { exact: true }).waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  await page.goto(root + '/docs/error-summary?lang=vi');
  await page.getByText('Nhập mã mẫu HS-042', { exact: true }).click();
  const field = page.getByRole('textbox', { name: 'Mã hồ sơ mẫu' });
  assert.ok(await field.evaluate(input => input === document.activeElement));
  await field.fill('HS-042');
  await page.getByText('Mã hợp lệ', { exact: true }).waitFor();
  assert.deepEqual(errors, []);
  console.log(`${paths.length} direct pages OK; unknown routes 404; booking, search, history, locale and reload OK`);
} finally { await browser.close(); }
