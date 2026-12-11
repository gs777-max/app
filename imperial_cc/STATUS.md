# ザ・インペリアルカントリークラブ — 現状メモ（Round 14 時点）

- 最終更新：2026-12-12 JST（Round 14：ユーザー再添削ラウンド2）
- 採用：**23/27**（東 8/9・中 8/9・西 7/9）。変更なし（R13 から採用数は変わらない）。
- コース全体：**NOT YET USABLE**（登録は全27ホール検証完了後のみ。アプリへの登録は含まない）。
- ライブ書き込み：0件。全パッチは `CANDIDATE_ONLY_DO_NOT_WRITE_LIVE`（ステージングのみ）。
- OB正規化：**v8**（`ob_normalized_v8.json`、31本・2234点、OBあり 21ホール・空 6ホール）。v7 は 30本・2,399点。
  - v8 md5 `ff1eb6daad05e74b591acd03ff7144fe`、178853 バイト。基底 v7 md5 `32f0ca8ac560dc0bf6c76836a03e1001`（変更なし）。
- HELD 4ホール：中H9（White 未検出）・西H7（White 未検出・OB全面HELD）・西H2（White／Red／Black 未検出）・東H4（Red 未検出）。

## Round 14 の変更（9ホール）

- 東H2：OB 25点・201.8m → **64点・412.2m**（林地パッチ全周ループ）。
- 東H3：OB 21点・172.4m → **82点・554.3m**（林地オーバル全周ループ）。境界リングは変更なし。
- 東H8：OB 152点・267.4m → **68点・301.0m**（斜め区間を除去し林縁に沿って北東角へ）。
- 東H6：境界リング 44点・1,199.0m → **109点・1,419.0m**（北の土道へ拡大）。OBは変更なし。
- 中H3：OB 3本・99点 → **4本・114点**（南側OB 15点・324.9m を新規追加）。
- 中H6：1ペナを面で表示（15点ポリゴン、**8,815.2 m²**。旧表示は半径12mの円 452.4 m²）。OBは変更なし。
- 中H8：境界リング 42点・13,556.4 m² → **57点・26,427.5 m²**（林地2か所を追加）。OBは変更なし。
- 西H2：OB 178点・280.4m → **28点・162.5m**（R3再登録線を削除し林縁から引き直し）。
- 西H3：OB 132点＋HELD尾部35点 → **86点・503.0m**（尾部を統合）。
- 全9ホール 4ゲート ALL PASS。全ティー ±18y 以内。

## 未解決・HELD（抜粋。詳細は各パッチの `held` を参照）

- 西H3 ペン東側の脚（`west_h3_pen_east_leg`、59点）：隣接ホールのOBの可能性が高く、OBとしては描いていない。ユーザー確認が必要。
- 東H2・東H3 全周ループの遠縁（北・西／南・西・東）は隣ホール側に面する。線自体は林縁に沿うが、ホール帰属は未決。
- 東H6 境界の西側接続部 約90m は直線補間（低確度）。土道の西端も不明瞭。
- 中H3 南OBの折れ角（グリーン南 約30m）は補間コーナー。西端延長は林外のため不採用。
- 中H6 1ペナ面の東縁は閉じ弦（約46m、林西縁の近似）。縁の精度は約5〜10m。
- 中H8 境界の西パッチへの橋（約15m）は実測の縁ではない接続。
- 西H2 ティー後方（北西）のOB尾部とグリーン東側の回り込みは検証可能な林縁がなく HELD。
- 東H8 北東角の最終 約8m は林縁が道路と接して判然とせず HELD。OB西端より西は隣ホール方向のため延長せず。

## 現行パッチ・完成図一覧（27ホール）

