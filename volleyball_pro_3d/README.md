# volleyball_pro_3d — VOLLEYBALL LEGENDS: ROAD TO OLYMPIC

Single-file game (`index.html`, no build step). Based on
`VOLLEYBALL LEGENDS: ROAD TO OLYMPIC — COMMERCIAL MASTER EDITION` (v3),
plus the v4.1 add-on layer:

- Hybrid asset loader: per-athlete `.glb` (Blender / VRoid) + per-stage
  `.hdr` arena lighting (Poly Haven), both optional with silent fallback
  to the built-in procedural models and RoomEnvironment.
- PeerJS online VS (free P2P, no server): host creates a `VB-####` room,
  guest joins by code; host-authoritative ~30 Hz state broadcast.
- Inline PWA (generated icon + Blob manifest, standalone display).
  No service worker is registered on purpose: a single-file GitHub Pages
  page has no safe SW file/scope, and a broken registration is worse
  than none.
- 6v6 PRO RULES mode (front/back row, clockwise rotation on side-out,
  libero auto-swap, back-row attack-line restriction). Default is 3v3.
- Daily challenge (seeded by local `YYYY-MM-DD`) + titles/uniform
  collection. Progress lives in the existing save object under
  `saveData.daily` / `saveData.unlockedUniforms`; old saves keep working.

## External assets (optional — `assets/` is empty by design)

`assets/shoma.glb` already exists (built 2026-12-11, see below).
Drop files here; no code change is needed. Paths are declared in
`ASSET_MANIFEST` near the top of the module script in `index.html`.

```
assets/
  shoma.glb rin.glb rikuto.glb hina.glb ren.glb misaki.glb leo.glb aoi.glb
  hdri/
    olympic_arena.hdr        # stage 7 (Olympic final) only; other stages use ''
```

## Built assets

- `assets/shoma.glb` (421 KB, md5 `75021634ebaaa8e4ae0955c30df7724e`) —
  Shoma (#10, WS), first real character. Anime cel style per the
  reference image (attachment 1): bold outlines via toon materials,
  spiky black hair with red streaks, red jersey with gold trim and
  white `10` front/back, purple sleeves, black knee pads, red shoes,
  subtle emissive flame-aura tongues behind the shoulders.
  Heroic proportions (broad chest/shoulders, thick limbs) per the
  commercial-direction note (user, 2026-12-11 11:27 JST): a striking,
  confident silhouette that reads from far away; toon style kept,
  never photoreal.
  - Source: `~/workspace/volleyball_assets/shoma.blend`, built by
    `~/workspace/volleyball_assets/build_shoma.py`
    (Blender 4.5.15 LTS, headless).
  - 7,070 tris, one skinned mesh + 18-bone armature, 7 clips
    (`Idle`, `Run`, `Jump`, `Spike`, `Receive`, `Block`, `Celebrate`;
    the game currently auto-plays `Idle` only).
  - Authoring convention (important for the other 7 athletes):
    model faces Blender **+Y**, feet at Z=0, ~1.75 m tall. The
    game loader half-turns the clone (`clone.rotation.y = Math.PI`
    in `attachExternalModel`) because Blender +Y exports to glTF −Z
    while the procedural mesh faces +Z.
  - Build lessons: bone-parented meshes export with wrong relative
    transforms in glTF (model measured 2.10 × 1.93 × 3.24 m in
    three.js). Fix: join all parts into ONE mesh and skin it with
    manual nearest-bone vertex groups. Always verify a new `.glb`
    standalone in three.js (bounding box ≈ 0.83 × 1.85 × 0.52 m
    for Shoma) before trusting a Blender re-import, which misplaces
    bone-parented children.
  - Verified 2026-12-11 in Playwright Chromium (localhost):
    `shoma.glb` HTTP 200, no console errors, model upright,
    correctly scaled, facing the right way at 1280px and 390px;
    renaming the file away falls back to the procedural model.

- `.glb`: a rigged character with clips named `Idle`, `Run`, `Jump`,
  `Spike`, `Receive`, `Block`, `Celebrate` (Idle is used; others are
  reserved). If a file is missing or fails to load, that athlete keeps
  the procedural model — the game never stops on a missing asset.
- `.hdr`: an equirectangular arena HDRI, loaded with RGBELoader +
  PMREMGenerator per stage. Set a stage's entry to `''` to keep the
  built-in RoomEnvironment lighting.

## Notes

- Save key is unchanged: `vb_legends_commercial_master_v3`.
- Online play needs network access to the PeerJS cloud broker
  (`0.peerjs.com`); offline, the ONLINE VS button reports that PeerJS
  could not be loaded and career mode plays exactly as before.
