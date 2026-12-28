// Real-browser verification for ボイスキャディー潮來 (390x844 + 1280x800)
const puppeteer = require('/home/hatch/workspace/seatwars-verify/node_modules/puppeteer-core');
const CHROME = '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const URL = process.argv[2] || 'file:///home/hatch/workspace/golf_cady_itakoCC/index.html';
const SHOT = process.argv[3] || '/home/hatch/workspace/golf_cady_itakoCC/verify-390.png';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME, headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'],
  });
  const results = [];
  const check = (name, ok, extra='') => { results.push([name, ok, extra]); console.log((ok?'PASS':'FAIL'), name, extra); };

  for (const vp of [{width:390,height:844},{width:1280,height:800}]) {
    const page = await browser.newPage();
    await page.setViewport(vp);
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
    await page.goto(URL, { waitUntil: 'networkidle2', timeout: 60000 });
    await new Promise(r => setTimeout(r, 1200));

    const title = await page.title();
    check(`[${vp.width}] title`, title === 'ボイスキャディー潮來カントリークラブ', title);
    const h1 = await page.$eval('h1', el => el.textContent.trim());
    check(`[${vp.width}] h1`, h1.includes('ボイスキャディー'), h1);
    const smartLink = await page.$$eval('a[href*="golfplaycaddy"]', els => els.length);
    check(`[${vp.width}] no SmartCaddie link inside Itako site`, smartLink === 0, String(smartLink));
    const holeCards = await page.$$eval('[id^="hole-card-"]', els => els.length);
    check(`[${vp.width}] 18 hole cards`, holeCards === 18, String(holeCards));
    const chips = await page.$$eval('#vc-hole-chips .hole-chip', els => els.length);
    check(`[${vp.width}] 18 hole chips`, chips === 18, String(chips));

    // 音声パース
    const parses = await page.evaluate(() => [
      window.vcParseScore('5打、パット2', 4),
      window.vcParseScore('バーディー、パット1', 4),
      window.vcParseScore('パー、パット2', 5),
      window.vcParseScore('ダブルボギー、3パット', 4),
      window.vcParseScore('ごだ、パットに', 4),
      window.vcParseScore('12番ホール、6打、パット3', 4),
      window.vcParseScore('7、2', 5),
      window.vcParseScore('よくわからない', 4),
    ]);
    const expect = [
      {score:5,putt:2},{score:3,putt:1},{score:5,putt:2},{score:6,putt:3},
      {score:5,putt:2},{hole:12,score:6,putt:3},{score:7,putt:2},{},
    ];
    check(`[${vp.width}] vcParseScore 8 cases`,
      JSON.stringify(parses.map(o=>Object.fromEntries(Object.entries(o).sort()))) === JSON.stringify(expect.map(o=>Object.fromEntries(Object.entries(o).sort()))), JSON.stringify(parses));

    if (vp.width === 390) {
      // ボタン入力: 1H Par5 で 5打・パット2
      await page.evaluate(() => { localStorage.clear(); location.reload(); });
      await new Promise(r => setTimeout(r, 1500));
      await page.evaluate(() => { vcSelectHole(1); vcSetScore(5); vcSetPutt(2); });
      await new Promise(r => setTimeout(r, 300));
      let total = await page.$eval('#vc-total', el => el.textContent);
      check('[390] button score total=5', total === '5', total);
      // 音声結果適用: 2H 4打パット1
      await page.evaluate(() => { vcSelectHole(2); window.vcApplyVoiceResult('4打、パット1'); });
      await new Promise(r => setTimeout(r, 300));
      total = await page.$eval('#vc-total', el => el.textContent);
      const putt = await page.$eval('#vc-total-putt', el => el.textContent);
      check('[390] voice score total=9 putt=3', total === '9' && putt === '3', `${total}/${putt}`);
      // 1打ごとの記録
      await page.evaluate(() => { vcSelectHole(1); vcAddShot(); vcSetShot(0,'club','1W'); vcSetShot(0,'result','フェアウェイ'); });
      const shotText = await page.$eval('#vc-shots', el => el.textContent);
      check('[390] shot record', shotText.includes('1打目') && shotText.includes('1W'), '');
      // めたん音声マニフェスト
      const manifestInfo = await page.evaluate(() => {
        const m = window.METAN_AUDIO || {};
        const chunkKeys = Object.keys(m).filter(k => k.startsWith('chunk:'));
        const hole = HOLES_DATA[0];
        const chunks = buildHoleCaddyChunks(hole, 'blue', 'detail');
        const covered = chunks.filter(c => m['chunk:' + c.speech]).length;
        return { total: Object.keys(m).length, chunkKeys: chunkKeys.length, covered, of: chunks.length };
      });
      check('[390] metan manifest covers hole1 blue detail',
        manifestInfo.covered === manifestInfo.of, JSON.stringify(manifestInfo));
      // 音声ファイル実在確認（先頭数件をfetch）
      const audioOk = await page.evaluate(async () => {
        const m = window.METAN_AUDIO || {};
        const srcs = Object.values(m).slice(0, 5);
        const out = [];
        for (const s of srcs) {
          try { const r = await fetch(s, {method:'HEAD'}); out.push(r.ok); }
          catch (e) { out.push(false); }
        }
        return out;
      });
      check('[390] audio files reachable (HEAD x5)', audioOk.every(Boolean), JSON.stringify(audioOk));
      await page.evaluate(() => window.scrollTo(0, 0));
      await new Promise(r => setTimeout(r, 600));
      await page.screenshot({ path: SHOT });
      console.log('screenshot', SHOT);
    }
    const realErrors = errors.filter(e => !/favicon|Failed to load resource.*404/.test(e));
    check(`[${vp.width}] page errors 0`, realErrors.length === 0, realErrors.join(' | ').slice(0, 300));
    await page.close();
  }
  await browser.close();
  const failed = results.filter(r => !r[1]);
  console.log(`\n${results.length - failed.length}/${results.length} passed`);
  process.exit(failed.length ? 1 : 0);
})().catch(e => { console.error('VERIFY ERROR', e); process.exit(2); });
