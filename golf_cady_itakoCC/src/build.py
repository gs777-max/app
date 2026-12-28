#!/usr/bin/env python3
"""Build golf_cady_itakoCC: index.html=シンプルなトップ画面（遷移のみ）, itako.html=潮來サイト本体。"""
import pathlib, re, sys

ROOT = pathlib.Path.home() / 'workspace/golf_cady_itakoCC'
src = (ROOT / 'original/20261229_itako_18h_v1.0.html').read_text()
css = (ROOT / 'src/inject.css').read_text()
inject_html = (ROOT / 'src/inject.html').read_text()
inject_js = (ROOT / 'src/inject.js').read_text()

def rep(old, new, count=1):
    global src
    assert old in src, f'NOT FOUND: {old[:90]!r}'
    src = src.replace(old, new, count)

# 1. Title / meta / manifest
rep('<title>潮来カントリー倶楽部 18H完全攻略ガイド＆ヤーデージブック</title>',
    '<title>ボイスキャディー潮來カントリークラブ</title>\n'
    '  <meta name="description" content="ボイスキャディー潮來カントリークラブ — 若い女性キャディーの声で18ホール攻略案内と、音声・ボタンでスコア登録。" />\n'
    '  <meta name="theme-color" content="#071a12" />\n'
    '  <link rel="manifest" href="manifest.json" />\n'
    '  <link rel="icon" href="icon.svg" type="image/svg+xml" />\n'
    '  <link rel="apple-touch-icon" href="icon.svg" />\n'
    '  <meta name="apple-mobile-web-app-capable" content="yes" />\n'
    '  <meta name="apple-mobile-web-app-title" content="ボイスキャディー潮來" />')

# 1b. Tailwindを同梱版へ（コース上の弱い電波でも表示が崩れない）
rep('<script src="https://cdn.tailwindcss.com"></script>',
    '<script src="vendor/tailwind.js"></script>')

# 1c. Google Fonts依存を外し端末フォントへ（オフラインでも崩れない）
for _old in ['  <link rel="preconnect" href="https://fonts.googleapis.com" />\n',
             '  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n']:
    if _old in src:
        src = src.replace(_old, '')
src = re.sub(r'  <link href="https://fonts\.googleapis\.com[^>]*>\n', '', src)
rep('sans: [\'"Noto Sans JP"\', \'"Inter"\', \'sans-serif\']',
    'sans: [\'"Hiragino Sans"\', \'"Noto Sans JP"\', \'"Yu Gothic"\', \'sans-serif\']')
rep('serif: [\'"Noto Serif JP"\', \'serif\']',
    'serif: [\'"Hiragino Mincho ProN"\', \'"Yu Mincho"\', \'"Noto Serif JP"\', \'serif\']')

# 2. CSS additions (before </style> of head)
rep('  </style>\n</head>', css + '  </style>\n</head>')

# 3. Header title
rep('潮来カントリー倶楽部 <span class="text-gold-400">18H完全攻略ガイド</span>',
    'ボイスキャディー<span class="text-gold-400">潮來CC</span>')

# 4. Hero + score section at top of main（潮來サイト側に遷移カードは置かない）
rep('  <main class="max-w-7xl mx-auto w-full px-3 sm:px-6 py-6 space-y-8 flex-1">',
    '  <main class="max-w-7xl mx-auto w-full px-3 sm:px-6 py-6 space-y-8 flex-1">\n' + inject_html)

# 5. Metan audio manifest before main script
rep('  <!-- =========================================================\n       JAVASCRIPT: DATA, SVG ENGINE, UI CONTROLLER, VOICE CADDY',
    '  <script src="audio-manifest.js"></script>\n'
    '  <!-- =========================================================\n       JAVASCRIPT: DATA, SVG ENGINE, UI CONTROLLER, VOICE CADDY')

# 6. speakNextChunk: prefer pre-generated Metan audio
rep("""      updateCaddyUI();

      if (!speechSupported) {""",
    """      updateCaddyUI();

      // ボイスキャディー潮來 v1.6: 事前生成音声を共有要素で再生
      // （チャンクごとの new Audio は iOS で2つ目以降が無音になるため）
      const metanSrc = window.METAN_AUDIO && window.METAN_AUDIO['chunk:' + chunk.speech];
      if (metanSrc && window.__voiceMode !== 'device' && window.vcPlaySrc) {
        let advanced = false;
        const advance = () => {
          if (advanced) return;
          advanced = true;
          if (!caddyState.isPlaying || caddyState.isPaused) return;
          caddyState.queueIndex++;
          caddyState.pauseTimer = setTimeout(speakNextChunk, 280);
        };
        const nextChunk = caddyState.queue[caddyState.queueIndex + 1];
        if (nextChunk && window.vcPreloadNext) {
          window.vcPreloadNext(window.METAN_AUDIO['chunk:' + nextChunk.speech]);
        }
        window.vcPlaySrc(metanSrc, {
          rate: caddyState.rate || 1,
          onended: advance,
          onFail: () => {
            // このチャンクだけ端末の声で読み上げて次へ（モードは変えない）
            if (advanced || !caddyState.isPlaying || caddyState.isPaused) return;
            if (window.vcSpeakDevice) {
              window.vcSpeakDevice(chunk.speech, {
                rate: caddyState.rate || 1, pitch: caddyState.pitch || 1,
                onend: advance
              });
            } else advance();
          }
        });
        return;
      }

      if (!speechSupported) {""")

# 7. Pause / resume / stop integration for Metan audio
rep("""      if (caddyState.isPaused) {
        caddyState.isPaused = false;
        if (speechSupported && window.speechSynthesis.paused) {""",
    """      if (caddyState.isPaused) {
        caddyState.isPaused = false;
        if (window.__metanAudio && window.__metanAudio.paused && !window.__metanAudio.ended) {
          window.__metanAudio.play().catch(() => speakNextChunk());
        } else if (speechSupported && window.speechSynthesis.paused) {""")
rep("""        caddyState.isPaused = true;
        clearTimeout(caddyState.pauseTimer);
        clearTimeout(caddyState.fallbackTimer);
        if (speechSupported) window.speechSynthesis.pause();""",
    """        caddyState.isPaused = true;
        clearTimeout(caddyState.pauseTimer);
        clearTimeout(caddyState.fallbackTimer);
        if (window.__metanAudio) window.__metanAudio.pause();
        if (speechSupported) window.speechSynthesis.pause();""")
rep("""    function caddyStop() {
      clearTimeout(caddyState.pauseTimer);
      clearTimeout(caddyState.fallbackTimer);
      if (speechSupported) window.speechSynthesis.cancel();""",
    """    function caddyStop() {
      clearTimeout(caddyState.pauseTimer);
      clearTimeout(caddyState.fallbackTimer);
      if (window.__metanAudio) { window.__metanAudio.pause(); }
      if (speechSupported) window.speechSynthesis.cancel();""")

# 8. Voice settings label
rep('日本語音声（自動最適化）', '声（パターン2）')

# 9. Score JS before </body>
rep('</body>', inject_js + '</body>')

out = ROOT / 'itako.html'
out.write_text(src)
print(f'built {out} {len(src.encode())} bytes')
top = (ROOT / 'src/top.html').read_text()
(ROOT / 'index.html').write_text(top)
print(f"built {ROOT / 'index.html'} {len(top.encode())} bytes")
v2 = (ROOT / 'src/v2.html').read_text()
(ROOT / 'v2.html').write_text(v2)
print(f"built {ROOT / 'v2.html'} {len(v2.encode())} bytes")
