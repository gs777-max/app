# ザ・インペリアルカントリークラブ — 現状メモ（Round 17 時点）

- 最終更新：2026-12-12 JST（Round 17：西H7 OB線をユーザーのペン指示で新規作成）
- 採用：**25/27**（東 9/9・中 9/9・西 7/9）。R15 の 23/27 から +2（中H9・東H4）。
- コース全体：**NOT YET USABLE**。ただしユーザー決定（2026-12-12 11:27 JST）で25ホール分を先にアプリへ登録済み（ライブKV `imperial_cc`）。西H7はBlackティーのみ・西H2はBlueティーのみ（未検出ティーは捏造なし）。西の2ホールは継続対応。
- ライブ書き込み：登録POST 1件（2026-12-12、GET-diff一致）＋R17西H7 OB反映POST 1件（同日、GET-diffはサーバー時刻のみ差）。パッチ自体は `CANDIDATE_ONLY_DO_NOT_WRITE_LIVE`。
- OB正規化：**v10**（`ob_normalized_v10.json`、32本・2317点、OBあり 22ホール・空 5ホール）。R17で西H7 OBを1本追加。
  - v10 md5 `2442d8afa989203c5b418cd6e4c75b0d`、184094 バイト。基底 v9 md5 `6d943e844e4158beb6cdd867a50397c4`（変更なし）。
- HELD 2ホール：西H7（Blue／White／Red 未検出。OBはR17で解決）・西H2（Black／White／Red 未検出）。

## Round 17 の変更（西H7 OB新規作成。ユーザー指示 2026-12-12 11:37 JST「添付のように引け」）

- 西H7（Par 3）：ユーザーのペン線（BlackティーK付近から北へ西側林帯に沿ってホール中盤まで）を範囲・方向の指示として、衛星の林内側縁に沿ってOB線を新規作成。1本・37点・119.6m。4ゲート ALL PASS（ペンとの距離 中央値1.51m・最大5.45m、交差0、ルート〜OB最短6.0m）。北端は密林角からペン北端へ4.4m橋渡し（座標・根拠はパッチに記録）。ペン範囲外（以北の散在木区間）には引いていない。
  - 旧GIF再登録線（71点）は不採用（密林東側の開けたラフを走る）。R13パッチ `ob_held` に保存済み・復元可能。
  - 採用数は25/27のまま（西H7はBlue／White／Red未検出でHELD継続。解決したのはOBのみ）。候補パッド（blob B）のBlue採用はユーザー決定「左対応」（2026-12-12 11:38 JST）で不採用。
  - アプリ反映済み：ライブKVの西H7 3件（トップh16・東→西h16・西→中h7）の `boundaries.ob` を新線に置換、GET-diff一致。
- 東H4形状判定基準：ユーザー決定「今の基準でよい」（2026-12-12 11:42 JST）で現行維持。東H4は現行基準では形状ゲート不合格（89.3°）だが、採用25/27のまま「形状だけ例外」として記録（同日11:44 JST決定）。教訓1161は未追認のまま一般化しない。

## Round 16 の変更（2ホール解決。ユーザー至急指示 2026-12-12 10:03・10:06 JST）

- 中H9（Par 5）：White 494.9y（公式488、+6.9）・Black 624.7y（公式618、+6.7）を新規採用し、全4ティーが揃った。Blue 562.2/566、Red 441.7/437。4ゲート ALL PASS、交差全0。
  - 解けた鍵：GSI airphoto（簡易空中写真 z18、第3ヴィンテージ）で南東端のBlack候補とEパッドが分離（Esriでは合体成分）＋PGM図ティー矩形6個と衛星パッド6個の順序対応＋PGMドット色校正（赤＝Red、青＝Blue、黄＝Black）。
  - PGM描画の無名追加グラウンド2個（521.0y／601.2y）は公式ヤーデージがないためHELD（Goldと断定しない）。Gold HELD継続。
  - Black点は境界断片96713043の外側4.26m（パッドが断片先端をまたぐ。断片はOSMフェアウェイポリゴンのため棄却理由にせず記録）。
  - OBはR7候補159点のまま（候補計上。ホール採用とOB採用は別）。
- 東H4（Par 3）：Red 113.7y（公式120、−6.3）を新規採用。Esri淡色マスクが直径約11–13mの円形パッド（99.2m²）を検出。Blue 182.8/173、White 151.3/155。4ゲート ALL PASS、交差全0。
  - RedパッドはEsri 2025でのみ明瞭（Bing不鮮明、GSI/airphoto不可視）。建設時期は未決。採用根拠はEsriパッド＋PGM赤ドット＋GORA小円形前方パッド＋ヤーデージ一致＋ティー線上位置の組合せ。
  - Black HELD継続：東側パッドは実在し199.7y（公式215、−15.3、±18y内）だが、大きさがPGM R4（大・無ドット）に合いR5（小・黄ドット＝Black）に合わず、身元未検証のため不採用。
  - OB東端HELD継続（林がカート道で断片化、延長は教訓1076に反する）。OBはR12線16点のまま。
  - 形状ゲート：最大転向89.3°は第1頂点のティーグラウンド起点キンク（除くと33.5°）。両値を記録し判定基準を明示した（親・ユーザーの追認が望ましい）。ルートはR13から不変。
- 西H7（Par 3）：新規採用0。Black（中確信）187.0y（−8.0、PASS）維持。Blue／White／Red HELD。blob B（GSIのみ、示唆Blueから6.6m、A→B間隔18.4y≒公式19y）は最有力Blue候補だが、マーカー点証拠が教訓1089基準に届かない。
  - OB全面HELD継続：35駅×4ヴィンテージで33駅中1駅のみ10m以内一致（広がり18–54m）。GIF線71点・61.2mは林内側縁上ではない。南半分の部分線はR13基準の変更になるため描かず、ユーザー判断事項。
