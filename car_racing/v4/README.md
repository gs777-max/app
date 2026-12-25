# HYPERION APEX GP V4 (Build 6.0.0)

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