| ホール | パッチ | md5 | サイズ | 完成図 | md5 | サイズ |
|---|---|---|---|---|---|---|
| east_h1 | round13_patch_east_h1.json | `8bac3b7fd3cd217cf311faf4fb15c743` | 11834 | east_h1_finished_view_r13.png | `01ade6c6d9f5357d2bbfa13378b16ba2` | 1252339 |
| east_h2 | round14_patch_east_h2.json | `bd77a840246fb987bce296c7a6632ffc` | 22192 | east_h2_finished_view_r14.png | `7fcc3ec22b1d101e9806a504eebf3ab4` | 1284192 |
| east_h3 | round14_patch_east_h3.json | `4998587428f80dc9254c95bb4fb1be26` | 23037 | east_h3_finished_view_r14.png | `58c46a4449da5ab411f65777facac71d` | 1391557 |
| east_h4 | round13_patch_east_h4.json | `d875046cf310d168092c83f801a9e6d6` | 11651 | east_h4_finished_view_r13.png | `a65ccd75353d949ddb4ebf362568e7b6` | 1759786 |
| east_h5 | round9_followup_patch_east_h5.json | `4d88b1313b6bf1148ba17b3f98e4c6f5` | 28033 | east_h5_finished_view_r9f.png | `165e41d77ae3c4a44c1d2f0624e0c088` | 1177400 |
| east_h6 | round14_patch_east_h6.json | `2c1bf3420f007761de5c6ad469c9d90d` | 55691 | east_h6_finished_view_r14.png | `e1ea9a82faf8709274267913906bf55c` | 1288246 |
| east_h7 | round13_patch_east_h7.json | `833b835220ad85dd04061bbf9f84d1b4` | 23250 | east_h7_finished_view_r13.png | `e570c334f587946b660bf56752c40d4a` | 3059209 |
| east_h8 | round14_patch_east_h8.json | `be53ef49087ba89b72a5a7e513138e86` | 35828 | east_h8_finished_view_r14.png | `0790c6e158c889fab0724e8e9c1ab7ae` | 1324444 |
| east_h9 | round13_patch_east_h9.json | `a7de0f0cc405b9fb703df7cb7b6f4b1f` | 32008 | east_h9_finished_view_r13.png | `048ffe047437595b39db330c90e55bd6` | 1568548 |
| middle_h1 | round13_patch_middle_h1.json | `232c731c69b2cb7e9ad38f3f8e670f7e` | 7980 | middle_h1_finished_view_r13.png | `2a49344cf7ac718d1b58f0779fc94a1c` | 4293367 |
| middle_h2 | round13_patch_middle_h2.json | `bcd20087cd350aada0ec728f1dd5f33c` | 8351 | middle_h2_finished_view_r13.png | `ff0110ecbcef8102d4d0d982f9065953` | 3938782 |
| middle_h3 | round14_patch_middle_h3.json | `a8fd2a4246469e1e8dd96812d3a136bf` | 34566 | middle_h3_finished_view_r14.png | `b5e4b160579ddabac0d7ea1e8802c30a` | 1546875 |
| middle_h4 | round13_patch_middle_h4.json | `185aaba48f2abcc5fea0693ec7756ac7` | 20052 | middle_h4_finished_view_r13.png | `50aaa39490538a58b7be87a2a77bedcd` | 2684031 |
| middle_h5 | round13_patch_middle_h5.json | `65a381c6f319836d9fe80b827bb67d64` | 28135 | middle_h5_finished_view_r13.png | `d0293a840420cd905fdd5c482f62fbfd` | 1321399 |
| middle_h6 | round14_patch_middle_h6.json | `105ed8047814d2e76ce57b4437769a8d` | 38422 | middle_h6_finished_view_r14.png | `a5ba36546df9f1c64e82333328a6a6ff` | 3770835 |
| middle_h7 | round13_patch_middle_h7.json | `3f1e1aaeb8fe9045c314efb081478c44` | 13777 | middle_h7_finished_view_r13.png | `8fcfe7b02a00be8ef89f4d4b3580509d` | 2626572 |
| middle_h8 | round14_patch_middle_h8.json | `8082d1068d34abfb8946b3d408bb75da` | 28846 | middle_h8_finished_view_r14.png | `2aa7adae50140632a95e085972dd165a` | 2010502 |
| middle_h9 | round13_candidate_middle_h9.json | `686737f2805611a190e9c5adeaebd454` | 19465 | middle_h9_finished_view_r13.png | `849952a9d805eecf26af3b3aad525cd8` | 2312159 |
| west_h1 | round13_patch_west_h1.json | `5811cdd34374ee1d37a0ba09b9a77431` | 28011 | west_h1_finished_view_r13.png | `5920b39c2b0d14896956d08ddda96a66` | 3829120 |
| west_h2 | round14_patch_west_h2.json | `bc15b4458ee39490dc0520c0f0079cd2` | 19974 | west_h2_finished_view_r14.png | `1709e69dcd7a481e5f2438b2f69bcfd3` | 1498220 |
| west_h3 | round14_patch_west_h3.json | `47b5de9f1b932dec20b385fc69229351` | 28176 | west_h3_finished_view_r14.png | `33624eec4b06309e9e68641b8ecf4872` | 4553359 |
| west_h4 | round13_patch_west_h4.json | `6c157ec5b70e65b4770d3cae9b927d77` | 45609 | west_h4_finished_view_r13.png | `1d7838c0264eaabc2b7c410f89969111` | 3924328 |
| west_h5 | round13_patch_west_h5.json | `7314112205381c275a1682420c729389` | 42061 | west_h5_finished_view_r13.png | `2f2bb5d7de4eb97cb1cd8df29f8bd069` | 1619634 |
| west_h6 | round13_patch_west_h6.json | `93eee836e02ac675ff9efe6d38bef40c` | 14701 | west_h6_finished_view_r13.png | `c2882c71fa10d1fae64e4bb0ff21d284` | 1441759 |
| west_h7 | round13_patch_west_h7.json | `6864aa9b1c8f67c765ad95f3720cfc52` | 15315 | west_h7_finished_view_r13.png | `665ebdee7a6052e6505339849033e27b` | 2315405 |
| west_h8 | round13_patch_west_h8.json | `a1cc24cef58cbdc1d5b0d9a63b40d98e` | 16970 | west_h8_finished_view_r13.png | `1fecc1b640e9a063a9726053946ab419` | 4810815 |
| west_h9 | round13_patch_west_h9.json | `29c5633ebd50ecc4fbd72208b862ba5b` | 15343 | west_h9_finished_view_r13.png | `4b1393294c69a0832b45afec6984cee8` | 2984451 |

