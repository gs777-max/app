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

- `assets/shoma.glb` (655 KB, md5 `081280b71ff0764611574a008d750e04`) —
  Shoma (#10, WS), first real character. Anime cel style per the
  reference image (attachment 1). **v2** (2026-12-11): full rework —
  the user rejected v1 (421 KB) as looking nothing like the reference.
  v2 closes the gaps: true ~7-head anime proportions (head Ø0.21–
  0.24 m, chin 1.60 / crown 1.84, legs ~54% of height), detailed
  flush anime face (almond eyes with lash wedges + fierce brows,
  nose wedge, open shouting mouth with teeth), layered spiky hair
  (23 spikes, back mane to the neck, red streaks), jersey with
  purple side panels + gold piping, V-neck gold trim, big white
  `10` with gold outline (front + back), muscular limbs with
  fingers, bigger wrap-around knee pads, larger flame aura
  (orange core + purple outer tongues). Heroic proportions per the
  commercial-direction note (user, 2026-12-11 11:27 JST); toon
  style kept, never photoreal.
  - Source: `~/workspace/volleyball_assets/shoma.blend`, built by
    `~/workspace/volleyball_assets/build_shoma.py`
    (Blender 4.5.15 LTS, headless). Gap list:
    `~/workspace/volleyball_assets/shoma_v2_gap_list.md`;
    v1 sources kept as `build_shoma_v1.py` / `shoma_v1.blend`.
  - 11,692 tris, one skinned mesh + 18-bone armature (same bone
    names as v1), 7 clips (`Idle`, `Run`, `Jump`, `Spike`,
    `Receive`, `Block`, `Celebrate`; the game currently auto-plays
    `Idle` only). Spike/Jump reworked to a dynamic jumping-spike
    (windup twist → slam, legs split mid-air).
  - Authoring convention (important for the other 7 athletes):
    model faces Blender **+Y**, feet at Z=0, ~1.85 m tall. The
    game loader half-turns the clone (`clone.rotation.y = Math.PI`
    in `attachExternalModel`) because Blender +Y exports to glTF −Z
    while the procedural mesh faces +Z.
  - Build lessons: bone-parented meshes export with wrong relative
    transforms in glTF. Fix: join all parts into ONE mesh and skin
    it with manual vertex groups. Pure nearest-bone skinning shears
    the jersey in dynamic poses (v2 Spike render): use region rules
    — whole torso (jersey, number, panels, waist band) on `chest`,
    shorts/hips on `pelvis`, head/face/hair on `head`, aura on
    `chest`, limbs by nearest bone. Always verify a new `.glb`
    standalone (bounding box ≈ 0.87 × 1.93 × 0.58 m for Shoma v2)
    before trusting a Blender re-import: the importer adds a stray
    42-vert "Icosphere" object that is NOT in the file (the GLB
    itself holds exactly 1 mesh + 1 skin + 7 animations).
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
