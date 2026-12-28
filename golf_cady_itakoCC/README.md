# ボイスキャディー潮來カントリークラブ

潮來カントリー倶楽部の18ホールを、若い女性キャディーの声で案内し、
スコアを音声・ボタンで登録できるWebアプリです。

- 入口: `index.html`
- アプリ選択: トップで SmartCaddie Pro（地図・GPS）と本アプリ（音声攻略・スコア）を切り替え
- 音声案内: ホールごと（Black / Blue / White ティー別）、プロ詳細／クイック、連続予習
- 声: VOICEVOX:四国めたん（VOICEVOXエンジンAPIで事前生成し `audio/` に同梱。
  電波が弱いコース上でも再生可能）。端末の女性の声への切替も可能
- スコア登録: 「5打、パット2」の音声入力（Web Speech API、未対応ブラウザは文字入力）、
  打数・パット数のボタン入力、1打ごとのクラブ／結果記録（任意）、
  スコアカード・合計・対パー表示、結果コピー。入力は端末内（localStorage）に自動保存
- 土台: ユーザー添付 `20261229 潮来18H v1.0` HTML（攻略データ・SVGマップ・音声案内文はそのまま活用）
- 公開: GitHub Pages（gs777-max/app の `golf_cady_itakoCC/`）と Vercel の両方で参照可能

## 再生成

```bash
node tools_extract_chunks.js original/20261229_itako_18h_v1.0.html chunks.json
python3 tools_synth_metan.py   # VOICEVOXエンジン http://127.0.0.1:50021 が必要
python3 src/build.py           # index.html を再生成
```

音声クレジット: VOICEVOX:四国めたん