## 新旧比較図（Round 14、9枚）

| ファイル | md5 | サイズ |
|---|---|---|
| east_h2_ob_compare_r14.png | `999a02d4ce9126ec329008615cdb1e00` | 855760 |
| east_h3_ob_compare_r14.png | `0484a989f017725634be60f955261002` | 1093913 |
| east_h8_ob_compare_r14.png | `83d8e7d89e3eb13ba7b1665227beedbf` | 877934 |
| east_h6_ob_compare_r14.png | `8024634ac88031a2fd2e78a41bb5a628` | 1259930 |
| middle_h3_ob_compare_r14.png | `1942411f16b1322ead5ffd1a90506081` | 1581546 |
| middle_h6_ob_compare_r14.png | `bffc994973fb5caacc4951a6471bec5d` | 3764857 |
| middle_h8_ob_compare_r14.png | `7567e170bd8e8df33fbc0ece0ce9830c` | 2029499 |
| west_h2_ob_compare_r14.png | `106dec8c6e26ea1db233f2862dae7092` | 961179 |
| west_h3_ob_compare_r14.png | `c0687b0ade466f86f5e7795485c561e9` | 4671547 |

## 備考

- 東H5 の現行パッチは R9 フォローアップ（`round9_followup_patch_east_h5.json`）、完成図は R9f 版。
- 中H9 の現行パッチは R13 候補版（`round13_candidate_middle_h9.json`）。HELDホールのため候補のまま。
- 作業フォルダ：`~/workspace/smartcaddie-imperial/`。OB v8 構築・検証スクリプト：
  `work_phase2/round14_ob_build_v8.py`／`work_phase2/round14_ob_verify_v8.py`（検証2回実行、stdout バイト同一、ALL_OK）。
- 実行ログ：`~/workspace/goals/smartcaddie-pro/hidden_files/imperial-onboarding-2026-12-10.md` §46。
- 設計書 v2.57（教訓1111〜1120）公開済み。Round 14 の教訓追加案は §46 および各班報告書を参照（設計書への反映は別途）。
