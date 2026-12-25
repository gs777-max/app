# HYPERION APEX GP V4 (Build 6.1.0)

TypeScript + Babylon.js (WebGPU優先/WebGL2フォールバック) + Havok物理。
車体GLB・キャラ画像・VOICEVOXボイス・HDRIは `../v3/assets/` を相対参照で再利用（複製なし）。

## ビルド再現手順
```
cd ~/workspace/car_racing/work/v4
npm install
npm run typecheck
npm run build   # -> ~/workspace/car_racing/release/car_racing/v4/
```
成果物: index.html / main.js / HavokPhysics.wasm / README.md / LICENSES.md

## Cloudflare移行
release/car_racing/ 全体をそのまま Cloudflare Pages へデプロイ可能（相対参照）。
V4単体の場合は v4/ と並べて v3/assets/ を同階層に配置する。コード変更不要。

## Build 6.1.0 追加
- 完全無双/不完全無双スロット（通常と分離、開始時未クリア）、全10台グリッド選択
- 画面ボタン全操作（加速/ブレーキ/左右/ドリフト/ブースト/アイテム/ポーズ、PCマウス/スマホタッチ共通、キー/パッド維持）
- 仮装備プレビュー（全8機能Δ）、ガチャ170種（パーツ160+サポート10、個別確率・天井・無料通貨のみ）
- 画質プリセット（既定=高画質、軽量/標準/自動は任意選択のみ）、FPS/フレーム時間表示、コース装飾改善、インスタンシング等の無駄削減
