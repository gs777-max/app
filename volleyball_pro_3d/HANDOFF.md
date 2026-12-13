# VOLLEYBALL LEGENDS — 引継書（HANDOFF）

> このファイルは、VOLLEYBALL LEGENDS の開発を引き継ぐ人・AIのための構成書です。
> 他AIに改修を頼むときは、このファイルと `HANDOFF_TO_OTHER_AI.md`（依頼文・禁止事項）も一緒に渡してください。
> 版数：v1.4.8（2026-12-13）※構成マップの行番号は旧版の目安。現行 index.html は10,409行、画面ID 310個

---

## 1. 概要

- アプリ名：**VOLLEYBALL LEGENDS: ROAD TO OLYMPIC — COMMERCIAL MASTER EDITION**
- 形式：単一HTMLファイル（`index.html`、10,409行、624,536バイト、md5 `cea140604079f691024d92699d54158a`）＋ `assets/` 配下のモデル
- 公開先：GitHub Pages（`https://gs777-max.github.io/app/volleyball_pro_3d/`）
- 対応：スマホ（390px）・デスクトップ（1280px〜）
- 商用化前提（2026-12-13 ユーザー指示：3Dキャラのビジュアル・体型・動きをリアルで自然に高品質に、画面を商用ゲーム水準にかっこよく）。デザインは NEO-BROADCAST（暗い紺＋金）。全169技、流派（結界／気弾／圧点）、必殺技36、反則ギリギリ＋ビデオ判定、戦術、没入演出、表示数4〜10（既定5）、イレギュラー選択一式まで実装済み。詳細と禁止事項は `HANDOFF_TO_OTHER_AI.md`、改善依頼は `IMPROVEMENT_REQUESTS.md` を参照。

## 2. ファイル構成

```
volleyball_pro_3d/
  index.html                  ゲーム本体（単一ファイル）
  README.md                   仕様・.glb/.hdr追加方法・既知の制限
  HANDOFF.md                  このファイル（構成書）
  HANDOFF_TO_OTHER_AI.md      他AIへの改修依頼文（禁止事項つき）
  assets/
    shoma.glb                 翔馬のモデル v5.1（2,458,192バイト、36,374 tris）
    rin.glb … aoi.glb         未制作（フォールバックで表示）
    hdri/
      olympic_arena.hdr       未取得（ステージ7のみ参照。無ければ RoomEnvironment）
```

- Blenderの元データは公開しない。`~/workspace/volleyball_assets/shoma.blend`（制作スクリプト `build_shoma.py`）。
- `.glb` が無くてもゲームは動く（手続きモデル `buildBodyMesh()` へフォールバック）。

## 3. 構成マップ（index.html 内。行番号は v1.1.0 時点の目安）

| 場所 | 内容 |
|---|---|
| L153 `canvas-container` | 3D描画キャンバス |
| L170 `title-screen` | タイトル画面（ONLINE VS、デイリーチャレンジ表示） |
| L257 `daily-challenge-box` | デイリーチャレンジの表示 |
| L278 `career-hub` | ロッカールーム（タブ：stage / roster / skills / collection） |
| L433 `hud-layer` | 試合中のHUD（スコア・サーブ表示・操作ボタン） |
| L706 `ASSET_MANIFEST` | 選手8人の `.glb` パスとアニメーション名 |
| L723–785 | GLB / HDRI ローダー（遅延 import、失敗時はフォールバック） |
| L786 `setupPWA` | PWA設定（インラインアイコン・Blob URLマニフェスト） |
| L830 `UNIFORMS` / L836 `DAILY_MISSIONS` | ユニフォーム色・デイリーミッション定義 |
| L843–895 | デイリー関連（`todayString` / `getDailyMissionId` / `renderDailyUI` / `trackDailyEvent`） |
| L951–1035 | 6v6関連（`ensureSixV6Players` / `rotateSixV6` / `applyLiberoSwap` / `updateRotationHUD`） |
| L1037 `OnlineNet` | オンライン対戦（PeerJS、ホスト権威・約30Hz同期・スナップショット補間） |
| L1214 `CAREER_STAGES` | ステージ定義（8ステージ） |
| L1337 `MATCH_WIN_SKILLS` / L1356 `CHARACTER_ROSTER` | 勝利スキル・選手8人のデータ |
| L1436 `SAVE_KEY` | `vb_legends_commercial_master_v3`（変更禁止） |
| L1461 `loadSaveData` / L1476 `persistSaveData` | セーブ読み書き |
| L1546 `CommercialAudioAndVoice` | 音声・ボイス |
| L1812–1968 | テクスチャ生成（コート・ボール・ネット・ユニフォーム・顔） |
| L1968〜 | Three.js scene・カメラ・ライト・ブルーム（`UnrealBloomPass`） |
| L2339 `VolleyballPlayer` | 選手クラス（手続きモデル `buildBodyMesh()` を含む） |
| L2400付近 `attachExternalModel` | `.glb` 差し替え口（Blender製モデルは `rotation.y = Math.PI` で向きを合わせる） |
| L3792 `updateBallPhysics` | ボールの物理・判定 |
| L4236 `renderHubTabs` | ロッカールームのタブ描画 |

