/* ============================================================
   dogfight zero 壱 V3 キャラ造形ディテール追加モジュール
   ------------------------------------------------------------
   main.js の buildCraft() の戻り値（mergeStatic 済み Group）に
   対して、arch 別の追加ディテールを静的メッシュとして足す。

   使い方（main.js 側）:
     import { addDetail } from './detail.js';
     const g = buildCraft(craft);
     addDetail(g, craft, THREE, { M, mesh, glowMat,
       BoxG, SphG, CylG, ConeG, CapG, TorG, CirG });

   仕様:
   - craft: { arch, color, flame, name }
     arch = fighter/stealth/prop/heli/dragon/azure/kaiju/
            turtle/hero/phoenix/mech/angel
   - 座標系は既存ビルダーと同じ（機首 -z、上 +y、主翼 x 方向）。
     stealth/mech は Group 自体に scale が掛かっているが、
     ここではビルダーと同じローカル座標で置くのでそのまま合う。
   - 追加メッシュは arch あたり 40 個以下（実測 33〜40 個）。
   - 静的パーツのみ。アニメ部品名（wingL/wingR/rotor/prop/
     engine/orb/orbRing/cape/jaw）は一切使わない（name は空）。
   - 既存シルエットは大きく変えず、輪郭線・白帯・発光リング等の
     コントラストで「見やすさ」を上げる方向に寄せている。
   - 赤い敵弾と混同しないよう、赤い発光は編隊灯の小球 1 個のみ。
     それ以外の発光は craft.flame 色を使う。
   - 戻り値は追加したメッシュ数（検証用）。Group はその場で変更。
   ============================================================ */

