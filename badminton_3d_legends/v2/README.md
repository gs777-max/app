# BADMINTON 3D LEGENDS V2

Visual overhaul of V1 (v1.3.10, md5 c535c6065d6f8858ec76ade9f52ab4d0).
Function, content, saves: identical to V1 (same save keys), plus V2 additions below.
V1 remains at ../ (unchanged). Top page: ../../sports_legends/

## V2 additions (2026-12-26)
- Character models: procedural anatomy upgrade for all 6 players (muscle
  masses, joints, fingers, face shading/eyes, hair strands, jersey wrinkles,
  detailed shoes) on the existing joint-group animation rig; more natural
  run/swing/landing motion. Character settings (hair, colors, numbers) unchanged.
- Online versus (PeerJS 1.5.4, host-authoritative): room code create/join,
  guest sends shot-selection taps, host simulates shuttle/score and syncs
  state at ~30Hz, guest view is mirrored to the near court. Disconnect shows
  a modal with reconnect (same code) / continue vs CPU / back to title.
  Online matches do not write wins/clears/live-session to the normal save.
  Optional self-hosted PeerServer via ?peerHost=&peerPort= (default: PeerJS cloud).

Voice: pre-generated fixed lines in voice/ (VOICEVOX:四国めたん). Dynamic lines use device natural voice.

## v1.3.14 (2026-12-28) キャラ現実化・明るく
案A（明るい中継風リアル）＋案C（白青・清潔感）: 細身の自然な体型・小さい頭と目、
太い金輪の細線化、ユニフォーム色を白青寄りに淡く、肌・布の質感（光沢抑制）、
明るい照明・背景・柔らかい影。見た目のみ（機能・判定・操作・セーブ・ID不変、V1不変）。
戻し先: v1.3.13（~/workspace/vbcheck/char-real-backup-20261228/ 参照）。
追加（同日）: ハリウッド大作風の温かい逆光、男性イケメン／女性はショートカットの美女
（頬の血色・唇・まつ毛、明るい肌）、競技に合った格好（ユニフォーム・ラケット・膝サポーター等）。
ストーリー表示も同方向（バレー立ち絵は目を小さく・女子ショート・明るい背景）。
採用イメージ全38枚を3ゲームで使い分け（media/ に圧縮・遅延読込、タイトル/ハブ背景スライド）。
イントロ動画（約13秒・6シーン）とストーリー章動画6本（各約9秒・4シーン）を
採用画像からローカル合成（ズーム/クロスフェード/タイトル文字、スキップ可、再生不可時は従来表示）。

## v1.3.15 (2026-12-29) ゲージの読み上げ対応
必殺／ZONEゲージ（バレーは審判警戒も）を progressbar として読み上げ可能にし、強制カラーでも伸びが見えるようにした（3ゲーム共通、V1と同内容）。機能・判定・セーブ・ID不変。

## v1.3.18 (2026-12-30) 実写風・人が動く動画
静止画動画を全廃し動画なしで直接進む形へ（人が動くバドミントン動画は未制作、他競技映像で代用しない）。機能・判定・操作・セーブ・ID不変、V1不変。戻し先: v1.3.17（~/workspace/vbcheck/realvideo1230-backup/）。

- ultra1230 stage1: 起動高速化（フォント非ブロッキング/preconnect/modulepreload/BGM・ギャラリー遅延）、テニス・バドのラリー熱/クリーンヒット/CPU駆け引き、実写風ポートレート、質感リアル化。

- ultra1230 stage2: OW NPC追加・島拡大・自然な日本語会話文、VOICEVOX四国めたん事前生成音声（共有再生要素+タップ解錠）、景観強化。

## v1.3.24 (2026-12-31) OW残バグ修正
背景表示判定で隠れた親の中の要素を表示中と誤判定しないよう修正し、OW退出後にタイトル/ハブ背景が即再表示されるようにした（試合・OW・ストーリー・結果では出さない条件は維持）。機能・判定・操作・セーブ・ID不変、V1不変。戻し先: v1.3.23（~/workspace/vbcheck/owfix1231-backup/）。
