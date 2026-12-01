/* global document, window */
// Independent verification probe for v0.34.1 (worker 2) — cropped wide
// non-card collectible pictures. Serves dist/ on 4330 first:
//   node scripts/serve-dist.mjs 4330   (in another shell first)
//   node scripts/check-v0341-verify.mjs
// Opens EVERY one of the 17 non-card detail screens at 390px DPR 2,
// collects each item, checks the bundled picture loads, fills the
// 5/7 frame as far as object-fit:contain allows, carries no "card"
// copy, and leaves 0px horizontal overflow. Also checks uncollected
// rows show no <img>, and a picture-less collected item shows the
// per-kind empty copy. Screenshots land under the lane demos dir.
import { launch, bodyText, clickTab, waitForText } from './harness.mjs';
import { rmSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const H = process.env.VIEWPORT_H ?? 780;
const PROFILE = `v0341b-reverify-${H}`;
rmSync(`/home/hatch/.v032-profiles/${PROFILE}`, { recursive: true, force: true });

const demoDir =
  '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/other-art-crop/demos';
mkdirSync(demoDir, { recursive: true });

const results = [];
function check(step, ok, detail) {
  results.push({ step, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} — ${step} — ${detail}`);
}

let { ctx, page } = await launch(PROFILE, 'V0341-VERIFY');
const errors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});
page.on('pageerror', (err) => errors.push(String(err)));

const overflow = () =>
  page.locator('html').evaluate((el) => el.scrollWidth - el.clientWidth);

await clickTab(page, 'Collections');
await waitForText(page, /18 sets · 480 cards/);
await page.waitForTimeout(1200);

// group -> [title, file, cropped, noun]
const GROUPS = [
  [
    'Watches',
    [['Kingpin luxury watch', 'kingpin-watch--front.jpg', true, 'watch']],
  ],
  [
    'Magazines, books & comics',
    [
      ['High Rollerz, issue 37', 'high-rollerz--front.jpg', true, 'magazine'],
      ['Off the Hook magazine', 'off-the-hook--front.jpg', true, 'magazine'],
      ['Remote Strike magazine', 'remote-strike--front.jpg', true, 'magazine'],
      ['RX Men magazine', 'rx-men--front.jpg', true, 'magazine'],
      ['Help Me Help You Help Me', 'starlet-motel-book--front.jpg', true, 'magazine'],
    ],
  ],
  [
    'Meditation spots',
    [
      ["Jason's House meditation", 'meditation-jasons-house--front.jpg', false, 'meditation spot'],
      ['Jutting Cliff meditation', 'meditation-jutting-cliff--front.jpg', false, 'meditation spot'],
      ['Red Rocks meditation', 'meditation-red-rocks--front.jpg', false, 'meditation spot'],
      ['Seaside meditation', 'meditation-seaside--front.jpg', false, 'meditation spot'],
      ['Smooth Sand meditation', 'meditation-smooth-sand--front.jpg', true, 'meditation spot'],
      ['Swamp meditation', 'meditation-swamp--front.jpg', true, 'meditation spot'],
      ['Water Wheel meditation', 'meditation-water-wheel--front.jpg', false, 'meditation spot'],
      ['Waterfall meditation', 'meditation-waterfall--front.jpg', false, 'meditation spot'],
      ['Worn Stone meditation', 'meditation-worn-stone--front.jpg', true, 'meditation spot'],
      ['Ascent Mountain meditation', 'mount-kalaga-meditation--front.jpg', false, 'meditation spot'],
    ],
  ],
  [
    'WAiNK landmark scans',
    [['Wonder Whale sculpture scan', 'wonder-whale-scan--front.jpg', false, 'scan']],
  ],
];

function titleRe(title) {
  // Accessible names use a curly apostrophe in places; match either.
  return title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, '.');
}

async function openGroup(name) {
  const group = page.locator('details.collections-set', { hasText: name }).first();
  const isOpen = await group.evaluate((el) => el.open).catch(() => false);
  if (!isOpen) {
    await group.locator('summary').first().click();
    await page.waitForTimeout(900);
  }
  return group;
}

async function backToList() {
  await page.getByRole('button', { name: /← Collections/ }).first().click();
  await page.waitForTimeout(900);
}

// Frame vs painted-image geometry for the detail picture.
// The img IS the .album-photo frame (aspect 5/7, object-fit: contain),
// so painted size is derived from the element box + natural size.
async function measureFill() {
  const img = page.locator('.collections-detail-face img').first();
  await img.waitFor({ timeout: 10000 });
  const m = await img.evaluate((el) => {
    const r = el.getBoundingClientRect();
    return {
      boxW: r.width,
      boxH: r.height,
      natW: el.naturalWidth,
      natH: el.naturalHeight,
      loaded: el.complete && el.naturalWidth > 0,
      src: el.getAttribute('src'),
    };
  });
  const aspect = m.natW / m.natH;
  const frameAspect = m.boxW / m.boxH;
  let paintedW, paintedH;
  if (aspect >= frameAspect) {
    paintedW = m.boxW;
    paintedH = m.boxW / aspect;
  } else {
    paintedH = m.boxH;
    paintedW = m.boxH * aspect;
  }
  return {
    ...m,
    aspect: +aspect.toFixed(3),
    paintedW: +paintedW.toFixed(1),
    paintedH: +paintedH.toFixed(1),
    bandTotal: +(m.boxH - paintedH).toFixed(1),
    bandPct: +(((m.boxH - paintedH) / m.boxH) * 100).toFixed(1),
    widthFillPct: +((paintedW / m.boxW) * 100).toFixed(1),
  };
}

let shotN = 0;
for (const [groupName, items] of GROUPS) {
  const group = await openGroup(groupName);
  const imgCount = await group.locator('img').count();
  check(
    `${groupName}: uncollected rows show no <img>`,
    imgCount === 0,
    `${imgCount} <img> found (kind glyphs only expected)`,
  );
  for (const [title, file, cropped, noun] of items) {
    const g = await openGroup(groupName);
    const slug = file.replace('--front.jpg', '');
    await g.getByRole('checkbox', { name: new RegExp(`Mark ${titleRe(title)} as collected`, 'i') }).first().click();
    await page.waitForTimeout(1500);
    await g.getByRole('button', { name: new RegExp(`${titleRe(title)}.*open ${noun}`, 'i') }).first().click();
    await page.waitForTimeout(1200);
    shotN += 1;
    const shotName = `v0341b-H${H}-${String(shotN).padStart(2, '0')}-${slug}.png`;
    await page.screenshot({ path: join(demoDir, shotName), fullPage: true });
    const m = await measureFill();
    // FIRST-OPEN (the scroll fix): the detail must open at scrollTop 0
    // with the whole picture visible — no scroll-up needed.
    const first = await page.evaluate(() => {
      const img = document.querySelector('.collections-detail-face img');
      const r = img?.getBoundingClientRect();
      const sidebar = document.querySelector('.sidebar-content');
      return {
        imgY: r ? +r.y.toFixed(1) : null,
        imgBottom: r ? +(r.y + r.height).toFixed(1) : null,
        vh: window.innerHeight,
        scrollTop: sidebar?.scrollTop ?? null,
      };
    });
    check(
      `${title}: first open at scrollTop 0, picture fully visible`,
      first.scrollTop === 0 && first.imgY !== null && first.imgY >= 0 && first.imgBottom <= first.vh,
      `scrollTop=${first.scrollTop} imgY=${first.imgY} imgBottom=${first.imgBottom} vh=${first.vh}`,
    );
    // object-fit: contain fills one dimension fully. A crop wider than
    // the 5/7 frame fills the width (band top/bottom); a crop narrower
    // than the frame fills the height (pillars left/right). Either is
    // a full fill as long as the dead space in the other dimension is
    // small. Uncropped 16:9 fills the width with a big (~60%) band —
    // expected, the letterbox this lane accepted for the 8.
    const fillOk = cropped
      ? (m.widthFillPct === 100 && m.bandPct < 25) ||
        (m.bandPct === 0 && m.widthFillPct >= 90)
      : m.widthFillPct === 100;
    check(
      `${title}: detail shows ${file}`,
      !!m.src && m.src.includes(file) && m.loaded,
      m.src ?? 'no img',
    );
    check(
      `${title}: picture fills the frame (band ${m.bandPct}% / width-fill ${m.widthFillPct}%)`,
      fillOk,
      `frame ${m.boxW.toFixed(0)}x${m.boxH.toFixed(0)} aspect ${m.aspect} painted ${m.paintedW}x${m.paintedH} width-fill ${m.widthFillPct}%`,
    );
    const text = await bodyText(page);
    check(`${title}: no "card" copy`, !/card/i.test(text), /card/i.test(text) ? 'FOUND "card" in body text' : 'clean');
    const ov = await overflow();
    check(`${title}: 0px horizontal overflow`, ov === 0, `${ov}px`);
    await backToList();
  }
}

// ---- Picture-less item: the 'Other collectibles' kind group — the only
// non-art group in the Other collectibles section. (Card sets are also
// details.collections-set, so never pick a set name as the spare.) ----
const spare = 'Other collectibles';
{
  const group = await openGroup(spare);
  const firstRow = group.locator('ul.collections-items li').first();
  await firstRow.scrollIntoViewIfNeeded();
  const rowText = (await firstRow.innerText()).replace(/\s+/g, ' ').slice(0, 160);
  console.log(`picture-less candidate [${spare}]: ${rowText}`);
  const checkbox = firstRow.getByRole('checkbox').first();
  await checkbox.scrollIntoViewIfNeeded();
  await checkbox.click();
  await page.waitForTimeout(1500);
  const openBtn = firstRow.locator('button.collections-row-main').first();
  await openBtn.scrollIntoViewIfNeeded();
  await openBtn.click();
  await page.waitForTimeout(1200);
  await page.screenshot({ path: join(demoDir, `v0341b-H${H}-18-pictureless-detail.png`), fullPage: true });
  const text = await bodyText(page);
  const emptyMatch = text.match(/No published picture for this [^\n]+ yet/);
  check(
    `picture-less item [${spare}]: per-kind empty copy`,
    !!emptyMatch,
    emptyMatch ? emptyMatch[0] : `not found; body starts: ${text.slice(0, 200)}`,
  );
  check(
    'picture-less detail: no <img> in the face',
    (await page.locator('.collections-detail-face img').count()) === 0,
    'face holds the empty slot, not a picture',
  );
  const ov = await overflow();
  check('picture-less detail: 0px horizontal overflow', ov === 0, `${ov}px`);
  await backToList();
}

// ---- Global: every shown thumb loaded; no console errors. ----
const broken = await page.locator('img.collections-thumb-img:visible').evaluateAll((imgs) =>
  imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.getAttribute('src')),
);
check('every shown thumb loaded', broken.length === 0, broken.join(', ') || 'all loaded');
check('no console errors (whole probe)', errors.length === 0, errors.slice(0, 3).join(' | ') || 'none');

await ctx.close();
const failed = results.filter((r) => !r.ok);
console.log(`V0341b REVERIFY PROBE H=${H}: ${results.length - failed.length}/${results.length} passed`);
if (failed.length > 0) {
  for (const f of failed) console.log(`FAILED: ${f.step} — ${f.detail}`);
  process.exit(1);
}
console.log(`V0341b REVERIFY PROBE H=${H} DONE — screenshots in ${demoDir}`);