- 西H2（Par 3）：新規採用0。Blue 142.9y（+1.9、PASS）維持。Black／White／Red HELD。4ヴィンテージともWhite／Red示唆点にパッド縁なし。PGM 4マーカー／GORA 3パッドの割当て不可。OB 28点・162.5m、交差なし。
- 新しいサイト・手法：GSI airphoto（第3ヴィンテージ、82タイル全て実画像）が決定的。Esri Waybackは当該地点で現行Esriとバイト同一（別ヴィンテージにならない、陰性確定）。Canny／Hough・テンプレートマッチング・HSV k-means・マルチヴィンテージ差分・Watershedは判別力なし。Shot Naviは閲覧可能に復旧（2026-12-12確認）。
- 過去記録の訂正：R13「PGM Blue→Black間隔+7.3y矛盾」は精密再測定で再現せず（探索帯が西H7最上段赤パッドを外していた）。R14「西H2・H3はBing z19範囲外」は既存ボックスの話で、Bingは両ホールを覆う。西H2 OB長は162.5m（R14パッチ注記160.0mは陳腐化）。境界断片包含は棄却基準として無効（採用済みティーが断片外2.5〜43.6mに実在）。

## 未解決・HELD（抜粋。詳細は各パッチの `held` を参照）

- 西H7 Blue／White／Red ティー：未検出のまま。blob B のBlue採用はユーザー決定で不採用（2026-12-12）。
- 東H4 Black（東側パッドの帰属）・OB東端・Redパッド建設時期：未確定。
- 中H9 無名グラウンド2個（521.0y／601.2y）とGold：HELD。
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
| east_h4 | round16_patch_east_h4.json | `93612683ef73e6ef9e623187e0856966` | 13610 | east_h4_finished_view_r16.png | `a931384f2770f101af25df7462b5d1ee` | 1610413 |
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
| middle_h9 | round16_patch_middle_h9.json | `4240c2021bcd7c8a74fecf178a0f89cb` | 40365 | middle_h9_finished_view_r16.png | `8f27af6fcd842f0ecb0e1fdc95bd8394` | 2460737 |
| west_h1 | round13_patch_west_h1.json | `5811cdd34374ee1d37a0ba09b9a77431` | 28011 | west_h1_finished_view_r13.png | `5920b39c2b0d14896956d08ddda96a66` | 3829120 |
| west_h2 | round14_patch_west_h2.json | `bc15b4458ee39490dc0520c0f0079cd2` | 19974 | west_h2_finished_view_r14.png | `1709e69dcd7a481e5f2438b2f69bcfd3` | 1498220 |
| west_h3 | round15_patch_west_h3.json | `d342f0afe5d3c6cf1c4a25b09c76c3a9` | 30893 | west_h3_finished_view_r15.png | `0cdf5eca18e94bd938d2df3c58855261` | 3882723 |
| west_h4 | round13_patch_west_h4.json | `6c157ec5b70e65b4770d3cae9b927d77` | 45609 | west_h4_finished_view_r13.png | `1d7838c0264eaabc2b7c410f89969111` | 3924328 |
| west_h5 | round13_patch_west_h5.json | `7314112205381c275a1682420c729389` | 42061 | west_h5_finished_view_r13.png | `2f2bb5d7de4eb97cb1cd8df29f8bd069` | 1619634 |
| west_h6 | round13_patch_west_h6.json | `93eee836e02ac675ff9efe6d38bef40c` | 14701 | west_h6_finished_view_r13.png | `c2882c71fa10d1fae64e4bb0ff21d284` | 1441759 |
| west_h7 | round17_patch_west_h7.json | `5f1826493726ad38386f1bce5bc3f389` | 13333 | west_h7_finished_view_r17.png | `f185a0b1f6af077cca02a1d545cbcc06` | 2336870 |
| west_h8 | round13_patch_west_h8.json | `a1cc24cef58cbdc1d5b0d9a63b40d98e` | 16970 | west_h8_finished_view_r13.png | `1fecc1b640e9a063a9726053946ab419` | 4810815 |
| west_h9 | round13_patch_west_h9.json | `29c5633ebd50ecc4fbd72208b862ba5b` | 15343 | west_h9_finished_view_r13.png | `4b1393294c69a0832b45afec6984cee8` | 2984451 |

## 新旧比較図（Round 14：9枚、Round 15：1枚、Round 16：2枚）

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
| middle_h9_ob_compare_r16.png | `5859c09169b1a339bd2627bbcd030bd1` | 2827278 |
| east_h4_ob_compare_r16.png | `16595c1ac8e4cb70bad893d94ae27cca` | 1801726 |
| west_h7_ob_compare_r17.png | `c2b3d4380e29b75ada818614d3584da5` | 2341180 |

## 備考

- 東H5 の現行パッチは R9 フォローアップ（`round9_followup_patch_east_h5.json`）、完成図は R9f 版。
- 中H9・東H4 の現行パッチと完成図は R16 版。西H7 は R17 版（OB解決、ティーはHELD継続）。西H2 は HELD のため現行パッチは R14 版のまま。
- 作業フォルダ：`~/workspace/smartcaddie-imperial/`。OB v9 構築・検証スクリプト：
  `work_phase2/round15_ob_build_v9.py`／`work_phase2/round15_ob_verify_v9.py`（検証2回実行、stdout バイト同一、159 PASS・0 FAIL、ALL_OK）。
- 実行ログ：`~/workspace/goals/smartcaddie-pro/hidden_files/imperial-onboarding-2026-12-10.md` §49。
- 設計書 v2.62（教訓1156〜1161）公開済み。