export function addDetail(group, craft, THREE, helpers) {
  if (!group || !craft || !THREE || !helpers) return 0;
  const { M, mesh, glowMat, BoxG, SphG, CylG, ConeG, CapG, TorG, CirG } = helpers;
  if (!M || !mesh || !glowMat || !BoxG || !SphG || !CylG || !ConeG || !CapG || !TorG || !CirG) return 0;

  const col = (craft.color != null ? craft.color : 0x8899aa);
  const flame = (craft.flame != null ? craft.flame : 0xffaa33);
  const mix = (c, t, target) => new THREE.Color(c).lerp(new THREE.Color(target), t).getHex();

  /* ---- 共通材質（M/glowMat 側でキャッシュされる前提） ---- */
  const bodyLight = M(mix(col, 0.42, 0xffffff), 0.5, 0.3);   // 本体色の明部
  const bodyDark  = M(mix(col, 0.42, 0x0a0e16), 0.62, 0.3);  // 本体色の暗部
  const accent     = M(flame, 0.32, 0.35, { emissive: flame, emissiveIntensity: 0.9 });
  const accentSoft = M(flame, 0.45, 0.25, { emissive: flame, emissiveIntensity: 0.38 });
  const glow     = glowMat(flame, 0.95);
  const glowSoft = glowMat(flame, 0.5);
  const light = M(0xf2f5f9, 0.38, 0.3);    // 白帯・番号帯用
  const dark  = M(0x141a24, 0.55, 0.55);   // フレーム・暗部
  const steel = M(0xaeb9c8, 0.28, 0.85);   // 金属部
  const gold  = M(0xd9a83c, 0.32, 0.8, { emissive: 0x6a4300, emissiveIntensity: 0.25 });
  const bone  = M(0xf2ead2, 0.55, 0.08);   // 爪・角・牙
  const belly = M(0xe6dcc4, 0.8, 0.02);    // 腹部・鱗の明部
  const glowRed   = glowMat(0xff3b30, 0.95); // 編隊灯（左舷）のみ・小球1個
  const glowGreen = glowMat(0x2ee66b, 0.95); // 編隊灯（右舷）
  const glowCyan  = glowMat(0x7dd3fc, 0.95); // センサーレンズ

  let count = 0;
  function add(geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    const m = mesh(geo, mat, x, y, z);
    m.rotation.set(rx, ry, rz);
    m.scale.set(sx, sy, sz);
    m.name = ''; // アニメ部品名は使わない
    if (mat && mat.isMeshBasicMaterial) m.castShadow = false; // 発光小物は影を落とさない
    group.add(m);
    count++;
    return m;
  }
  const B   = (w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) =>
    add(BoxG(w, h, d), mat, x, y, z, rx, ry, rz);
  const S   = (r, mat, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) =>
    add(SphG(r, 14, 10), mat, x, y, z, rx, ry, rz, sx, sy, sz);
  const C   = (rt, rb, len, mat, x, y, z, rx = 0, ry = 0, rz = 0, seg = 12) =>
    add(CylG(rt, rb, len, seg), mat, x, y, z, rx, ry, rz);
  const K   = (r, len, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, seg = 10) =>
    add(ConeG(r, len, seg), mat, x, y, z, rx, ry, rz, sx, sy, sz);
  const T   = (r, tube, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) =>
    add(TorG(r, tube, 8, 28), mat, x, y, z, rx, ry, rz, sx, sy, sz);
  const CAP = (r, len, mat, x, y, z, rx = 0, ry = 0, rz = 0) =>
    add(CapG(r, len, 4, 12), mat, x, y, z, rx, ry, rz);
  const D   = (r, mat, x, y, z, rx = 0, ry = 0, rz = 0) =>
    add(CirG(r, 24), mat, x, y, z, rx, ry, rz);
  /* 2点を結ぶ細い棒（フレーム・血管ライン・ワイパー等） */
  function bar(x1, y1, z1, x2, y2, z2, r, mat) {
    const a = new THREE.Vector3(x1, y1, z1);
    const d = new THREE.Vector3(x2, y2, z2).sub(a);
    const len = d.length();
    if (len < 1e-4) return;
    const m = mesh(CylG(r, r, len, 6), mat, (x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    m.name = '';
    if (mat && mat.isMeshBasicMaterial) m.castShadow = false;
    group.add(m);
    count++;
  }

  /* ==========================================================
     戦闘機系（fighter / stealth / prop）
     既存寸法: 胴体長11、機首先端 z=-8.3、翼端 x=±6.3、
     キャノピー中心 (0,.78,-2.4)、ノズル (±.62,0,5.6)
     ========================================================== */
  function fighterDetail(kind) {
    const stealth = kind === 'stealth';
    const prop = kind === 'prop';

    /* 機首: ピトー管（prop はスピナー） */
    if (prop) {
      K(0.34, 1.15, steel, 0, 0, -8.55, -Math.PI / 2);       // スピナー
      T(0.4, 0.07, accent, 0, 0, -8.05);                     // スピナー基部リング
    } else {
      C(0.035, 0.035, 1.7, steel, 0, 0, -9.05, Math.PI / 2); // ピトー管
      K(0.09, 0.42, accent, 0, 0, -9.95, -Math.PI / 2);      // ピトー先端
    }

    /* キャノピーフレーム: 断面リング3本 + 天頂ライン */
    for (const z of [-3.55, -2.4, -1.25]) T(0.95, 0.05, dark, 0, 0.78, z, 0, 0, 0, 0.94, 0.68, 1);
    B(0.08, 0.07, 2.3, dark, 0, 1.35, -2.4, 0.03);

    /* 機首帯 + 胴体の機体番号風 白帯/アクセント帯 */
    T(prop ? 0.66 : 0.52, 0.07, light, 0, 0, prop ? -5.05 : -5.55);
    T(0.72, 0.07, light, 0, 0, 2.8, 0, 0, 0, 1.12, 0.8, 1);
    T(0.68, 0.05, accent, 0, 0, 3.18, 0, 0, 0, 1.12, 0.8, 1);

    for (const sx of [-1, 1]) {
      /* 主翼前縁スラット風ライン2本 + 翼上面の白帯 */
      B(5.85, 0.06, 0.14, light, sx * 3.5, 0.2, -0.18, 0, -sx * 0.295, 0);
      B(5.5, 0.05, 0.1, dark, sx * 3.45, 0.21, 0.42, 0, -sx * 0.295, 0);
      B(0.55, 0.06, 2.3, light, sx * 5.15, 0.2, 1.62, 0, -sx * 0.1, 0);
      /* 翼端ランチャー（レール上のミサイル） */
      C(0.15, 0.15, 2.7, light, sx * 6.48, -0.02, 1.45, Math.PI / 2);
      K(0.15, 0.65, accent, sx * 6.48, -0.02, -0.2, -Math.PI / 2);
      /* 尾翼の発光ストリップ + 編隊灯（左赤・右緑の小球） */
      B(0.2, 0.15, 2.0, glow, sx * 1.24, 1.5, 4.4, 0, 0, -sx * 0.28);
      S(0.12, sx < 0 ? glowRed : glowGreen, sx * 6.32, 0.82, 1.15);
      if (prop) {
        /* 排気管 + カウリング側面インテーク */
        C(0.09, 0.11, 0.85, dark, sx * 0.72, -0.28, -4.55, Math.PI / 2 + 0.3);
        B(0.18, 0.4, 0.9, dark, sx * 0.78, 0.18, -4.7);
      } else {
        /* エンジンノズル内側の発光リング + インテーク上縁ハイライト */
        T(0.43, 0.07, glow, sx * 0.62, 0, 6.16);
        B(1.18, 0.13, 0.14, light, sx * 1.45, 0.22, -0.42);
      }
    }

    /* 増槽タンク / ステルスのチャイン+兵器庫 / prop の胴体下タンク */
    if (stealth) {
      for (const sx of [-1, 1]) {
        B(0.14, 0.1, 5.2, steel, sx * 1.32, 0.18, -2.2, 0, sx * 0.16, 0); // チャイン稜線
        B(1.1, 0.06, 3.2, dark, sx * 0.85, -0.78, 1.2);                  // 兵器庫パネル
      }
    } else if (prop) {
      CAP(0.45, 2.0, bodyLight, 0, -1.18, 0.7, Math.PI / 2);
      B(0.16, 0.55, 1.1, dark, 0, -0.72, 0.7);
      B(0.08, 0.75, 0.8, accent, 0, -1.18, 2.05);
      T(0.47, 0.05, light, 0, -1.18, 0.2);
    } else {
      for (const sx of [-1, 1]) {
        CAP(0.42, 1.9, bodyLight, sx * 2.25, -1.0, 0.95, Math.PI / 2); // 増槽
        B(0.15, 0.55, 1.0, dark, sx * 2.25, -0.55, 0.95);              // パイロン
        B(0.08, 0.7, 0.75, accent, sx * 2.25, -1.0, 2.15);             // 増槽尾翼
      }
    }

    /* 背面アンテナ + 背面アクセントライン（後方視点での視認性） */
    B(0.09, 0.6, 0.75, dark, 0, 0.98, 1.65, 0.35);
    B(0.17, 0.07, 3.2, accent, 0, 0.67, 1.35, 0.055);
    if (prop) S(0.42, bodyDark, 0, 0.85, -0.55, 0.8, 0.75, 1.4); // ヘッドレスト整形
  }

  /* ==========================================================
     ヘリ（heli）
     既存寸法: 胴体中心 (0,0,-.6) r2.1、ガラス (0,.25,-2.6)、
     ブーム y=.45 z=1.1..8.1、尾翼 (0,1.1,8)、ポッド (±2.5,-.7,-.4)
     ========================================================== */
  function heliDetail() {
    /* 窓枠: ガラス楕円体に沿うリング4本（中央縦・横・断面2本） */
    T(1.26, 0.055, dark, 0, 0.25, -2.6, 0, Math.PI / 2, 0, 1.246, 1, 1);   // 中央縦フレーム
    T(1.24, 0.05, dark, 0, 0.82, -2.6, Math.PI / 2, 0, 0, 1, 1.11, 1);     // 横フレーム
    T(1.18, 0.055, dark, 0, 0.25, -3.3, 0, 0, 0, 1.06, 0.94, 1);           // 前部断面
    T(1.28, 0.05, dark, 0, 0.25, -2.2, 0, 0, 0, 1.05, 0.94, 1);            // 後部断面
    /* ワイパー風ライン + ピボット */
    for (const sx of [-1, 1]) {
      bar(sx * 0.42, -0.45, -3.88, sx * 1.0, 0.75, -3.56, 0.04, dark);
      S(0.09, steel, sx * 0.42, -0.45, -3.9);
    }
    /* テールローター（静的・ガードリング付き。name は付けない） */
    C(0.17, 0.17, 0.4, steel, -0.42, 1.35, 8, 0, 0, Math.PI / 2);
    B(0.07, 2.35, 0.3, dark, -0.48, 1.35, 8, 0.7, 0, 0);
    B(0.07, 2.35, 0.3, dark, -0.48, 1.35, 8, -0.7, 0, 0);
    T(1.28, 0.06, accent, -0.48, 1.35, 8, 0, Math.PI / 2, 0);
    /* 機首下センサーポッド（FLIR風） */
    C(0.16, 0.2, 0.6, dark, 0, -1.15, -3.0);
    S(0.48, dark, 0, -1.6, -3.1);
    S(0.24, glowCyan, 0, -1.62, -3.5, 1, 1, 0.6);
    /* 右舷ホイスト（ドラム・アーム・支柱・ケーブル・フック） */
    C(0.34, 0.34, 0.55, dark, 2.02, 1.0, -0.6, 0, 0, Math.PI / 2);
    bar(1.9, 1.05, -0.6, 3.3, 1.28, -0.6, 0.09, steel);
    bar(1.95, 0.15, -0.6, 3.25, 1.22, -0.6, 0.06, steel);
    C(0.025, 0.025, 1.7, dark, 3.3, 0.42, -0.6);
    K(0.16, 0.45, accent, 3.3, -0.62, -0.6, Math.PI);
    /* エンジン排気口（左右）+ 発光する内側 */
    for (const sx of [-1, 1]) {
      C(0.3, 0.36, 1.15, dark, sx * 1.18, 1.62, 0.95, Math.PI / 2 + 0.18);
      D(0.26, glowSoft, sx * 1.18, 1.52, 1.54);
      /* ポッド側面の発光ストライプ + 編隊灯 */
      B(0.07, 0.3, 3.3, glow, sx * 3.07, -0.55, -0.4);
      S(0.13, sx < 0 ? glowRed : glowGreen, sx * 3.02, -0.05, -2.15);
      /* スキッド支柱（前後） */
      bar(sx * 1.25, -1.35, -1.9, sx * 1.5, -2.28, -1.9, 0.07, dark);
      bar(sx * 1.35, -1.25, 1.15, sx * 1.5, -2.28, 1.15, 0.07, dark);
    }
    /* ローターマスト整形 + ハブキャップ */
    C(0.42, 0.78, 0.8, bodyDark, 0, 1.92, -0.4);
    S(0.36, accent, 0, 2.32, -0.4, 1, 0.65, 1);
    /* テールブームの白帯リング2本 */
    T(0.68, 0.055, light, 0, 0.45, 3.0);
    T(0.58, 0.055, accent, 0, 0.45, 5.0);
    /* ワイヤーカッター（上下） */
    K(0.16, 0.75, dark, 0, 1.72, -3.15, -0.5, 0, 0, 0.4, 1, 1);
    K(0.16, 0.7, dark, 0, -1.72, -2.9, Math.PI - 0.5, 0, 0, 0.4, 1, 1);
  }

  /* ==========================================================
     ドラゴン系（dragon / azure / phoenix）
     既存寸法: 体節 z=-4.6..6.9、頭 (0,.35,-5.6)、目 (±.82,.77,-6.55)、
     翼付け根 (±1.1,1.15,-1.8) 翼端 x=±10.3。azure は翼・脚なし。
     ========================================================== */
  function dragonDetail(kind) {
    const azure = kind === 'azure';
    const phoenix = kind === 'phoenix';
    const segR = t => (azure ? 1.05 : 1.55) * (1 - t * 0.62) * (1 + Math.sin(t * Math.PI) * 0.28);
    const segY = t => Math.sin(t * 5.2) * 0.35;
    const segZ = t => -4.6 + t * 11.5;

    /* 鱗の重なり: 体節の継ぎ目リング（節の段差を強調） */
    const ringN = azure ? 7 : 6;
    for (let i = 1; i <= ringN; i++) {
      const t = i / (ringN + 1);
      const mat = i % 2 ? belly : (phoenix ? gold : accentSoft);
      T(segR(t) * 1.02, 0.07, mat, 0, segY(t), segZ(t), 0, 0, 0, 1, 0.92, 1);
    }
    /* 背中の鱗板・鬣状フィン列（扁平コーンを後傾） */
    const plateN = azure ? 6 : 5;
    for (let i = 0; i < plateN; i++) {
      const t = (i + 0.5) / plateN;
      K(0.46, 1.2, i % 2 ? bodyDark : accent, 0, segY(t) + segR(t) * 0.98, segZ(t),
        -0.55, 0, 0, 0.38, 1, 1, 6);
    }
    /* 頭後ろの鬣（たてがみ）扇フィン5枚 */
    for (let i = 0; i < 5; i++) {
      const k = i - 2;
      K(0.4, 1.55 - Math.abs(k) * 0.18, accent, k * 0.62, 1.15 - Math.abs(k) * 0.18, -4.35,
        -0.7, 0, -k * 0.38, 0.35, 1, 1, 6);
    }
    /* 目の周りの発光リング + 眉の隆起 + 鼻孔の発光 */
    for (const sx of [-1, 1]) {
      T(0.37, 0.055, glow, sx * 0.86, 0.78, -6.58, 0, sx * 0.45, 0);
      B(0.75, 0.2, 0.55, bodyDark, sx * 0.82, 1.18, -6.45, 0.15, 0, -sx * 0.35);
      S(0.1, glow, sx * 0.34, 0.28, -8.38);
      if (!azure) K(0.16, 1.0, bone, sx * 0.6, -0.62, -8.05, Math.PI); // 大牙（質感差）
    }
    /* 胸腹部の発光鱗板2枚（正面・下方からの視認性） */
    S(0.55, accentSoft, 0, -1.08, -3.4, 1.15, 0.38, 1.25);
    S(0.55, accentSoft, 0, -1.16, -2.05, 1.15, 0.38, 1.25);

    if (!azure) {
      /* 翼膜の血管風ライン: 前縁2分割 + 膜内1本（左右）+ 翼爪 */
      for (const sx of [-1, 1]) {
        bar(sx * 1.25, 1.3, -2.0, sx * 5.7, 1.62, -3.35, 0.07, glowSoft);
        bar(sx * 5.7, 1.62, -3.35, sx * 10.15, 1.48, -2.9, 0.06, glowSoft);
        bar(sx * 1.35, 1.28, -2.1, sx * 6.7, 1.18, -1.55, 0.05, glowSoft);
        K(0.18, 1.1, bone, sx * 2.15, 1.62, -3.55, -Math.PI / 2.3, 0, sx * 0.2);
        /* 太腿の鱗板 */
        S(0.62, bodyDark, sx * 1.72, -1.55, -1.65, 0.75, 1.05, 1.15);
      }
    } else {
      /* 東洋龍: 体側フィン4枚 + 第二の髭 + 顎鬚 + 角の金環 */
      for (const sx of [-1, 1]) {
        for (let j = 0; j < 2; j++) {
          K(0.55, 1.7, accent, sx * 1.18, 0.15, -0.6 + j * 2.9, 0.9, 0, sx * 1.05, 0.3, 1, 1, 6);
        }
        bar(sx * 0.75, -0.05, -7.9, sx * 2.5, 0.55, -9.3, 0.045, bone);
        T(0.3, 0.06, gold, sx * 0.78, 1.42, -4.95, 0.85, 0, -sx * 0.4);
      }
      K(0.28, 1.3, bone, 0, -1.05, -7.35, Math.PI - 0.35);
    }

    /* 尾の先の装飾 */
    if (phoenix) {
      /* 尾羽の目玉模様（発光スポット3個） */
      for (let i = 0; i < 3; i++) {
        S(0.32, glow, (i - 1) * 0.75, -0.25, 11.8 - Math.abs(i - 1) * 0.5, 1, 1, 0.45);
      }
    } else {
      T(0.58, 0.08, accent, 0, 0.18, 6.85, 0, 0, 0, 1, 0.9, 1);   // 尾基部リング
      S(0.3, glow, 0, 0.28, 9.05);                                // 尾先の発光珠
      for (const sx of [-1, 1]) {
        K(0.5, 1.5, accent, sx * 0.55, 0.25, 8.35, Math.PI / 2, 0, sx * 0.7, 0.35, 1, 1, 6);
      }
    }
  }

  /* ==========================================================
     怪獣系（kaiju / turtle）
     既存寸法: 胴体 (0,.2,.6) r2.7、頭 (0,3.1,-2.1)、目 (±.86,3.52,-3.1)、
     腕爪 (±4.35,-2.45,-1.9)、脚 (±1.65,-3.15,.9)。亀の甲羅 (0,1.15,1.15)。
     ========================================================== */
  function kaijuDetail(turtle) {
    /* 目の発光強化: 眼周リング + 頬の発光亀裂 + 鼻孔 */
    for (const sx of [-1, 1]) {
      T(0.4, 0.06, glow, sx * 0.9, 3.54, -3.16, 0, sx * 0.45, 0);
      bar(sx * 1.02, 3.05, -3.55, sx * 1.18, 2.55, -2.75, 0.05, glow);
      S(0.11, glow, sx * 0.36, 3.0, -5.02);
      /* 肩の隆起 + 大型化した親指爪 */
      S(0.85, bodyDark, sx * 2.55, 1.55, -0.75, 0.8, 0.95, 1.15);
      K(0.27, 1.75, bone, sx * 4.72, -2.62, -2.25, -1.2, 0, sx * 0.25);
      /* 足（既存は脚のみ）+ 足指爪2本 */
      S(0.88, bodyDark, sx * 1.82, -4.92, 0.45, 1, 0.42, 1.45);
      for (let j = 0; j < 2; j++) {
        K(0.19, 1.15, bone, sx * 1.82 + (j - 0.5) * 0.72, -5.02, -0.95, -1.85);
      }
    }

    if (turtle) {
      /* 甲羅の縁取り（大リング）+ 天頂リング + 放射状の紋様リブ6本 */
      T(3.6, 0.18, accent, 0, 1.0, 1.15, Math.PI / 2, 0, 0, 1.04, 1.16, 1);
      T(1.1, 0.08, glow, 0, 3.62, 1.15, Math.PI / 2);
      for (let i = 0; i < 6; i++) {
        const a = i / 6 * Math.PI * 2 + 0.3;
        bar(0, 3.68, 1.15, Math.cos(a) * 3.25, 2.45, 1.15 + Math.sin(a) * 3.65, 0.065, light);
      }
      /* 甲羅プレート中心の発光ドット5個（既存プレート位置に合わせる） */
      for (let i = 0; i < 9; i += 2) {
        const a = i / 9 * Math.PI * 2;
        S(0.23, glow, Math.cos(a) * 1.95, 3.33 - Math.abs(Math.cos(a)) * 0.55, 1.15 + Math.sin(a) * 2.25);
      }
      /* 首の皺リング + 腹部の皺2本 + 甲羅後部の発光ベント3個 */
      T(1.32, 0.1, bodyDark, 0, 2.5, -1.85, 0.55, 0, 0, 1, 0.92, 1);
      T(2.28, 0.1, bodyDark, 0, 0.2, -1.65, 0, 0, 0, 1, 1.05, 1);
      T(2.72, 0.11, bodyDark, 0, 0.2, -0.35, 0, 0, 0, 1, 1.05, 1);
      S(0.34, glow, -1.25, 1.25, 5.12, 1, 1, 0.45);
      S(0.38, glow, 0, 1.25, 5.36, 1, 1, 0.45);
      S(0.34, glow, 1.25, 1.25, 5.12, 1, 1, 0.45);
    } else {
      /* 皮膚の皺: 胴体リング3本 + 太腿の隆起 */
      T(2.28, 0.1, bodyDark, 0, 0.2, -1.65, 0, 0, 0, 1, 1.05, 1);
      T(2.72, 0.11, bodyDark, 0, 0.2, -0.35, 0, 0, 0, 1, 1.05, 1);
      T(2.78, 0.11, bodyDark, 0, 0.2, 0.95, 0, 0, 0, 1, 1.05, 1);
      for (const sx of [-1, 1]) S(0.9, bodyDark, sx * 1.95, -2.55, 0.75, 0.75, 1.1, 1.15);
      /* 背びれの発光コア列（中央6個）+ 側列ドット4個 */
      for (let i = 0; i < 6; i++) {
        const t = i / 5;
        S(0.3 - t * 0.12, glow, 0, 3.35 - t * 2.05, -1.05 + t * 5.1);
      }
      for (const sx of [-1, 1]) {
        for (let i = 0; i < 2; i++) S(0.17, glow, sx * 0.95, 2.55 - i * 0.75, -0.2 + i * 1.9);
      }
      /* 胸部発光コア + 金環（正面の目印） */
      S(0.56, glow, 0, -0.25, -2.72, 1, 1.3, 0.38);
      T(0.74, 0.08, accent, 0, -0.25, -2.78, 0, 0, 0, 1, 1.18, 1);
      /* 尾の節リング3本 + 尾先スパイク */
      T(0.88, 0.08, bodyDark, 0, -1.22, 5.6, -0.09);
      T(0.67, 0.07, bodyDark, 0, -1.06, 7.4, -0.09);
      T(0.48, 0.06, accent, 0, -0.91, 9.1, -0.09);
      K(0.42, 1.9, accent, 0, -0.72, 10.85, Math.PI / 2.1, 0, 0, 0.35, 1, 1, 6);
    }
  }

  /* ==========================================================
     ヒーロー系（hero / angel）
     既存寸法: 水平飛行姿勢。頭 (0,1.75,-1.55)、胸 (0,.95,-.85)、
     コア (0,.82,-1.72)、拳 (±1.95,.42,-3.55)、脚 (±.62,-.05,2.45)、
     マントは z=.35..6.7。angel は光翼 + 光輪。
     ========================================================== */
  function heroDetail(angel) {
    /* 胸部アーマーの分割ライン（横2・縦2）+ 胸板 + コア金環 */
    B(1.75, 0.1, 0.1, gold, 0, 1.38, -1.58, 0.18);
    B(1.55, 0.1, 0.1, gold, 0, 0.3, -1.52, -0.18);
    for (const sx of [-1, 1]) {
      B(0.1, 1.15, 0.1, gold, sx * 0.78, 0.85, -1.55, 0, 0, -sx * 0.18);
      S(0.54, bodyLight, sx * 0.58, 1.16, -1.52, 1.05, 0.78, 0.38);
    }
    T(0.6, 0.08, gold, 0, 0.82, -1.82, -0.17);

    for (const sx of [-1, 1]) {
      /* 肩アーマー大型化（金パウルドロン + 縁リング） */
      S(0.96, gold, sx * 1.58, 1.28, -0.72, 1.12, 0.62, 1.12);
      T(0.8, 0.09, accent, sx * 1.58, 1.08, -1.02);
      /* グローブ色分け: 手首カフ + 前腕ガード */
      T(0.5, 0.13, gold, sx * 1.9, 0.45, -2.95);
      S(0.55, bodyLight, sx * 1.82, 0.92, -2.15, 0.85, 0.42, 1.55);
      /* ブーツ色分け: 足首カフ + 脛ガード */
      T(0.54, 0.14, gold, sx * 0.62, -0.02, 3.8);
      S(0.52, bodyLight, sx * 0.62, 0.4, 2.85, 0.82, 0.4, 1.6);
      /* 耳ガード */
      S(0.26, gold, sx * 0.8, 1.72, -1.52, 0.55, 1, 1);
    }

    /* ベルト（金環 + 発光バックル + ポーチ2個） */
    T(1.1, 0.15, gold, 0, 0.62, 0.92, -0.17, 0, 0, 1, 0.96, 1);
    B(0.58, 0.18, 0.5, glow, 0, -0.52, 0.98);
    for (const sx of [-1, 1]) B(0.34, 0.5, 0.62, bodyDark, sx * 1.12, 0.5, 0.95);

    /* 頭部: バイザー帯 + 頭頂フィンの発光縁 */
    B(1.08, 0.2, 0.16, dark, 0, 2.04, -2.16, 0.25);
    B(0.2, 0.13, 1.25, glow, 0, 3.08, -1.22, 0.32);

    if (!angel) {
      /* マントの縁取り（側縁2分割×左右）+ 肩留め金具 */
      for (const sx of [-1, 1]) {
        bar(sx * 1.3, 1.22, 0.45, sx * 1.88, 1.72, 4.55, 0.065, gold);
        bar(sx * 1.88, 1.72, 4.55, sx * 0.72, 2.0, 6.65, 0.065, gold);
        S(0.21, gold, sx * 1.02, 1.38, -0.6);
      }
      /* 背面の発光ライン + 背面エンブレム環（後方視点用） */
      B(0.18, 0.09, 2.7, accent, 0, 1.56, 0.75, 0.08);
      T(0.46, 0.07, glow, 0, 1.48, 0.05, Math.PI / 2 - 0.1);
    } else {
      /* 光翼の二重化: 既存羽根列の後ろに小羽根列4枚×左右 */
      const feather = M(0xffffff, 0.4, 0.2, { emissive: flame, emissiveIntensity: 0.45 });
      for (const sx of [-1, 1]) {
        for (let f = 0; f < 4; f++) {
          K(0.44, 3.7 - f * 0.32, feather,
            sx * (1.95 + f * 0.68), 1.62 - f * 0.22, 1.05 + f * 0.3,
            0, 0, sx * (2.02 - f * 0.12), 0.5, 1, 0.15, 6);
        }
        S(0.34, glow, sx * 0.95, 1.32, 0.15); // 翼付け根の発光珠
      }
      /* 光輪の二重化（傾けた第二の輪） */
      T(1.28, 0.05, glow, 0, 3.08, -1.55, Math.PI / 2.3 + 0.38);
    }
  }

  /* ==========================================================
     メカ（mech）: ステルス機体 + 腕/脚/キャノン/センサーアイ
     ========================================================== */
  function mechDetail() {
    /* センサーアイ強化: 眉アーマー + 頬センサー + 機首ピトー */
    B(1.45, 0.28, 0.35, dark, 0, 0.92, -4.62, 0.15);
    for (const sx of [-1, 1]) S(0.17, glow, sx * 0.78, 0.55, -4.55);
    C(0.035, 0.035, 1.3, steel, 0, 0, -8.9, Math.PI / 2);
    K(0.09, 0.42, accent, 0, 0, -9.7, -Math.PI / 2);

    for (const sx of [-1, 1]) {
      /* 肩部ミサイルポッド（本体 + 発射口2 + アクセント帯） */
      B(0.95, 0.75, 2.3, dark, sx * 2.0, 0.68, 0.15);
      C(0.16, 0.16, 0.35, glow, sx * 2.0 - 0.22, 0.68, -1.05, Math.PI / 2);
      C(0.16, 0.16, 0.35, glow, sx * 2.0 + 0.22, 0.68, -1.05, Math.PI / 2);
      B(0.99, 0.16, 2.34, accent, sx * 2.0, 0.36, 0.15);
      /* 主翼上面の装甲パネル2枚 + 前縁発光ライン */
      B(1.7, 0.12, 1.5, bodyDark, sx * 3.1, 0.24, 1.15, 0, -sx * 0.12, 0);
      B(1.4, 0.12, 1.2, steel, sx * 4.9, 0.24, 1.75, 0, -sx * 0.12, 0);
      B(5.85, 0.07, 0.16, glow, sx * 3.5, 0.22, -0.18, 0, -sx * 0.295, 0);
      /* キャノン砲口リング + 前腕/脛アーマー + 脚部発光ライン */
      T(0.42, 0.08, glow, sx * 2.3, -0.3, -3.9);
      S(0.62, bodyDark, sx * 2.15, 0.05, -1.15, 1, 0.55, 1.7);
      S(0.68, bodyDark, sx * 1.05, -0.25, 3.35, 0.95, 0.5, 1.7);
      B(0.14, 0.1, 2.6, glow, sx * 1.05, 0.08, 3.2);
      /* 尾翼発光ストリップ + 編隊灯 */
      B(0.2, 0.15, 2.0, glow, sx * 1.24, 1.5, 4.4, 0, 0, -sx * 0.28);
      S(0.12, sx < 0 ? glowRed : glowGreen, sx * 6.32, 0.82, 1.15);
    }

    /* 背部バックパック + 後面発光ベント2個 */
    B(1.7, 0.75, 2.5, dark, 0, 1.02, 2.75, 0.06);
    for (const sx of [-1, 1]) B(0.28, 0.5, 0.12, glow, sx * 0.45, 1.05, 4.03);
    /* 背面コア（台座 + 発光ディスク） */
    C(0.42, 0.48, 0.3, dark, 0, 0.72, 0.95);
    C(0.34, 0.34, 0.14, glow, 0, 0.9, 0.95);
  }

  switch (craft.arch) {
    case 'stealth': fighterDetail('stealth'); break;
    case 'prop':    fighterDetail('prop'); break;
    case 'heli':    heliDetail(); break;
    case 'dragon':  dragonDetail('dragon'); break;
    case 'azure':   dragonDetail('azure'); break;
    case 'phoenix': dragonDetail('phoenix'); break;
    case 'kaiju':   kaijuDetail(false); break;
    case 'turtle':  kaijuDetail(true); break;
    case 'hero':    heroDetail(false); break;
    case 'angel':   heroDetail(true); break;
    case 'mech':    mechDetail(); break;
    case 'fighter':
    default:        fighterDetail('fighter'); break;
  }
  return count;
}
