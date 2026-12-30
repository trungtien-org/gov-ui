// Run against the production build on a real static server, without SPA fallback.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = process.argv[2] || 'http://127.0.0.1:4777/gov-ui';
const registry = JSON.parse(readFileSync('apps/web/dist/r/registry.json', 'utf8'));
const sections = {
  '/': 'Tra cứu thủ tục', '/components': 'Thành phần UI', '/blocks': 'Khối nghiệp vụ',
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
  const procSearch = page.locator('#procedure-search');
  await procSearch.fill('cu tru');
  await page.getByText('Xác nhận thông tin cư trú mẫu').first().waitFor();
  await page.getByText(/Quầy mẫu 04/).first().waitFor();
  await page.getByRole('button', { name: 'Xóa lọc' }).click();
  await page.locator('#proc-row-diploma-copy').click();
  // Validate fictional intake error -> focus -> fix -> book A -> switch B (no leak) -> return A -> change -> cancel
  await page.locator('#sample-case-code').fill('bad');
  await page.getByRole('button', { name: 'Kiểm tra phiếu mẫu' }).click();
  await page.getByText(/Nhập mã hồ sơ mẫu đúng dạng/).click();
  assert.ok(await page.locator('#sample-case-code').evaluate(el => el === document.activeElement));
  await page.locator('#sample-case-code').fill('HS-042');
  await page.getByRole('button', { name: 'Kiểm tra phiếu mẫu' }).click();
  await page.getByText(/Phiếu mẫu HS-042 hợp lệ/).first().waitFor();
  await page.getByRole('radio', { name: '08:30' }).check();
  await page.getByText('Xác nhận giờ hẹn', { exact: true }).click();
  await page.getByText(/Lịch mẫu: 08:30/).waitFor();
  await page.getByText(/Đã giữ lịch mẫu 08:30.*Mã hẹn: HS-042/).first().waitFor();
  // Editing code after confirm must NOT silently mutate the confirmed booking's code
  await page.locator('#sample-case-code').fill('HS-999');
  await page.getByText(/Đã giữ lịch mẫu 08:30.*Mã hẹn: HS-042/).first().waitFor();
  assert.equal(await page.getByText(/Mã hẹn: HS-999/).count(), 0);
  // Dossier progress must stay at factual sample 75%, not fake 100%
  assert.ok((await page.locator('#procedure-detail-panel').innerText()).includes('75%'));
  // Switch A -> B: B must be unbooked (no state leakage on button, radio, or label)
  await page.locator('#proc-row-student-card').click();
  assert.ok(await page.getByRole('button', { name: 'Xác nhận giờ hẹn' }).isDisabled());
  assert.equal(await page.getByRole('radio', { name: '10:00' }).isChecked(), false);
  await page.getByText(/Chưa đặt lịch hẹn mẫu/).first().waitFor();
  // Return B -> A: A keeps confirmed 08:30 radio, button, and status -> change -> cancel
  await page.locator('#proc-row-diploma-copy').click();
  assert.ok(await page.getByRole('radio', { name: '08:30' }).isChecked());
  assert.ok(await page.getByRole('radio', { name: '08:30' }).isDisabled());
  await page.getByText(/Đã giữ lịch mẫu 08:30.*Mã hẹn: HS-042/).first().waitFor();
  await page.getByText('Đổi giờ', { exact: true }).click();
  assert.ok(await page.getByRole('radio', { name: /09:00/ }).isDisabled());
  await page.getByText('Xác nhận giờ hẹn', { exact: true }).click();
  await page.getByRole('button', { name: 'Hủy lịch mẫu' }).click();
  await page.getByText(/Đã hủy lịch mẫu/).first().waitFor();
  assert.ok(await page.getByRole('radio', { name: '08:30' }).evaluate(el => el === document.activeElement));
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
  async function checkContrast(mode, booking) {
    const name = booking ? 'Xác nhận giờ hẹn' : 'Thành phần UI';
    const action = page.getByRole('button', { name });
    const states = booking ? ['disabled', 'default', 'hover', 'focus'] : ['default', 'hover', 'focus'];
    const backgrounds = new Set();
    for (const state of states) {
      if (state === 'disabled') assert.ok(await action.isDisabled());
      if (state === 'default') {
        if (booking) await page.getByRole('radio', { name: '08:30' }).check();
        assert.ok(await action.isEnabled());
      }
      if (state === 'hover') await action.hover();
      if (state === 'focus') {
        await page.mouse.move(0, 0);
        if (!booking) await page.getByRole('button', { name: 'Khối nghiệp vụ' }).focus();
        await page.keyboard.press(booking ? 'Tab' : 'Shift+Tab');
        assert.ok(await action.evaluate(el => el.matches(':focus-visible')));
      }
      const { background, ratio } = await action.evaluate(async el => {
        const style = getComputedStyle(el);
        await Promise.all(el.getAnimations().map(animation => animation.finished));
        const context = document.createElement('canvas').getContext('2d');
        function luminance(color) {
          context.fillStyle = color;
          context.fillRect(0, 0, 1, 1);
          const [r, g, b] = [...context.getImageData(0, 0, 1, 1).data]
            .map(v => v / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        }
        const a = luminance(style.color), b = luminance(style.backgroundColor);
        return { background: style.backgroundColor, ratio: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) };
      });
      console.log(`${name} ${mode} ${state}: ${ratio.toFixed(2)}:1`);
      assert.ok(ratio >= 7, `${mode} ${state} text contrast`);
      backgrounds.add(background);
    }
    assert.equal(backgrounds.size, states.length, `${mode} ${name} states must remain distinct`);
  }
  for (const mode of ['light', 'dark']) {
    await page.goto(`${root}/?theme=civic-aaa&mode=${mode}&lang=vi`);
    await checkContrast(mode, false);
    await checkContrast(mode, true);
  }
  for (const lang of ['vi', 'en']) {
    const vi = lang === 'vi';
    await page.setViewportSize({ width: vi ? 320 : 390, height: 844 });
    await page.goto(`${root}/?theme=civic-aaa&lang=${lang}`);
    const scale = page.getByLabel(vi ? 'Cỡ chữ' : 'Text size');
    await scale.selectOption('lg');
    assert.equal(await page.locator('html').getAttribute('data-gov-scale'), 'lg');
    assert.ok(await page.evaluate(() => document.body.scrollWidth <= innerWidth));
    await scale.selectOption('md');
    await page.getByRole('button', { name: vi ? 'Khối nghiệp vụ' : 'Service blocks' }).click();
    await page.getByRole('textbox').first().fill('AppointmentBooking');
    const title = page.locator('#title-appointment-booking');
    await title.press('Enter');
    await page.locator('[data-doc="appointment-booking"]').waitFor();
    const press = key => page.keyboard.press(key);
    const slot = page.getByRole('radio', { name: '10:30' });
    await page.getByRole('radio', { name: '08:30' }).focus();
    await press('Space');
    await press('ArrowRight');
    assert.ok(await slot.isChecked()); // the full 09:00 slot must be skipped
    await press('Tab');
    await press('Enter');
    await page.getByRole('status').filter({ hasText: vi ? 'Đã xác nhận' : 'Confirmed' }).waitFor();
    assert.ok(await page.getByRole('button', { name: vi ? 'Đổi giờ' : 'Change time' }).evaluate(el => el === document.activeElement));
    await press('Enter');
    assert.ok(await slot.evaluate(el => el === document.activeElement));
    await press('ArrowRight');
    assert.ok(await page.getByRole('radio', { name: '14:00' }).isChecked());
    await page.goBack();
    await page.locator('#title-appointment-booking:focus').waitFor();
    assert.equal(await page.getByRole('textbox').first().inputValue(), 'AppointmentBooking');
    console.log(`${lang}: scale, catalog, booking keyboard loop and Back focus OK`);
  }
  assert.deepEqual(errors, []);
  console.log(`${paths.length} direct pages OK; unknown routes 404; booking, search, history, locale and reload OK`);
} finally { await browser.close(); }