## 4. 拡張ポイント（新しいものを足すときの場所）

- **選手を追加する**：`CHARACTER_ROSTER` に1行追加 → `ASSET_MANIFEST` に `.glb` パスを追加 → `assets/<id>.glb` を置く。
- **ステージを追加する**：`CAREER_STAGES` に1件追加（`courtPalette` と HDRI パスもここ）。
- **デイリーミッションを追加する**：`DAILY_MISSIONS` に1件追加（日付シードで決まるため、既存のID順を変えないこと）。
- **ユニフォーム色を追加する**：`UNIFORMS` に追加。
- **勝利スキルを追加する**：`MATCH_WIN_SKILLS` に追加。
- **.glb を作るときの約束**：Blender +Y を正面に、足を y=0 に、身長 約1.75m。部品はボーン親ではなく1メッシュに統合してスキニングする（ボーン親だと glTF 出力で位置が崩れる）。クリップ名は `Idle` / `Run` / `Jump` / `Spike` / `Receive` / `Block` / `Celebrate`。

## 5. 触ってはいけないもの

- `SAVE_KEY`（`vb_legends_commercial_master_v3`）と旧キー `vb_legends_onehand_save_v2` の読み込み。
- 既存の `id="..."`（310個。追加のみ可）。セーブキー4つ（`vb_legends_commercial_master_v3` / `vb_legends_onehand_save_v2` / `vb_legends_slots_v1` / `vb_legends_active_slot_v1`）。
- `ASSET_MANIFEST` のパスとアニメーション名、`buildBodyMesh()` のフォールバック。
- `CHARACTER_ROSTER` / `CAREER_STAGES` / `SKILLS` の構造（項目追加は可、削除・改名は不可）。
- `OnlineNet` の通信内容（送るデータの名前・形）。
- 外部ライブラリのURL・バージョン（Three.js `esm.sh/three@0.164.1`、Tailwind `cdn.tailwindcss.com`、PeerJS `1.5.4`、canvas-confetti `1.9.3`）。
- 単一HTMLの構成（ファイルを分割しない）。PWA関連（インラインアイコン・Blob URLマニフェスト）。
- デザインの方向性（NEO-BROADCAST：暗い紺＋金。旧・紙の編集デザイン色 `#0d0b08` / `#e63b2e` / `#f6efe0` には戻さない）。確定仕様（表示数既定5、ランダム既定4番目、選択マーカーはコートタップ経路でも必須、イレギュラー既定値、ビデオ判定既定ON）。

## 6. 検証手順（リリース前の絶対条件）

1. 変更した JavaScript の構文チェック（`node --check`）。
2. 実ブラウザ（Playwright Chromium）で確認：タイトル表示、試合開始、サーブ、スコア変化、エラー0件。
3. 390px と 1280px の両方で表示確認。
4. `.glb` を変えたときは、その選手の試合画面でモデルが正しく表示されること、ファイルが無いときはフォールバックになることを確認。
5. 公開後は GitHub Pages の実ファイルの md5 が期待値と一致することを確認してから報告する（Pages の反映には数分かかる）。

## 7. 既知の制限（未確認・未実施）

- クリップ切替はコード実装済みだが、試合中の各クリップの見え方の通し確認は部分的。必殺カットイン（ゲージ50/100）とZONEの実発動、VARチャレンジ発動、チャージ10回到達は未実測。
- オンライン対戦はゲスト入力振り分けまでコード実装済みだが、2台での端末間接続は未検証。
- 6v6 は6人全員のラリーAIまでコード実装済みだが、実試合の通し確認は未実施。5点先取・結果画面までの通し確認も未実施。
- サービスワーカーなし（オフライン起動は未保証）。
- 実機（スマホGPU・タップ感触）での FPS は未計測。
