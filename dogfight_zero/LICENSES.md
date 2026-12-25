# 出典・ライセンス一覧 — dogfight zero 壱 V1 v1.7.2／V2 v2.1.2／V3 v3.2.0

## 外部3Dアセット

V1/V2の3Dモデルはプロシージャル生成。V3のGLBモデル（fighter/dragon/kaiju）はBlenderで自作生成したものです。V3 v3.2.0の機体外板テクスチャ（パネルライン・リベット・ウェザリング）はCanvasで自作生成したもので、外部素材ではありません。以下のCC0素材を同梱しています。

- Poly Haven「qwantani_sunset_puresky」HDRI 1k HDR（`v3/assets/hdri/`、V3の空・環境光に使用）。ライセンス：CC0 1.0。出典：https://polyhaven.com/a/qwantani_sunset_puresky （公式API経由で取得、md5 fe79b1b213166a70871eaddf7fce8c4e 照合済み）
- Three.js 0.187.0（`v3/vendor/three/`、MIT License、LICENSE同梱）。出典：npm公式パッケージ three@0.187.0（https://www.npmjs.com/package/three ）

- Poly Haven「metal_plate」PBRテクスチャ（Diffuse／Normal GL／Roughness、1k版を512pxへ縮小・再圧縮して `textures/` に同梱、格納庫床に使用）。ライセンス：CC0 1.0（パブリックドメイン）。出典：https://polyhaven.com/a/metal_plate （API経由で取得、元ファイルmd5照合済み）
- 環境マップはプロシージャル生成した空グラデーション画像を PMREM で変換したもので、外部HDRIではありません。

## BGM音源（同梱 `bgm/*.mp3`）

Music: Kevin MacLeod (incompetech.com) — Airship Serenity / Almost in F / Midsummer Sky / Meditation Impromptu 01 / Floating Cities / Enchanted Journey / Heroic Age / Volatile Reaction / Five Armies / Exotic Battle / Clash Defiant, licensed under CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）。

- 出典：Internet Archive「Kevin MacLeod 2019-04 Discography」（https://archive.org/details/KevinMacLeod_2019-04_Discography ）経由で取得
- 同梱にあたり、各曲を切り出し編集（最大約3分）・音量正規化・再エンコードしています。CC BY 4.0 の条件（出典表記）に基づき、ゲーム内設定画面・本ファイル・READMEにクレジットを明記しています

## ライブラリ（CDN読み込み）

| 名称 | 用途 | ライセンス | 出典 |
|---|---|---|---|
| Three.js r128 | WebGL 3D描画 | MIT License | https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js （公式: https://threejs.org/ ） |
| Google Fonts（Noto Sans JP／Orbitron） | フォント | SIL Open Font License 1.1 | https://fonts.googleapis.com/ |

Three.js は MIT ライセンスのため商用利用・再配布が可能です。本プロジェクトではCDNから読み込むのみで、ライブラリ本体は同梱していません。

## 参考技術（コードの複製なし・手法の参考）

- 断面ロフトによる胴体生成、Extrude＋ベベルによる翼面生成（Three.js標準ジオメトリの応用）
- Gerstner波による海面変位と解析法線、フレネル反射（一般的な水面シェーダー手法）
- Rayleigh／Mie散乱を近似したスカイシェーダー（一般的な大気散乱近似）
- PMREM（Prefiltered Mipmap Radiance Environment Map）によるIBL（Three.js標準機能）
- アフターバーナーのショックダイヤモンド表現（一般的な排気炎シェーダー手法）

特定のOSSリポジトリのコードを複製・同梱した箇所はありません。

## 名称について

機体名・勢力名はゲーム内の呼称であり、実在の団体・製品との提携を示すものではありません。旧題名に含まれていた商標的表現は新題名「dogfight zero 壱」へ置換済みです（セーブ互換のため内部の保存キーのみ旧文字列を維持していますが、画面には表示されません）。
