# TENNIS 3D LEGENDS V2

Visual overhaul of V1 (v1.3.9, md5 d0b46c1e37e1548f0961f73436cd7436) plus
V2-only additions (2026-12-26):

- Realistic procedural player models (muscles/joints/fingers/face/hair strands/
  fabric wear/shoes/racket) with secondary motion (run cycle, split-step,
  follow-through, landing/turn squash, ponytail sway). Joint-group animation
  structure, character settings, judgment/timing/ball & move speeds unchanged.
- Online 2P versus via PeerJS (unpkg peerjs@1.5.4), host-authoritative:
  room code create/join from the title screen, guest shot selection
  (dock tap / court-tap count) sent to the host, ~30Hz state snapshots
  (score/ball/players/phase/gauge), mirrored guest view, disconnect overlay
  with reconnect (same room code) and host-side CPU-continue fallback.
  Online matches do not write saves (wins/cleared/live session).

Function/content/saves otherwise identical to V1 (same save keys).
V1 remains at ../ (unchanged). Top page: ../../sports_legends/

Voice: pre-generated fixed lines in voice/ (VOICEVOX:四国めたん). Dynamic lines use device natural voice.
