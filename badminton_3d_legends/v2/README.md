# BADMINTON 3D LEGENDS V2

Visual overhaul of V1 (v1.3.10, md5 c535c6065d6f8858ec76ade9f52ab4d0).
Function, content, saves: identical to V1 (same save keys), plus V2 additions below.
V1 remains at ../ (unchanged). Top page: ../../sports_legends/

## V2 additions (2026-12-26)
- Character models: procedural anatomy upgrade for all 6 players (muscle
  masses, joints, fingers, face shading/eyes, hair strands, jersey wrinkles,
  detailed shoes) on the existing joint-group animation rig; more natural
  run/swing/landing motion. Character settings (hair, colors, numbers) unchanged.
- Online versus (PeerJS 1.5.4, host-authoritative): room code create/join,
  guest sends shot-selection taps, host simulates shuttle/score and syncs
  state at ~30Hz, guest view is mirrored to the near court. Disconnect shows
  a modal with reconnect (same code) / continue vs CPU / back to title.
  Online matches do not write wins/clears/live-session to the normal save.
  Optional self-hosted PeerServer via ?peerHost=&peerPort= (default: PeerJS cloud).

Voice: pre-generated fixed lines in voice/ (VOICEVOX:四国めたん). Dynamic lines use device natural voice.
