# ザ・インペリアルカントリークラブ — 現状メモ（Round 15 時点）

- 最終更新：2026-12-12 JST（Round 15：ユーザー確認フォローアップ）
- 採用：**23/27**（東 8/9・中 8/9・西 7/9）。変更なし（R13 から採用数は変わらない）。
- コース全体：**NOT YET USABLE**（登録は全27ホール検証完了後のみ。アプリへの登録は含まない）。
- ライブ書き込み：0件。全パッチは `CANDIDATE_ONLY_DO_NOT_WRITE_LIVE`（ステージングのみ）。
- OB正規化：**v9**（`ob_normalized_v9.json`、31本・2280点、OBあり 21ホール・空 6ホール）。v8 は 31本・2,234点。
  - v9 md5 `6d943e844e4158beb6cdd867a50397c4`、181416 バイト。基底 v8 md5 `ff1eb6daad05e74b591acd03ff7144fe`（変更なし）。
- HELD 4ホール：中H9（White 未検出）・西H7（White 未検出・OB全面HELD）・西H2（White／Red／Black 未検出）・東H4（Red 未検出）。

## Round 15 の変更（3ホール。ユーザー決定 2026-12-12 08:08 JST）

- 西H3：OB 86点・503.0m → **132点・701.9m**（ペン東側の脚を追加。R14線＋18.0m接続橋＋平滑化した脚46点・180.9m、1本の開いた線）。
  - 東への短い分岐（約37m）は意味不明・林縁なしのため描かず、`west_h3_pen_east_branch` としてHELDに残した。
  - 林縁が検証できない2区間（約10m＋約5m）はユーザーの連続したペン線で橋渡しして描き、座標と距離をパッチと報告書に明記。
- 東H2：遠縁（ループ北縁・西縁）の帰属を東H2のOBとして確定。形状変更なし（OB 64点・412.2m）。
- 東H3：遠縁（ループ南縁・西縁・東縁）の帰属を東H3のOBとして確定。形状変更なし（OB 82点・554.3m）。
- 3ホールとも 4ゲート ALL PASS。全ティー ±18y 以内。ルート・ティー・ピンは変更なし。
- R14 の未解決2件（西H3ペン東側の脚、東H2・H3遠縁の帰属）は両方とも解決済み。

## 未解決・HELD（抜粋。詳細は各パッチの `held` を参照）

- 西H3 ペン東側の分岐（`west_h3_pen_east_branch`、約37m）：意味不明・林縁なし・1本の線に組込不可。ユーザー確認が必要。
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
| east_h2 | round15_patch_east_h2.json | `11099f09146ef1787deb4ce8c5f882ed` | 27141 | east_h2_finished_view_r14.png | `7fcc3ec22b1d101e9806a504eebf3ab4` | 1284192 |
| east_h3 | round15_patch_east_h3.json | `752858c55dfbd774098f8bc4d511a7ae` | 28771 | east_h3_finished_view_r14.png | `58c46a4449da5ab411f65777facac71d` | 1391557 |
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
| west_h3 | round15_patch_west_h3.json | `d342f0afe5d3c6cf1c4a25b09c76c3a9` | 30893 | west_h3_finished_view_r15.png | `0cdf5eca18e94bd938d2df3c58855261` | 3882723 |
| west_h4 | round13_patch_west_h4.json | `6c157ec5b70e65b4770d3cae9b927d77` | 45609 | west_h4_finished_view_r13.png | `1d7838c0264eaabc2b7c410f89969111` | 3924328 |
| west_h5 | round13_patch_west_h5.json | `7314112205381c275a1682420c729389` | 42061 | west_h5_finished_view_r13.png | `2f2bb5d7de4eb97cb1cd8df29f8bd069` | 1619634 |
| west_h6 | round13_patch_west_h6.json | `93eee836e02ac675ff9efe6d38bef40c` | 14701 | west_h6_finished_view_r13.png | `c2882c71fa10d1fae64e4bb0ff21d284` | 1441759 |
| west_h7 | round13_patch_west_h7.json | `6864aa9b1c8f67c765ad95f3720cfc52` | 15315 | west_h7_finished_view_r13.png | `665ebdee7a6052e6505339849033e27b` | 2315405 |
| west_h8 | round13_patch_west_h8.json | `a1cc24cef58cbdc1d5b0d9a63b40d98e` | 16970 | west_h8_finished_view_r13.png | `1fecc1b640e9a063a9726053946ab419` | 4810815 |
| west_h9 | round13_patch_west_h9.json | `29c5633ebd50ecc4fbd72208b862ba5b` | 15343 | west_h9_finished_view_r13.png | `4b1393294c69a0832b45afec6984cee8` | 2984451 |

## 新旧比較図（Round 14：9枚、Round 15：1枚）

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
| west_h3_ob_compare_r15.png | `0f8b171fd25918297bf9008af1110bbd` | 4195718 |

## 備考

- 東H5 の現行パッチは R9 フォローアップ（`round9_followup_patch_east_h5.json`）、完成図は R9f 版。
- 中H9 の現行パッチは R13 候補版（`round13_candidate_middle_h9.json`）。HELDホールのため候補のまま。
- 作業フォルダ：`~/workspace/smartcaddie-imperial/`。OB v9 構築・検証スクリプト：
  `work_phase2/round15_ob_build_v9.py`／`work_phase2/round15_ob_verify_v9.py`（検証2回実行、stdout バイト同一、105 PASS・0 FAIL、ALL_OK）。
- 実行ログ：`~/workspace/goals/smartcaddie-pro/hidden_files/imperial-onboarding-2026-12-10.md` §47。
- 設計書 v2.58（教訓1121〜1136）公開済み。Round 15 の教訓追加案は §47 および各班報告書を参照（設計書 v2.61 への反映は別途）。
