# LICENSES / 素材・ツール出典 — HYPERION APEX GP car_racing V3 / V4

## 自作素材（オリジナル）

- 車体GLB 10台: Blender 4.5.15 LTS（GPL、ツールとして使用。生成物は本作のオリジナル造形）。
  断面ロフト生成スクリプトと `.blend` ソースは作業フォルダに保存。
  実在メーカー名・車名・ロゴ・エンブレム・固有グリル／ライト意匠は使用していません。
  車種アーキタイプの一般的なプロポーションのみを参考に、細部意匠と表示名は独自化しています。
- キャラクター画像20点: 本作用に生成したオリジナルデザイン。実在キャラ・声優・作品の肖像／意匠は不使用。
- BGM・効果音: 本作オリジナルの Web Audio シンセ生成。外部音源は使用していません
  （旧版の外部ストリーミング取得は商用ライセンス不明のため廃止）。
- カーボン織り目テクスチャ、看板、アイコン: 本作用に生成したオリジナル。

## 日本語ボイス（VOICEVOX）

- 生成: VOICEVOX Engine 0.26.2（公式GitHub Releasesから取得しローカルで事前生成。
  エンジン自体は公開物に同梱していません）。
- 話者クレジット（必須表記）:
  - **VOICEVOX:四国めたん**（R.NOVA）
  - **VOICEVOX:九州そら**（HQ司令）
  - **VOICEVOX:白上虎太郎**（V.KAZE）
  - **VOICEVOX:玄野武宏**（A.BLITZ）
  - **VOICEVOX:麒ヶ島宗麟**（Z.APEX）
- VOICEVOX利用規約: 商用・非商用問わず利用可、クレジット表記必須（エンジン同梱の
  `terms_of_service.md` で確認）。企業への事前確認が必要な話者は使用していません。

## 環境HDR（CC0）

- Poly Haven（CC0）: `studio_small_09_1k.hdr` / `shanghai_bund_1k.hdr` /
  `moonless_golf_1k.hdr` / `kiara_1_dawn_1k.hdr`（1k版をローカル同梱）。

## ライブラリ（ローカルvendor化）

- three.js r128 + examples/js（CopyShader / LuminosityHighPassShader / EffectComposer /
  RenderPass / ShaderPass / UnrealBloomPass / RGBELoader / GLTFLoader）: MIT License
  （Copyright © 2010-2021 three.js authors）。
- JSZip 3.10.1: MIT License または GPLv3 のデュアルライセンス（本作ではMIT条件で使用）。
- Tailwind CSS（CDNランタイムスクリプトをローカル保存）: MIT License
  （Copyright © Tailwind Labs, Inc.）。ビルド済みCSSではなくランタイム生成方式のため、
  初回表示でクラス生成が走ります。オフラインでも動作します。

## フォント

- Inter / Orbitron: SIL Open Font License 1.1（Google Fontsから取得しローカル同梱）。

## 参考にした実装（コード・素材は流用せず、設計参考のみ）

- three.js 公式examples（glTF読込、Bloom、環境反射の使い方）: MIT。
- pmndrs/racing-game（MIT）: 車両／カメラ／エフェクト構成の参考として調査。
  本作へコード・モデル・音源はコピーしていません（React Three Fiber前提で本作の
  素のthree.js構成とは互換性がないため不採用）。
- Kenney Car Kit / Racing Kit、Khronos glTF Sample Assets、ambientCG:
  候補として検討。商用化前提で意匠の独自性を優先し、素材は採用していません。

## V4追加分

- Babylon.js (@babylonjs/core, @babylonjs/loaders): Apache License 2.0
- Havok Physics for Web (@babylonjs/havok): MIT License（配布パッケージ同梱LICENSE）
- V4は車体GLB・キャラ画像・VOICEVOXボイス・HDRIを `v3/assets/` から相対参照で再利用（複製なし）。
  上記V3のクレジットがそのまま適用されます。詳細は `v4/LICENSES.md`。
