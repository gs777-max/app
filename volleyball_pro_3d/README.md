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

- `assets/shoma.glb` (1,981,452 bytes, md5
  `8f690d64efee0f4140afa1bc73ab969b`) — Shoma (#10, WS), first real
  character. Anime cel style per the reference image (attachment 1).
  **v3** (2026-12-11): full rebuild from a real anatomical base mesh.
  The user rejected v2 (655 KB, 11,692 tris) as 「全然だめ」 and
  asked for the structure of the two new reference images (female
  base mesh + male rigged base mesh). Tool: **MPFB 2.0.18**
  (MakeHuman for Blender), already installed — nothing new was
  installed. Male macro (gender 1.0, age 0.35, muscle 0.75,
  weight 0.5, height 0.88, asian 1.0): body 1.669 m, head 0.234 m =
  **7.13 heads**, joints measured at runtime from the `joint-*`
  vertex groups. Pipeline: MPFB create → rotate 180° Z (face +Y)
  → bake evaluated mesh → **delete the 5,778 helper verts**
  (`HelperGeometry` + `JointCubes`, keeping only the `"body"`
  vertex group — the v3 first-build defect was the helper-skirt
  fusing the legs into a skirt and hiding the shorts) → decimate
  0.6 → skin + jersey/shorts/sleeves as shells offset 0.012 along
  normals → trims/number/face/hair/aura/pads/shoes positioned from
  measured landmarks → 18-bone armature (same names as v1/v2) at
  measured joint positions → 7 clips copied from v2 → join into
  ONE mesh → region skinning → export. Anime styling on top of the
  base mesh without breaking the anatomy: fierce anime face
  (almond eyes, lash wedges, brows, nose wedge, open shouting
  mouth), layered spiky hair with red streaks, red jersey with
  purple sleeves + gold trim, white `10` front and back, black knee
  pads, red shoes, flame aura. Heroic proportions per the
  commercial-direction note (user, 2026-12-11 11:27 JST); toon
  style kept, never photoreal.
  - Source: `~/workspace/volleyball_assets/shoma.blend`, built by
    `~/workspace/volleyball_assets/build_shoma_v3.py`
    (Blender 4.5.15 LTS, headless). v2 sources kept as
    `build_shoma_v2.py` / `shoma_v2.blend`; v1 as
    `build_shoma_v1.py` / `shoma_v1.blend`.
  - 25,347 tris, one skinned mesh + 18-bone armature, 7 clips
    (`Idle`, `Run`, `Jump`, `Spike`, `Receive`, `Block`,
    `Celebrate`; the game currently auto-plays `Idle` only).
    Bounding box 0.99 × 1.79 × 0.64 m (three.js), feet at −0.005.
  - **v3.1** (same day): back number enlarged 0.30 → **0.40 m**
    tall (gold backing 0.44), narrowed ×0.8 so it stays inside the
    torso silhouette — rear-camera frames showed the 0.30 number as
    only a white mark at rally angles. Front number stays 0.30 m
    (already legible in-game).
  - Female pipeline proven (Rin NOT modelled yet — proof of
    concept only): `~/workspace/volleyball_assets/female_base.blend`
    + `female_base.glb` (573,548 bytes; female macro gender 0.0,
    age 0.30, muscle 0.35, height 0.58; same helper deletion,
    16,052 tris, 18-bone armature, one `Idle` clip, 1.666 m tall).
    Built by `~/workspace/volleyball_assets/build_female_base.py`.
  - Authoring convention (important for the other 7 athletes):
    model faces Blender **+Y**, feet at Z=0, ~1.75 m tall. The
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
    standalone (bounding box ≈ 0.99 × 1.79 × 0.64 m for Shoma v3)
    before trusting a Blender re-import: the importer adds a stray
    42-vert "Icosphere" object that is NOT in the file (the GLB
    itself holds exactly 1 mesh + 1 skin + 7 animations). MPFB
    shape keys block `modifier_apply` — bake with
    `bpy.data.meshes.new_from_object(depsgraph)` first, then delete
    non-body verts with bmesh (baking alone does NOT remove them).
    Workbench render crashes headless (missing `libEGL.so.1`) —
    use Cycles CPU for renders.
  - **v4** (2026-12-11, `build_shoma_v4.py`, source
    `~/workspace/volleyball_assets/shoma.blend`; v3 kept as
    `shoma_v3.blend` / `build_shoma_v3.py`): full anime rebuild from
    the approved 10 concept images (user: 「全部いいよ」; image 7 =
    main face reference, image 8 = main full-body/proportions
    reference). Same MPFB base, rig and clips as v3, but the face,
    hair, jersey and aura are rebuilt as drawn-anime linework seated
    IN the anatomy (v3's glued-on spheres/cones read as 「気持ち悪い」):
    curved white eye patches + large brown iris discs + thick winged
    lash + fierce angled brows, small nose line, open shouting mouth;
    layered spiky hair following the skull; red jersey + purple
    sleeves + gold trim + white `10` front (0.26 m) and back
    (0.38 m, gold outline); clear waistband separation (no more
    one-piece dress look); black knee pads, red shoes, stylised
    flame aura. 48,272 tris, one skinned mesh + 18-bone armature,
    7 clips, ~1.75 m, feet at y=0, facing Blender +Y.
    Fixes found by viewing the renders (9 rounds): digits were
    0.47× nominal size (now 0.55 front / 0.81 back); a stray purple
    bar at the hip was the shorts-panel top row flung to x=0.50 by
    `leg_r` catching the hanging fingertips (now filtered to the
    thigh); the side panel floated as a fin off the deltoid (top rows
    dropped); the fringe dived into the forehead and hid the brows
    (sweep corrected to stay proud); the brow/lash strokes were
    buried inside the head twice — first because `surf_y` only used
    the `body` group and the forehead is the `scalp` group (now
    included), then because `add_stroke`'s `flat_y=0.55` object scale
    squashed the world Y by 0.55 (now 1.0, round tubes).
  - Back-`10` legibility (honest, 2026-12-11, v4): standalone back
    render — `10` huge (0.38 m), white with gold outline,
    unmistakable; in-game front `10` clearly legible at 1280px;
    in-game rear camera (後方) — Shoma reads clearly as the red #10
    (hair, kit, flames all distinct), but in the captured rally
    frames he was side-on so the `10` itself was not square-on, and
    at serve time the serve panel covers his torso. Same
    angle/distance limit as v3 and as the procedural players' numbers.
  - Verified 2026-12-11 in Playwright Chromium (localhost):
    `shoma.glb` HTTP 200, no console errors, no failed requests,
    model upright, correctly scaled, facing the right way at
    1280px and 390px, match starts (HUD, chip 翔馬 (WS), 0-0),
    rally plays (score moved 0-1 in the rear-camera run); rear
    camera (後方) confirmed working with no errors.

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
