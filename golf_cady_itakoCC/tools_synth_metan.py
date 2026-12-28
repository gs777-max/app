#!/usr/bin/env python3
"""Pre-generate VOICEVOX 四国めたん (speaker 2) caddy audio via local engine API."""
import hashlib, json, os, subprocess, sys, time, urllib.parse, urllib.request

BASE = 'http://127.0.0.1:50021'
SPEAKER = 2  # 四国めたん ノーマル
ROOT = os.path.expanduser('~/workspace/golf_cady_itakoCC')
AUDIO = os.path.join(ROOT, 'audio')
os.makedirs(AUDIO, exist_ok=True)

def synth(text, out_mp3):
    if os.path.exists(out_mp3) and os.path.getsize(out_mp3) > 3000:
        return 'skip'
    q = urllib.parse.urlencode({'text': text, 'speaker': SPEAKER})
    query = json.load(urllib.request.urlopen(
        urllib.request.Request(BASE + '/audio_query?' + q, method='POST'), timeout=60))
    query['speedScale'] = 1.04
    query['pitchScale'] = 0.02
    query['intonationScale'] = 1.06
    query['volumeScale'] = 1.0
    query['prePhonemeLength'] = 0.08
    query['postPhonemeLength'] = 0.12
    wav = urllib.request.urlopen(urllib.request.Request(
        BASE + '/synthesis?speaker=' + str(SPEAKER),
        data=json.dumps(query).encode(),
        headers={'Content-Type': 'application/json'}, method='POST'), timeout=180).read()
    tmp = out_mp3 + f'.{os.getpid()}.wav'
    with open(tmp, 'wb') as f:
        f.write(wav)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', tmp,
                    '-ac', '1', '-ar', '32000', '-b:a', '48k', out_mp3], check=True)
    os.remove(tmp)
    return 'done'

def main():
    data = json.load(open(os.path.join(ROOT, 'chunks.json')))
    jobs = []  # (key, text, filename)
    for c in data['chunks']:
        h = hashlib.sha1(c['speech'].encode()).hexdigest()[:14]
        jobs.append(('chunk:' + c['speech'], c['speech'], f'c_{h}.mp3'))
    frag = {}
    for i in range(1, 19):
        frag[f'hole_{i}'] = f'{i}番ホール、'
    for i in range(1, 16):
        frag[f'score_{i}'] = f'{i}打、'
    frag['putt_0'] = 'パットなしで登録しました。'
    for i in range(1, 7):
        frag[f'putt_{i}'] = f'パット{i}で登録しました。'
    frag['welcome'] = 'ボイスキャディー潮來カントリークラブへようこそ。今日も一緒に、いいゴルフにしましょうね。'
    frag['ask_score'] = 'スコアを教えてください。例えば、5打、パット2、と言ってください。'
    frag['retry'] = '聞き取れませんでした。もう一度お願いします。'
    frag['next_hole'] = '次のホールへ進みます。'
    frag['round_done'] = '18ホール、お疲れさまでした。スコアカードを確認してくださいね。'
    for k, t in frag.items():
        jobs.append(('frag:' + k, t, f'f_{k}.mp3'))

    if os.environ.get('REVERSE'):
        jobs = list(reversed(jobs))
    manifest = {}
    t0 = time.time()
    for idx, (key, text, fn) in enumerate(jobs, 1):
        try:
            r = synth(text, os.path.join(AUDIO, fn))
        except Exception as e:
            print(f'FAIL {idx}/{len(jobs)} {fn} {e}', flush=True)
            continue
        manifest[key] = 'audio/' + fn
        if idx % 10 == 0 or idx == len(jobs):
            print(f'{idx}/{len(jobs)} elapsed {time.time()-t0:.0f}s last={r}', flush=True)
    with open(os.path.join(ROOT, 'audio-manifest.js'), 'w') as f:
        f.write('/* VOICEVOX:四国めたん pre-generated caddy audio manifest v1.0 */\n')
        f.write('window.METAN_AUDIO = ' + json.dumps(manifest, ensure_ascii=False) + ';\n')
    total = sum(os.path.getsize(os.path.join(AUDIO, x)) for x in os.listdir(AUDIO))
    print(f'MANIFEST {len(manifest)} entries, audio total {total/1e6:.1f} MB, {time.time()-t0:.0f}s', flush=True)

if __name__ == '__main__':
    main()
