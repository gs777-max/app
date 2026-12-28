  <script>
    // =========================================================
    // ボイスキャディー潮來 v1.0 — スコア登録 + めたん音声
    // =========================================================
    const VC_KEY = 'golf_cady_itako_score_v1';
    const VC_CLUBS = ['1W','3W','5W','UT','4I','5I','6I','7I','8I','9I','PW','AW','SW','PT'];
    const VC_RESULTS = ['フェアウェイ','ラフ','バンカー','池','OB','グリーン','寄せ成功','カップイン','その他'];
    let vcState = { current: 1, holes: {}, voiceMode: 'metan', autoNext: true };
    try {
      const saved = JSON.parse(localStorage.getItem(VC_KEY) || 'null');
      if (saved && saved.holes) vcState = Object.assign(vcState, saved);
    } catch (e) { /* 破損データは無視して新規開始 */ }
    window.__voiceMode = vcState.voiceMode || 'metan';

    function vcHoleData(id) { return HOLES_DATA.find(h => h.id === id); }
    function vcEntry(id) {
      if (!vcState.holes[id]) vcState.holes[id] = { score: null, putt: null, shots: [] };
      return vcState.holes[id];
    }
    function vcSave() {
      try { localStorage.setItem(VC_KEY, JSON.stringify(vcState)); } catch (e) {}
    }
    function vcSavePrefs() {
      vcState.autoNext = document.getElementById('vc-auto-next').checked;
      vcSave();
    }
    function vcToast(msg) {
      const t = document.getElementById('vc-toast');
      t.textContent = msg;
      t.classList.add('show');
      clearTimeout(vcToast._timer);
      vcToast._timer = setTimeout(() => t.classList.remove('show'), 2600);
    }

    // ---- 音声エンジン（iPhone/Android対策 v1.6） ----
    // 原因対策: チャンクごとに new Audio() すると、iOS Safariでは
    // 2つ目以降（タップ操作の外）が自動再生ブロックで無音になる。
    // そのため再生要素は1つだけ作って使い回し、最初のタップで解錠する。
    let vcAudio = null;
    let vcAudioUnlocked = false;
    let vcPreloadAudio = null;
    function vcGetAudio() {
      if (vcAudio) return vcAudio;
      vcAudio = document.createElement('audio');
      vcAudio.preload = 'auto';
      vcAudio.playsInline = true;
      vcAudio.setAttribute('playsinline', '');
      vcAudio.setAttribute('webkit-playsinline', '');
      vcAudio.style.display = 'none';
      document.body.appendChild(vcAudio);
      window.__metanAudio = vcAudio;
      return vcAudio;
    }
    function vcUnlockAudio() {
      // タップの瞬間に無音を一瞬再生して、以降の連続再生を許可させる
      try {
        const a = vcGetAudio();
        if (vcAudioUnlocked || (!a.paused && !a.ended)) return;
        const prevSrc = a.getAttribute('src');
        a.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
        const pr = a.play();
        if (pr && pr.then) pr.then(() => {
          vcAudioUnlocked = true;
          try { a.pause(); a.currentTime = 0; } catch (e) {}
          if (prevSrc) a.src = prevSrc; else a.removeAttribute('src');
        }).catch(() => {});
      } catch (e) {}
      try {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.getVoices();
          if (window.speechSynthesis.paused) window.speechSynthesis.resume();
        }
      } catch (e) {}
    }
    ['pointerdown', 'touchend', 'click'].forEach(ev =>
      document.addEventListener(ev, vcUnlockAudio, { capture: true, passive: true }));
    function vcPreloadNext(src) {
      if (!src) return;
      try {
        if (!vcPreloadAudio) { vcPreloadAudio = new Audio(); vcPreloadAudio.preload = 'auto'; }
        if (vcPreloadAudio.getAttribute('src') !== src) { vcPreloadAudio.src = src; vcPreloadAudio.load(); }
      } catch (e) {}
    }
    // 共有要素で1ファイルを再生。失敗時は onFail を1回だけ呼ぶ（無音で飛ばさない）
    function vcPlaySrc(src, opts) {
      opts = opts || {};
      const a = vcGetAudio();
      let done = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        a.onended = null; a.onerror = null;
        if (ok) { if (opts.onended) opts.onended(); }
        else if (opts.onFail) opts.onFail();
      };
      try { a.pause(); } catch (e) {}
      a.onended = () => finish(true);
      a.onerror = () => finish(false);
      a.src = src;
      a.playbackRate = opts.rate || 1;
      try { a.load(); } catch (e) {}
      const pr = a.play();
      if (pr && pr.catch) pr.catch(err => {
        // 自動再生ブロック時は、タップ解錠を試して1回だけ再試行
        if (err && err.name === 'NotAllowedError' && !opts._retried) {
          vcAudioUnlocked = false;
          vcUnlockAudio();
          setTimeout(() => {
            if (done) return;
            const pr2 = a.play();
            if (pr2 && pr2.catch) pr2.catch(() => {
              vcToast('音が出ない場合は、画面を一度タップしてから再生してください（マナーモード解除・音量も確認）');
              finish(false);
            });
          }, 120);
        } else {
          finish(false);
        }
      });
      return a;
    }
    window.vcPlaySrc = vcPlaySrc;
    window.vcPreloadNext = vcPreloadNext;
    function vcStopFragments() {
      if (vcAudio) { try { vcAudio.pause(); } catch (e) {} }
    }
    function vcPlayFragments(keys, fallbackText) {
      vcUnlockAudio();
      if (window.__voiceMode === 'device' || !window.METAN_AUDIO) {
        if (fallbackText) vcSpeakDevice(fallbackText);
        return;
      }
      const srcs = keys.map(k => window.METAN_AUDIO['frag:' + k]).filter(Boolean);
      if (!srcs.length) { if (fallbackText) vcSpeakDevice(fallbackText); return; }
      let i = 0;
      const next = () => {
        if (i >= srcs.length) return;
        const src = srcs[i++];
        vcPreloadNext(srcs[i]);
        vcPlaySrc(src, {
          rate: (typeof caddyState !== 'undefined' && caddyState.rate) || 1,
          onended: next,
          onFail: () => { if (fallbackText) vcSpeakDevice(fallbackText); }
        });
      };
      next();
    }
    let vcUtterKeepAlive = null;
    function vcSpeakDevice(text, opts) {
      opts = opts || {};
      if (!('speechSynthesis' in window)) { if (opts.onend) opts.onend(); return; }
      try {
        const synth = window.speechSynthesis;
        const speak = () => {
          const u = new SpeechSynthesisUtterance(text);
          u.lang = 'ja-JP';
          u.rate = opts.rate || 1.02;
          u.pitch = opts.pitch || 1.08;
          const voices = synth.getVoices() || [];
          const ja = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('ja'));
          const pref = ['Kyoko', 'O-ren', 'Google 日本語', 'Microsoft Nanami', 'Microsoft Haruka'];
          for (const name of pref) {
            const hit = ja.find(v => v.name.includes(name));
            if (hit) { u.voice = hit; break; }
          }
          if (!u.voice && ja.length) u.voice = ja[0];
          window.__vcUtter = u; // GCで消えて無音になるのを防ぐ
          clearInterval(vcUtterKeepAlive);
          // Android Chromeの長文停止バグ対策：再生中は定期的に resume
          vcUtterKeepAlive = setInterval(() => {
            try { if (synth.speaking && synth.paused) synth.resume(); } catch (e) {}
          }, 4000);
          const done = () => { clearInterval(vcUtterKeepAlive); if (opts.onend) opts.onend(); };
          u.onend = done;
          u.onerror = done;
          synth.speak(u);
          try { synth.resume(); } catch (e) {}
        };
        // cancel直後のspeakはAndroid/iOSで捨てられることがあるため少し空ける
        if (synth.speaking || synth.pending) {
          synth.cancel();
          setTimeout(speak, 80);
        } else {
          speak();
        }
      } catch (e) { if (opts.onend) opts.onend(); }
    }
    window.vcSpeakDevice = vcSpeakDevice;
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.getVoices(); } catch (e) {}
      window.speechSynthesis.onvoiceschanged = () => {
        try { window.speechSynthesis.getVoices(); } catch (e) {}
      };
    }
    function vcWelcome() {
      if (typeof caddyStop === 'function' && caddyState.isPlaying) caddyStop();
      vcPlayFragments(['welcome'],
        'ボイスキャディー潮來カントリークラブへようこそ。今日も一緒に、いいゴルフにしましょうね。');
    }
    function vcSetVoiceMode(mode) {
      vcState.voiceMode = mode;
      window.__voiceMode = mode;
      vcSave();
      vcToast(mode === 'metan' ? '声：パターン1' : '声：パターン2');
      vcWelcome();
    }

    // ---- 表示更新 ----
    function vcScoreName(score, par) {
      if (score == null) return '';
      const d = score - par;
      if (score === 1) return 'ホールインワン！';
      return ({ '-3':'アルバトロス', '-2':'イーグル', '-1':'バーディー', '0':'パー',
                '1':'ボギー', '2':'ダブルボギー', '3':'トリプルボギー' })[d] || ('+' + d);
    }
    function vcTotals() {
      let out = 0, inn = 0, putt = 0, parSum = 0, filled = 0, puttFilled = 0;
      for (const h of HOLES_DATA) {
        const e = vcState.holes[h.id];
        if (e && e.score != null) {
          filled++; parSum += h.par;
          if (h.id <= 9) out += e.score; else inn += e.score;
        }
        if (e && e.putt != null) { putt += e.putt; puttFilled++; }
      }
      return { out, inn, total: out + inn, putt, vsPar: (out + inn) - parSum, filled, puttFilled };
    }
    function vcRender() {
      const cur = vcState.current;
      const hole = vcHoleData(cur);
      const entry = vcEntry(cur);
      document.getElementById('vc-hero-hole').textContent = cur;
      document.getElementById('vc-hole-no').textContent = cur;
      document.getElementById('vc-hole-par').textContent = hole.par;
      document.getElementById('vc-hole-hdcp').textContent = hole.hdcp;
      document.getElementById('vc-hole-course').textContent = hole.course;
      document.getElementById('vc-hole-yd').textContent = hole[currentTee];
      document.getElementById('vc-hole-tee').textContent =
        currentTee === 'black' ? 'Black' : currentTee === 'blue' ? 'Blue' : 'White';

      // ホールチップ
      const chips = document.getElementById('vc-hole-chips');
      chips.innerHTML = HOLES_DATA.map(h => {
        const e = vcState.holes[h.id];
        const filled = e && e.score != null;
        return `<button type="button" class="hole-chip ${h.id === cur ? 'current' : ''} ${filled ? 'filled' : ''}"
          onclick="vcSelectHole(${h.id})" aria-label="${h.id}番ホール${filled ? ' スコア' + e.score : ''}">
          ${h.id}<span class="hc-score">${filled ? e.score + '打' : 'Par' + h.par}</span></button>`;
      }).join('');

      // 打数ボタン（パー基準で並べる）
      const scores = [];
      for (let s = Math.max(1, hole.par - 2); s <= hole.par + 6; s++) scores.push(s);
      document.getElementById('vc-score-btns').innerHTML = scores.map(s =>
        `<button type="button" class="num-btn ${entry.score === s ? 'sel' : ''}"
           onclick="vcSetScore(${s})" aria-label="${s}打">${s}</button>`).join('');
      document.getElementById('vc-score-label').textContent =
        entry.score != null ? `${entry.score}打（${vcScoreName(entry.score, hole.par)}）` : '未入力';

      document.getElementById('vc-putt-btns').innerHTML = [0,1,2,3,4,5].map(p =>
        `<button type="button" class="num-btn putt ${entry.putt === p ? 'sel' : ''}"
           onclick="vcSetPutt(${p})" aria-label="パット${p}">${p}</button>`).join('');
      document.getElementById('vc-putt-label').textContent =
        entry.putt != null ? `${entry.putt}パット` : '未入力';

      vcRenderShots(entry);
      vcRenderCard();

      const t = vcTotals();
      document.getElementById('vc-total').textContent = t.filled ? t.total : '—';
      document.getElementById('vc-total-putt').textContent = t.puttFilled ? t.putt : '—';
      document.getElementById('vc-total-vspar').textContent =
        t.filled ? (t.vsPar === 0 ? '±0' : (t.vsPar > 0 ? '+' + t.vsPar : String(t.vsPar))) : '—';
      document.getElementById('vc-out-total').textContent =
        HOLES_DATA.slice(0,9).some(h => vcState.holes[h.id]?.score != null) ? t.out : '—';
      document.getElementById('vc-in-total').textContent =
        HOLES_DATA.slice(9).some(h => vcState.holes[h.id]?.score != null) ? t.inn : '—';
      const modeSel = document.getElementById('vc-voice-mode');
      if (modeSel) modeSel.value = vcState.voiceMode || 'metan';
      const auto = document.getElementById('vc-auto-next');
      if (auto) auto.checked = vcState.autoNext !== false;
    }
    function vcRenderShots(entry) {
      const wrap = document.getElementById('vc-shots');
      if (!entry.shots.length) {
        wrap.innerHTML = '<p class="text-sm text-slate-500">まだ記録がありません。「＋ 打数を追加」からどうぞ。</p>';
        return;
      }
      wrap.innerHTML = entry.shots.map((shot, i) => `
        <div class="rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <div class="flex items-center justify-between">
            <strong class="text-forest-950">${i + 1}打目</strong>
            <button type="button" class="text-xs font-bold text-red-600 px-2 py-1" onclick="vcRemoveShot(${i})">削除</button>
          </div>
          <div class="flex flex-wrap gap-1.5 mt-2" role="group" aria-label="${i + 1}打目のクラブ">
            ${VC_CLUBS.map(c => `<button type="button" class="shot-chip ${shot.club === c ? 'sel' : ''}"
              onclick="vcSetShot(${i},'club','${c}')">${c}</button>`).join('')}
          </div>
          <div class="flex flex-wrap gap-1.5 mt-2" role="group" aria-label="${i + 1}打目の結果">
            ${VC_RESULTS.map(r => `<button type="button" class="shot-chip result ${shot.result === r ? 'sel' : ''}"
              onclick="vcSetShot(${i},'result','${r}')">${r}</button>`).join('')}
          </div>
        </div>`).join('');
    }
    function vcRenderCard() {
      const row = (label, fn) => `<tr><th>${label}</th>${HOLES_DATA.map(fn).join('')}</tr>`;
      const cell = (h, val, cls) =>
        `<td class="hole-cell ${cls || ''}" onclick="vcSelectHole(${h.id})">${val}</td>`;
      const sum = (holes, key) => {
        const vals = holes.map(h => vcState.holes[h.id]?.[key]).filter(v => v != null);
        return vals.length ? vals.reduce((a,b) => a+b, 0) : '—';
      };
      const outH = HOLES_DATA.slice(0,9), inH = HOLES_DATA.slice(9);
      document.getElementById('vc-scorecard').innerHTML =
        row('HOLE', h => cell(h, h.id)) +
        row('PAR', h => cell(h, h.par)) +
        row('SCORE', h => {
          const s = vcState.holes[h.id]?.score;
          return cell(h, s ?? '・', s == null ? '' : s < h.par ? 'under' : s > h.par ? 'over' : '');
        }) +
        row('PUTT', h => cell(h, vcState.holes[h.id]?.putt ?? '・')) +
        `<tr><th>OUT</th><td colspan="9">スコア ${sum(outH,'score')} ／ パット ${sum(outH,'putt')}</td>
             <th>IN</th><td colspan="8">スコア ${sum(inH,'score')} ／ パット ${sum(inH,'putt')}</td></tr>`;
    }

    // ---- 操作 ----
    function vcSelectHole(id) {
      vcState.current = Math.min(18, Math.max(1, id));
      vcSave(); vcRender();
    }
    function vcMoveHole(delta) {
      vcSelectHole(((vcState.current - 1 + delta + 18) % 18) + 1);
    }
    function vcAnnounceScore(holeId) {
      const e = vcEntry(holeId);
      if (e.score == null) return;
      const keys = [`hole_${holeId}`, `score_${Math.min(15, e.score)}`];
      if (e.putt != null) keys.push(`putt_${Math.min(6, e.putt)}`);
      vcPlayFragments(keys,
        `${holeId}番ホール、${e.score}打${e.putt != null ? '、パット' + e.putt : ''}で登録しました。`);
    }
    function vcMaybeAdvance() {
      const e = vcEntry(vcState.current);
      if (vcState.autoNext === false || e.score == null || e.putt == null) return;
      if (vcState.current >= 18) {
        vcPlayFragments(['round_done'], '18ホール、お疲れさまでした。スコアカードを確認してくださいね。');
        vcToast('18ホール完了！お疲れさまでした');
        return;
      }
      const from = vcState.current;
      setTimeout(() => {
        if (vcState.current !== from) return; // 手動移動していたら邪魔しない
        vcState.current = from + 1;
        vcSave(); vcRender();
        vcToast(`${from + 1}番ホールへ進みました`);
      }, 1600);
    }
    function vcSetScore(score) {
      vcEntry(vcState.current).score = score;
      vcSave(); vcRender();
      if (vcEntry(vcState.current).putt != null) { vcAnnounceScore(vcState.current); vcMaybeAdvance(); }
      else vcToast(`${vcState.current}番ホール ${score}打。パット数もどうぞ`);
    }
    function vcSetPutt(putt) {
      vcEntry(vcState.current).putt = putt;
      vcSave(); vcRender();
      if (vcEntry(vcState.current).score != null) { vcAnnounceScore(vcState.current); vcMaybeAdvance(); }
      else vcToast(`パット${putt}。打数もどうぞ`);
    }
    function vcAddShot() {
      const e = vcEntry(vcState.current);
      e.shots.push({ club: '', result: '' });
      vcSave(); vcRender();
    }
    function vcRemoveShot(i) {
      vcEntry(vcState.current).shots.splice(i, 1);
      vcSave(); vcRender();
    }
    function vcSetShot(i, field, value) {
      const shot = vcEntry(vcState.current).shots[i];
      shot[field] = shot[field] === value ? '' : value;
      vcSave(); vcRender();
    }
    function vcCopyResult() {
      const t = vcTotals();
      const lines = ['ボイスキャディー潮來カントリークラブ スコア',
        `OUT ${t.out || '—'} / IN ${t.inn || '—'} / TOTAL ${t.filled ? t.total : '—'}（対パー ${t.filled ? (t.vsPar > 0 ? '+' + t.vsPar : t.vsPar) : '—'}） パット ${t.puttFilled ? t.putt : '—'}`];
      for (const h of HOLES_DATA) {
        const e = vcState.holes[h.id];
        if (e && e.score != null) {
          const shots = (e.shots || []).filter(s => s.club || s.result)
            .map((s, i) => `${i+1}打目 ${s.club} ${s.result}`.trim()).join(' / ');
          lines.push(`${h.id}H Par${h.par}: ${e.score}打 パット${e.putt ?? '—'}${shots ? '（' + shots + '）' : ''}`);
        }
      }
      const text = lines.join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => vcToast('結果をコピーしました'),
          () => vcToast('コピーできませんでした'));
      } else {
        window.prompt('結果をコピーしてください', text);
      }
    }
    function vcClearAll() {
      if (!window.confirm('スコアをすべて消去します。よろしいですか？')) return;
      vcState.holes = {};
      vcState.current = 1;
      vcSave(); vcRender();
      vcToast('スコアを消去しました');
    }

    // ---- 音声入力（スコア） ----
    function vcParseScore(rawText, par) {
      if (!rawText) return {};
      let text = String(rawText)
        .replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0))
        .replace(/[一二三四五六七八九十]/g, c =>
          ({'一':'1','二':'2','三':'3','四':'4','五':'5','六':'6','七':'7','八':'8','九':'9','十':'10'})[c])
        .replace(/ご/g, '5').replace(/よん/g, '4').replace(/さん/g, '3')
        .replace(/に/g, '2').replace(/いち/g, '1').replace(/ろく/g, '6')
        .replace(/なな/g, '7').replace(/はち/g, '8').replace(/きゅう/g, '9');
      const out = {};
      const holeMatch = text.match(/(\d{1,2})\s*番\s*ホール/);
      if (holeMatch) out.hole = Math.min(18, Math.max(1, parseInt(holeMatch[1], 10)));
      const puttMatch = text.match(/パット\s*(\d{1,2})/) || text.match(/(\d{1,2})\s*パット/);
      if (puttMatch) out.putt = Math.min(9, parseInt(puttMatch[1], 10));
      else if (/パットなし|ノーパット/.test(text)) out.putt = 0;
      const scoreMatch = text.match(/(\d{1,2})\s*(?:打|だ|た)(?![\d目])/) ||
                         text.match(/スコア\s*(\d{1,2})/);
      if (scoreMatch) out.score = Math.min(20, Math.max(1, parseInt(scoreMatch[1], 10)));
      if (out.score == null && par != null) {
        if (/アルバトロス/.test(text)) out.score = Math.max(1, par - 3);
        else if (/イーグル/.test(text)) out.score = Math.max(1, par - 2);
        else if (/バーディ/.test(text)) out.score = Math.max(1, par - 1);
        else if (/トリプル/.test(text)) out.score = par + 3;
        else if (/ダブルボギー|ダボ/.test(text)) out.score = par + 2;
        else if (/ボギー/.test(text)) out.score = par + 1;
        else if (/(^|[^ダ])パー(?!ット)/.test(text)) out.score = par;
      }
      if (out.score == null && out.putt == null) {
        const nums = (text.match(/\d{1,2}/g) || []).map(n => parseInt(n, 10));
        const rest = nums.filter(n => n !== out.hole);
        if (rest.length >= 2) { out.score = rest[0]; out.putt = rest[1]; }
        else if (rest.length === 1) out.score = rest[0];
      }
      return out;
    }
    window.vcParseScore = vcParseScore;

    function vcApplyVoiceResult(transcript) {
      const status = document.getElementById('vc-voice-status');
      const parsed = vcParseScore(transcript, vcHoleData(vcState.current).par);
      if (parsed.hole) vcState.current = parsed.hole;
      if (parsed.score == null && parsed.putt == null) {
        status.textContent = `「${transcript}」— 聞き取れませんでした。例：「5打、パット2」`;
        vcPlayFragments(['retry'], '聞き取れませんでした。もう一度お願いします。');
        vcRender();
        return false;
      }
      const e = vcEntry(vcState.current);
      if (parsed.score != null) e.score = parsed.score;
      if (parsed.putt != null) e.putt = parsed.putt;
      vcSave(); vcRender();
      status.textContent = `「${transcript}」→ ${vcState.current}番ホール ${e.score ?? '—'}打 パット${e.putt ?? '—'} で登録`;
      vcAnnounceScore(vcState.current);
      vcMaybeAdvance();
      return true;
    }
    window.vcApplyVoiceResult = vcApplyVoiceResult;

    function vcVoiceInput() {
      const status = document.getElementById('vc-voice-status');
      const btn = document.getElementById('vc-mic-btn');
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (typeof caddyStop === 'function' && caddyState.isPlaying) caddyStop();
      vcStopFragments();
      if (!SR) {
        status.textContent = 'このブラウザは音声入力に未対応です。文字で入力するか、ボタンでどうぞ。';
        const typed = window.prompt('スコアを入力してください（例：5打、パット2）', '');
        if (typed) vcApplyVoiceResult(typed);
        return;
      }
      // 案内音声を流すとマイクが自分の声を拾うため、ここでは無音で聞き取り開始
      const rec = new SR();
      rec.lang = 'ja-JP';
      rec.interimResults = true;
      rec.maxAlternatives = 3;
      let finalText = '';
      btn.classList.add('listening');
      btn.textContent = '🎤 聞いています…「5打、パット2」と話してください';
      status.textContent = 'マイクの許可が出たら「許可」を押してください';
      rec.onresult = (ev) => {
        let interim = '';
        for (const r of ev.results) {
          if (r.isFinal) finalText += r[0].transcript;
          else interim += r[0].transcript;
        }
        status.textContent = '聞き取り中：' + (finalText + interim);
      };
      rec.onerror = (ev) => {
        btn.classList.remove('listening');
        btn.textContent = '🎤 音声でスコア入力（例：「5打、パット2」）';
        if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
          status.textContent = 'マイクが許可されていません。ブラウザの設定で許可するか、ボタンで入力してください。';
        } else if (!finalText) {
          status.textContent = '聞き取れませんでした。もう一度どうぞ（ボタン入力もできます）。';
        }
      };
      rec.onend = () => {
        btn.classList.remove('listening');
        btn.textContent = '🎤 音声でスコア入力（例：「5打、パット2」）';
        if (finalText) vcApplyVoiceResult(finalText);
      };
      try { rec.start(); } catch (e) {
        btn.classList.remove('listening');
        status.textContent = '音声入力を開始できませんでした。ボタンで入力してください。';
      }
    }

    // ティー切替にスコア欄のヤーデージを追従させる
    const vcOrigSetTee = setTee;
    setTee = function (tee) { vcOrigSetTee(tee); vcRender(); };


    window.addEventListener('DOMContentLoaded', () => { vcRender(); });
    if (document.readyState !== 'loading') vcRender();
  </script>
