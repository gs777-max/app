# VOLLEYBALL LEGENDS V2

Visual-only overhaul of V1 (v2.1.12, md5 e669112d3767f7bcfbeed16e4882e1b7).
Function, content, saves: identical to V1 (same save keys). V1 remains at ../ (unchanged). Top page: ../../sports_legends/

## Athlete models (V2 only)

All 8 roster athletes are GLB models in matches: Shoma from ../assets/shoma.glb
(unchanged, shared with V1), the other seven from ./assets/<id>.glb
(rin/rikuto/hina/ren/misaki/leo/aoi, ~1.9-2.1MB each, ~36.5-37.3k tris,
lazy-loaded per lineup, procedural buildBodyMesh fallback kept).
Built with Blender: MPFB/MakeHuman body (CC0, macro phenotype applied) +
restyled VRoid Studio base-model head (pixiv VRoid base, CC0/commercial OK,
no attribution required; raw VRM not redistributed) + hair cards per roster
hairstyle. Jersey materials (JerseyMain/Sleeve/Trim/Waist) are tinted at
runtime to the selected team uniform. Clips: Idle/Run/Jump/Spike/Receive/
Block/Celebrate (celebrate pose per roster celebration type).
Build scripts/textures: ~/workspace/vbcheck/v2char/ (build_athlete.py).

Voice: pre-generated fixed lines in voice/ (VOICEVOX:青山龍星). Dynamic lines use device natural voice.
