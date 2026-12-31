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

## Release history

- **v2.1.7** (2026-12-19): BGMミックス実装（ユーザー決定「全部ミックスで流して」）。
  3曲順送りループ＋3秒クロスフェード、静かめ音量0.16、既存BGMトグル
  （タイトル／試合中）連動、初回はユーザー操作後に開始。合成BGMは停止し
  SEは不変。音源は `bgm/` に96kbps mp3で同梱（外部URL依存なし）:
  "Carefree" Kevin MacLeod (CC BY 4.0, https://archive.org/details/KevinMacLeod_2019-04_Discography) /
  "Be Chillin" Alexander Nakarada (CC0, https://archive.org/details/abook-music-freepd-cc0) /
  "It's Going To Be A Good Day" Purrple Cat (CC BY 4.0, https://archive.org/details/purrplecat-now-or-never)。
  CC BYクレジットはゲーム内左下にも表示。ゲーム機能・判定・セーブ不変
  （BGM ON/OFFのみlocalStorage追加キー）。
- **v2.1.6** (2026-12-19): daily improvement, 3-game shared core — PWA /
  favicon parity. The generated icon is now also registered as the
  browser-tab favicon (`rel="icon"`, same 512px canvas icon as the
  manifest / apple-touch-icon); badminton gained the whole
  manifest + icon generation it was missing, tennis got the same
  favicon line. No gameplay / operation / physics / scoring / save
  change; IDs unchanged (406), save keys unchanged, no new saved
  fields. Verified `node --check` plus Playwright 390x844 / 1280x800:
  title -> hub -> match, court taps, favicon + manifest +
  apple-touch-icon present, shoma.glb HTTP 200, zero page errors, no
  horizontal overflow. `index.html` md5
  `7dee890e001b7a2d286ac57855564eb2` (base v2.1.5 md5
  `b981b89091c2f2cc27f153db494987bf`).
- **v2.1.5** (2026-12-18): visual-only arena overhaul (gold x navy),
  no gameplay / operation / physics / scoring / save change. Procedural
  PMREM arena environment (overhead light banks, gold LED fascia, navy
  ribbon, crimson/sky side glow, warm wood bounce; no external HDRI,
  RoomEnvironment only as failure fallback), stronger dual-fresnel rim
  light + gold back-rim directional, softer contact shadows. Court:
  layered wood-grain streaks/knots, line under-glow, bump map, glossier
  PBR floor (roughness 0.17, envMapIntensity 0.98). Net: finer knotted
  mesh with shaded gold-pinstripe tape. Characters: jersey fabric weave,
  larger shadowed front/back numbers, skin/hair/shoe sheen; Shoma GLB
  material sheen + back-number emissive only (geometry/animation
  untouched). Arena: denser/richer instanced crowd, gold/sky tier trim,
  LED/jumbotron toneMapped punch, dome light-bank glows + gold horizon,
  gold dust motes, ceiling light rings, floor light-pool streaks,
  stronger spot cones, additive ball trail, clearcoat bump ball,
  broadcast vignette + film grain + cut-in sheen. Audio fix (same
  version): dedicated SFX bus (gain 1.15 + compressor), gesture
  unlock/resume on any pointer/touch/key/click, silent-buffer iOS
  unlock, every SE entry auto-resumes instead of dropping while
  suspended, clearer hit/chime levels — hit/serve/score/special SE
  audible; verified AudioContext running with SE node creation. All effects follow
  perfMode (light hides vignette/grain/dust/rings/cones; AUTO/high keep
  them). IDs additions only (static unique IDs 405 -> 406,
  `v215-vignette`), save keys unchanged, no new saved fields,
  `assets/shoma.glb` and `old/` rollback untouched. Verified
  `node --check` plus Playwright: 390x844 title -> hub -> match,
  1/2/3 court taps (charge text + tier marker), score 0-1 progression,
  shoma.glb HTTP 200, zero page errors, no horizontal overflow,
  AudioContext running (SE playCount 34, 460 audio nodes created);
  1280x800 title -> hub -> match, 1/2/3 taps, AudioContext running,
  screenshot (score progression not observed within the SwiftShader
  window at 1280). Before/after screenshots:
  `vbcheck/shots/visual1218-volleyball-before-390.png`,
  `visual1218-volleyball-after-390.png`, `-after-1280.png`.
  `index.html` md5 `b981b89091c2f2cc27f153db494987bf`
  (19,209 lines, 1,218,247 bytes; base v2.1.4 md5
  `cbbc5f2e330d2a9f80e80535bbbb40ea`).

- **v2.1.4** (2026-12-18): 3-game shared-core simultaneous fix
  (volleyball / badminton / tennis) — realtime save, 5 slots, all
  modes. Volleyball already had 5 slots (`MAX_SAVE_SLOTS = 5`, title
  strip + slot manager); audit found the live-session cache was global,
  so switching slots (or starting a new game in another slot) could
  leak the previous slot's resume modes into the newly active slot,
  and story-modal progress and open-world cinema line position were
  not captured at all. Fix: live-session store is now cached per slot
  (flush on switch, reset on load/new-game, adopt on save-to-slot;
  empty active slot at boot starts fresh instead of inheriting the
  master save), a new additive `story` mode under
  `saveData.v140.liveSessionV203.modes` saves episode/line/choice-buff
  and resumes into the story (then into the match), OW snapshots carry
  `owCinema` (tag/line/lines) and resume the cinema at the saved line
  (boss-intro completion re-enters the boss match, party-chat
  completion re-grants its bond reward), and the slot manager shows
  each slot's live-resume summaries. Career / cheat Lv.99 / OW RPG /
  tutorial / secret-god coverage was already present and is unchanged;
  cheat/god still write only the additive live-session field, never
  normal career fields. Existing IDs additions only (static unique
  IDs 405 -> 405), four save keys unchanged, no new localStorage
  keys, defaults unchanged (display count 5, random 4th, VAR ON,
  auto-resume OFF), `old/index.html` rollback untouched. Verified
  `node --check` plus Playwright 390x844 + 1280x800: seeded legacy
  3-slot save migrates with slots 1/3 preserved and 4/5 empty, 5-slot
  UI both sizes, story advance -> reload -> resume at line 2/4 ->
  match, court-tap marker both sizes, pause bulk ON/OFF, slot 1 and
  slot 5 saved with different states and each resumed after reload /
  slot switch without leaking, OW enter -> cinema line 2/5 -> reload
  -> resume explore+cinema 2/5 -> exit to title, shoma.glb HTTP 200,
  zero page errors, no horizontal overflow.
  `index.html` md5 `cbbc5f2e330d2a9f80e80535bbbb40ea`
  (19,031 lines, 1,204,916 bytes; base v2.1.3 md5
  `92cbda12d40406d6b8c364ff6c5811ab`).

- **v2.1.3** (2026-12-18): daily improvement — 390px hub stage-card
  typography only, no gameplay/save/ID change (static unique IDs
  405 -> 405, existing save keys unchanged, no new external
  URLs/tracking, no embedded assets). On phones the stage title
  wrapped with a single orphan character (…バレーボール大 / 会), the
  gold-skill chip did the same (…基本フォーム完 / 成) and the
  PLAY MATCH CTA broke across two lines. At <=480px the title,
  description and venue / gold-skill chips now use balanced wrapping
  (title fits one 312px line, description splits 216/212px, gold
  chip no longer orphans) and the CTA stays on one line. Desktop
  layout is unchanged. Verified 390x844 + 1280x800 via court-tap
  real play path (marker 22/22 both, dock tap marker, story skip,
  hub, pause bulk ON/OFF, save-quit/resume, safe-area CDP override,
  Wake Lock stub, shoma.glb HTTP 200, zero page errors, no
  horizontal overflow; score progression not observed within the
  SwiftShader window in the final run, 1-0 observed in the prior
  same-code run).
  `index.html` md5 `92cbda12d40406d6b8c364ff6c5811ab`
  (18,864 lines, 1,195,147 bytes; base v2.1.2 md5
  `a38f4c9295342932680a674c974254d0`).

- **v2.1.2** (2026-12-17): daily improvement — 390px title-header
  readability only, no gameplay/save/ID change (static unique IDs
  405 -> 405, existing save keys unchanged, no new external
  URLs/tracking, no embedded assets). On phones the title top bar
  squeezed the brand block against the four setting buttons, so
  "ROAD TO OLYMPIC" wrapped word-by-word, the version badge dropped
  below it and "3Dアリーナ中継" broke mid-word. At <=480px the header
  now wraps as two intentional rows (brand + badge, then the setting
  buttons right-aligned) with the brand lines kept on one line, and
  the RPG banner captions break only at their separators instead of
  mid-word. Desktop layout is unchanged.
  `index.html` md5 `a38f4c9295342932680a674c974254d0`
  (18,840 lines, 1,194,031 bytes; base v2.1.1 md5
  `8ca163aec7f5d47e2b90ec0863470ea9`).

- **v2.1.1** (2026-12-16): daily improvement — real-device phone play
  quality only, no gameplay/save/ID change (IDs 412 -> 412, existing
  four save keys unchanged, no new external URLs/tracking, no embedded
  assets). Adds `viewport-fit=cover` plus `env(safe-area-inset-*)`
  padding on the title screen, career hub, match HUD (scoreboard top /
  technique dock bottom), RPG explore HUD and live-save indicator, so
  notched phones no longer hide UI under the notch, rounded corners or
  home indicator; base paddings replicate the previous Tailwind /
  media-query values exactly, so devices with zero insets render
  identically to v2.1.0. Adds `overscroll-behavior: none` so
  pull-to-refresh / scroll chaining cannot interrupt a rally, and a
  guarded Screen Wake Lock that keeps the display awake only while the
  match HUD or RPG explore HUD is visible (released on title/hub;
  unsupported browsers and rejected requests are no-ops).
  Verified 390x844 + 1280x800 via court-tap real play path (marker
  22/22 both, dock tap marker, story skip, hub, pause bulk ON/OFF,
  save-quit/resume; computed paddings unchanged at zero insets --
  title 8/8/10/8 and HUD 6/6/4/6 at 390px, 20px at 1280px -- and a CDP
  safe-area override of top 47 / bottom 34 moved the 390px title
  padding to 55px / 44px; overscroll-behavior none; Wake Lock stub
  recorded 0 requests on title, 1 in match, 1 release after
  save-quit to title and a 2nd request after resume; shoma.glb HTTP
  200, zero page errors, no horizontal overflow; score progression
  not observed within the SwiftShader window, same as baseline).
  `index.html` md5 `8ca163aec7f5d47e2b90ec0863470ea9`
  (18,820 lines, 1,192,816 bytes; base v2.1.0 md5
  `fa873b127ccec59a8e79774e9d2e7bc2`).

- **v2.1.0** (2026-12-16): other-AI (NEON) return, analysed against
  v2.0.4, fixed and verified before publishing. Character/motion and
  readability polish: velocity-matched procedural run cycle, landing /
  split-step squash, braking lean, faster spike/block GLB cross-fades,
  run-clip time scaling, collar trim, ball drop tether + rim contrast,
  landing-beacon colour state, movement inertia for active/teammate/CPU
  players, split-step on opponent serve/spike, celebration camera
  framing, 390px HUD/title/RPG typography tightening, cinema emotion
  portrait glow/shake, refreshed opening/boss dialogue for selected
  chapters, route-reactive boss-match cheer, and a force-close overlay
  safety layer on RPG exit / career-hub entry. IDs 412 -> 412, existing
  four save keys unchanged (live-session stays in
  `saveData.v140.liveSessionV203`), no new external URLs/tracking, no
  embedded assets. Fixes on publish: sixV6 update referenced an
  out-of-scope `dt` (would throw when 6v6 was active); pose speed now
  follows actual court displacement so residual inertia velocity cannot
  trigger a run cycle while stopped. Verified 390x844 + 1280x800 via
  court-tap real play path (marker 22/22 both, dock tap marker, story
  skip, hub, RPG modal/explore/exit with cinema closed, legacy live-save
  migration with sentinel career data preserved, reload resume banner,
  pause bulk ON/OFF, save-quit/resume, 6v6 match start, rollback
  `old/index.html` v1.7.1, shoma.glb HTTP 200, zero page errors, no
  horizontal overflow; score progression not observed within the
  SwiftShader window, same as baseline).
  `index.html` md5 `fa873b127ccec59a8e79774e9d2e7bc2`
  (18,665 lines, 1,186,092 bytes; return as received md5
  `3f87b8f3a66aede37c9a15ea0b56f21b`, 18,658 lines, 1,185,554 bytes;
  file name said v2.0.4 but all three version spots said v2.1.0).

- **v2.0.4** (2026-12-16): daily improvement — display-quality fix only,
  no gameplay/save/ID change (static unique IDs 405 -> 405, save keys
  unchanged). Restores the v1.7.1 accessibility layer that the other-AI
  return had dropped (aria-labels on the icon-only HUD buttons, hero-name
  close button and both text inputs; `role="img"` + label on the 3D arena
  container; gold `:focus-visible` outline; `prefers-reduced-motion`
  support), and fixes title-screen card captions being ellipsis-truncated
  at 390px (<=480px they now wrap to a second line instead of cutting
  off; measured truncated elements 4 -> 0). Verified 390x844 + 1280x800
  via court-tap real play path (marker 22/22 both, score progression not
  observed within the SwiftShader window, same as v2.0.3 baseline),
  keyboard focus outline 3px solid, reduced-motion animation-duration
  1e-05s, shoma.glb HTTP 200, zero page errors, no horizontal overflow.
  `index.html` md5 `7b08f804b572965224a1bb8ad4b0b5fa`
  (18,387 lines, 1,164,745 bytes; base v2.0.3 md5
  `fa9bf80b4ed3e04cd06a69463b6c42ae`).

- **v2.0.3** (2026-12-15): other-AI (NEON) return, analysed against
  v1.8.0, fixed and verified before publishing. Expands the mythos
  open-world RPG into a three-path chronicle (3 paths x 5 chapters plus
  a 3-act genesis finale = 18 chapters, 12 endings, 24 party chats,
  6-emotion cinema scenes, chronicle/relationship/replay modal, relief
  terrain, party follow, camera/quality controls) and adds all-mode
  real-time live auto-save/resume (career, cheat, RPG, tutorial, secret
  god; optional auto-resume on boot). IDs 366 -> 412 (additions only),
  existing four save keys unchanged, no new external URLs/tracking, no
  embedded assets. Fixes on publish: OW exit/tutorial buttons now call
  the current wrapped functions so cinema overlays close and live-save
  hooks run; pause save-and-quit also closes cinema overlays; the
  return's separate live-session key was migrated to additive
  `saveData.v140.liveSessionV203` (legacy key read once then removed,
  normal career fields preserved during cheat/secret snapshots); an
  original-work technique phrase was renamed; the 390px resume banner
  now stacks vertically instead of squeezing text. Verified 390x844 +
  1280x800 via court-tap real play path (390: marker 17/17, score 0-1;
  1280: marker 22/22, score not observed in SwiftShader window), story
  skip, RPG modal/explore/exit with cinema closed, legacy-save migration
  with sentinel career data preserved, reload resume banner, pause
  bulk ON/OFF, save-quit/resume restoring 0-1, shoma.glb HTTP 200,
  zero page errors, no horizontal overflow.
  `index.html` md5 `fa9bf80b4ed3e04cd06a69463b6c42ae`
  (18,364 lines, 1,163,542 bytes; return as received md5
  `bf831f87f230850ad9f907ce6d3e0bc4`, 18,281 lines, 1,159,384 bytes;
  file name said v2.0.1 but all three version spots said v2.0.3).

- **v1.8.0** (2026-12-15): other-AI (NEON) return, analysed against
  v1.7.1, fixed and verified before publishing. Adds a mythos
  open-world RPG mode (3 chronicles x 5 stages, 3D exploration,
  orbs/NPC dialogue/fate branching/boss matches/multi-endings,
  progress additive under `saveData.v140.owRpg`), a title-screen
  previous-version/classic switch, and special-match rules for RPG
  boss battles. IDs 330 -> 366 (additions only), save keys
  unchanged, no new external URLs/tracking, no embedded assets.
  Fixes on publish: the rollback modal pointed at a missing
  `old/index.html` and named v1.7.0; `old/index.html` now ships the
  preserved v1.7.1 (asset paths adjusted to `../assets/`) and the
  modal text/command block was corrected to v1.7.1.
  `HANDOVER_SUMMARY.md` added (concise development handover).
  Verified 390x844 + 1280x800 via court-tap real play path
  (marker 22/22 both, story skip, open-world modal/explore/exit,
  irregular bulk ON/OFF, shoma.glb HTTP 200, zero page errors,
  no horizontal overflow; score progression not observed within
  the SwiftShader window, same behaviour on v1.7.1 baseline).
  `index.html` md5 `f51203213c305f56fff2b9e2da6114fe`
  (15,175 lines, 936,429 bytes; return as received md5
  `1d87c5ca24b8a87b0a92951bb5fe7a69`).

- **v1.7.1** (2026-12-15): daily improvement — accessibility polish
  only, no visual/behaviour/save change for pointer users. Icon-only
  HUD buttons (voice/bloom/BGM/sound/pause) and the hero-name close
  button gain `aria-label`s (title alone is not a reliable accessible
  name); the online room-code and hero-name inputs gain labels; the
  3D arena container is `role="img"` with a label. Keyboard users get
  a gold `:focus-visible` outline, and `prefers-reduced-motion`
  collapses CSS animation/transition durations. IDs unchanged (330),
  save keys unchanged. Based on v1.7.0
  (md5 `8416d06624ec506b28ee74bf8bde97d8`).
  `index.html` md5 `df37aba89d82ccec70ff5799460dbf8b`.

- **v1.7.0** (2026-12-14): NEON return, analysed and verified against
  v1.5.0 before publishing. Kojiki x Olympus grand mythos story
  (prologue + 8 mythological chapters + 3 divine routes + 6 endings,
  hero-name substitution throughout), special moves expanded
  3 themes x 24 = 72 with school-ultimate FX/SFX, character/GLB
  modelling and orientation refresh, online sync improvements,
  camera polish. IDs 326 -> 330 (additions only), save keys
  unchanged, no new external URLs/tracking, no embedded assets.
  Verified 390x844 + 1280x800 via court-tap real play path
  (marker 12/12 both, scoring 0-1 at 390px, story skip, irregular
  bulk ON all-special/VAR OFF/gauge MAX, shoma.glb HTTP 200,
  zero page errors, no horizontal overflow).
  `index.html` md5 `8416d06624ec506b28ee74bf8bde97d8`
  (12,982 lines, 814,708 bytes).

- **v1.5.0** (2026-12-14): Gemini Neon return, analysed and verified
  against v1.4.9 before publishing. Commercial visual upgrade: court /
  arena-dome / LED-ribbon / jersey / face / ball procedural textures,
  fresnel rim light, stage landmarks, zero-overlap HUD polish, and a
  full-width diagonal special/super/ZONE cut-in banner. New options:
  protagonist rename (title/hub/roster, persisted additively as
  `saveData.v140.heroName`, default 翔馬） and render-load setting
  AUTO/高画質/軽量 (`saveData.v140.perfMode`, default auto, pre-match +
  pause). Prologue replay button. Input commit window shortened
  (dock taps immediate 0.0s, court-tap charge 0.135s, urgent save
  0.04s). IDs 310 -> 326 (additions only; one SVG gradient template id
  renamed), save keys unchanged, no new external URLs/tracking, no
  embedded assets. Verified 390x844 + 1280x800 via court-tap real play
  path (marker 30/30 both, scoring 0-1, shoma.glb HTTP 200, zero page
  errors). Header map version aligned to v1.5.0 on publish.
  `index.html` md5 `af56a32b9af35667ed0463f3c6158722`
  (11,919 lines, 725,351 bytes; return as received md5
  `0b5b314da9e4cf411b7f192c317906c6`).

- **v1.4.9** (2026-12-14): phone match-HUD compaction (CSS only,
  `max-width: 700px`; desktop untouched). Measured at 390x844 on
  v1.4.8, the top HUD stack ended at y=260px (31% of the screen): the
  invisible speed badge reserved a whole row, tactic/formation
  buttons wrapped to two lines (47px tall, 布陣 split vertically),
  and the athlete/referee/ZONE chips each took their own row. Now the
  speed badge is a broadcast-style overlay pop above the dock (no
  reserved row), the utility buttons stay on one 34px nowrap row,
  chips share rows (athlete+referee, ZONE+guide), and the scoreboard
  gives its saved padding to the opponent name (あおばジュニアVC no
  longer truncated). Top HUD now ends at y=146px, freeing 114px of
  court. Longest states together (VERY HARD + いかさま戦術 + 6v6 ROT
  + card badge + rally pill + ZONE button + speed pop) wrap to
  y=239px with no horizontal overflow. No IDs added/removed (310),
  save keys unchanged, no behaviour change. `index.html` md5
  `e846e5547d61f79b9a384ae105ae3220` (10,464 lines, 627,767 bytes).

- **v1.4.8** (2026-12-13): 「ビデオ判定（VAR）」ON/OFF option in
  pre-match settings and pause, default ON (exact v1.4.7 behaviour),
  persisted additively as `saveData.v140.varEnabled` (old saves ON).
  OFF removes VAR challenges, video-judgement stoppages, the 要VAR
  stamp and VAR cards from both borderline-foul moves and dirty
  tricks; borderline moves stay usable and the referee alert meter
  still accumulates for display only. HUD shows `VAR OFF` instead of
  the remaining-challenge count. Turning OFF during a VAR check
  cancels it and resumes play. Also 「イレギュラー一括」 bulk
  switch (pre-match + pause): ON enables 全スロット必殺技 +
  ゲージ常にMAX + 4クリックで止まらない + 必殺技3カテゴリ自動選択
  and turns ビデオ判定 OFF together; OFF restores all-normal
  (VAR ON). Individual toggles remain usable afterwards; the bulk
  control shows a mixed state when only some are on. State derives
  from the individual fields, no extra save semantics.
  `index.html` md5
  `cea140604079f691024d92699d54158a` (10,409 lines, 624,536 bytes).

- **v1.4.7** (2026-12-13): two new selectable options in pre-match
  settings and pause, both default OFF, persisted additively under
  `saveData.v140`. 「4クリックで止まらない」 removes the court-tap
  charge cap of 4: taps keep counting up to the display count
  (4-10; at count 4 the cap stays 4), the selection marker moves
  slot by slot, status shows the charge count (MAX at the cap),
  slots 5+ execute the corresponding dock move with its gauge
  cost. OFF is exact legacy behaviour (cap 4, fast commit at 4).
  「必殺技3カテゴリ自動選択」 auto-fills every slot with a random
  special move balanced evenly across the three themes
  結界/気弾/圧点 (5 slots 2/2/1, 7 slots 3/2/2, 10 slots 4/3/3),
  distinct moves, shuffled positions, right end stays 超必殺100;
  turning it ON also enables 「全スロット必殺技」. Re-rolled at
  match start, with a 🎲引き直し button in settings and pause;
  each card shows its category. `index.html` md5
  `fb7e7f72c759db9068e4000c6af3f942` (10,348 lines, 618,736 bytes).

- **v1.4.6** (2026-12-13): two new selectable options in pre-match
  settings and pause, both default OFF, persisted additively under
  `saveData.v140`. 「全スロット必殺技」 makes every dock slot a
  special move (counts 4-10, all contexts, all dock modes
  tier/free/auto; Random slot also becomes a special, random-pick
  selection applies again when OFF). Distinct theme specials per
  slot (mixed/independent theme selections respected, school-
  exclusive special included), gauge costs scaled left-to-right
  (5 slots: 10/20/35/50/100; right end is 超必殺100 and triggers
  ZONE), locked display when gauge is insufficient, court-tap
  charge marks and executes the corresponding special slot.
  「ゲージ常にMAX」 pins the gauge at MAX (100) at all times, so
  specials are usable from the very start and consumption never
  reduces it; HUD shows MAX. OFF restores exact v1.4.5 behaviour.
  `index.html` md5 `996918fe94c249e101eb05312fd0ebed` (10,253 lines, 609,922 bytes).

- **v1.4.5** (2026-12-13): selection mark now follows real one-hand
  play. Root cause of "marker never appears" (all contexts, PC and
  phone): the mark was set only by tapping the dock itself, while
  normal play charges/executes moves by tapping the court, which
  never set or updated it (and a stale dock mark never moved).
  Court-tap charge, drag execution and move execution now mark the
  corresponding dock slot (A gold/red marker main, B spotlight /
  C invert selectable, same strength), remapped to the equivalent
  tier slot when the context auto-switches, persisting until the
  next tap. Verified with court-taps-only play, an existing save
  with feedbackStyle C (invert) preselected, and cheat mode + C,
  in serve/receive/toss/spike/block after execution. Phone card
  names no longer truncate at 390px (smaller fitted name font);
  match status line now shows the version. `index.html` md5
  `9b26134cfaf98924f83a6df6d7683237` (10,128 lines, 600,672 bytes).

- **v1.4.4** (2026-12-13): unmistakable click-selection display in all
  dock modes (tier/free/auto), counts 4-10 and contexts, A marker main
  with B spotlight / C invert selectable. Selected card: solid gold
  (A/B) or white inversion (C), big red ▼, red ✓ badge, red 選択中
  ribbon and status line; mark persists until the next dock tap (the
  v1.4.3 4-second expiry and translucent gold overlay were why users
  still could not see it). `index.html` md5
  `7162d9cb8543c594f0cd1c00abc8873b` (10,056 lines, 596,487 bytes).

- **v1.4.3** (2026-12-13): click-selection display fix, from user
  feedback that the v1.4.2 A/B/C selector seemed to do nothing.
  `index.html` md5 `6fd1d4dd89a398117b248ed4cc492b5c` (10,036 lines,
  593,034 bytes). Root cause: the selected-box mark was cleared on
  every phase/context change, and contexts auto-switch constantly
  during a rally (receive/toss/attack/block), so in real play the
  mark vanished within a fraction of a second; the settings screen
  also had no preview, so changing A/B/C showed nothing there. Fix:
  the mark now stays until the next dock tap (max 4 s) regardless of
  phase changes, with a bigger triangle/check badge and thicker
  frame (A), stronger dimming of the other boxes (B, 15%), and a
  bigger invert pop-out (C); a live preview row under the selector
  in pre-match settings and the pause screen shows the chosen style
  immediately. Zero added input delay. All 296 v1.4.2 IDs kept
  (2 new preview IDs added), save keys unchanged, no new save
  fields.
- **v1.4.2** (2026-12-13): unmistakable click-selection display +
  display count 4-10, from user feedback that the v1.4.1 transient
  gold flash still did not show which box was selected. `index.html`
  md5 `cd445a18aacb90c1821f2bd7681f83b2` (10,013 lines, 589,815 bytes).
  Selection feedback styles selectable in pre-match settings and
  pause: A marker-resident (default; big gold triangle + check badge
  + white/gold double frame, stays until the next phase), B
  spotlight (selected slot bright, others dimmed to 20%), C invert
  + pop-out (white card, dark text, lifted 1.15x). All instant on
  pointerdown, no added input delay. Display count now
  4 / 5 / 6 / 7 / 8 / 9 / 10 (default 5); mode A tier-priority as
  main, B free-build and C auto-optimised selectable at every
  count (390px: 7 = 4+3, 9 = 5+4 with wider bottom cards; 1280px
  one row). Special slot merges special->super up to 7 slots and
  splits at 8+. Random stays slot 4 by default with the removal
  toggle kept (slot 4 becomes a borderline move, no duplicates).
  New in all modes A/B/C: random-move selection button in pre-match
  settings (pick any of the 20 dirty tricks, re-roll, or back to
  auto-random; pause screen has re-roll/clear); the selected move
  shows in the Random slot and persists. All 292 v1.4.1 IDs kept
  (4 new IDs added), save keys unchanged, new settings additive
  under `saveData.v140` (old saves default to 5 / tier / Random on /
  marker / auto-random).
- **v1.4.1** (2026-12-13): selectable move display count, from user
  feedback that 8 on-screen moves was too many. `index.html` md5
  `3df1e62a1741edccf4325e44b5e02bb3` (9,926 lines, 579,845 bytes). Display count
  5 / 6 / 8 / 10 selectable in pre-match settings (default 5,
  also changeable from the pause screen); mode A tier-priority
  composition as the main path, with B free-build and C
  auto-optimised selectable. Random is always slot 4 by default
  in every count and mode, with a pre-match toggle to remove it
  (slot 4 then takes the next composition move, or becomes
  buildable in free-build). At 5 slots with Random included, the
  right slot merges special (gauge 50) into super (gauge 100).
  Strong instant pressed feedback on dock slots and pre-match
  boxes (gold highlight + scale/glow on pointerdown, held briefly).
  All 278 v1.4.0 IDs kept (14 new IDs added), save keys unchanged,
  new settings additive under `saveData.v140` (old saves default
  to 5 / tier / Random on). Verified before publish: node --check
  OK, Playwright 1280/390px (default 5, pause switching 6/8/10,
  slot 4 = Random at every count, Random-off state, free-build
  and auto modes, scoring, shoma.glb HTTP 200, zero page errors).
  Still unverified: live firing of gauge-50/100 special-move
  cut-ins, a full match to 5 points / result screen end-to-end,
  live 6v6 match, 2-device online play, and offline service
  worker support.

- **v1.4.0** (2026-12-12): large-scale renovation based on the
  user's round-1/round-2 selections, with overall operation kept
  simple (choose before the match; during play, one tap on one of
  eight move slots). `index.html` md5
  `dbd0f05ec4fe0b7f714dff33578a026a` after version alignment
  (9,723 lines, 564,515 bytes). Added a pre-match 流派 system
  （結界流 / 気弾流 / 圧点流 as the main path, plus position schools
  and free-build), an 8-move bottom dock (4×2 at 390px, 1×8 at
  1280px), special moves in 3 homage themes × 12 original-named
  moves with school-linked / independent / mixed selection modes,
  position-based move pools with tier badges and chain tags,
  borderline-foul techniques with an alert meter, referee-gaze
  multiplier and VAR challenge, tactics full cycle plus set plan
  and AI advisor, and immersion layers (broadcast / manga speed
  lines / theatre spotlight). 169 moves total. Existing systems
  (story mode, ZONE, synergies, dirty tricks + VAR, superhuman
  moves, cheat mode) remain; all 222 baseline IDs kept (56 new IDs
  added) and save keys unchanged. Verified before publish:
  node --check OK and Playwright 1280/390px checks passed.
  Still unverified: live firing of gauge-50/100 special-move
  cut-ins, a full match to 5 points / result screen end-to-end,
  live 6v6 match, 2-device online play, and offline service
  worker support.

- **v1.3.1** (2026-12-12): commercial-quality UI polish on v1.3.0
  (user reference: Pro Yakyuu Spirits A / Power Pro screens).
  `index.html` md5 `cc3195396e5fd5d4e8e7815a78b7c1d9` after version
  alignment to v1.3.1. CSS-first: one appended `COMMERCIAL POLISH
  v1.3.1` block (~280 lines, ID-scoped) — gold-gradient glossy
  buttons with top gloss highlight throughout (title cards, hub,
  PLAY MATCH CTA, serve buttons, story advance/Skip), gold-framed
  story portrait, glossy gold header chips, gold Lv pill, gold
  gradient SPEED text, gold ZONE glow. Dark NEO-BROADCAST identity
  kept. Also fixed the 390px serve framing (3-line serve-camera
  change to behind-the-server; server now fully visible at 390px
  and 1280px) and a 390px HUD overflow (top bar wraps to a second
  row; scoreboard fully visible). No gameplay values touched
  (spike speeds, tap timing unchanged); all 222 baseline IDs and
  save keys unchanged. Verified: node --check OK, Playwright
  1280/390px — match starts (story Skip works), scoring works
  (0-0→0-1 both sizes), zero console errors. Caveat: the serve
  screenshot captured a teammate serving (rotation), not Shoma
  himself; full match to 5 points / result screen still not
  verified live end-to-end.

- **v1.3.0** (2026-12-12): `index.html` replaced by the Gemini Carbon
  return (`20261211_neno_volleyball_LEGENDS_v3.4.1.html`, 8,470 lines,
  474,793 bytes; md5 `46eaf2a82ce21914e7d1bd3755057c80` after version
  alignment). The file called itself v1.7.1 internally; published
  under our numbering as v1.3.0 (`APP_VERSION`, title badge, header
  comment aligned — the only edits). Character model unchanged (Shoma
  v5.1). New, unrequested: NEO-BROADCAST UI refresh — the whole theme
  changed from paper-editorial to dark obsidian glass; story mode (3
  routes, episode dialogues, 6 multi-endings, story log) — a story
  modal now opens before every semi-final match by default
  (skippable, toggleable OFF; choices grant match buffs); ZONE
  awakening (overdrive gauge, spike ×1.15 for 10 s); 8 pair synergies
  (up to +12% spike); trajectory aids (landing beacon, 18-dot arc
  trail, impact crater for 105+ km/h smashes); rally-streak tracking.
  Spike cap 28.5→30.5; base speeds unchanged. v1.2.0 systems
  (73 moves, dirty tricks + VAR, superhuman ON, cheat button) untouched.
  Still NOT fixed: 390px serve framing (server out of frame),
  ~170 ms tap commit delay. Still undone: offline service worker
  (request 8), 2-device online verification (request 10); full match
  to 5 points / match-end screen still not verified live end-to-end.
  Verified: node --check OK, no prohibition violations (all 189
  baseline IDs present, save keys unchanged, ASSET_MANIFEST intact),
  Playwright 1280/390px — page loads, match starts (after story
  modal), scoring works (1280px 0-0→1-0, 390px 0-0→0-1), zero
  console errors.

- **v1.2.0** (2026-12-11): `index.html` replaced by the Gemini Carbon
  return (`20261211_neno_volleyball_LEGENDS_v3.3.1.html`, 7,369 lines,
  403,826 bytes; md5 `995cc2c301f2ff7747b0e72509dddd7d` after version
  alignment). The file called itself v1.5.1 internally; published
  under our numbering as v1.2.0 (`APP_VERSION`, title badge, header
  comment aligned — the only edits). Character model unchanged (Shoma
  v5.1). Implemented from the 10 requests: animation clips wired to
  match actions, version badge on title, 390px layout fixes, adaptive
  bloom, true PvP in code (host routes guest input; CPU positioning
  still auto-assists), 6v6 rally AI in code, daily missions 5→10 and
  uniforms 4→8. Not done: offline service worker (request 8), 2-device
  online verification (request 10); full match-end flow only partially
  verified live (rally→point→serve proven, match to 5 points not yet).
  Unrequested systems shipped as-is by user decision (2026-12-11
  「このまま公開して」): 73-move system, 20 dirty tricks + VAR
  referee cards, superhuman rare moves ON by default, CHEAT MODE (MAX)
  button on the title screen, 5 difficulty levels, 5 save slots,
  Tutorial Dojo. Known changes vs v1.1.0 HTML: serves always clear the
  net (ballistic solver), spike speeds lowered (perfect 26.8→22.5),
  single taps commit ~170 ms later (combo buffering), daily-mission
  date mapping changes (modulo 5→10). Known regression: the serving
  player is out of frame at 390px. Verified: node --check OK, no
  prohibition violations (all 125 baseline IDs present, save keys
  unchanged, ASSET_MANIFEST intact), Playwright 1280/390px — page
  loads, match starts, scoring works (0-0→1-0), zero console errors.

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

- `assets/shoma.glb` (2,458,192 bytes, md5
  `d2062008426c0d57c679a13cce8a0c51`) — Shoma (#10, WS), first real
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
  - **v5** (2026-12-11, `build_shoma_v5.py`, source
    `~/workspace/volleyball_assets/shoma_v5.blend`; v4 kept as
    `shoma_v4.blend` / `build_shoma_v4.py`): fundamental rebuild —
    the face is no longer hand-built from geometric primitives
    (that method failed 4 times; user rejected v4 2026-12-11 20:50
    JST as 「似ても似つかない」「気持ち悪すぎる」). Method chosen:
    **free anime base-mesh head graft (VRM/VRoid-style) + texture
    restyle**. Evaluated in order: (a) VRoid Studio via Wine —
    infeasible (no Wine on the VM; VRoid has no Linux build or
    headless/CLI mode); (b) image-to-3D (Tripo/Meshy free tier) —
    blocked (account signup required; Tripo free tier is
    non-commercial, conflicts with the commercial premise; Meshy
    API is a paid tier); (c) VRM Add-on for Blender — download
    endpoint returned 403, so the add-on could not be installed;
    workaround that worked: **Blender's built-in glTF importer
    reads `.vrm` files directly** (copy to `.glb`), importing
    geometry + UVs + textures + armature (VRM metadata ignored).
    Source head: `shuaishuaicdp/VRM` (HuggingFace),
    `base_male.vrm` — dataset card says CC-BY-4.0, but upstream
    provenance of individual `.vrm` files is undocumented
    (filenames suggest VRoid Hub derivatives); **confirm before
    commercial use**. The face is the VRoid head itself: UV-mapped
    drawn eyes/brows/mouth (no primitive face parts at all).
    Restyle: iris recolored blue→brown (value-based mapping, PIL);
    brows redrawn thick and angled fierce; open shouting mouth via
    the model's own VRM expression shape keys (target_5=0.85,
    target_3=1.0, baked into the mesh). Hair: scalp cap + **54
    procedural hair cards** with an alpha strand texture (PIL,
    brightened twice — first pass rendered near-black), each card
    rolled ±0.45 rad so they fan instead of running parallel.
    Body: same MPFB macro/rig/clips/jersey/shorts/aura as v4.
    Fixes found by viewing the renders (7 rounds): the MPFB head
    deletion needed a measured cylinder rule (z>1.435, r<0.145
    around the neck axis) — two tuned ellipsoids left a SkinToon
    remnant covering the VRoid face; the fringe rooted on the
    mid-forehead and hung over the eyes (roots moved to the
    hairline, phi ~60°, shortened); a proud neck cylinder cap
    showed through the lower face as a grey slab (replaced by a
    flat internal seal disc at z 1.44). 36,686 tris, 2,913,848
    bytes, md5 `795080d9d6ba8de57b82c4e2e7c16dda`, one skinned
    mesh + 18-bone armature (same names), 7 clips, ~1.67 m tall
    (same body as v4; the ~1.75 m target is not met), feet at
    y≈0 (min z −0.008), facing Blender +Y.
    Honest vs concept images 7 (face) / 8 (hero): the face is now
    a genuine anime face — brown irises with highlights, fierce
    angled brows, open shouting mouth with teeth/tongue — the
    first version that reads as drawn anime rather than a doll.
    Remaining differences: hair spikes are finer than the
    concept's chunky clumps and the side strands shorter; the
    mouth is open (shouting) where concept 7's is closed and
    stern; eyes slightly rounder than the concept's narrow fierce
    eyes; flames are flat cards (flat from the side); a dark
    shadow band sits under the chin at the throat.
    Back-`10` (2026-12-11, v5): 0.38 m digits, clearly legible
    in the standalone back render; in-game, Shoma reads clearly
    as the red #10 (hair, kit, flames distinct) but the digits
    themselves were not square-on in the captured rally frames —
    same angle/distance limit as v3/v4.
    Verified 2026-12-11 in Playwright Chromium (localhost):
    `shoma.glb` HTTP 200, no console errors, no failed requests,
    model upright, correctly scaled, facing the right way at
    1280px and 390px, match starts (HUD, serve panel, chip
    翔馬 (WS), 0-0); rear camera (後方) confirmed working with
    no errors (burst of 5 rally frames).
  - **v5.1** (2026-12-11, `build_shoma_v5.py`, source
    `~/workspace/volleyball_assets/shoma.blend`; v5 kept as
    `shoma_v5a.blend` / `build_shoma_v5a.py`; `.glb` also saved as
    `~/workspace/volleyball_assets/shoma_v51.glb`): fix round for the
    two v5 blockers (licence + face). **Licence — RESOLVED, head
    kept.** The v5 head is pixiv's official VRoid Studio base model
    "Base_Male", not an undocumented derivative. Evidence, all
    checked 2026-12-11: (1) the file's embedded VRM meta declares
    `licenseName: CC0`, `commercialUssageName: Allow`,
    `author: VRoidプロジェクト`, exporter `VRoidStudio-0.14.0`
    (SHA-256
    `ab9af434a229283c192546486f9e6eb9cd855bf7d8d45b5037ac211938cb903c`,
    byte-identical to the repo copy); (2) the HuggingFace dataset
    card declares `license: cc-by-4.0`
    (https://huggingface.co/datasets/shuaishuaicdp/VRM); (3) pixiv's
    VRoid Studio FAQ lists the base models as CC0
    (https://vroid.pixiv.help/hc/en-us/articles/4402614652569) and
    the VRoid Studio Guidelines §1 expressly permit commercial use
    in games (https://vroid.com/en/studio/guidelines), no credit
    required. Chain-of-custody caveat: the copy arrived via a
    third-party re-upload (OpenGameArt → HuggingFace), not directly
    from pixiv; the embedded meta + pixiv's published terms are the
    basis. **Face fixes vs v5:** closed stern mouth (target_5 = 0;
    mouth texture redrawn as closed lips — 7 texture iterations to
    find the visible UV strip; the mouth reads closed with a dark
    under-lip shadow, not a thin centre line); brows redrawn ~2.5x
    thicker + longer (brow_fierce2); heavy angled upper lash +
    eyeline (lash_fierce / eyeline_fierce); eyes narrowed by a
    0.75x vertical squash of the eye-feature verts (brows excluded
    — an early version kinked them); jaw narrowed up to 6% (skin
    verts, chin to below the eyes); head skin tinted warmer to match
    the MPFB body (skin_warm / eyewhite_warm). **Hair:** 44 cards
    (was 54), wider (0.09–0.13 m), chunkier strand texture (5 thick
    clumps); side cards sweep back/down, not outward (v5 side
    strands stuck out like wings); sideburns tucked down/back;
    hairline lowered 13 mm. **Front "10":** digits 0.26 m → 0.21 m,
    centres ±0.110 → ±0.082 — now reads clearly as "10" in the
    standalone front render (v5 read as "1C"). Back "10" unchanged
    (0.38 m). A throat-plug sphere was tried and REVERTED: it was
    wider than the jaw and bulged out as a grey blob below the chin;
    the small dark collar edge it was meant to hide is the jersey
    collar rim, not the head — left as a known minor issue (also in
    v5). 36,374 tris, 2,458,192 bytes, md5
    `d2062008426c0d57c679a13cce8a0c51`, one skinned mesh + 18-bone
    armature (same names), 7 clips, feet at y≈0, crown 1.67 m
    (hair tips 1.78 m; the ~1.75 m target is the crown, not met —
    same body as v3/v4/v5; the 1.44 m figure in the v5.1 brief was
    the headless-body primitive, not the character height).
    Honest vs concept images 7 (face) / 8 (hero): the face now reads
    as the fierce masculine #10 — thick angled brows, narrow sharp
    eyes with heavy lash, closed mouth, warm skin. Remaining
    differences: the jaw is only slightly stronger (the 6% taper is
    subtle; the face is still rounder than concept 7's angular jaw);
    the mouth is closed lips with an under-shadow, not concept 7's
    thin dark stern line (the mouth texture's UV compresses the
    middle rows so a centre line will not resolve at this scale);
    the hairline is still fairly straight (lower than v5, but the
    fringe does not part like the concept's); the hair spikes are
    chunkier but still card-based (flat from the side); a small dark
    jagged edge remains at the collar (jersey rim, also in v5).
    Back-`10` (2026-12-11, v5.1): 0.38 m digits, clearly legible in
    the standalone back render; in-game legibility in a rally is
    still unconfirmed — the verify script's serve-state screenshots
    show Shoma from the side (serve stance), back not square-on
    (same limit as v2–v5).
    Verified 2026-12-11 in Playwright Chromium (localhost):
    `shoma.glb` HTTP 200, no console errors, no failed requests,
    model upright, correctly scaled, facing the right way at
    1280px and 390px, match starts (HUD, serve panel, chip
    翔馬 (WS), 0-0). Standalone renders (front/back/side/face/spike)
    under `~/workspace/vbcheck/shots/shoma-v51-*.png`.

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
- Incident 2026-12-11 22:47 JST: the GitHub Pages builds for the
  v1.2.0 merge (`3021bfe7`) and the next commit (`30716c3b`) both
  failed instantly (duration 0, "Page build failed"), while the
  v1.1.4 build 5 minutes earlier succeeded. `main` holds the new
  files (verified via raw), so the live site keeps serving v1.1.0
  HTML + v5.1 model until a build succeeds. This note itself is a
  rebuild trigger to test whether the failure was transient.
- Incident 2026-12-12 00:44 JST: the same instant failure hit the
  v1.3.0 merge (`dc231463a5`, build 1455082123, duration 0, "Page
  build failed"), and a concurrent unrelated merge's build
  (`8db8d70a67`, 15:49:28Z) failed the same way — the failure is not
  specific to this game's files. This note is again the rebuild
  trigger. Pattern so far: instant-failure builds cluster, then a
  later build succeeds; cause still unidentified.

## ホーム画面アイコン（v2.1.8）
iPhoneホーム画面で一目で分かるよう、紺地に白・青・黄の曲線パネルの
バレーボールを大きく描いたアイコンへ差し替え。JS生成データURI
（iOSが拾いにくい）を廃止し、`icons/` の実PNG（180/192/512/32）と
静的 `manifest.json` を `<head>` から直接リンク。ホーム画面名は
「バレーボール」。ゲーム機能・セーブ不変。既存のホーム画面アイコンは
iOSがキャッシュするため、反映には削除して再追加が必要。

## キーボードポーズ＋スコア読み上げ（v2.1.9、2026-12-22）
試合中に Esc / P キーでポーズを開閉できるようにした（3ゲーム共通）。
入力欄フォーカス中・修飾キー併用・他モーダル表示中・試合外では動作しない。
開いたら「試合に戻る」へ、閉じたらポーズボタンへフォーカスを移す。
あわせてスコア表示に aria-live="polite"（aria-atomic）を付け、
スクリーンリーダーで得点変化を読み上げられるようにした。
ゲーム判定・セーブキー・既存IDは不変（ID追加なし）。

## オフライン対応（v2.1.10、2026-12-23）
Service Worker（`sw.js`）を追加し、一度開いた後は電波のない場所でも
起動・プレイできるようにした（3ゲーム共通）。HTMLはネットワーク優先
なのでオンライン時は常に最新版が表示され、更新が古いキャッシュに
隠れることはない。アイコン・BGM・3Dモデル（バレーボール）・CDNの
ライブラリ／フォントはキャッシュし、旧バージョンのキャッシュは
自動削除する。セーブキー・既存ID・ゲーム判定は不変（ID追加なし）。

## 試合中の自動ポーズ（v2.1.11、2026-12-24）
通知・着信・タブ切替で画面が隠れたら、試合中のみ既存のポーズ画面を
自動で開くようにした（3ゲーム共通）。戻ってきたときはポーズ画面の
ままなので、ボールが突然動いて失点することがない。復帰時は
「試合に戻る」へフォーカスを移す。ストーリー／結果など他の
モーダル表示中と試合外では動作しない。あわせて Service Worker の
キャッシュ名を新バージョンに更新した。セーブキー・既存ID・
ゲーム判定は不変（ID追加なし）。

## タイトル下部のBGM表示余白（v2.1.12、2026-12-26）
タイトル画面の下部に、左下固定のBGMクレジット／BGMボタン分の余白を確保し、
フッター・説明文と重ならないようにした（3ゲーム共通、390pxで実測した重なりを解消）。
セーブキー・既存ID・ゲーム判定は不変（ID追加なし）。あわせて Service Worker の
キャッシュ名を新バージョンに更新した。

## V1他選手GLBの404修正（v2.1.14、2026-12-27）
V1は翔馬以外の7選手GLBを `./assets/` に参照していたが配置は翔馬のみで、試合開始時に404になっていた（実ブラウザ検証で rin.glb／hina.glb の404を実測）。V2に配置済みの同じGLBを `./v2/assets/` から参照するよう直し、ファイル複製なしで7選手とも読み込めるようにした。あわせて3ゲーム共通で、バドミントン／テニスの技ドック連打防止を450ms／350msから60msへ短縮し素早い技変更タップが無視されないようにした（バレーボールは元から防止なし）。セーブキー・既存ID・ゲーム判定は不変（ID追加なし）。Service Worker のキャッシュ名を新バージョンに更新した。

## 技選択の読み上げ＋強制カラー対応（v2.1.15、2026-12-28）
技ドックの選択状態を aria-pressed と技名の aria-label で読み上げられるようにした
（テニスにだけあった仕様を3ゲーム共通化。コートタップ経路の選択でも追随）。
あわせて3ゲーム共通で forced-colors（Windowsの強制カラー／ハイコントラスト）に
対応し、選択中スロットに Highlight の輪郭、フォーカスに Highlight のリングを
付け、選択が色だけに頼らないようにした。V1・V2両方に反映。
セーブキー・既存ID・ゲーム判定は不変（ID追加なし）。
Service Worker のキャッシュ名を新バージョンに更新した。

## ゲージの読み上げ対応（v2.1.16、2026-12-29）
ZONEゲージと審判警戒ゲージを progressbar として読み上げられるようにした
（現在値＋「50で必殺・100で超必殺」「必殺／超必殺が使えます」、ZONE発動中は残り秒数。
バドミントンにだけあった仕様を3ゲーム共通化し、バドミントン／テニスの必殺ゲージも
同じ読み上げ文に揃えた）。強制カラーでもゲージの伸びが見えるよう Highlight で塗る。
V1・V2両方に反映。セーブキー・既存ID・ゲーム判定は不変（ID追加なし）。
Service Worker のキャッシュ名を新バージョンに更新した。

## v2.1.18 (2026-12-29) 動画を静止画禁止・リアルに作り直し
イントロ（16秒・8シーン）とストーリー章動画6本（各11秒・5シーン）を全て作り直し。
採用した実写風イメージの被写体自体が跳ぶ・揺れる・伸び上がる・振り向く・喜ぶ動き（非剛体ワープ）＋
飛ぶ光球・紙吹雪・光の帯。新規生成なし（作成上限回避）。アニメ風区間なし。スキップ可・遅延読込。
V2のみ、機能・判定・操作・セーブ・ID不変。戻し先: v2.1.17（~/workspace/vbcheck/motion1229-backup/RESTORE.md）。

## ポーズ画面のダイアログ読み上げ＋フォーカス管理（v2.1.17／V2 v2.1.19、2026-12-30）
ポーズ画面を dialog（aria-modal）として読み上げられるようにし、ポーズボタンに
aria-haspopup／aria-controls／aria-expanded を付けた。開くと「試合に戻る」へ
フォーカスが移り、Tab／Shift+Tab はポーズ画面の外へ出ず、閉じると元の
ポーズボタンへフォーカスが戻る（3ゲーム共通。バレーボールは dialog 指定が
無かったため新規追加）。V1・V2両方に反映。セーブキー・既存ID・ゲーム判定は
不変（ID追加なし）。Service Worker のキャッシュ名を新バージョンに更新した。
あわせてV2で強制カラー時にゲージの伸びがHighlightで見えるようCSSを補強した。

## オフライン用キャッシュ温めの修正（v2.1.18、2026-12-31）
初回訪問時に読み込んだCDN資源を温める処理が、古い固定キャッシュ名
（vb-legends-v2.1.10）へ書き込んでいたため、現行キャッシュに入らず
オフライン再訪で使えない／古い資源が残る問題を修正。ページはURL一覧を
Service Workerへ送り、SWが自身の現行キャッシュへ保存する形に一本化し、
旧温めキャッシュはactivate時に削除する（3ゲーム共通）。V2は同時進行中の
V2改善作業と競合するため、その作業側で同修正を取り込む。セーブキー・
既存ID・ゲーム判定は不変（ID追加なし）。

### v2.1.27 (2026-12-31, V2のみ)
OWフィールド表示修正。地面テクスチャを1024px化し、参道・魔法陣の線を細く
柔らかくして巨大な白帯に見える状態を解消。v2-ultraのOW判定がバレーの
#ow-explore-hudを見ておらず挨拶・色調が働いていなかった問題と、挨拶チップが
会話・下部操作に重なる問題を修正（3ゲーム共通）。V1不変。
OW景観品質層を追加（夕空ドーム・月・星・山並み・桜/松・石灯籠・飛び石・
草むら・社殿・蛍。InstancedMesh/Points中心で追加描画は約14回）。

### V3 v3.0.0 (2026-12-31)
V2を土台に v3/ を新設（V1・V2不変、セーブ共有）。既存バグ総点検＋
パフォーマンス改造: Google Fonts重複リンク削除、three modulepreload、
描画解像度上限1.75→1.5、SWキャッシュをV3専用化（V2キャッシュを消さない）。
素材（media/voice/assets）は ../v2/ を共有し容量重複なし。
Tailwind CDN（407KB・実行時生成）を静的CSS v3-tailwind.css（121KB）へ置換。

### 共有プレビュー（OGP）追加（V1 v2.1.19／V2 v2.1.28／V3 v3.0.1、2027-01-01）
リンク共有時にタイトル・説明・アイコンがプレビュー表示されるよう
OGP／Twitterカード用metaとcanonical URLを全版（V1/V2/V3）に追加した
（3ゲーム共通）。og:imageは既存の icons/icon-512.png。
機能・判定・操作・セーブキー・既存IDは不変（ID追加なし）。
Service Worker のキャッシュ名を新バージョンに更新した。
