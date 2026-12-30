# VOLLEYBALL LEGENDS V2

Visual-only overhaul of V1 (v2.1.12, md5 e669112d3767f7bcfbeed16e4882e1b7).
Function, content, saves: identical to V1 (same save keys). V1 remains at ../ (unchanged). Top page: ../../sports_legends/

## Athlete models (V2 only)

All 8 roster athletes are GLB models in matches: Shoma from ../assets/shoma.glb
(unchanged, shared with V1), the other seven from ./assets/<id>.glb
(rin/rikuto/hina/ren/misaki/leo/aoi, ~1.9-2.1MB each, ~36.5-37.3k tris,
lazy-loaded per lineup, procedural buildBodyMesh fallback kept).
Built with Blender: MPFB/MakeHuman body (CC0, macro phenotype applied) +
restyled VRoid Studio base-model head (pixiv VRoid base, CC0/commercial OK,
no attribution required; raw VRM not redistributed) + hair cards per roster
hairstyle. Jersey materials (JerseyMain/Sleeve/Trim/Waist) are tinted at
runtime to the selected team uniform. Clips: Idle/Run/Jump/Spike/Receive/
Block/Celebrate (celebrate pose per roster celebration type).
Build scripts/textures: ~/workspace/vbcheck/v2char/ (build_athlete.py).

Voice: pre-generated fixed lines in voice/ (VOICEVOX:青山龍星). Dynamic lines use device natural voice.

## v2.1.16 (2026-12-28) キャラ現実化・明るく
案A（明るい中継風リアル）＋案C（白青・清潔感）: GLB選手の輪郭発光と光沢を抑え
肌・布らしく、ユニフォーム色を白青寄りに淡く、会場照明・背景・霧を明るく。
見た目のみ（機能・判定・操作・セーブ・ID不変、V1不変）。
戻し先: v2.1.15（~/workspace/vbcheck/char-real-backup-20261228/ 参照）。
追加（同日）: ハリウッド大作風の温かい逆光、男性イケメン／女性はショートカットの美女
（頬の血色・唇・まつ毛、明るい肌）、競技に合った格好（ユニフォーム・ラケット・膝サポーター等）。
ストーリー表示も同方向（バレー立ち絵は目を小さく・女子ショート・明るい背景）。
採用イメージ全38枚を3ゲームで使い分け（media/ に圧縮・遅延読込、タイトル/ハブ背景スライド）。
イントロ動画（約13秒・6シーン）とストーリー章動画6本（各約9秒・4シーン）を
採用画像からローカル合成（ズーム/クロスフェード/タイトル文字、スキップ可、再生不可時は従来表示）。

## v2.1.17 (2026-12-29) ゲージの読み上げ対応
必殺／ZONEゲージ（バレーは審判警戒も）を progressbar として読み上げ可能にし、強制カラーでも伸びが見えるようにした（3ゲーム共通、V1と同内容）。機能・判定・セーブ・ID不変。

## v2.1.20 (2026-12-30) 実写風・人が動く動画
人が実際に動く実写風動画へ差し替え（イントロ/章ごと区間違い/優勝エンディング、各15秒以内、バレーユニフォームのみ）。静止画動画全廃。機能・判定・操作・セーブ・ID不変、V1不変。戻し先: v2.1.19（~/workspace/vbcheck/realvideo1230-backup/）。

- ultra1230 stage1: 起動高速化（フォント非ブロッキング/preconnect/modulepreload/BGM・ギャラリー遅延）、テニス・バドのラリー熱/クリーンヒット/CPU駆け引き、実写風ポートレート、質感リアル化。

- ultra1230 stage2: OW NPC追加・島拡大・自然な日本語会話文、VOICEVOX四国めたん事前生成音声（共有再生要素+タップ解錠）、景観強化。

## v2.1.26 (2026-12-31) OW残バグ修正
背景表示判定で隠れた親の中の要素を表示中と誤判定しないよう修正し、OW退出後にタイトル/ハブ背景が即再表示されるようにした（試合・OW・ストーリー・結果では出さない条件は維持）。機能・判定・操作・セーブ・ID不変、V1不変。戻し先: v2.1.25（~/workspace/vbcheck/owfix1231-backup/）。
