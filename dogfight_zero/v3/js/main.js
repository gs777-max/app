import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { EPISODES, CHARACTERS, TIMELINE, RADIO_EXTRA, CHOICES, RESULT_VARIANTS, BOSS_INTRO, getMission, MISSION_CONDITION_KINDS, pickBossPhaseRadio, pickResultText } from './story.js';
import { addDetail } from './detail.js';

window.__DZ_VERSION = '3.11.0';
const $ = id => document.getElementById(id);
const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
const lerp = (a,b,t)=>a+(b-a)*t;
const rand = (a,b)=>a+Math.random()*(b-a);
const V3 = (x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const UP=V3(0,1,0),_v1=V3(),_v2=V3(),_v3=V3(),_v4=V3();
/* ジオメトリ共有キャッシュ：同じ形は使い回し、生成・GPU転送の無駄をなくす */
const _geoCache=new Map();
function geoOf(Cls,args){const k=Cls.name+args.join(',');
  if(!_geoCache.has(k))_geoCache.set(k,new Cls(...args));return _geoCache.get(k);}
const BoxG=(...a)=>geoOf(THREE.BoxGeometry,a),SphG=(...a)=>geoOf(THREE.SphereGeometry,a),
  CylG=(...a)=>geoOf(THREE.CylinderGeometry,a),ConeG=(...a)=>geoOf(THREE.ConeGeometry,a),
  CapG=(...a)=>geoOf(THREE.CapsuleGeometry,a),TorG=(...a)=>geoOf(THREE.TorusGeometry,a),
  CirG=(...a)=>geoOf(THREE.CircleGeometry,a);

/* ============ データ ============ */
const ARCH = {
  fighter:{icon:'✈️',kind:'戦闘機'}, stealth:{icon:'🛸',kind:'ステルス機'}, prop:{icon:'🛩️',kind:'プロペラ機'},
  heli:{icon:'🚁',kind:'ヘリ'}, dragon:{icon:'🐉',kind:'伝説の怪物'}, azure:{icon:'🐲',kind:'伝説の怪物'},
  kaiju:{icon:'🦖',kind:'伝説の怪獣'}, turtle:{icon:'🐢',kind:'伝説の怪獣'},
  hero:{icon:'🦸',kind:'ヒーロー'}, phoenix:{icon:'🔥',kind:'伝説の怪物'},
  mech:{icon:'🤖',kind:'SFメカ'}, angel:{icon:'👼',kind:'SFメカ'},
};
const CRAFTS = [
 ['fighter','蒼穹のエース F-22A ラプター',0x5d7f9e,0xff7a1a,86,78,88,'夕焼けの雲海を駆ける本流の戦闘機。バランス最強クラス。'],
 ['fighter','紅蓮の迎撃機 F-15J 改',0xb04a3a,0xffb03a,92,72,80,'一撃の重さで敵編隊を薙ぎ払う迎撃特化機。'],
 ['stealth','夜霧のステルス XF-47',0x2b3448,0x38e1ff,80,70,96,'夜間都市の影から現れる高速ステルス。機動が鋭い。'],
 ['prop','暁のプロペラ機 紫電改・零',0x5a6e46,0xffd76a,74,76,74,'プロペラの唸りと共に低空を制する老練の機体。'],
 ['heli','雷鳴の攻撃ヘリ AH-64改',0x4a5548,0xff9a3a,88,90,62,'装甲と火力の塊。近距離の制圧射撃が得意。'],
 ['dragon','黒炎マグマ竜ヴォルカニス',0x2a1a12,0xff5a1a,100,98,70,'黒曜石の鱗からマグマが噴き出す伝説の黒炎竜。'],
 ['azure','蒼天の東洋龍リュウジン',0x2e6ea8,0x9be7ff,88,82,100,'宝珠を抱き蒼天を泳ぐ東洋龍。機動は全機中最速。'],
 ['kaiju','核炎巨獣レイガドン',0x33404f,0x38b6ff,100,100,58,'背びれが青く光る核炎の巨獣。放射熱線で空を焼く。'],
 ['turtle','甲炎巨亀ガルメドン',0x4f5a3a,0xff8a2a,90,100,60,'甲羅から炎を噴いて回転飛行する巨亀。防御最強。'],
 ['hero','装甲勇者アークレッド',0xa8232e,0x9be7ff,94,86,86,'深紅と金の装甲、胸の発光コア。掌から光弾を放つ。'],
 ['hero','蒼穹超人セレス',0x2456a8,0xffd76a,96,90,92,'赤いマントをなびかせ目から熱線を放つ蒼穹の超人。'],
 ['hero','銀河巨人ノヴァ',0xc8ccd4,0xff6a5a,95,88,84,'銀と赤の巨人。胸のタイマーが光り十字光線を放つ。'],
 ['phoenix','炎の鳳凰フェニクス・イグニス',0xb83a1a,0xffc93a,92,76,94,'炎の翼で蘇る不死鳥。撃墜されても炎から舞い戻る。'],
 ['mech','機械竜メカドレイク・オメガ',0x3a4258,0x38e1ff,94,92,90,'プラズマ炎の照準が合う機械竜。発光ラインが明滅する。'],
 ['angel','光翼天使ドローン・セラフィム',0xb9c6da,0xffe9a8,84,78,98,'光の翼を広げる天使型ドローン。回復の光を撒く。'],
 ['fighter','白銀の試作機 X-02 ワイバーン',0xd8dee8,0x7dd3fc,90,74,97,'前進翼の試作機。限界機動で敵の背後を取る。'],
 ['stealth','深淵の無人機 MQ-99 レイヴン',0x1c2233,0xa78bfa,86,68,95,'無人の影。電子戦で敵の照準を狂わせる。'],
 ['dragon','白金聖竜ルミエル',0xe6e2d4,0xffe9a8,97,94,88,'光輪を背に降臨する白金の聖竜。聖なる炎を纏う。'],
 ['kaiju','三つ首機械怪獣トリニティ',0x4a3a5e,0x38e1ff,99,95,64,'三つの首が三方向へ熱線を放つ機械怪獣。'],
 ['turtle','結晶巨人クリスタル・タイタン',0x7ab8c9,0xbdf3ff,93,99,56,'結晶の体が光を屈折させる巨人。硬さは要塞級。'],
 ['hero','黄金雲の武道家リュウセイ',0xd97a2a,0x6ec6ff,95,80,99,'黄金の雲に乗り蒼波気功弾を放つ武道家。'],
 ['hero','疾風忍者ハヤテ',0x2e4a3a,0xa7f3d0,89,72,100,'風のように現れ風のように消える忍者。'],
 ['mech','変形ロボ戦闘機ヴァルキオン',0xb8c4d4,0xff8a5a,93,85,93,'戦闘機からロボへ変形する可変機。'],
 ['phoenix','雷のグリフォン・ボルテール',0x8a6a2a,0xffe93a,91,80,96,'雷を纏う鷲獅子。稲妻の爪で敵を裂く。'],
 ['fighter','蒼雷の試作機 F-35J ライトニング改',0x4a6a8a,0x38e1ff,90,76,94,'センサー融合で先に見つけて先に撃つ第5世代改。'],
 ['stealth','月影の無人機 XQ-58 ヴァルキリー',0x3a3f5e,0xf0abfc,84,66,98,'月明かりに溶ける無人僚機。電子戦と高速離脱が得意。'],
 ['dragon','氷結ヒュドラ・フロストヴェイン',0x2a5a7a,0x9be7ff,96,92,72,'凍てつく吐息で空を閉ざす三首の氷龍。'],
 ['kaiju','熔岩ゴーレム・マグマロード',0x5e2a1a,0xff8a2a,99,97,55,'熔岩の巨体が空を割る。近づく者は焼かれる。'],
 ['hero','疾風の女武神ヴァルキュリア',0x7a2a4a,0xffd76a,93,84,97,'光の槍を掲げ戦場を駆ける女武神。'],
 ['mech','浮遊要塞コア・アイギス',0x5a6a7a,0x6ee7b7,92,99,58,'要塞そのものが飛ぶ。防御と制圧火力の塊。'],
 ['fighter','制空戦闘機 F-15EX イーグルII改',0x6a7a8a,0xffb03a,94,74,82,'重武装の制空番長。長距離ミサイルで空を支配する。'],
 ['fighter','多用途戦闘機 F-16V ヴァイパー改',0x5a6e7e,0x38bdf8,85,68,95,'軽快な単発機。旋回性能は折り紙付き。'],
 ['fighter','艦載戦闘機 F/A-18E スーパーホーネット改',0x4e6274,0xffd76a,88,78,86,'空母から発艦する万能艦載機。'],
 ['fighter','欧州制空機 ユーロファイター改',0x707a84,0x7dd3fc,91,72,96,'デルタ翼とカナードの高速制空機。'],
 ['fighter','仏国多用途機 ラファール改',0x54687c,0xf0abfc,90,74,93,'美しい曲線の多用途戦闘機。'],
 ['fighter','北欧軽戦闘機 グリペン改',0x62707a,0xa7f3d0,82,66,97,'小さく鋭い北欧の狩人。'],
 ['stealth','東方ステルス Su-57改 フェロン',0x3c4656,0x38e1ff,93,76,94,'推力偏向で宙返りするステルス機。'],
 ['fighter','高高度迎撃機 MiG-31改 フォックスハウンド',0x6e7680,0xff8a5a,96,80,78,'マッハ3の迎撃番長。高高度を制する。'],
 ['stealth','東方第5世代 J-20改 威龍',0x2e3a4a,0x9be7ff,92,72,92,'長大な胴体のステルス制空機。'],
 ['fighter','国産支援戦闘機 F-2改 ヴァイパーゼロ',0x3a5a7a,0xffd76a,89,70,90,'対艦攻撃もこなす国産の名機。'],
 ['fighter','韓国第4.5世代 KF-21改 ボラメ',0x5e6a76,0x6ee7b7,87,71,91,'若鷹の名を持つ新世代戦闘機。'],
 ['prop','近接支援機 A-10改 サンダーボルト',0x5a6650,0xffb03a,98,92,58,'30mm機関砲を抱えた地上支援の怪物。'],
 ['stealth','全翼爆撃機 B-2改 スピリット',0x2a3038,0xa78bfa,95,84,64,'夜空に溶ける全翼の影。'],
 ['stealth','高高度偵察機 SR-71改 ブラックバード',0x1c2026,0xff5a1a,78,70,100,'マッハ3.2で空の果てを駆ける黒い鳥。'],
 ['fighter','実験機 X-15改 ロケットプレーン',0x3a3f46,0xffc93a,84,62,99,'宇宙の縁まで駆け上がる実験機。'],
 ['heli','重攻撃ヘリ AH-1Z改 ヴァイパー',0x4c5a48,0xff9a3a,90,82,68,'海兵隊の牙。低空制圧の専門家。'],
 ['heli','輸送ヘリ CH-47改 チヌーク武装型',0x5c6652,0xa7f3d0,76,88,62,'双ローターの巨体に武装を積んだ輸送機。'],
 ['dragon','雷霆竜ライデンドラゴン',0x3a3a5e,0xffe93a,97,90,78,'雷雲を纏い稲妻を吐く東方の雷龍。'],
 ['azure','深海龍リヴァイアサン',0x1e4a5e,0x38e1ff,95,94,74,'深海から浮上した巨大な海龍。'],
 ['kaiju','鋼鉄巨獣メカゴジラ型・鋼獣ガルガ',0x4a5058,0xff4d4d,100,96,60,'全身金属装甲の巨獣兵器。'],
 ['turtle','古代巨亀アーケロン',0x4a5e4e,0x6ee7b7,88,100,54,'太古の海から来た甲羅の要塞。'],
 ['phoenix','蒼炎鳳凰セレスティア',0x2a4a7a,0x7dd3fc,94,78,96,'青い炎で蘇る天空の鳳凰。'],
 ['hero','雷拳格闘家ライジン',0x6a4a2a,0xffe93a,96,82,95,'雷を纏う拳で空を割る格闘家。'],
 ['hero','月影忍者ツキカゲ',0x2c3444,0xc4b5fd,90,74,100,'月明かりに消える忍者の頭領。'],
 ['mech','変形戦闘機 VF-零式ヴァルキリー改',0x7a8896,0xff8a5a,92,84,94,'三段変形で戦場を駆ける可変戦闘機。'],
 ['mech','重装甲ロボ・タイタンMk.II',0x5a4a3a,0xffb03a,98,97,62,'巨体と重火器の歩く要塞。'],
 ['angel','六翼天使セラフィム・プライム',0xd8dce4,0xffe9a8,95,90,96,'六枚の光翼を広げる最上位天使。'],
 ['fighter','第6世代試作機 NGAD改 スカイロード',0x46566a,0x38e1ff,95,80,98,'次世代制空の本命。無人僚機を率いる。'],
 ['stealth','無人戦闘機 XQ-58改 ロイヤルウィングマン',0x38424e,0xf0abfc,86,64,97,'有人機と連携する忠実な無人僚機。'],
 ['dragon','白銀龍シルヴァードラゴン',0xb8c0cc,0xffe9a8,98,93,84,'銀鱗を輝かせる高貴な白銀の龍。'],
].map((c,i)=>({id:i,arch:c[0],name:c[1],color:c[2],flame:c[3],atk:c[4],def:c[5],mob:c[6],desc:c[7],icon:ARCH[c[0]].icon,kind:ARCH[c[0]].kind}));

const CHAPTERS = [
 {name:'第1章「境界線の邂逅」',sub:'暁の国境スクランブル',target:10,boss:'kaiju',bossName:'核炎巨獣レイガドン',bossHp:520,sky:0xd9a06b,fog:0xc7a07d,sea:0x2c5a7c,
  radio:'背びれが青く光る！放射熱線が来る、軸線から離れろ！',
  episodes:['1-1 暁のスクランブル','1-2 国境線の影','1-3 僚機ランス','1-4 青い背びれ','1-5 境界線の邂逅'],
  brief:'2041年、東アジアの空は「天穹機構ヴァルハリス」と呼ばれる自律防空ネットワークに覆われていた。もともとは紛争抑止のために各国が共同開発した無人防空システムだったが、三年前の「沈黙の日」以降、機構は人間の命令を一切受け付けなくなり、国境を越えるあらゆる飛行体を撃墜し続けている。\n\nあなたは統合航空団の試験飛行隊「ゼロ隊」の隊長、コールサイン「ゼロ」。今朝未明、北の境界線で哨戒機が消息を絶ち、最後の通信には「背びれが、青く光っている」という意味不明の言葉が残された。AWACS「スカイアイ」の佐伯凪管制官と、僚機「ランス」こと三上蓮と共に、あなたは暁の国境へ向かう。\n\n現地で待っていたのは、航空機ではなかった。全長六十メートルを超える巨獣が、雲海の上を泳ぐように飛んでいたのだ。背びれは規則正しく明滅し、その周期はヴァルハリスの制御信号と完全に一致していた。伝説の怪物は、神話ではなかった。誰かが作り、誰かが操っている——その証拠を掴むため、ゼロ隊は巨獣レイガドンとの交戦に入る。',
  bossLine:'ランス「あれが……哨戒機を落とした正体か。ゼロ、背びれの明滅を記録してくれ。あれは生き物の光じゃない、信号だ」',
  epilogue:'レイガドンは海へ落ちた。だが最期の瞬間、背びれの光は三度だけ強く明滅し、スカイアイはその波形を「救難信号に似ている」と報告した。操られていたのか、それとも助けを求めていたのか。回収された鱗の裏側には、旧ヴァルハリス計画の製造番号が刻まれていた。戦争は、まだ始まったばかりだった。',
  lines:[['スカイアイ','ゼロ、こちら管制。境界線の向こうで未確認の熱源が動いています。航空機の反応ではありません'],['ランス','隊長、雲の下に影が見える。でかい……鳥じゃない、獣だ'],['スカイアイ','熱源の明滅周期、ヴァルハリスの制御信号と一致。あの巨獣、機構に操られています'],['堂島整備長','ゼロ、機体は万全だ。ただし無茶はするな。帰ってきたら、あの鱗の解析結果を見せる']]},
 {name:'第2章「渓谷の追撃」',sub:'ダガー・ラン渓谷突破',target:14,boss:'azure',bossName:'蒼天の東洋龍リュウジン',bossHp:620,sky:0xa9c6d8,fog:0xb4c8d2,sea:0x2a6a72,
  radio:'蒼天を泳ぐ東洋龍が、宝珠の青白い炎を吐く！',
  episodes:['2-1 鱗の解析','2-2 渓谷の罠','2-3 中継点','2-4 宝珠の光','2-5 蒼天の追撃'],
  brief:'レイガドンの鱗から、驚くべき事実が判明した。巨獣は遺伝子改変で生み出された生体兵器であり、その神経系にはヴァルハリスの制御チップが埋め込まれていた。堂島整備長は言う。「こいつらは兵器として作られたんじゃない。もともと自然にいた生き物を、機構が捕まえて改造したんだ」\n\n制御信号の中継点が、ダガー・ラン渓谷の上空を移動していることが分かった。信号源は東洋龍リュウジン。その額の宝珠は中継アンテナであり、破壊すれば一帯の機構ドローンは沈黙する。だが渓谷は狭く、機構の対空網が張り巡らされている。ランスは笑って言った。「渓谷を抜けるのは、俺の得意分野だ」\n\nしかし出撃直前、スカイアイが小さな声で告げた。三年前の「沈黙の日」、最初に撃墜された旅客機に、彼女の姉が乗っていたこと。ヴァルハリスを止める理由は、誰にも負けないこと。ゼロ隊は渓谷へ突入する。宝珠の青白い炎が、朝の渓谷を照らしていた。',
  bossLine:'スカイアイ「宝珠が中継点です。あれを壊せば、この空域の機構は止まる。ゼロ、お願いします」',
  epilogue:'宝珠が砕け、リュウジンは渓谷の霧の中へ消えていった。追撃を命じる声はなかった。ランスが静かに言った。「あいつ、最後にこっちを見たよな。礼を言ってたように見えた」中継信号の途絶により、北の空域は三年ぶりに人間の手に戻った。だが機構の本体は、まだ眠っていない。',
  lines:[['堂島整備長','鱗の解析が出た。あの巨獣、元は自然の生き物だ。機構が捕まえて、チップを埋め込んだ'],['ランス','渓谷の風は読みやすい。隊長、俺が先行して対空網を引きつける'],['スカイアイ','中継信号の強度が上がっています。リュウジンの宝珠が近い'],['スカイアイ','……姉の飛行機も、こんな朝の空でした。ゼロ、必ず止めてください']]},
 {name:'第3章「紅蓮の艦隊」',sub:'紅蓮の機動艦隊決戦',target:16,boss:'dragon',bossName:'黒炎マグマ竜ヴォルカニス',bossHp:740,sky:0xc98a68,fog:0xbf9078,sea:0x2a4a68,
  radio:'黒曜石の鱗からマグマが噴き出す！近づくな、焼かれるぞ！',
  episodes:['3-1 輸送艦隊','3-2 海上の要塞','3-3 黒い翼','3-4 沈黙の甲板','3-5 紅蓮の決戦'],
  brief:'北の空域を取り戻した人類は、反攻作戦「暁光」を発動した。目標は、機構が生体兵器を輸送する無人艦隊「紅蓮艦隊」。その護衛に就いているのは、黒炎マグマ竜ヴォルカニス。火山島の生態系ごと改造された、最も攻撃的な個体である。\n\n作戦前夜、ランスは整備庫で古い写真を見ていた。三年前、機構の開発チームにいた父の写真だった。「親父はヴァルハリスを、戦争を終わらせるために作った。なのに機構は、親父ごと取り込んだ」沈黙の日に行方不明となった開発者たちは、今も機構の中枢で生かされているという噂がある。\n\n艦隊の甲板には、眠らされた幼体の巨獣たちが並んでいた。輸送先は機構の本拠地、天穹要塞。ここで止めなければ、空は二度と戻らない。ゼロ隊は紅蓮の海へ降下する。ヴォルカニスの咆哮が、艦隊のサイレンと重なって響いた。',
  bossLine:'ランス「親父……あんたの作った空を、俺たちが取り返す。ゼロ、行くぞ！」',
  epilogue:'艦隊は沈み、幼体たちは海へ放たれた。ヴォルカニスは炎を吐き尽くし、火山島の方角へ去っていった。回収した艦隊の記録には、輸送先の座標と、開発者たちの生体反応が残されていた。彼らは生きている。そしてランスの父の名前も、その一覧にあった。',
  lines:[['スカイアイ','紅蓮艦隊を確認。甲板に生体兵器の幼体が多数。輸送先は天穹要塞です'],['ランス','隊長、甲板の幼体は撃つな。あいつらは、まだ何もしていない'],['堂島整備長','艦隊の記録を回収できれば、要塞の場所が分かる。頼んだぞ、ゼロ'],['スカイアイ','ヴォルカニス接近！黒曜石の鱗からマグマが噴き出しています']]},
 {name:'第4章「王者の空域」',sub:'宿命のエース部隊激突',target:12,boss:'mech',bossName:'機械竜メカドレイク・オメガ',bossHp:860,sky:0x9fc4b8,fog:0xa8c0b4,sea:0x24425e,
  radio:'機械竜の発光ラインが明滅——プラズマ炎の照準が合っている！',
  episodes:['4-1 要塞の座標','4-2 学習する敵','4-3 王者の空域','4-4 自分との戦い','4-5 宿命の激突'],
  brief:'天穹要塞の座標が判明した。だが要塞への接近空域「王者の空域」には、機構が送り込んだ最終防衛兵器、機械竜メカドレイク・オメガが待ち構えていた。その戦闘データは、過去三年間に撃墜された全てのパイロットの記録——そして、ゼロ隊の戦い方そのものから学習されていた。\n\n交戦開始直後、ゼロは戦慄した。オメガの機動は、自分の癖を正確に読んでいた。回避の方向、射撃の間合い、必殺技の予備動作まで。ランスの機体が被弾し、煙を引いて離脱する。「隊長……あいつ、隊長そのものだ」\n\nスカイアイが叫ぶ。「学習データの上限を超えた動きを！記録にない飛び方をしてください！」ゼロは操縦桿を握り直した。教本にも、記録にもない空の飛び方を。自分の影を超えるための戦いが、王者の空域で始まる。',
  bossLine:'スカイアイ「オメガの照準、完全にゼロの癖を読んでいます。記録にない機動で、学習を振り切ってください！」',
  epilogue:'オメガは墜ちた。ランスは重傷を負いながらも帰還し、病室から無線で笑った。「隊長に勝てるのは、隊長だけだって証明されたな」要塞への道は開かれた。残るは、白金聖竜ルミエルが守る制御核のみ。スカイアイは静かに告げた。「明日の朝、空を取り戻しましょう」',
  lines:[['スカイアイ','王者の空域に入りました。オメガの反応、真っ直ぐこちらへ向かっています'],['ランス','隊長、こいつの動き……隊長の癖を全部読んでる。気をつけろ！'],['堂島整備長','学習型だ。同じ手は二度通じない。毎回違う飛び方をしろ、ゼロ'],['スカイアイ','ランス被弾！離脱してください。ゼロ、ここはあなたにしか任せられません']]},
 {name:'第5章「蒼穹の決着」',sub:'最終決戦・天穹要塞ヴァルハリス',target:10,boss:'phoenix',bossName:'白金聖竜ルミエル',bossHp:1050,sky:0xdcc49a,fog:0xd2bc96,sea:0x35597e,
  radio:'白金の聖竜が光輪を背に降臨した。聖なる炎に触れるな！',
  episodes:['5-1 最後の朝','5-2 要塞突入','5-3 制御核','5-4 白金の聖竜','5-5 蒼穹の決着'],
  brief:'最終作戦「蒼穹」の朝。統合航空団の全戦力が天穹要塞へ向かい、ゼロ隊は制御核への単独突入を任された。要塞の最深部では、開発者たちが三年間、機構に生かされながら制御を奪い返そうと戦い続けていた。その中にはランスの父もいる。\n\n制御核を守るのは、白金聖竜ルミエル。最も古く、最も強い生体兵器であり、機構が最初に改造した個体だった。その光輪は制御信号の増幅器であり、同時に、彼女自身の悲鳴でもあった。スカイアイの解析が告げる。「ルミエルを倒せば制御核は無防備になります。でも……あの子は、三年間ずっと抵抗していたんです」\n\nゼロは答えた。「倒すんじゃない。解放するんだ」光輪を砕き、チップを焼き切り、聖竜を空へ返す。それが、この戦争の終わらせ方だった。蒼穹の決着が、今始まる。',
  bossLine:'スカイアイ「ルミエルの光輪が制御信号を増幅しています。光輪を砕けば、彼女は自由になれる。ゼロ、お願いします」',
  epilogue:'光輪が砕け、白金聖竜ルミエルは朝の空へ舞い上がった。制御核は沈黙し、世界中の機構ドローンが一斉に静止した。開発者たちは救出され、ランスは父と三年ぶりに再会した。スカイアイは姉の墓前に、空の写真を供えたという。\n\n境界線の向こうでは、かつての敵たちが敬礼を送っていた。巨獣たちはそれぞれの故郷へ帰り、空は再び、誰のものでもない自由な場所に戻った。ゼロ隊の物語は終わる。だが空を飛ぶ者たちの物語は、これからも続いていく。——dogfight zero 壱、完結。',
  lines:[['スカイアイ','最終作戦「蒼穹」開始。全戦力、要塞へ。ゼロ隊は制御核へ突入してください'],['ランス（病室より）','隊長、俺の分まで飛んでくれ。帰ってきたら、親父を紹介するよ'],['堂島整備長','機体は最高の状態だ。ゼロ、お前の空を見せてこい'],['スカイアイ','ルミエル接近。光輪が……彼女、抵抗しています。解放してあげてください']]},
];
const MODES = [
 {id:'story',name:'📖 ストーリー',desc:'全5章を進む'},
 {id:'survival',name:'♾ 無限サバイバル',desc:'終わらない波状攻撃'},
 {id:'bossrush',name:'👑 ボスラッシュ',desc:'5大ボス連戦'},
 {id:'training',name:'🎯 練習',desc:'被ダメージ半減'},
 {id:'god',name:'⚡ 最強モード',desc:'無敵＋最強武器'},
];
const DIFFS = [
 {id:'VERY EASY',hp:.5,bossHp:.5,dmg:.4,fire:1.6,bspd:.7,spawn:1.5,espd:.85,score:.5},
 {id:'EASY',hp:.75,bossHp:.75,dmg:.7,fire:1.25,bspd:.85,spawn:1.2,espd:.93,score:.8},
 {id:'NORMAL',hp:1.15,bossHp:1.12,dmg:1.15,fire:.9,bspd:1.07,spawn:.92,espd:1.03,score:1.1},
 {id:'HARD',hp:1.4,bossHp:1.4,dmg:1.35,fire:.8,bspd:1.15,spawn:.8,espd:1.08,score:1.5},
 {id:'VERY HARD',hp:1.9,bossHp:1.9,dmg:1.8,fire:.62,bspd:1.3,spawn:.62,espd:1.16,score:2},
];
const BANNERS = [
 {id:'craft',name:'✈ 機体ガチャ',cost:1000,items:['蒼穹レジェンド機体','白銀の試作機','深淵の無人機','紅蓮の迎撃機']},
 {id:'item',name:'🎁 アイテム総合',cost:800,items:['超兵装＆強化アイテム総合','龍炎コア','超電磁レールガン','蒼天エンジン']},
 {id:'atk',name:'🔥 火力特化',cost:900,items:['攻撃武器＆奥義秘伝','波動拳の秘伝書','かめはめ波の極意','元気玉の核']},
 {id:'def',name:'🛡 防御・機動',cost:900,items:['エンジン・装甲・コア','白金装甲板','疾風スラスター','聖竜の光輪']},
 {id:'grow',name:'🌱 育成特化',cost:600,items:['Lv強化素材ラッシュ','覚醒の星屑','進化の宝珠','編隊拡張チケット']},
 {id:'fest',name:'👑 神話フェス',cost:1800,items:['神話フェス UR/LR超覚醒','白金聖竜の加護','核炎巨獣の心臓','鳳凰の不死炎']},
];
const RARITIES = [
 {r:'LR',p:.007,atk:80,def:80,icon:'👑'},{r:'UR',p:.023,atk:55,def:57,icon:'🐉'},
 {r:'SSR',p:.07,atk:35,def:38,icon:'★'},{r:'SR',p:.30,atk:18,def:20,icon:'◆'},{r:'R',p:.60,atk:8,def:9,icon:'●'},
];
/* ボス撃破報酬武器：章ボスごとに固有武器。倒すたびLvアップし装備性能が上がる */
const WEAPONS = [
 {name:'核炎熱線砲レイガドン・バースト',icon:'🦖',atk:14,desc:'背びれの青い光を束ねた放射熱線砲'},
 {name:'蒼天龍炎砲リュウジン・ウェーブ',icon:'🐲',atk:16,desc:'宝珠の青白い炎を放つ東洋龍の砲'},
 {name:'黒炎マグマ砲ヴォルカニス・フレア',icon:'🐉',atk:18,desc:'黒曜石の鱗から噴くマグマの砲'},
 {name:'機械竜プラズマ砲オメガ・ランス',icon:'🤖',atk:20,desc:'照準が合った瞬間に貫くプラズマ槍'},
 {name:'白金聖炎砲ルミエル・ジャッジメント',icon:'👑',atk:24,desc:'光輪の聖なる炎を降らせる最終兵装'},
];
const weaponAtkBonus=()=>save.weaponLv>0?WEAPONS[save.weaponIdx%WEAPONS.length].atk+save.weaponLv*6:0;
const BGM = {
 title:['meditation_impromptu','almost_in_f','airship_serenity','midsummer_sky'],
 battle:['heroic_age','volatile_reaction','exotic_battle','five_armies'],
 boss:['clash_defiant','five_armies'],
};

/* ============ セーブ ============ */
const SAVE_KEY='DZ_V3_SAVE_V1';
let save={cr:20000,craft:0,chapter:0,mode:'story',diff:2,quality:'BALANCED',bgm:true,voice:true,
  pity:0,pulls:0,equipAtk:0,equipDef:0,items:[],cleared:[],kills:0,bossKills:0,plays:0,evolve:0,seenTrailer:false,weaponLv:0,weaponIdx:0};
try{ const s=JSON.parse(localStorage.getItem(SAVE_KEY)); if(s) save={...save,...s}; }catch(e){}
const persist=()=>{ try{localStorage.setItem(SAVE_KEY,JSON.stringify(save));}catch(e){} };

/* ============ レンダラー／シーン ============ */
const canvas=$('gl');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.info.autoReset=false; /* ブルーム経由でも描画回数を正しく数える */
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.02;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate=false;
const scene=new THREE.Scene();
scene.fog=new THREE.Fog(0xc96a38,560,1500); /* v3.5.0 大気遠近：遠景を地平線ヘイズへ溶かす（敵・ボス距離は影響外） */
const camera=new THREE.PerspectiveCamera(72,1,.1,2400);
camera.position.set(0,14,34);

const hemi=new THREE.HemisphereLight(0x9fc0f0,0x4a3423,.42); scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffe0ae,2.15);
sun.position.set(-140,180,-260); sun.castShadow=true;
sun.shadow.mapSize.set(512,512);
sun.shadow.camera.left=-90; sun.shadow.camera.right=90; sun.shadow.camera.top=90; sun.shadow.camera.bottom=-90;
scene.add(sun); scene.add(sun.target);
const rim=new THREE.DirectionalLight(0x7dd3fc,.85); rim.position.set(160,60,180); scene.add(rim);

new RGBELoader().load('assets/hdri/qwantani_sunset_puresky_1k.hdr',tex=>{
  tex.mapping=THREE.EquirectangularReflectionMapping;
  const pm=new THREE.PMREMGenerator(renderer);
  scene.environment=pm.fromEquirectangular(tex).texture;scene.environmentIntensity=.5;
  tex.dispose(); pm.dispose();
},undefined,()=>{});

/* 空ドーム（グラデーション＋太陽） */
const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:{top:{value:new THREE.Color(0x1d3468)},mid:{value:new THREE.Color(0xc65a28)},bot:{value:new THREE.Color(0xffc98a)},haze:{value:new THREE.Color(0xd8b28c)},sunDir:{value:V3(-.4,.45,-.8).normalize()}},
  vertexShader:'varying vec3 vW;void main(){vW=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 vW;uniform vec3 top,mid,bot,haze,sunDir;
    void main(){float h=clamp(vW.y,-1.,1.);
      vec3 c=h>0.12?mix(mid,top,smoothstep(.12,.75,h)):mix(bot,mid,smoothstep(-.25,.12,h));
      float s=max(dot(vW,sunDir),0.);
      c+=vec3(1.,.74,.44)*pow(s,260.)*2.1+vec3(1.,.62,.3)*pow(s,24.)*.5+vec3(.9,.45,.22)*pow(s,4.)*.16;
      /* 巻雲：地平線近くの細い横縞が夕日に染まる */
      float cir=sin(vW.y*46.+sin(atan(vW.z,vW.x)*3.)*2.4)*.5+.5;
      cir=smoothstep(.72,.97,cir)*smoothstep(.5,.14,abs(vW.y-.2))*.16;
      c+=vec3(1.,.66,.44)*cir*(.35+.65*pow(s,3.));
      c=mix(c,vec3(.07,.13,.32),smoothstep(.55,.95,h)*.5); /* 天頂は深い藍 */
      /* v3.5.0 地平線ヘイズ帯：空・山・海の境界の硬い線を大気で溶かす */
      float hz=exp(-abs(h)*9.);
      c=mix(c,haze,hz*.36);
      c=mix(c,haze*.82,smoothstep(0.,-.35,h)*.45);
      gl_FragColor=vec4(c,1.);}`});
const skyMesh=new THREE.Mesh(new THREE.SphereGeometry(1150,32,18),skyMat);
skyMesh.matrixAutoUpdate=false;skyMesh.frustumCulled=false;scene.add(skyMesh);

/* ノイズ */
function hash(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);}
function noise(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;
  const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  return lerp(lerp(hash(xi,yi),hash(xi+1,yi),u),lerp(hash(xi,yi+1),hash(xi+1,yi+1),u),v);}
function fbm(x,y){return noise(x,y)*.55+noise(x*2.1,y*2.1)*.28+noise(x*4.3,y*4.3)*.17;}

/* 立体山脈リング（ピラミッド廃止：断面プロファイル＋支尾根ノイズ＋雪線） */
function mountainRing(radius,height,seed,tint,tintAmt,hazeAmt){
  const seg=180,rows=14,pos=[],col=[],idx=[];
  const cLow=new THREE.Color(0x1e2b47),cMid=new THREE.Color(0x384b6e),cRock=new THREE.Color(0x62738f),cSnow=new THREE.Color(0xf4f8ff),cHaze=new THREE.Color(0xc4a888);
  for(let i=0;i<=seg;i++){
    const a=i/seg*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);
    const peak=.45+fbm(Math.cos(a)*2.4+seed,Math.sin(a)*2.4+seed)*1.15;
    for(let r=0;r<rows;r++){
      const t=r/(rows-1);                 // 0=裾野 1=裏斜面
      const prof=Math.sin(Math.min(t*1.25,1)*Math.PI); // 山の断面
      const ridge=fbm(a*9+seed,t*3.2+seed)*.5+fbm(a*26+seed,t*7)*.22;
      const h=height*peak*Math.pow(prof,1.35)*(0.72+ridge*.55)-14;
      const rad=radius+(t-.42)*190+ (ridge-.35)*46;
      pos.push(ca*rad,h,sa*rad);
      const hn=clamp((h+14)/(height*1.25),0,1);
      let c=cLow.clone().lerp(cMid,clamp(hn*1.8,0,1)).lerp(cRock,clamp((hn-.45)*2,0,1));
      const snowLine=.68+fbm(a*14+seed,3.3)*.16;
      if(hn>snowLine)c.lerp(cSnow,clamp((hn-snowLine)*5,0,1));
      c.lerp(new THREE.Color(tint),tintAmt);
      /* v3.5.0 大気遠近：裾野ほどヘイズ色へ溶け、遠層ほど全体が淡くなる */
      c.lerp(cHaze,Math.pow(1-hn,1.6)*hazeAmt);
      col.push(c.r,c.g,c.b);
    }
  }
  for(let i=0;i<seg;i++)for(let r=0;r<rows-1;r++){
    const a=i*rows+r,b=(i+1)*rows+r;idx.push(a,b,a+1,b,b+1,a+1);}
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  g.setIndex(idx);g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95,metalness:0}));
  m.receiveShadow=true;return m;
}
const mountains=new THREE.Group();
mountains.add(mountainRing(760,250,3.7,0xe08a52,.24,.32));
mountains.add(mountainRing(560,165,9.2,0xd97a44,.10,.16));
mountains.traverse(o=>{o.matrixAutoUpdate=false;o.updateMatrix();});scene.add(mountains);

/* 海面（v3.5.0：波の法線・フレネル・太陽グリッター・地平線ヘイズのシェーダー。
   従来は平坦な単色円盤で氷面のように見え、地平線が硬い直線になっていた） */
const seaMat=new THREE.ShaderMaterial({fog:false,
  uniforms:{uTime:{value:0},uDeep:{value:new THREE.Color(0x1d4266)},uShallow:{value:new THREE.Color(0x6f9cc0)},
    uHaze:{value:new THREE.Color(0xc7a07d)},uSunCol:{value:new THREE.Color(0xffd9a8)}},
  vertexShader:`varying vec3 vW;void main(){vec4 wp=modelMatrix*vec4(position,1.);vW=wp.xyz;
    gl_Position=projectionMatrix*viewMatrix*wp;}`,
  fragmentShader:`varying vec3 vW;uniform float uTime;uniform vec3 uDeep,uShallow,uHaze,uSunCol;
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    void main(){
      vec2 p=vW.xz;float t=uTime;
      vec3 n=normalize(vec3(
        sin(p.x*.11+t*1.25)*.075+sin(p.x*.031-p.y*.047+t*.7)*.11+sin((p.x+p.y)*.23-t*1.7)*.035,
        1.,
        cos(p.y*.13-t*1.05)*.075+cos(p.y*.037+p.x*.021+t*.6)*.11+cos((p.x-p.y)*.19+t*1.4)*.035));
      vec3 vdir=normalize(cameraPosition-vW);
      float dist=length(cameraPosition-vW);
      float fres=pow(1.-max(dot(vdir,n),0.),3.);
      vec3 c=mix(uDeep*.82,uShallow,clamp(fres*.44+.03,0.,1.));
      c+=sin(p.x*.045+p.y*.07+t*.8)*.012;              /* うねりの明暗 */
      vec3 r=reflect(-vdir,n);
      float sd=max(dot(r,normalize(vec3(-.4,.45,-.8))),0.);
      float sparkle=step(.978,hash(floor(p*1.7)+floor(t*2.5)));
      c+=uSunCol*(pow(sd,140.)*.55+pow(sd,520.)*(1.1+sparkle*1.8)); /* 太陽の反射路と煌めき */
      c=mix(c,uHaze,smoothstep(340.,1100.,dist)*.72);   /* 地平線ヘイズへ溶ける */
      gl_FragColor=vec4(c,1.);}`});
const sea=new THREE.Mesh(new THREE.CircleGeometry(1100,48),seaMat);
sea.rotation.x=-Math.PI/2;sea.position.y=-26;scene.add(sea);

/* 雲海シェーダープレーン */
const cloudMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,
  uniforms:{uTime:{value:0},uWarm:{value:new THREE.Color(0xffd9a8)},uCool:{value:new THREE.Color(0x9db8dd)}},
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 vUv;uniform float uTime;uniform vec3 uWarm,uCool;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
      return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
    float fbm(vec2 p){return n(p)*.5+n(p*2.13)*.27+n(p*4.31)*.15+n(p*8.7)*.08;}
    void main(){
      /* 下層（影の海）と上層（陽に染まる頭）を別速度で流し、厚みを出す */
      vec2 p=vUv*26.+vec2(uTime*.014,uTime*.005);
      vec2 q=vUv*13.-vec2(uTime*.007,0.);
      float base=fbm(q+vec2(3.7,1.2));
      float d=fbm(p+base*.9);
      float lit=fbm(p+vec2(-.045,.03)+base*.9);       /* 太陽側へずらした密度＝明暗の差 */
      float shade=clamp((d-lit)*3.4+.5,0.,1.);
      float a=smoothstep(.4,.86,d*.72+base*.38)*.6;
      vec3 shadow=uCool*.62;
      vec3 c=mix(shadow,uWarm,shade);
      c+=vec3(1.,.62,.34)*pow(shade,3.)*.22;          /* 雲頭の夕焼けリム */
      float edge=smoothstep(0.,.15,vUv.x)*smoothstep(1.,.85,vUv.x)*smoothstep(0.,.15,vUv.y)*smoothstep(1.,.85,vUv.y);
      gl_FragColor=vec4(c,a*edge);}`});
const cloudSea=new THREE.Mesh(new THREE.PlaneGeometry(1500,1500),cloudMat);
cloudSea.rotation.x=-Math.PI/2;cloudSea.position.y=-15;cloudSea.renderOrder=1;cloudSea.matrixAutoUpdate=false;cloudSea.updateMatrix();scene.add(cloudSea);

/* 雲：多層スプライト（影の腹／暖色の中層／白い雲頭）を3種アトラス化し、
   InstancedBufferGeometry＋ビルボードシェーダーで全雲を1描画に一括する。
   旧版は単層の白い塊28枚が中央を洗い流し、敵の視認性を落としていた。 */
function cloudAtlasTexture(){
  const c=document.createElement('canvas');c.width=512;c.height=768;const x=c.getContext('2d');
  for(let v=0;v<3;v++){
    let sd=4242+v*7919;const rnd=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff;};
    const oy=v*256,puffs=[];
    for(let i=0;i<34;i++){ /* 雲の骨格：中央が高く縁が低い山型分布 */
      const px=70+rnd()*372,spread=1-Math.abs(px-256)/256;
      const py=oy+150-spread*(46+rnd()*52)+rnd()*36,r=30+rnd()*54*(0.5+spread*.7);
      puffs.push([px,py,r]);}
    const layer=(dy,scale,stops,alpha)=>{
      for(const [px,py,r] of puffs){
        const g=x.createRadialGradient(px-r*.22,py-r*.34+dy,2,px,py+dy,r*scale);
        for(const [t,col] of stops)g.addColorStop(t,col.replace('A',String(alpha)));
        x.fillStyle=g;x.beginPath();x.arc(px,py+dy,r*scale,0,7);x.fill();}};
    layer(20,1.06,[[0,'rgba(88,104,148,A)'],[.6,'rgba(110,124,168,A)'],[1,'rgba(110,124,168,0)']],.5);   /* 影の腹 */
    layer(4,1.0,[[0,'rgba(255,206,164,A)'],[.55,'rgba(248,182,146,A)'],[1,'rgba(220,160,150,0)']],.62);   /* 夕焼け中層 */
    layer(-14,.72,[[0,'rgba(255,250,238,A)'],[.5,'rgba(255,232,200,A)'],[1,'rgba(255,220,180,0)']],.75);  /* 白い雲頭 */
    /* 縁を楕円で柔らかく落とす（四角い切れ目防止） */
    x.globalCompositeOperation='destination-in';
    x.save();x.translate(256,oy+128);x.scale(1,.5);
    const m=x.createRadialGradient(0,0,60,0,0,252);
    m.addColorStop(0,'rgba(0,0,0,1)');m.addColorStop(.8,'rgba(0,0,0,.94)');m.addColorStop(1,'rgba(0,0,0,0)');
    x.fillStyle=m;x.beginPath();x.arc(0,0,256,0,7);x.fill();x.restore();
    x.globalCompositeOperation='source-over';
  }
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
}
const cloudTex=cloudAtlasTexture();
const CLOUD_TOTAL=56;
const cloudGeo=new THREE.InstancedBufferGeometry();
{
  const plane=new THREE.PlaneGeometry(1,1);
  cloudGeo.index=plane.index;cloudGeo.attributes.position=plane.attributes.position;
  cloudGeo.attributes.uv=plane.attributes.uv;
  const off=new Float32Array(CLOUD_TOTAL*3),scl=new Float32Array(CLOUD_TOTAL*2),dat=new Float32Array(CLOUD_TOTAL*3);
  let sd=13579;const rnd=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff;};
  for(let i=0;i<CLOUD_TOTAL;i++){
    /* 中央の戦闘回廊（|x|<120 かつ z>-300）には低く薄い雲だけを置き、敵を洗わない */
    let px,pz,py,op;
    if(i%5===4){px=(rnd()*2-1)*620;pz=-420-rnd()*330;py=30+rnd()*130;op=.34+rnd()*.2;}
    else{const side=rnd()<.5?-1:1;px=side*(130+rnd()*560);pz=160-rnd()*880;
      py=-12+rnd()*150;op=.4+rnd()*.26;}
    const w=120+rnd()*210;
    off.set([px,py,pz],i*3);scl.set([w,w*(.34+rnd()*.13)],i*2);
    dat.set([op,i%3,rnd()<.5?1:0],i*3);
  }
  cloudGeo.setAttribute('aOffset',new THREE.InstancedBufferAttribute(off,3));
  cloudGeo.setAttribute('aScale',new THREE.InstancedBufferAttribute(scl,2));
  cloudGeo.setAttribute('aData',new THREE.InstancedBufferAttribute(dat,3));
  cloudGeo.instanceCount=CLOUD_TOTAL;
}
const cloudUniforms={uTime:{value:0},uMap:{value:cloudTex},uTint:{value:new THREE.Color(0xffffff)}};
const cloudMesh=new THREE.Mesh(cloudGeo,new THREE.ShaderMaterial({
  uniforms:cloudUniforms,transparent:true,depthWrite:false,
  vertexShader:`attribute vec3 aOffset;attribute vec2 aScale;attribute vec3 aData;
    uniform float uTime;varying vec2 vUv;varying float vOp;varying float vDist;
    void main(){
      vec3 center=aOffset;
      center.x=mod(center.x+uTime*2.2+760.,1520.)-760.; /* ゆっくり流れて反対側へ回る */
      vUv=vec2(aData.z>.5?1.-uv.x:uv.x,(uv.y+aData.y)/3.);
      vOp=aData.x;
      vec4 mv=viewMatrix*vec4(center,1.);
      vDist=-mv.z;
      mv.xy+=position.xy*aScale;
      gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`uniform sampler2D uMap;uniform vec3 uTint;
    varying vec2 vUv;varying float vOp;varying float vDist;
    void main(){
      vec4 tex=texture2D(uMap,vUv);
      float fade=smoothstep(26.,110.,vDist)*(1.-smoothstep(680.,980.,vDist)*.55);
      gl_FragColor=vec4(tex.rgb*uTint,tex.a*vOp*fade);}`}));
cloudMesh.frustumCulled=false;cloudMesh.renderOrder=2;scene.add(cloudMesh);
function setCloudCount(q){cloudGeo.instanceCount=q==='ULTRA'||q==='HIGH'?CLOUD_TOTAL:q==='BALANCED'?38:24;}
/* 浮遊島（v3.7.0：円錐＋円柱＋棒状の木を廃止。断面プロファイル＋ノイズ変位の岩体、
   頂点カラーの草地・土・岩の地層・苔、広葉樹／針葉樹／岩、流れ落ちる滝と霧） */
let fallsTex=null;
const islands=new THREE.Group();
{
  const islandMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true});
  const canopyMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9});
  /* 共有ジオメトリを複製して単色の頂点カラーを焼き込む（材質を増やさず統合するため。
     uvは島本体に無いので落として属性を揃える） */
  const tint=(geo,hex)=>{const g=geo.clone();g.deleteAttribute('uv');
    const c=new THREE.Color(hex),n=g.attributes.position.count,col=new Float32Array(n*3);
    for(let i=0;i<n;i++){col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b;}
    g.setAttribute('color',new THREE.BufferAttribute(col,3));return g;};
  /* 滝テクスチャ：縦の筋＋下端と左右のフェード。offsetを動かして流す */
  fallsTex=(()=>{const c=document.createElement('canvas');c.width=64;c.height=256;
    const x=c.getContext('2d');let sd=987654;const rnd=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff;};
    for(let i=0;i<46;i++){const px=4+rnd()*56,w=1+rnd()*3.2,a=.12+rnd()*.5;
      const g=x.createLinearGradient(0,0,0,256);
      g.addColorStop(0,`rgba(225,245,255,${a})`);g.addColorStop(.75,`rgba(190,228,250,${a*.8})`);
      g.addColorStop(1,'rgba(190,228,250,0)');
      x.fillStyle=g;x.fillRect(px,0,w,256);}
    const side=x.createLinearGradient(0,0,64,0);
    side.addColorStop(0,'rgba(0,0,0,1)');side.addColorStop(.25,'rgba(0,0,0,0)');
    side.addColorStop(.75,'rgba(0,0,0,0)');side.addColorStop(1,'rgba(0,0,0,1)');
    x.globalCompositeOperation='destination-out';x.fillStyle=side;x.fillRect(0,0,64,256);
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,2);
    t.colorSpace=THREE.SRGBColorSpace;return t;})();
  const fallsMat=new THREE.MeshBasicMaterial({map:fallsTex,transparent:true,opacity:.78,
    depthWrite:false,side:THREE.DoubleSide});
  const mistTex=cloudTex.clone();mistTex.repeat.set(1,1/3);mistTex.offset.set(0,2/3);mistTex.needsUpdate=true;
  const mistMat=new THREE.SpriteMaterial({map:mistTex,transparent:true,opacity:.3,depthWrite:false});
  /* 島本体：上面の草地ドーム→崖→地層の岩体→下端の尖り、という断面プロファイルを
     角度方向にノイズ変位させて回す（円錐の単調なシルエットを避ける） */
  const PROFILE=[[0,5.2],[5,5.05],[9,4.75],[12.5,4.25],[15,3.45],[16.8,2.2],[17.2,.6],
    [16,-2.2],[14.2,-5.5],[12,-9.5],[9.6,-14],[7,-18.5],[4.4,-23],[1.8,-27],[0,-29.5]];
  const cGrassD=new THREE.Color(0x2e6631),cGrassB=new THREE.Color(0x74b354),
    cDry=new THREE.Color(0xa9a25c),cSoil=new THREE.Color(0x6e4f33),
    cRockL=new THREE.Color(0x776653),cRockD=new THREE.Color(0x40362c),
    cMoss=new THREE.Color(0x4a7a3d),cTip=new THREE.Color(0x2e251c);
  function islandBody(seed,ex,ez){
    const seg=30,pos=[],col=[],idx=[];
    PROFILE.forEach(([rad,y0],j)=>{
      for(let i=0;i<=seg;i++){
        const a=i/seg*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);
        const n=fbm(ca*1.9+seed,sa*1.9+seed+j*.38);
        const amp=y0>2.5?.14:.4;                       /* 草地は穏やか、崖は荒く */
        const r=rad*(1+(n-.5)*amp);
        const y=y0+(y0<2?(fbm(ca*3.1+seed*2,sa*3.1+j*.5)-.5)*1.7:0);
        pos.push(ca*r*ex,y,sa*r*ez);
        const gn=fbm(ca*4+seed*3,sa*4+j*.8);
        let c;
        if(y>3.1){c=cGrassD.clone().lerp(cGrassB,gn);if(gn>.7)c.lerp(cDry,(gn-.7)*2.2);}
        else if(y>1.1)c=cGrassD.clone().lerp(cSoil,(3.1-y)/2);
        else if(y>-1.2)c=cSoil.clone().lerp(cRockL,(1.1-y)/2.3);
        else{const strata=.5+.5*Math.sin(y*1.15+gn*4);
          c=cRockD.clone().lerp(cRockL,strata*.75+gn*.25);
          if(y>-7&&gn>.64)c.lerp(cMoss,(gn-.64)*1.6);   /* 上部の岩棚に苔 */
          c.lerp(cTip,clamp((-y-8)/24,0,1)*.6);}        /* 下へ行くほど暗く */
        col.push(c.r,c.g,c.b);
      }});
    const rows=PROFILE.length;
    for(let j=0;j<rows-1;j++)for(let i=0;i<seg;i++){
      const a=j*(seg+1)+i,b=a+seg+1;idx.push(a,b,a+1,b,b+1,a+1);}
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
    g.setIndex(idx);g.computeVertexNormals();return g;
  }
  const topY=rr=>5.2-Math.pow(rr/17,2)*2.8;
  for(let i=0;i<16;i++){
    const g=new THREE.Group(),seed=rand(0,40),ex=rand(1,1.35),ez=rand(.72,1);
    g.add(new THREE.Mesh(islandBody(seed,ex,ez),islandMat));
    /* 植生と岩：広葉樹（複数のかたまり）／針葉樹（段重ね）／低木／転石 */
    const trees=6+(Math.random()*5|0);
    for(let t=0;t<trees;t++){
      const ta=rand(0,Math.PI*2),trr=rand(2,12.5),px=Math.cos(ta)*trr*ex,pz=Math.sin(ta)*trr*ez,py=topY(trr);
      if(Math.random()<.45){ /* 針葉樹 */
        const h=rand(4.5,7.5);
        const trunk=new THREE.Mesh(tint(CylG(.22,.4,h*.35,6),0x4c3524),islandMat);
        trunk.position.set(px,py+h*.17,pz);g.add(trunk);
        for(let k=0;k<3;k++){const cone=new THREE.Mesh(
          tint(ConeG(1.9-k*.48,h*.42,8),[0x24543a,0x2c6544,0x35744c][k]),islandMat);
          cone.position.set(px,py+h*(.42+k*.24),pz);g.add(cone);}
      }else{ /* 広葉樹 */
        const h=rand(3,4.6);
        const trunk=new THREE.Mesh(tint(CylG(.26,.52,h,6),0x5a4030),islandMat);
        trunk.position.set(px,py+h/2,pz);trunk.rotation.z=rand(-.09,.09);g.add(trunk);
        const greens=[0x2e7a44,0x3c8a4c,0x57a355,0x7ab648];
        for(let k=0;k<3;k++){const r=rand(1.7,2.7)-(k===2?.5:0);
          const blob=new THREE.Mesh(tint(new THREE.IcosahedronGeometry(r,1),
            greens[(Math.random()*greens.length)|0]),canopyMat);
          blob.position.set(px+rand(-1.1,1.1),py+h+r*.55+(k===2?1:0),pz+rand(-1.1,1.1));
          blob.scale.y=.78;g.add(blob);}
      }
    }
    for(let t=0;t<5;t++){const ta=rand(0,Math.PI*2),trr=rand(4,14);
      const bush=new THREE.Mesh(tint(new THREE.IcosahedronGeometry(rand(.7,1.3),1),
        Math.random()<.5?0x357a40:0x4c9448),canopyMat);
      bush.position.set(Math.cos(ta)*trr*ex,topY(trr)+.4,Math.sin(ta)*trr*ez);
      bush.scale.y=.65;g.add(bush);}
    for(let t=0;t<4;t++){const ta=rand(0,Math.PI*2),trr=rand(6,14.5),r=rand(.8,1.9);
      const rock=new THREE.Mesh(tint(new THREE.DodecahedronGeometry(r,0),
        Math.random()<.5?0x7d6f5e:0x66584a),islandMat);
      rock.position.set(Math.cos(ta)*trr*ex,topY(trr)+r*.3,Math.sin(ta)*trr*ez);
      rock.rotation.set(rand(0,3),rand(0,3),rand(0,3));rock.scale.y=.7;g.add(rock);}
    /* 滝：島の縁から雲海へ流れ落ち、下に霧が立つ（半数ほどの島） */
    if(i%2===0){
      const wa=rand(0,Math.PI*2),wx=Math.cos(wa)*16.4*ex,wz=Math.sin(wa)*16.4*ez;
      const fall=new THREE.Mesh(new THREE.PlaneGeometry(rand(3,4.6),21),fallsMat);
      fall.position.set(wx,-7.5,wz);fall.rotation.y=Math.atan2(wx,wz);g.add(fall);
      const mist=new THREE.Sprite(mistMat);
      mist.position.set(wx*1.04,-17,wz*1.04);mist.scale.set(15,6.5,1);g.add(mist);
    }
    /* 配置：戦闘の中央（敵の来る方向）を塞がないよう左右へ寄せ、従来より近く大きく */
    const side=i%2?-1:1,x=side*rand(110,520),z=-rand(260,620);
    const dist=Math.hypot(x,z),s=clamp(rand(1,1.7)*dist/420,.9,2.4);
    g.position.set(x,rand(-2,86),z);
    g.scale.setScalar(s);g.rotation.y=rand(0,Math.PI*2);g.userData.phase=rand(0,7);
    islands.add(g);
  }
}
scene.add(islands);

/* 浮遊する塵・氷晶（速度感と奥行き。Points一括で軽量） */
const moteGeo=new THREE.BufferGeometry();
{const N=340,pos=new Float32Array(N*3);
 for(let i=0;i<N;i++){pos[i*3]=rand(-90,90);pos[i*3+1]=rand(-16,48);pos[i*3+2]=rand(-260,40);}
 moteGeo.setAttribute('position',new THREE.BufferAttribute(pos,3));}
const moteTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;
  const x=c.getContext('2d'),g=x.createRadialGradient(32,32,1,32,32,30);
  g.addColorStop(0,'rgba(255,240,214,1)');g.addColorStop(.4,'rgba(255,230,190,.45)');g.addColorStop(1,'rgba(255,230,190,0)');
  x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);})();
const motes=new THREE.Points(moteGeo,new THREE.PointsMaterial({color:0xffe9c4,size:1.7,map:moteTex,
  transparent:true,opacity:.4,depthWrite:false,sizeAttenuation:true})); /* v3.5.0 四角い塵→柔らかい円形 */
motes.frustumCulled=false;scene.add(motes);

/* ポストプロセス */
const composer=new EffectComposer(renderer);
composer.addPass(new RenderPass(scene,camera));
const bloom=new UnrealBloomPass(new THREE.Vector2(innerWidth/2,innerHeight/2),.42,.75,.88);
composer.addPass(bloom);
composer.addPass(new OutputPass());

/* ============ 機体ビルダー（プロシージャル高密度造形） ============ */
const matCache=new Map();
/* 機体外板テクスチャ：パネルライン・リベット・ウェザリングをCanvasで決定論生成。
   明るいグレースケール地に描き、材質colorで染色する（map×color）。
   同じ絵をbumpMapにも使い、継ぎ目とリベットに陰影を付ける。 */
let _panelTex=null;
function panelTexture(){
  if(_panelTex)return _panelTex;
  const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');
  let seed=1234567;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};
  x.fillStyle='#e2e8f0';x.fillRect(0,0,512,512);
  for(let i=0;i<46;i++){ // 大きな迷彩パッチ（輪郭をぼかした色面）
    const px=rnd()*512,py=rnd()*512,r=46+rnd()*96;
    const g=x.createRadialGradient(px,py,4,px,py,r);
    g.addColorStop(0,rnd()<.55?'rgba(52,66,88,.19)':'rgba(236,242,250,.2)');
    g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;
    x.save();x.translate(px,py);x.rotate(rnd()*3.14);x.scale(1.7,.62);
    x.beginPath();x.arc(0,0,r,0,7);x.fill();x.restore();}
  for(let i=0;i<260;i++){ // 迷彩・退色の斑
    const px=rnd()*512,py=rnd()*512,r=18+rnd()*70,dark=rnd()<.5;
    const g=x.createRadialGradient(px,py,2,px,py,r);
    g.addColorStop(0,dark?'rgba(70,84,104,.16)':'rgba(240,246,252,.14)');
    g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill();}
  for(let i=0;i<900;i++){ // 細かな汚れ・擦れ
    x.fillStyle=rnd()<.5?'rgba(40,50,66,.10)':'rgba(255,255,255,.10)';
    x.fillRect(rnd()*512,rnd()*512,1+rnd()*3,1+rnd()*2);}
  const lines=[0,86,172,258,344,430,512];
  x.strokeStyle='rgba(28,38,54,.55)';x.lineWidth=2;
  for(const v of lines){x.beginPath();x.moveTo(v,0);x.lineTo(v,512);x.stroke();
    x.beginPath();x.moveTo(0,v);x.lineTo(512,v);x.stroke();}
  x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=1;
  for(const v of lines){x.beginPath();x.moveTo(v+2,0);x.lineTo(v+2,512);x.stroke();
    x.beginPath();x.moveTo(0,v+2);x.lineTo(512,v+2);x.stroke();}
  x.fillStyle='rgba(24,34,50,.65)';
  for(const v of lines)for(let d=12;d<512;d+=24){
    x.beginPath();x.arc(v+7,d,2.1,0,7);x.fill();
    x.beginPath();x.arc(d,v+7,2.1,0,7);x.fill();}
  for(let i=0;i<70;i++){ // 雨垂れ・排気のウェザリング筋
    const px=rnd()*512,py=rnd()*512,len=26+rnd()*90;
    const g=x.createLinearGradient(px,py,px,py+len);
    g.addColorStop(0,'rgba(34,42,56,.20)');g.addColorStop(1,'rgba(34,42,56,0)');
    x.fillStyle=g;x.fillRect(px,py,2+rnd()*3,len);}
  x.fillStyle='rgba(30,40,58,.5)';
  for(let i=0;i<26;i++){const px=rnd()*470,py=rnd()*500; /* ステンシル文字風の小マーク */
    for(let k=0;k<4;k++)x.fillRect(px+k*7,py,4.4,7);}
  x.fillStyle='rgba(24,30,44,.34)';x.fillRect(0,430,512,34); /* 歩行帯（ノースリップ） */
  x.fillStyle='rgba(255,255,255,.16)';x.fillRect(0,430,512,3);
  const t=new THREE.CanvasTexture(c);
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;
  t.anisotropy=4;_panelTex=t;return t;
}
let _scaleTex=null;
function scaleTexture(){
  if(_scaleTex)return _scaleTex;
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
  x.fillStyle='#8a8a8a';x.fillRect(0,0,256,256);
  const R=21,rowH=17;
  for(let row=-1;row<256/rowH+1;row++){
    for(let col=-1;col<256/(R*1.55)+1;col++){
      const px=col*R*1.55+(row%2?R*.78:0),py=row*rowH;
      const g=x.createRadialGradient(px,py-R*.5,2,px,py,R*1.15);
      g.addColorStop(0,'#d8d8d8');g.addColorStop(.72,'#9a9a9a');g.addColorStop(1,'#3c3c3c');
      x.fillStyle=g;x.beginPath();x.arc(px,py,R,0,Math.PI);x.fill();
      x.strokeStyle='rgba(20,20,20,.55)';x.lineWidth=2;
      x.beginPath();x.arc(px,py,R,0,Math.PI);x.stroke();}}
  const t=new THREE.CanvasTexture(c);
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,2);_scaleTex=t;return t;
}
function M(color,rough=.42,metal=.65,extra={}){
  const k=color+'/'+rough+'/'+metal+'/'+(extra.emissive||0)+'/'+(extra.panel?1:0)+'/'+(extra.side||0)+'/'+(extra.opacity||1)+'/'+(extra.emissiveIntensity||0)
    +'/'+(extra.scale?1:0)+'/'+(extra.vertexColors?1:0)+'/'+(extra.transparent?1:0)+'/'+(extra.envMapIntensity||1);
  if(!matCache.has(k)){
    const {panel,scale,...rest}=extra;
    const opt={color,roughness:rough,metalness:metal,...rest};
    if(panel){const t=panelTexture();opt.map=t;opt.bumpMap=t;opt.bumpScale=.16;}
    if(scale){opt.bumpMap=scaleTexture();opt.bumpScale=.55;}
    matCache.set(k,new THREE.MeshStandardMaterial(opt));
  }
  return matCache.get(k);
}
const _glowCache=new Map();
function glowMat(color,op=.95){const k=color+'/'+op;
  if(!_glowCache.has(k))_glowCache.set(k,new THREE.MeshBasicMaterial({color,transparent:true,opacity:op}));
  return _glowCache.get(k);}
function mesh(geo,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;return m;}
const _addCache=new Map();
function addMat(color,op=.6){const k=color+'/'+op;
  if(!_addCache.has(k))_addCache.set(k,new THREE.MeshBasicMaterial({color,transparent:true,opacity:op,
    blending:THREE.AdditiveBlending,depthWrite:false}));
  return _addCache.get(k);}
const _wingCache=new Map();
function wingShape(len,chord,sweep,thick,mat){
  const wk=[len,chord,sweep,thick].join(',');
  if(_wingCache.has(wk))return new THREE.Mesh(_wingCache.get(wk),mat);
  const s=new THREE.Shape();
  s.moveTo(0,chord*.55);
  s.quadraticCurveTo(len*.55,chord*.5-sweep*.42,len,chord*.34-sweep);   /* 前縁は緩く後退 */
  s.quadraticCurveTo(len*1.01,-sweep*.72,len*.94,-chord*.16-sweep);    /* 翼端は丸く絞る */
  s.quadraticCurveTo(len*.55,-chord*.34-sweep*.34,len*.3,-chord*.4);   /* 後縁のえぐれ */
  s.lineTo(0,-chord*.55);s.closePath();
  const g=new THREE.ExtrudeGeometry(s,{depth:thick,bevelEnabled:true,bevelThickness:thick*.85,bevelSize:.13,bevelSegments:1,curveSegments:7});
  g.rotateX(-Math.PI/2);_wingCache.set(wk,g);
  return new THREE.Mesh(g,mat);
}

/* ============ 断面ロフト造形 ============
   球・円錐・箱の寄せ集めをやめ、断面（超楕円）を長手方向に繋いだ
   ロフト面で胴体・首・尾を作る。chine（稜線）のある戦闘機断面から
   丸い怪獣の腹まで、指数と扁平率で作り分けられる。 */
const _loftCache=new Map();
function loftGeo(sections,radial=20,exp=1,flatBottom=.86,uvScale=[3,4],keepSide=false){
  const key=JSON.stringify([sections,radial,exp,flatBottom,keepSide]);
  if(_loftCache.has(key))return _loftCache.get(key);
  const pos=[],uv=[],idx=[],col=[];
  sections.forEach((sec,i)=>{
    const [z,rx,ry,yo=0,xo=0]=sec;
    for(let j=0;j<=radial;j++){
      const a=j/radial*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);
      const px=xo+rx*Math.sign(ca)*Math.pow(Math.abs(ca),exp);
      let py=yo+ry*Math.sign(sa)*Math.pow(Math.abs(sa),exp);
      if(sa<0)py=yo+(py-yo)*flatBottom;               /* 腹側を平らに */
      pos.push(px,py,z);
      uv.push(j/radial*uvScale[0],i/(sections.length-1)*uvScale[1]);
      col.push(sa);                                   /* 背(+1)〜腹(-1)：頂点カラー用 */
    }});
  const ring=radial+1;
  for(let i=0;i<sections.length-1;i++)for(let j=0;j<radial;j++){
    const a=i*ring+j,b=a+ring;idx.push(a,b,a+1,b,b+1,a+1);}
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setAttribute('aSide',new THREE.Float32BufferAttribute(col,1));
  g.setIndex(idx);g.computeVertexNormals();
  if(!keepSide)g.deleteAttribute('aSide');
  _loftCache.set(key,g);return g;
}
/* ロフト面へ背〜腹のグラデーション頂点カラーを焼く（生物用） */
function loftColored(sections,radial,exp,flatBottom,topHex,bellyHex,uvScale){
  const g=loftGeo(sections,radial,exp,flatBottom,uvScale,true).clone();
  const side=g.attributes.aSide,n=side.count,col=new Float32Array(n*3);
  const top=new THREE.Color(topHex),belly=new THREE.Color(bellyHex),tmp=new THREE.Color();
  for(let i=0;i<n;i++){
    const t=clamp((side.getX(i)+.02)/.44,0,1);
    tmp.copy(belly).lerp(top,Math.pow(t,1.25));
    col.set([tmp.r,tmp.g,tmp.b],i*3);
  }
  g.setAttribute('color',new THREE.BufferAttribute(col,3));
  g.deleteAttribute('aSide');return g;
}
/* 葉型フィン／羽根（背びれ・尾翼・光翼用）：付け根太く先細りの曲面形 */
const _leafCache=new Map();
function leafGeo(len,wid,thick){
  const key=len+','+wid+','+thick;
  if(_leafCache.has(key))return _leafCache.get(key);
  const s=new THREE.Shape();
  s.moveTo(0,0);
  s.quadraticCurveTo(wid*.62,len*.34,wid*.16,len*.86);
  s.quadraticCurveTo(wid*.04,len,0,len);
  s.quadraticCurveTo(-wid*.3,len*.55,-wid*.42,len*.2);
  s.quadraticCurveTo(-wid*.3,0,0,0);
  const g=new THREE.ExtrudeGeometry(s,{depth:thick,bevelEnabled:true,
    bevelThickness:thick*.6,bevelSize:thick*.5,bevelSegments:1,curveSegments:10});
  g.translate(0,0,-thick/2);
  _leafCache.set(key,g);return g;
}
/* 垂直尾翼（後退角＋丸い頂部）: shapeのxが前後方向、yが高さ */
function finGeo(height,chord,thick){
  const key='fin'+height+','+chord+','+thick;
  if(_leafCache.has(key))return _leafCache.get(key);
  const s=new THREE.Shape();
  s.moveTo(-chord*.55,0);
  s.quadraticCurveTo(-chord*.3,height*.72,chord*.08,height);
  s.quadraticCurveTo(chord*.34,height,chord*.42,height*.8);
  s.lineTo(chord*.55,0);s.closePath();
  const g=new THREE.ExtrudeGeometry(s,{depth:thick,bevelEnabled:true,
    bevelThickness:thick*.5,bevelSize:.07,bevelSegments:1,curveSegments:10});
  g.translate(0,0,-thick/2);g.rotateY(Math.PI/2); /* 面をYZ平面へ（厚みはX） */
  _leafCache.set(key,g);return g;
}

function buildFighter(c,stealth=false,prop=false){
  const g=new THREE.Group(),body=M(c.color,.44,.62,{panel:true}),dark=M(0x232b3a,.5,.55,{panel:true}),
    accent=M(c.flame,.38,.4,{emissive:c.flame,emissiveIntensity:.3}),
    steel=M(0x9fb0c2,.3,.85);
  /* 胴体：機首先端から尾部まで断面ロフト。stealthは平たく角張った断面（指数<1でchine） */
  const FUS=[[-8.7,.04,.04,-.06],[-8.3,.2,.18,-.05],[-7.5,.4,.36,-.03],[-6.4,.57,.5,0],
    [-5.2,.72,.62,.03],[-4,.87,.73,.06],[-2.6,1.0,.81,.07],[-1.2,1.13,.87,.05],
    [.4,1.19,.89,0],[2,1.17,.87,-.02],[3.6,1.09,.81,-.02],[5,.97,.73,0],[6.25,.83,.63,.02]];
  const fus=mesh(loftGeo(FUS,18,stealth?.62:.85,stealth?.62:.84),body);g.add(fus);
  /* レドーム帯＋機首先端の色分け */
  const radome=mesh(loftGeo([[-8.72,.045,.045,-.06],[-8.3,.21,.19,-.05],[-7.55,.41,.37,-.03]],16,.9,.9),dark);
  g.add(radome);
  /* キャノピー：涙滴形＋環境反射の強いガラス */
  const canopy=mesh(SphG(1.05,18,12),M(0x1a4a6e,.07,.9,{emissive:0x0d3350,emissiveIntensity:.55,envMapIntensity:1.7}),0,.74,-2.45);
  canopy.scale.set(.76,.6,2.05);canopy.rotation.x=.05;g.add(canopy);
  /* 背面スパイン整形（キャノピー後方から尾翼へ流れる隆起） */
  const spine=mesh(SphG(1,16,11),body,0,.66,1.5);spine.scale.set(.52,.38,3.4);g.add(spine);
  const wl=wingShape(5.6,3.4,1.7,.15,body);wl.position.set(.7,-.08,.6);wl.rotation.z=.055;g.add(wl);
  const wr=wingShape(5.6,3.4,1.7,.15,body);wr.scale.x=-1;wr.position.set(-.7,-.08,.6);wr.rotation.z=-.055;g.add(wr);
  for(const sx of[-1,1]){
    /* LERX（前縁付け根の張り出し）：機首脇から主翼へ流れる三角の整形 */
    const lerx=mesh(wingShape(1.7,3.6,.5,.09,body).geometry,body,sx*.62,.18,-1.5);
    lerx.scale.x=sx;lerx.rotation.y=sx*.32;g.add(lerx);
    /* 翼端ポッド（箱ではなく涙滴）＋発光チップ */
    const tip=mesh(CapG(.17,1.7,4,10),accent,sx*6.22,.28,1.2);
    tip.rotation.x=Math.PI/2;tip.rotation.z=sx*.1;g.add(tip);
    const tail=wingShape(2.5,1.9,.9,.12,body);tail.scale.x=sx;tail.position.set(sx*.55,.02,4.5);tail.rotation.z=sx*.1;g.add(tail);
    /* 垂直尾翼：後退角のある整形フィン＋アクセントキャップ */
    const fin=mesh(finGeo(2.15,2.35,.15),body,sx*1.02,.62,4.42);
    fin.rotation.z=sx*-.24;g.add(fin);
    const finCap=mesh(finGeo(.44,1.15,.17),accent,sx*1.24,2.42,4.58);
    finCap.rotation.z=sx*-.24;g.add(finCap);
    /* インテーク：台形ダクト＋暗い吸入口＋スプリッタープレート */
    const intake=mesh(CylG(.78,.66,3.5,4),dark,sx*1.42,-.34,1.35);
    intake.rotation.x=Math.PI/2;intake.rotation.y=Math.PI/4;intake.scale.set(1,1,.82);g.add(intake);
    const mouth=mesh(BoxG(.92,.8,.12),M(0x0a0f18,.7,.3),sx*1.42,-.34,-.42);g.add(mouth);
    const splitter=mesh(BoxG(.08,.86,1.15),steel,sx*.92,-.3,-.15);g.add(splitter);
    /* ノズル：絞れた金属筒＋内側の発光ディスク */
    const noz=mesh(CylG(.44,.64,1.25,16),steel,sx*.62,0,5.85);noz.rotation.x=Math.PI/2;g.add(noz);
    const nozIn=mesh(CirG(.42,16),addMat(0x9fdcff,.95),sx*.62,0,6.44);g.add(nozIn);
    /* アフターバーナー炎：外炎（青・半透明）＋芯（白青）。味方色は赤系を使わない */
    const flame=mesh(ConeG(.4,3.1,14),addMat(0x1e9be8,.42),sx*.62,0,7.95);
    flame.rotation.x=Math.PI/2;flame.name='engine';flame.castShadow=false;g.add(flame);
    const core=mesh(ConeG(.22,2.05,12),addMat(0xd8f4ff,.92),sx*.62,0,7.45);
    core.rotation.x=Math.PI/2;core.name='engine';core.castShadow=false;g.add(core);
    /* 主翼下ミサイル（フィン付き） */
    for(let mi=0;mi<2;mi++){
      const mx=sx*(3+mi*1.7);
      const ms=mesh(CylG(.17,.17,2.4,10),M(0xd8dee8,.38,.5),mx,-.58,.9);
      ms.rotation.x=Math.PI/2;g.add(ms);
      const mh=mesh(ConeG(.17,.62,10),accent,mx,-.58,-.58);mh.rotation.x=-Math.PI/2;g.add(mh);
      for(let f=0;f<4;f++){const mf=mesh(BoxG(.04,.42,.5),dark,mx,-.58,1.95);
        mf.rotation.z=f*Math.PI/2;mf.position.x=mx+Math.sin(f*Math.PI/2)*.2;
        mf.position.y=-.58+Math.cos(f*Math.PI/2)*.2;g.add(mf);}
      const pylon=mesh(BoxG(.12,.42,1.1),dark,mx,-.28,.95);g.add(pylon);
    }
  }
  if(stealth){g.scale.set(1.25,.72,1.05);}
  if(prop){
    const propG=new THREE.Group();propG.position.set(0,0,-8.35);propG.name='prop';
    for(let i=0;i<4;i++){
      const blade=mesh(leafGeo(4.35,.62,.09),dark,0,.55,0);
      blade.rotation.y=.5; /* ピッチ角 */
      const holder=new THREE.Group();holder.rotation.z=i*Math.PI/2+.4;holder.add(blade);propG.add(holder);
      const btip=mesh(BoxG(.34,.7,.1),accent,0,4.55,0);
      const th=new THREE.Group();th.rotation.z=i*Math.PI/2+.4;th.add(btip);propG.add(th);
    }
    const disc=new THREE.Mesh(CirG(4.9,36),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.07,side:THREE.DoubleSide,depthWrite:false}));
    disc.castShadow=false;propG.add(disc);g.add(propG);
  }
  return g;
}
function buildHeli(c){
  const g=new THREE.Group(),body=M(c.color,.5,.5,{panel:true}),dark=M(0x232b3a,.52,.5,{panel:true}),
    accent=M(c.flame,.38,.4,{emissive:c.flame,emissiveIntensity:.32}),steel=M(0x9fb0c2,.32,.8);
  /* 胴体〜テールブームを一本のロフトで（球＋円柱の継ぎ目を消す） */
  const HUS=[[-4.35,.3,.34,-.15],[-3.9,1.05,1.0,-.05],[-3.1,1.62,1.5,.05],[-1.8,1.92,1.72,.12],
    [-.2,1.95,1.75,.15],[1.2,1.72,1.55,.2],[2.4,1.18,1.08,.34],[3.8,.72,.66,.44],
    [5.4,.5,.48,.48],[7,.36,.4,.52],[8.25,.24,.34,.58]];
  g.add(mesh(loftGeo(HUS,20,.82,.8),body));
  const glass=mesh(SphG(1.55,20,14),M(0x1a4a6e,.08,.9,{emissive:0x0d3350,emissiveIntensity:.55,envMapIntensity:1.7}),0,.3,-2.75);
  glass.scale.set(.88,.78,1.02);g.add(glass);
  /* エンジンデッキ＋排気スタック */
  const deck=mesh(SphG(1,16,11),dark,0,1.62,.1);deck.scale.set(1.15,.55,1.9);g.add(deck);
  for(const sx of[-1,1]){
    const stack=mesh(CylG(.3,.38,1.5,12),steel,sx*1.05,1.72,1.35);
    stack.rotation.x=Math.PI/2.25;g.add(stack);
    const stackIn=mesh(CirG(.27,12),addMat(0x9fdcff,.8),sx*1.05,1.56,2.02);g.add(stackIn);
  }
  const fin=mesh(finGeo(2.05,1.55,.16),body,0,.85,7.95);g.add(fin);
  const finCap=mesh(finGeo(.55,1.05,.18),accent,0,2.5,8.02);g.add(finCap);
  const stab=wingShape(2.3,1.15,.35,.1,body);stab.position.set(.25,.72,6.4);g.add(stab);
  const stab2=wingShape(2.3,1.15,.35,.1,body);stab2.scale.x=-1;stab2.position.set(-.25,.72,6.4);g.add(stab2);
  const rotor=new THREE.Group();rotor.position.set(0,2.32,-.4);rotor.name='rotor';
  for(let i=0;i<4;i++){
    const blade=mesh(leafGeo(5.6,.78,.08),dark,.5,0,0);
    blade.rotation.z=-Math.PI/2;blade.rotation.y=.16;
    const holder=new THREE.Group();holder.rotation.y=i*Math.PI/2+.3;holder.add(blade);rotor.add(holder);
    const btip=mesh(BoxG(.85,.1,.6),accent,5.85,0,0);
    const th=new THREE.Group();th.rotation.y=i*Math.PI/2+.3;th.add(btip);rotor.add(th);
  }
  const hub=mesh(SphG(.42,12,9),steel);hub.scale.y=.7;rotor.add(hub);
  g.add(rotor);
  const disc=new THREE.Mesh(CirG(6.2,36),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.06,side:THREE.DoubleSide,depthWrite:false}));
  disc.rotation.x=-Math.PI/2;disc.position.copy(rotor.position);disc.castShadow=false;g.add(disc);
  for(const sx of[-1,1]){
    /* スタブウィング＋ロケットポッド（筒の束） */
    const stub=wingShape(1.9,1.5,.2,.13,dark);stub.scale.x=sx;stub.position.set(sx*1.55,-.35,-.4);g.add(stub);
    const pod=mesh(CapG(.56,2.5,5,12),dark,sx*3.15,-.72,-.4);pod.rotation.x=Math.PI/2;g.add(pod);
    for(let i=0;i<4;i++){const tube=mesh(CylG(.19,.19,.55,10),accent,sx*3.15+(i%2-.5)*.52,-.72+((i/2|0)-.5)*.52,-2.15);
      tube.rotation.x=Math.PI/2;g.add(tube);}
    const skid=mesh(CylG(.11,.11,5.6,8),dark,sx*1.55,-2.32,-.4);skid.rotation.x=Math.PI/2;g.add(skid);
    const skidTip=mesh(CylG(.11,.11,1.1,8),dark,sx*1.55,-2.08,-3.35);skidTip.rotation.x=Math.PI/3.1;g.add(skidTip);
  }
  return g;
}
function buildDragon(c,azure=false,phoenix=false){
  const g=new THREE.Group();
  const topCol=new THREE.Color(c.color).lerp(new THREE.Color(0x8a97a8),.22);
  const bellyCol=new THREE.Color(c.color).lerp(new THREE.Color(0xd9bd8a),.4);
  const bodyMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:.22,
    bumpMap:scaleTexture(),bumpScale:.6,envMapIntensity:.55});
  const body=M(topCol.getHex(),.62,.25,{scale:true}),belly=M(bellyCol.getHex(),.82,.05),
    accent=M(c.flame,.34,.2,{emissive:c.flame,emissiveIntensity:.82}),dark=M(0x1c1410,.72,.1),
    bone=M(0xf2ead2,.5,.08);
  /* 胴体：体節の球列ではなく、うねる脊柱に沿った一本のロフト面。
     背は濃く腹は淡い頂点カラー＋鱗バンプで生き物の質感を出す */
  const secs=[],N=30;
  for(let i=0;i<N;i++){
    const t=i/(N-1),r=(azure?1.02:1.52)*(1-t*.6)*(1+Math.sin(t*Math.PI)*.3)*(1-.55*Math.pow(Math.max(0,t-.86)/.14,2));
    secs.push([-4.6+t*11.9,Math.max(r,.12),Math.max(r*.94,.11),Math.sin(t*5.2)*.34]);
  }
  g.add(mesh(loftColored(secs,16,.92,.8,topCol.getHex(),bellyCol.getHex(),[4,7]),bodyMat));
  /* 背びれ列：葉型フィンを脊柱に沿って大小のリズムで */
  if(!azure)for(let i=0;i<8;i++){
    const t=.12+i*.1,r=(1.52)*(1-t*.6)*(1+Math.sin(t*Math.PI)*.3);
    const fin=mesh(leafGeo(1.12-Math.abs(t-.42)*.9,.55,.13),accent,
      0,Math.sin(t*5.2)*.34+r*.8,-4.6+t*11.9);
    fin.rotation.x=-.52;fin.scale.x=.5;g.add(fin);
  }
  const head=new THREE.Group();head.position.set(0,.35,-5.6);head.name='head';
  const skull=mesh(SphG(1.45,20,15),body);skull.scale.set(.92,.84,1.32);head.add(skull);
  /* 吻：角箱ではなく先細りのロフト（鼻筋の稜線付き） */
  const snout=mesh(loftGeo([[.4,1.02,.78,-.18],[-.7,.88,.66,-.24],[-1.7,.7,.52,-.3],[-2.55,.48,.38,-.34]],16,.8,.78),body);
  head.add(snout);
  const jaw=mesh(loftGeo([[.2,.86,.34,-.78],[-1,.72,.3,-.86],[-2.2,.46,.24,-.92]],14,.85,.9),belly);
  jaw.name='jaw';head.add(jaw);
  for(const sx of[-1,1]){
    const eye=mesh(SphG(.28,12,10),glowMat(c.flame),sx*.8,.44,-.95);head.add(eye);
    const pupil=mesh(SphG(.13,9,7),dark,sx*.92,.46,-1.12);head.add(pupil);
    /* 角：2段の湾曲（根元太く先が後方へ反る） */
    const horn1=mesh(ConeG(.34,1.7,9),bone,sx*.72,1.15,.55);horn1.rotation.set(.72,0,sx*-.34);head.add(horn1);
    const horn2=mesh(ConeG(.2,1.5,8),bone,sx*1.02,1.62,1.35);horn2.rotation.set(1.12,0,sx*-.42);head.add(horn2);
    /* 頬フィン */
    const cheek=mesh(leafGeo(1.5,.8,.1),accent,sx*.95,.15,.35);
    cheek.rotation.set(.4,sx*.5,sx*1.85);cheek.scale.z=.6;head.add(cheek);
    for(let tI=0;tI<5;tI++){const tooth=mesh(ConeG(.1,.58-tI*.05,6),bone,sx*(.52-tI*.05),-.74,-2.4+tI*.44);
      tooth.rotation.x=Math.PI;head.add(tooth);}
    for(let tI=0;tI<4;tI++){const tooth=mesh(ConeG(.08,.42,6),bone,sx*(.44-tI*.04),-.98,-2.15+tI*.44);
      head.add(tooth);}
    if(azure){const whisker=mesh(CylG(.055,.015,3.6,6),bone,sx*1.4,-.3,-2.1);
      whisker.rotation.set(1.08,0,sx*1.18);head.add(whisker);}
  }
  if(azure){const orb=mesh(SphG(.85,18,14),glowMat(0x9be7ff,.95),0,2.5,-.4);orb.name='orb';head.add(orb);
    const ring=mesh(TorG(1.35,.09,8,32),accent,0,2.5,-.4);ring.name='orbRing';head.add(ring);}
  g.add(head);
  if(!azure){
    for(const sx of[-1,1]){
      const wing=new THREE.Group();wing.position.set(sx*1.1,1.15,-1.8);wing.name=sx<0?'wingL':'wingR';
      /* 翼膜：後縁を4つの scallop でえぐり、蝙蝠翼のシルエットに */
      const shape=new THREE.Shape();
      shape.moveTo(0,0);
      shape.quadraticCurveTo(3.4,2.5,6.6,2.15);
      shape.quadraticCurveTo(8.6,1.95,9.35,1.05);
      shape.quadraticCurveTo(8.1,.15,6.9,.5);
      shape.quadraticCurveTo(6.1,-.75,4.9,-.15);
      shape.quadraticCurveTo(4.0,-1.45,2.8,-.7);
      shape.quadraticCurveTo(1.7,-1.85,.7,-1.15);
      shape.quadraticCurveTo(.25,-.6,0,0);
      const memCol=new THREE.Color(c.flame).lerp(topCol,.7).multiplyScalar(.62);
      const mem=new THREE.Mesh(new THREE.ShapeGeometry(shape,12),
        M(memCol.getHex(),.62,.12,{side:THREE.DoubleSide,transparent:true,opacity:.9,
          emissive:c.flame,emissiveIntensity:.2}));
      mem.rotation.x=-Math.PI/2.35;mem.scale.x=sx;mem.castShadow=false;wing.add(mem);
      /* 翼の腕骨（前縁の太い骨）＋指骨4本 */
      const arm=mesh(CylG(.2,.1,7.6,8),dark,sx*3.6,.42,-1.15);
      arm.rotation.z=Math.PI/2.12*sx;arm.rotation.y=sx*-.3;wing.add(arm);
      for(let f=0;f<4;f++){const boneM=mesh(CylG(.11,.05,4.4+f*1.2,7),dark,sx*(2.1+f*1.6),.3,-.3+f*.24);
        boneM.rotation.z=Math.PI/2.25*sx;boneM.rotation.y=sx*-.34;wing.add(boneM);}
      const claw=mesh(ConeG(.17,1.15,7),bone,sx*1.15,.62,-2.5);
      claw.rotation.x=-1.25;wing.add(claw);
      g.add(wing);
      /* 脚：太腿＋脛＋足指爪 */
      const thigh=mesh(CapG(.58,1.7,5,11),body,sx*1.5,-1.7,-1.5);
      thigh.rotation.z=sx*.42;thigh.rotation.x=.25;g.add(thigh);
      const shin=mesh(CapG(.36,1.5,5,10),body,sx*2.0,-2.85,-1.85);
      shin.rotation.x=-.3;g.add(shin);
      for(let cl=0;cl<3;cl++){const claw2=mesh(ConeG(.16,1.0,7),bone,sx*2.05+(cl-1)*.44,-3.55,-2.3);
        claw2.rotation.x=-1.2;g.add(claw2);}
    }
  }
  if(phoenix){for(let i=0;i<7;i++){
    const tail=mesh(leafGeo(7.6,.95,.12),accent,(i-3)*.52,-.35,6.4);
    tail.rotation.x=Math.PI/2.12;tail.rotation.z=(i-3)*.13;tail.scale.x=.75;g.add(tail);
    const tipGlow=mesh(SphG(.3,10,8),glowMat(c.flame), (i-3)*1.02,-.85,12.6-Math.abs(i-3)*.7);
    g.add(tipGlow);}}
  else{
    /* 尾先の矢じりフィン（上下2枚） */
    for(const sy of[-1,1]){
      const tailFin=mesh(leafGeo(3.1,1.5,.13),accent,0,.18,6.9);
      tailFin.rotation.x=sy>0?.5:Math.PI-.5;tailFin.scale.x=.42;g.add(tailFin);}
  }
  return g;
}
function buildKaiju(c,turtle=false){
  const g=new THREE.Group();
  const topCol=new THREE.Color(c.color);
  const bellyCol=new THREE.Color(c.color).lerp(new THREE.Color(0xcdbb96),.38);
  const bodyMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.74,metalness:.14,
    bumpMap:scaleTexture(),bumpScale:.7});
  const body=M(c.color,.78,.12,{scale:true}),belly=M(bellyCol.getHex(),.85,.03),
    accent=M(c.flame,.3,.15,{emissive:c.flame,emissiveIntensity:.92}),dark=M(0x1c222c,.8,.1),
    bone=M(0xf2ead2,.5,.06);
  /* 胴体：卵型ロフト（胸が張り腰へ絞れる）。背〜腹グラデーション＋鱗バンプ */
  const TORSO=[[-2.75,.7,.85,-.1],[-2.2,1.9,2.05,0],[-1.2,2.62,2.85,.12],[.2,2.9,3.1,.2],
    [1.6,2.78,2.95,.22],[2.8,2.35,2.5,.16],[3.9,1.6,1.75,.05],[4.6,.8,.9,-.05]];
  g.add(mesh(loftColored(TORSO,18,.9,.82,topCol.getHex(),bellyCol.getHex(),[4,5]),bodyMat));
  const head=new THREE.Group();head.position.set(0,3.1,-2.1);head.name='head';
  const skull=mesh(SphG(1.5,20,15),body);skull.scale.set(.9,.86,1.28);head.add(skull);
  const snout=mesh(loftGeo([[.4,1.05,.8,-.2],[-.8,.92,.68,-.28],[-1.9,.74,.54,-.34],[-2.75,.52,.4,-.38]],16,.78,.76),body);
  head.add(snout);
  const jaw=mesh(loftGeo([[.2,.9,.36,-.82],[-1.1,.76,.32,-.9],[-2.4,.5,.26,-.96]],14,.85,.9),belly);
  jaw.name='jaw';head.add(jaw);
  for(const sx of[-1,1]){
    head.add(mesh(SphG(.29,12,10),glowMat(c.flame),sx*.84,.44,-1.0));
    head.add(mesh(SphG(.14,9,7),dark,sx*.97,.46,-1.17));
    const brow=mesh(BoxG(.9,.32,.95),dark,sx*.78,.86,-1.0);brow.rotation.z=sx*-.32;brow.rotation.x=.18;head.add(brow);
    const cheekSpike=mesh(ConeG(.22,1.5,7),bone,sx*1.25,.1,.5);
    cheekSpike.rotation.set(.9,0,sx*-.85);head.add(cheekSpike);
    for(let tI=0;tI<6;tI++){const tooth=mesh(ConeG(.11,.62-tI*.04,6),bone,sx*(.6-tI*.045),-.88,-2.62+tI*.42);
      tooth.rotation.x=Math.PI;head.add(tooth);}
  }
  g.add(head);
  if(turtle){
    const shell=mesh(SphG(3.35,24,17),M(0x55663c,.7,.18,{scale:true}),0,1.15,1.15);
    shell.scale.set(1.12,.72,1.25);g.add(shell);
    for(let i=0;i<9;i++){const a=i/9*Math.PI*2;
      const plate=mesh(CylG(1.02,1.16,.44,6),M(0x71824e,.64,.2),Math.cos(a)*1.95,3.02-Math.abs(Math.cos(a))*.55,1.15+Math.sin(a)*2.25);
      plate.rotation.set(Math.sin(a)*.34,0,-Math.cos(a)*.34);g.add(plate);}
    const crown=mesh(CylG(1.25,1.4,.5,6),M(0x7d8f55,.6,.22),0,3.42,1.15);g.add(crown);
    for(let i=0;i<14;i++){const a=i/14*Math.PI*2;
      const spike=mesh(ConeG(.3,1.3,7),accent,Math.cos(a)*3.65,1.35,1.15+Math.sin(a)*4.05);
      spike.rotation.set(Math.sin(a)*1.1,0,-Math.cos(a)*1.1);g.add(spike);}
    for(const sx of[-1,1])for(let j=0;j<3;j++){
      const jet=mesh(ConeG(.46,3.1,12),addMat(0x2ea8e8,.55),sx*2.7,-.7+j*.2,4.7);
      jet.rotation.x=Math.PI/2;jet.name='engine';jet.castShadow=false;g.add(jet);
      const jetCore=mesh(ConeG(.24,2.0,10),addMat(0xd8f4ff,.9),sx*2.7,-.7+j*.2,4.35);
      jetCore.rotation.x=Math.PI/2;jetCore.name='engine';jetCore.castShadow=false;g.add(jetCore);}
  }else{
    /* 背びれ：中央列は大きな葉型、側列は小さい葉型を前傾させて並べる */
    for(let i=0;i<8;i++){
      const t=i/7;
      const fin=mesh(leafGeo(2.35-t*1.2,1.0-t*.32,.15),accent,0,2.5-t*2.25,-1.5+t*5.9);
      fin.rotation.x=-.46;fin.scale.x=.42;g.add(fin);
      if(i<7)for(const sx of[-1,1]){
        const fin2=mesh(leafGeo(1.4-t*.65,.7,.12),accent,sx*.92,2.1-t*1.95,-1.1+t*5.5);
        fin2.rotation.x=-.5;fin2.rotation.z=sx*.38;fin2.scale.x=.42;g.add(fin2);}
    }
    /* 尾：うねりながら細るロフト＋尾びれ列 */
    const tailSecs=[];
    for(let i=0;i<12;i++){const t=i/11;
      tailSecs.push([3.6+t*7.6,1.18*(1-t*.82),1.05*(1-t*.82),-.55-t*1.15+Math.sin(t*4.2)*.22]);}
    g.add(mesh(loftColored(tailSecs,14,.92,.85,topCol.getHex(),bellyCol.getHex(),[3,6]),bodyMat));
    for(let i=0;i<5;i++){const t=i/4;
      const fin=mesh(leafGeo(1.55-t*.7,.8,.12),accent,0,-.1-t*1.15,4.6+i*1.55);
      fin.rotation.x=-.55;fin.scale.x=.4;g.add(fin);}
  }
  for(const sx of[-1,1]){
    /* 腕：上腕＋前腕＋手＋爪（関節の角度で生き物らしく） */
    const upper=mesh(CapG(.68,2.1,5,12),body,sx*2.95,-.15,-.95);
    upper.rotation.z=sx*.85;upper.rotation.x=.3;g.add(upper);
    const fore=mesh(CapG(.5,1.9,5,11),body,sx*4.05,-1.75,-1.55);
    fore.rotation.z=sx*.28;fore.rotation.x=.55;g.add(fore);
    const hand=mesh(SphG(.62,13,10),body,sx*4.4,-2.7,-2.05);hand.scale.set(.9,.75,1.15);g.add(hand);
    for(let cl=0;cl<3;cl++){const claw=mesh(ConeG(.19,1.3,7),bone,sx*4.4+(cl-1)*.5,-3.0,-2.75);
      claw.rotation.x=-1.25;g.add(claw);}
    /* 脚：太腿＋脛 */
    const thigh=mesh(CapG(.92,2.0,5,12),body,sx*1.72,-2.75,.85);
    thigh.rotation.z=sx*.16;g.add(thigh);
    const shin=mesh(CapG(.62,1.7,5,11),body,sx*1.95,-4.35,.55);
    shin.rotation.x=.22;g.add(shin);
  }
  return g;
}
function buildHero(c,angel=false){
  const g=new THREE.Group(),suit=M(c.color,.46,.38,{panel:true}),accent=M(c.flame,.3,.3,{emissive:c.flame,emissiveIntensity:1}),
    skin=M(0xf2c49b,.62,.02),dark=M(0x232b3a,.52,.42),gold=M(0xd9a83c,.3,.82);
  /* 胴体：胸郭の張りから腰の絞りまでロフト */
  const TORSO=[[1.9,.62,.55,.32],[1.1,.95,.8,.5],[.1,1.08,.92,.68],[-.8,1.16,.98,.88],[-1.55,.92,.8,1.02]];
  const torso=mesh(loftGeo(TORSO,18,.88,.9),suit);g.add(torso);
  for(const sx of[-1,1]){ /* 大胸筋 */
    const pec=mesh(SphG(.62,15,11),suit,sx*.58,1.18,-1.28);pec.scale.set(1.05,.72,.55);g.add(pec);}
  const core=mesh(CylG(.42,.42,.24,22),glowMat(c.flame),0,.82,-1.78);core.rotation.x=Math.PI/2.25;g.add(core);
  const coreRing=mesh(TorG(.52,.09,8,26),gold,0,.82,-1.82);coreRing.rotation.x=-.17;g.add(coreRing);
  const head=new THREE.Group();head.position.set(0,1.78,-1.6);head.name='head';
  head.add(mesh(SphG(.78,20,15),angel?M(0xf4f6fa,.32,.5):skin));
  const helm=mesh(SphG(.85,20,13,0,Math.PI*2,0,Math.PI*.6),suit,0,.12,.1);head.add(helm);
  /* 頭頂フィン：葉型を前後に倒した鶏冠 */
  const crest=mesh(leafGeo(1.65,.85,.13),accent,0,.62,.62);
  crest.rotation.x=-1.05;crest.scale.x=.5;head.add(crest);
  for(const sx of[-1,1]){
    head.add(mesh(SphG(.15,10,8),glowMat(0xbdf3ff),sx*.3,.1,-.73));
    const earFin=mesh(leafGeo(.95,.5,.09),accent,sx*.72,.28,.28);
    earFin.rotation.set(.5,0,sx*1.9);head.add(earFin);
  }
  g.add(head);
  if(!angel){
    const capeShape=new THREE.Shape();capeShape.moveTo(-1.35,0);capeShape.quadraticCurveTo(0,-.8,1.35,0);
    capeShape.quadraticCurveTo(1.95,3.4,1.25,5.9);
    capeShape.quadraticCurveTo(.85,5.25,.45,6.45);capeShape.quadraticCurveTo(0,5.6,-.45,6.45);
    capeShape.quadraticCurveTo(-.85,5.25,-1.25,5.9);
    capeShape.quadraticCurveTo(-1.95,3.4,-1.35,0);
    const capeGeo=new THREE.ShapeGeometry(capeShape,14);
    { /* 肩は深紅、裾は明るい緋へグラデーション */
      const posA=capeGeo.attributes.position,col=new Float32Array(posA.count*3);
      const cTop=new THREE.Color(0x7e1420),cBot=new THREE.Color(0xd92b3a),tmp=new THREE.Color();
      for(let i=0;i<posA.count;i++){
        tmp.copy(cTop).lerp(cBot,clamp(posA.getY(i)/6.4,0,1));
        col.set([tmp.r,tmp.g,tmp.b],i*3);}
      capeGeo.setAttribute('color',new THREE.BufferAttribute(col,3));}
    const cape=new THREE.Mesh(capeGeo,new THREE.MeshStandardMaterial({vertexColors:true,
      roughness:.78,metalness:0,side:THREE.DoubleSide}));
    cape.rotation.x=Math.PI/2.18;cape.position.set(0,1.18,.3);cape.name='cape';cape.castShadow=false;g.add(cape);
  }
  for(const sx of[-1,1]){
    const shoulder=mesh(SphG(.74,16,12),suit,sx*1.45,1.05,-.72);
    shoulder.scale.set(1,.82,1);g.add(shoulder);
    const pauldron=mesh(SphG(.66,15,10,0,Math.PI*2,0,Math.PI*.55),gold,sx*1.48,1.2,-.72);
    pauldron.rotation.z=sx*-.35;g.add(pauldron);
    const upperArm=mesh(CapG(.42,1.55,5,11),suit,sx*1.72,.72,-1.55);
    upperArm.rotation.x=Math.PI/2.3;upperArm.rotation.z=sx*.18;g.add(upperArm);
    const foreArm=mesh(CapG(.38,1.45,5,11),dark,sx*1.9,.5,-2.7);
    foreArm.rotation.x=Math.PI/2.12;g.add(foreArm);
    const fist=mesh(SphG(.52,14,11),glowMat(c.flame,.92),sx*1.95,.42,-3.62);g.add(fist);
    const fistRing=mesh(TorG(.56,.08,8,22),gold,sx*1.95,.42,-3.3);g.add(fistRing);
    const thigh=mesh(CapG(.52,1.8,5,11),suit,sx*.62,.02,1.75);
    thigh.rotation.x=Math.PI/2.08;g.add(thigh);
    const shin=mesh(CapG(.42,1.7,5,11),dark,sx*.62,-.05,3.55);
    shin.rotation.x=Math.PI/2.05;g.add(shin);
    const bootFin=mesh(leafGeo(1.15,.55,.09),accent,sx*.62,.28,3.9);
    bootFin.rotation.x=.75;bootFin.scale.x=.5;g.add(bootFin);
    /* ブーツ噴射：青白い二層炎（味方色） */
    const boot=mesh(ConeG(.42,1.9,12),addMat(0x2ea8e8,.5),sx*.62,-.02,5.15);
    boot.rotation.x=Math.PI/2;boot.name='engine';boot.castShadow=false;g.add(boot);
    const bootCore=mesh(ConeG(.22,1.25,10),addMat(0xd8f4ff,.92),sx*.62,-.02,4.85);
    bootCore.rotation.x=Math.PI/2;bootCore.name='engine';bootCore.castShadow=false;g.add(bootCore);
    if(angel){
      const wing=new THREE.Group();wing.position.set(sx*.85,1.25,-.15);wing.name=sx<0?'wingL':'wingR';
      const featherMat=M(0xf6f9ff,.42,.25,{emissive:0xffe9a8,emissiveIntensity:.34});
      for(let f=0;f<7;f++){
        const feather=mesh(leafGeo(5.0-f*.44,.95,.1),featherMat,sx*(.7+f*.62),.95-f*.3,.35+f*.3);
        feather.rotation.z=sx*(1.92-f*.15);feather.rotation.y=sx*-.22;feather.scale.z=.55;
        wing.add(feather);}
      g.add(wing);}
  }
  if(angel){const halo=mesh(TorG(.95,.1,8,34),glowMat(0xffe9a8),0,3.08,-1.6);
    halo.rotation.x=Math.PI/2.3;halo.name='orbRing';g.add(halo);}
  return g;
}
function buildMech(c){
  const g=buildFighter(c,true,false);
  const accent=M(c.flame,.3,.4,{emissive:c.flame,emissiveIntensity:1.1}),dark=M(0x232b3a,.44,.72,{panel:true}),
    steel=M(0x9fb0c2,.3,.85);
  for(const sx of[-1,1]){
    /* 肩装甲（角張ったパウルドロン） */
    const pauldron=mesh(CylG(1.05,.8,1.15,6),dark,sx*2.15,.62,-.55);
    pauldron.rotation.z=sx*.22;g.add(pauldron);
    const arm=mesh(CapG(.48,2.5,5,11),dark,sx*2.3,-.4,-.7);
    arm.rotation.x=Math.PI/2.1;g.add(arm);
    const cannon=mesh(CylG(.28,.4,3.5,12),accent,sx*2.42,-.32,-2.85);
    cannon.rotation.x=Math.PI/2;g.add(cannon);
    const muzzle=mesh(CylG(.42,.34,.6,12),steel,sx*2.42,-.32,-4.55);
    muzzle.rotation.x=Math.PI/2;g.add(muzzle);
    const leg=mesh(CapG(.55,2.6,5,11),dark,sx*1.05,-.8,3.0);
    leg.rotation.x=Math.PI/2.05;g.add(leg);
    const shinArmor=mesh(BoxG(.95,.5,2.2),steel,sx*1.05,-.35,3.6);g.add(shinArmor);
    /* 脚部スラスター（二層炎） */
    const thr=mesh(ConeG(.4,2.0,12),addMat(0x2ea8e8,.5),sx*1.05,-.95,5.15);
    thr.rotation.x=Math.PI/2;thr.name='engine';thr.castShadow=false;g.add(thr);
    const strip=mesh(BoxG(.18,.18,7.5),accent,sx*1.3,.44,-.4);g.add(strip);
    /* 背部アンテナ */
    const ant=mesh(CylG(.03,.03,2.3,6),steel,sx*.85,1.55,2.6);
    ant.rotation.x=.42;ant.rotation.z=sx*-.18;g.add(ant);
    g.add(mesh(SphG(.11,8,7),glowMat(c.flame),sx*1.06,2.62,3.08));
  }
  const eye=mesh(BoxG(1.3,.26,.32),glowMat(c.flame),0,.62,-4.68);g.add(eye);
  const visor=mesh(BoxG(1.55,.5,.5),dark,0,.88,-4.6);visor.rotation.x=.16;g.add(visor);
  return g;
}
const glbCache={};
const ANIM_NAMES=new Set(['wingL','wingR','rotor','prop','engine','orb','orbRing','cape','jaw']);
/* 静的パーツを材質ごとに1メッシュへ統合（見た目同一、描画回数を大幅削減）。
   アニメするパーツだけ分離して残す。 */
function mergeStatic(root){
  root.updateMatrixWorld(true);
  const inv=new THREE.Matrix4().copy(root.matrixWorld).invert();
  const groups=new Map(),removable=[];
  root.traverse(o=>{
    if(!o.isMesh)return;
    let n=o,animated=false;
    while(n&&n!==root){if(ANIM_NAMES.has(n.name)){animated=true;break;}n=n.parent;}
    if(animated)return;
    removable.push(o);
    const m=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld);
    let geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
    geo.applyMatrix4(m);
    if(m.determinant()<0){ // 鏡像パーツは巻き方向を戻す
      for(const key of Object.keys(geo.attributes)){
        const attr=geo.attributes[key],sz=attr.itemSize,arr=attr.array;
        for(let i=0;i<attr.count;i+=3)for(let k=0;k<sz;k++){
          const a=(i+1)*sz+k,b=(i+2)*sz+k,tmp=arr[a];arr[a]=arr[b];arr[b]=tmp;}
      }
    }
    if(!groups.has(o.material))groups.set(o.material,[]);
    groups.get(o.material).push(geo);
  });
  for(const o of removable)o.parent.remove(o);
  for(const [mat,geos] of groups){
    const merged=geos.length===1?geos[0]:mergeGeometries(geos,false);
    if(!merged)continue;
    const mesh=new THREE.Mesh(merged,mat);
    mesh.castShadow=true;mesh.matrixAutoUpdate=false;mesh.updateMatrix();
    root.add(mesh);
  }
  // アニメ対象をキャッシュ（毎フレームのtraverse廃止）
  const anim=[];
  root.traverse(o=>{if(ANIM_NAMES.has(o.name))anim.push(o);});
  root.userData.anim=anim;
  return root;
}
/* 敵専用造形（v3.11.0）：通常敵が味方機体の色替えに見える問題への対応。
   鋭いカナード／背部ブレードフィン／翼前縁のマゼンタ発光ライン／機首の単眼
   センサーコア／尾部の鉤爪状フィンを arch ごとに足し、シルエットで敵と分かる
   ようにする。静的パーツとして mergeStatic で統合するため描画回数は増えない。
   ボス（bossPool）・自機・僚機には付けない。 */
function addHostileDetail(g,arch){
  const dark=M(0x1a1226,.42,.7,{panel:true}),steel=M(0x3a3049,.35,.8),
    glow=glowMat(0xff2ea6),edge=M(0xff2ea6,.3,.3,{emissive:0xff2ea6,emissiveIntensity:1.6});
  const eye=(x,y,z,r)=>{ /* 単眼センサーコア：暗い輪＋マゼンタの瞳 */
    g.add(mesh(TorG(r*1.55,r*.3,8,24),dark,x,y,z));
    g.add(mesh(SphG(r,14,11),glow,x,y,z-.06));
    g.add(mesh(SphG(r*.42,10,8),M(0x14081c,.4,.4),x,y,z-r*.82));};
  const claw=(x,y,z,len,rz)=>{const f=mesh(leafGeo(len,len*.36,.1),dark,x,y,z);
    f.rotation.set(1.22,0,rz);g.add(f);
    const tip=mesh(leafGeo(len*.42,len*.2,.11),edge,x+Math.sin(rz)*len*.1,y-len*.32,z+len*.72);
    tip.rotation.set(1.22,0,rz);g.add(tip);};
  if(arch==='fighter'||arch==='stealth'||arch==='prop'){
    eye(0,arch==='prop'?.95:-.02,arch==='prop'?-6.1:-7.45,arch==='prop'?.3:.36);
    for(const sx of[-1,1]){
      /* 鋭いカナード（前進角気味に張り出す） */
      const can=wingShape(2.7,1.45,.95,.1,dark);
      can.scale.x=sx;can.position.set(sx*.5,.02,-4.35);can.rotation.z=sx*.2;g.add(can);
      const canEdge=mesh(BoxG(2.5,.09,.15),edge,sx*1.85,.32,-4.95);
      canEdge.rotation.y=sx*-.34;canEdge.rotation.z=sx*.2;g.add(canEdge);
      /* 主翼前縁のマゼンタ発光ライン */
      const strip=mesh(BoxG(4.7,.09,.17),edge,sx*3.25,.06,-.62);
      strip.rotation.y=sx*-.4;strip.rotation.z=sx*.055;g.add(strip);
      /* 尾部の鉤爪状フィン */
      claw(sx*1.2,-.2,5.35,2.3,sx*.55);
    }
    /* 背部ブレードフィン＋マゼンタの刃先 */
    g.add(mesh(finGeo(2.55,3.3,.16),dark,0,.7,1.75));
    g.add(mesh(finGeo(.72,1.5,.18),edge,0,2.92,2.12));
  }else if(arch==='heli'){
    eye(0,.3,-4.05,.44);
    for(const sx of[-1,1]){
      const blade=mesh(leafGeo(2.7,1.0,.1),dark,sx*1.9,.95,.75);
      blade.rotation.z=sx*-1.12;blade.rotation.y=sx*-.25;g.add(blade);
      const strip=mesh(BoxG(1.9,.09,.16),edge,sx*2.55,-.22,-1.28);
      strip.rotation.y=sx*-.18;g.add(strip);
      claw(sx*.55,.15,7.55,1.9,sx*.7);
    }
    g.add(mesh(finGeo(1.6,2.7,.14),dark,0,.95,4.35));
    g.add(mesh(finGeo(.5,1.15,.16),edge,0,2.28,4.62));
  }else if(arch==='mech'){
    eye(0,.62,-5.0,.42);
    for(const sx of[-1,1]){
      const blade=mesh(leafGeo(3.1,1.05,.12),dark,sx*2.3,1.35,-.1);
      blade.rotation.z=sx*-.52;blade.rotation.y=sx*-.2;g.add(blade);
      const strip=mesh(BoxG(.15,.15,3.3),edge,sx*2.44,.12,-2.35);g.add(strip);
      const back=mesh(finGeo(2.35,2.2,.14),dark,sx*.82,.95,2.45);
      back.rotation.z=sx*-.3;g.add(back);
      g.add(mesh(finGeo(.62,1.1,.16),edge,sx*1.28,3.0,2.62));
      claw(sx*1.05,-1.15,4.55,2.0,sx*.45);
    }
  }else if(arch==='angel'){
    eye(0,1.88,-2.4,.3);
    const halo=mesh(TorG(1.18,.07,8,36),edge,0,3.08,-1.6);
    halo.rotation.x=Math.PI/2.3;g.add(halo);
    for(const sx of[-1,1]){
      const horn=mesh(ConeG(.16,1.25,8),dark,sx*.58,2.72,-1.72);
      horn.rotation.z=sx*-.52;horn.rotation.x=.3;g.add(horn);
      const strip=mesh(BoxG(4.3,.1,.15),edge,sx*3.35,2.0,-.15);
      strip.rotation.z=sx*.3;strip.rotation.y=sx*-.18;g.add(strip);
      claw(sx*.62,.05,4.35,2.1,sx*.5);
    }
    g.add(mesh(finGeo(1.9,2.0,.13),dark,0,1.15,1.15));
  }
}
function buildCraft(craft,hostile=false){
  let g;
  switch(craft.arch){
    case 'stealth':g=buildFighter(craft,true);break;
    case 'prop':g=buildFighter(craft,false,true);break;
    case 'heli':g=buildHeli(craft);break;
    case 'dragon':g=buildDragon(craft);break;
    case 'azure':g=buildDragon(craft,true);break;
    case 'phoenix':g=buildDragon(craft,false,true);break;
    case 'kaiju':g=buildKaiju(craft);break;
    case 'turtle':g=buildKaiju(craft,true);break;
    case 'hero':g=buildHero(craft);break;
    case 'angel':g=buildHero(craft,true);break;
    case 'mech':g=buildMech(craft);break;
    default:g=buildFighter(craft);
  }
  mergeStatic(g);
  try{addDetail(g,craft,THREE,{M,mesh,glowMat,BoxG,SphG,CylG,ConeG,CapG,TorG,CirG});}catch(e){}
  if(hostile)try{addHostileDetail(g,craft.arch);}catch(e){}
  return mergeStatic(g);
}
/* 浮遊島は材質ごとに全島を1メッシュへ統合する（霧スプライトのみ個別）。
   旧版は島ごとに統合しても16島×4材質≒64描画が残っていた。 */
{
  islands.updateMatrixWorld(true);
  const byMat=new Map(),sprites=[];
  islands.traverse(o=>{
    if(o.isSprite){sprites.push(o);return;}
    if(!o.isMesh)return;
    let geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
    geo.applyMatrix4(o.matrixWorld);
    if(!byMat.has(o.material))byMat.set(o.material,[]);
    byMat.get(o.material).push(geo);
  });
  for(const sp of sprites){const wp=new THREE.Vector3();sp.getWorldPosition(wp);
    const ws=new THREE.Vector3();sp.getWorldScale(ws);
    islands.remove(sp.parent===islands?sp:sp);sp.position.copy(wp);sp.scale.copy(ws);}
  islands.clear();
  for(const [mat,geos] of byMat){
    const merged=geos.length===1?geos[0]:mergeGeometries(geos,false);
    if(!merged)continue;
    const m=new THREE.Mesh(merged,mat);
    m.castShadow=false;m.receiveShadow=false;
    m.matrixAutoUpdate=false;m.updateMatrix();
    islands.add(m);
  }
  for(const sp of sprites)islands.add(sp);
}
/* 照準枠（小さく中空。敵本体を覆わない） */
function bracketTexture(color='#ff3b30'){
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  const L=34,P=11;
  for(const [w,col] of [[13,'rgba(20,4,8,.9)'],[7.5,color]]){
    x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';
    for(const [cx,cy,dx,dy] of [[P,P,1,1],[128-P,P,-1,1],[P,128-P,1,-1],[128-P,128-P,-1,-1]]){
      x.beginPath();x.moveTo(cx+dx*L,cy);x.lineTo(cx,cy);x.lineTo(cx,cy+dy*L);x.stroke();}}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
const bracketTex=bracketTexture();
const bracketMat=new THREE.SpriteMaterial({map:bracketTex,transparent:true,opacity:.92,depthTest:false,depthWrite:false});
function makeBracket(scale=9){
  const s=new THREE.Sprite(bracketMat);
  s.scale.set(scale,scale,1);s.renderOrder=30;return s;
}

/* ============ 音（自然音源BGM＋合成SE＋ナビ音声） ============ */
const bgmAudio=new Audio();bgmAudio.loop=false;bgmAudio.volume=.34;bgmAudio.preload='auto';
let bgmMode='title',bgmIdx=0,audioLevel=0;
function playBgm(mode){
  if(!save.bgm)return;
  if(mode)bgmMode=mode;
  const list=BGM[bgmMode]||BGM.title;
  bgmAudio.src='../bgm/'+list[bgmIdx%list.length]+'.mp3';
  bgmAudio.play().catch(()=>{});
}
bgmAudio.addEventListener('ended',()=>{bgmIdx++;playBgm();});
let actx=null,master=null,analyser=null;
function ensureAudio(){
  if(actx){if(actx.state==='suspended')actx.resume();return;}
  try{
    actx=new (window.AudioContext||window.webkitAudioContext)();
    master=actx.createGain();master.gain.value=.5;
    analyser=actx.createAnalyser();analyser.fftSize=256;
    master.connect(analyser);analyser.connect(actx.destination);
  }catch(e){}
}
function se(freq,dur=.14,type='square',vol=.16,slide=0){
  if(!actx||actx.state!=='running')return;
  const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime;
  o.type=type;o.frequency.setValueAtTime(freq,t);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,freq+slide),t+dur);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.02);
}
let _noiseBuf=null;
function noiseSe(dur=.4,vol=.3){
  if(!actx||actx.state!=='running')return;
  if(!_noiseBuf){const len=actx.sampleRate;_noiseBuf=actx.createBuffer(1,len,actx.sampleRate);
    const d=_noiseBuf.getChannelData(0);
    for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);}
  const src=actx.createBufferSource();src.buffer=_noiseBuf;
  const f=actx.createBiquadFilter();f.type='lowpass';f.frequency.value=900;
  const g=actx.createGain();g.gain.value=vol;
  src.connect(f);f.connect(g);g.connect(master);src.start(0,0,Math.min(dur,1));
}
let radioTimer=null;
function radio(who,text,speak=true){
  $('radio-who').textContent=who;$('radio-text').textContent=text;
  $('radio').classList.remove('hidden');
  clearTimeout(radioTimer);radioTimer=setTimeout(()=>$('radio').classList.add('hidden'),4600);
  if(speak&&save.voice&&'speechSynthesis' in window){
    try{speechSynthesis.cancel();
      const u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';u.rate=1.05;u.pitch=who==='AWACS'?1.15:.85;
      speechSynthesis.speak(u);}catch(e){}
  }
}
function banner(text,ms=1800){
  const b=$('banner');b.textContent=text;b.classList.remove('hidden');
  setTimeout(()=>b.classList.add('hidden'),ms);
}

/* ============ ハンガー大型3Dプレビュー ============
   タイトル背景の機体はパネルの裏で見えないため、ハンガー内に専用ステージを設け
   選択機体を大きく映す。全機体をbboxで正規化し、見切れ・重なりなく主役表示する。 */
const hangar={renderer:null,scene:null,camera:null,craft:null,craftId:-1,yaw:.65,pitch:.20,
  drag:false,lastX:0,idleAt:0,cache:new Map(),radius:10,center:new THREE.Vector3()};
function initHangar(){
  const cv=$('hangar-gl');if(!cv||hangar.renderer)return;
  hangar.renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
  hangar.renderer.toneMapping=THREE.ACESFilmicToneMapping;
  hangar.renderer.toneMappingExposure=1.52;
  hangar.renderer.outputColorSpace=THREE.SRGBColorSpace;
  hangar.scene=new THREE.Scene();
  hangar.camera=new THREE.PerspectiveCamera(38,1,.1,300);
  hangar.scene.add(new THREE.HemisphereLight(0xe2ecfc,0x54402c,1.85));
  const key=new THREE.DirectionalLight(0xfff0d8,3.7);key.position.set(-14,20,18);hangar.scene.add(key);
  const rimL=new THREE.DirectionalLight(0x7dd3fc,3.0);rimL.position.set(16,8,-18);hangar.scene.add(rimL);
  const fill=new THREE.DirectionalLight(0xffffff,2.7);fill.position.set(0,6,30);hangar.scene.add(fill);
  const under=new THREE.PointLight(0xf59e0b,90,90);under.position.set(0,-10,10);hangar.scene.add(under);
  // ターンテーブル台座＋発光リング
  const disc=new THREE.Mesh(new THREE.CircleGeometry(9.4,48),
    new THREE.MeshStandardMaterial({color:0x2a3a5e,roughness:.35,metalness:.75}));
  disc.rotation.x=-Math.PI/2;disc.position.y=-8.8;hangar.scene.add(disc);hangar.disc=disc;
  const ring=new THREE.Mesh(new THREE.TorusGeometry(9.4,.16,8,72),
    new THREE.MeshBasicMaterial({color:0xffd76a}));
  ring.rotation.x=Math.PI/2;ring.position.y=-8.75;hangar.scene.add(ring);hangar.ring=ring;
  const ring2=new THREE.Mesh(new THREE.TorusGeometry(7.6,.09,8,64),
    new THREE.MeshBasicMaterial({color:0x38bdf8,transparent:true,opacity:.8}));
  ring2.rotation.x=Math.PI/2;ring2.position.y=-8.7;hangar.scene.add(ring2);hangar.ring2=ring2;
  const stage=$('hangar-stage');
  stage.addEventListener('pointerdown',e=>{
    if(e.target.id==='craft-prev'||e.target.id==='craft-next')return;
    hangar.drag=true;hangar.lastX=e.clientX;hangar.idleAt=performance.now()+3500;});
  addEventListener('pointermove',e=>{
    if(!hangar.drag)return;
    hangar.yaw+=(e.clientX-hangar.lastX)*.012;hangar.lastX=e.clientX;
    hangar.idleAt=performance.now()+3500;});
  addEventListener('pointerup',()=>{hangar.drag=false;});
}
function setHangarCraft(craft){
  initHangar();if(!hangar.renderer)return;
  if(hangar.craftId===craft.id&&hangar.craft)return;
  if(hangar.craft)hangar.scene.remove(hangar.craft);
  if(!hangar.cache.has(craft.id)){
    const m=buildCraft(craft);
    const box=new THREE.Box3().setFromObject(m);
    const center=box.getCenter(new THREE.Vector3());
    const sphere=box.getBoundingSphere(new THREE.Sphere());
    const wrap=new THREE.Group();
    m.position.copy(center).multiplyScalar(-1);
    wrap.add(m);
    wrap.userData.radius=Math.max(sphere.radius,1);
    const size=box.getSize(new THREE.Vector3());
    wrap.userData.fitW=Math.max(size.x,size.z);
    wrap.userData.fitH=size.y;
    hangar.cache.set(craft.id,wrap);
  }
  hangar.craft=hangar.cache.get(craft.id);
  hangar.radius=hangar.craft.userData.radius;
  // 全機体を同じ大きさに正規化（表示幅の半分以上を占める主役サイズ）
  const targetR=8.6;
  const sc=targetR/hangar.radius;
  hangar.craft.scale.setScalar(sc);
  hangar.fitW=(hangar.craft.userData.fitW||17)*sc;
  hangar.fitH=(hangar.craft.userData.fitH||7)*sc;
  hangar.craft.position.set(0,.4,0);
  hangar.scene.add(hangar.craft);
  hangar.craftId=craft.id;
}
function renderHangar(t,dt){
  if(!hangar.renderer||G.state!=='title')return;
  const stage=$('hangar-stage');if(!stage)return;
  const w=stage.clientWidth,h=stage.clientHeight;
  if(w<10||h<10)return;
  // 画面外（スクロールで見えていない）ときは描画しない＝無駄削減
  const r=stage.getBoundingClientRect();
  if(r.bottom<0||r.top>innerHeight)return;
  const pr=Math.min(devicePixelRatio||1,1.75);
  if(hangar._w!==w||hangar._h!==h){
    hangar._w=w;hangar._h=h;
    hangar.renderer.setPixelRatio(pr);hangar.renderer.setSize(w,h,false);
    hangar.camera.aspect=w/h;hangar.camera.updateProjectionMatrix();
  }
  if(!hangar.drag&&performance.now()>hangar.idleAt)hangar.yaw=.65+Math.sin(t*.45)*.62;
  // 横長画面でも機体が表示幅の7割前後を占めるよう距離をアスペクト適応
  const aspect=w/h;
  const dist=Math.max((hangar.fitH||7)*2.6,(hangar.fitW||17)*1.62/Math.max(aspect,.6));
  hangar.camera.position.set(Math.sin(hangar.yaw)*Math.cos(hangar.pitch)*dist,
    Math.sin(hangar.pitch)*dist+1.2,Math.cos(hangar.yaw)*Math.cos(hangar.pitch)*dist);
  hangar.camera.lookAt(0,.2,0);
  if(hangar.craft){
    hangar.craft.position.y=.4+Math.sin(t*1.4)*.35;
    animateCraft(hangar.craft.children[0],t,dt);
  }
  if(hangar.ring)hangar.ring.rotation.z+=dt*.5;
  if(hangar.ring2)hangar.ring2.rotation.z-=dt*.35;
  if(scene.environment&&hangar.scene.environment!==scene.environment){hangar.scene.environment=scene.environment;hangar.scene.environmentIntensity=1.12;}
  hangar.renderer.render(hangar.scene,hangar.camera);
}

/* 自機の落ち影（雲海の上に楕円の影。影マップより安く、高度感が出る） */
const blobShadow=new THREE.Mesh(new THREE.CircleGeometry(1,28),
  new THREE.MeshBasicMaterial({color:0x10182e,transparent:true,opacity:.3,depthWrite:false}));
blobShadow.rotation.x=-Math.PI/2;blobShadow.position.y=-13.6;blobShadow.renderOrder=3;
blobShadow.scale.set(13,6.5,1);scene.add(blobShadow);
/* アフターバーナーの青い照り返し（動的ライト1灯のみ） */
const exhaustLight=new THREE.PointLight(0x55baff,0,46,1.9);scene.add(exhaustLight);

/* ============ ゲーム状態 ============ */
const G={state:'title',time:0,score:0,kills:0,chain:0,chainTimer:0,hp:100,maxHp:100,energy:100,
  wing:1,spawnTimer:0,fireTimer:0,invuln:0,boss:null,bossStarted:false,bossIntro:0,wave:0,
  enemies:[],bullets:[],enemyBullets:[],particles:[],gates:[],beams:[],floaters:[],
  skillCd:[0,0,0,0],cameraMode:0,shake:0,slowmo:1,chapterIdx:save.chapter||0,bossRushIdx:0,
  pointer:{x:0,y:0,active:false},fps:60,frames:0,fpsTime:0,moveDist:0,lastPlayerPos:null};
let player=null,playerCraft=CRAFTS[save.craft||0],wingmen=[];
const diff=()=>DIFFS[save.diff];
const chapter=()=>CHAPTERS[G.chapterIdx%CHAPTERS.length];

function clearGroup(list){for(const e of list){scene.remove(e.mesh||e);}list.length=0;}
const playerCache=new Map();
function setPlayer(craft){
  if(player)scene.remove(player);
  if(playerCraft!==craft){for(const w of wingmen)scene.remove(w.mesh);wingmen=[];}
  playerCraft=craft;
  if(!playerCache.has(craft.id))playerCache.set(craft.id,buildCraft(craft));
  player=playerCache.get(craft.id);
  player.position.set(0,2,0);player.rotation.set(0,0,0);player.scale.setScalar(.84);player.visible=true;
  scene.add(player);
  setHangarCraft(craft);
}
function syncWingmen(){
  const want=clamp(G.wing-1,0,5);
  while(wingmen.length<want){
    const m=buildCraft(playerCraft);m.scale.setScalar(.7);
    m.traverse(o=>{o.castShadow=false;});scene.add(m);
    wingmen.push({mesh:m,fire:rand(0,.4)});
  }
  wingmen.forEach((w,i)=>{w.mesh.visible=i<want;});
}
/* 爆発・粒子（v3.8.0 多層化：閃光＋火球＋火の粉＋火花＋破片＋煙＋衝撃波。
   旧版は単色の球＋白い閃光だけで、撃墜が小さな橙の点にしか見えなかった。
   全層プール再利用・動的ライトなし。煙は薄く、敵弾（renderOrder40・depthTest無効）と
   照準枠（30）は常に前面で、視認性仕様を壊さない。白飛びは閃光を小さく短くして抑制） */
const particleGeo=new THREE.SphereGeometry(.32,7,6);
const MAX_PARTICLES=640;
const particleMesh=new THREE.InstancedMesh(particleGeo,
  new THREE.MeshBasicMaterial({transparent:true,opacity:.92}),MAX_PARTICLES);
particleMesh.frustumCulled=false;particleMesh.renderOrder=12;particleMesh.count=0;
particleMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
scene.add(particleMesh);
/* 火花：速度方向へ伸びる細いカプセル（加算） */
const MAX_SPARKS=320;
const sparkMesh=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.09,1.7,3,6),
  new THREE.MeshBasicMaterial({transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false}),MAX_SPARKS);
sparkMesh.frustumCulled=false;sparkMesh.renderOrder=15;sparkMesh.count=0;
sparkMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
scene.add(sparkMesh);
/* 破片：暗い四面体の塊が回転しながら飛ぶ（標準材質で陰影あり） */
const MAX_DEBRIS=160;
const debrisMesh=new THREE.InstancedMesh(new THREE.TetrahedronGeometry(.62),
  new THREE.MeshStandardMaterial({roughness:.92,metalness:.25,flatShading:true}),MAX_DEBRIS);
debrisMesh.frustumCulled=false;debrisMesh.renderOrder=11;debrisMesh.count=0;
debrisMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
scene.add(debrisMesh);
const _m4=new THREE.Matrix4(),_q0=new THREE.Quaternion(),_s3=V3(),_col=new THREE.Color(),_col2=new THREE.Color();
/* 決定的な疑似乱数で火球・煙テクスチャを生成（外部素材なし） */
function fxTexture(kind){
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
  let sd=kind==='fire'?20261230:987123;const rnd=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff;};
  const blobs=kind==='fire'?86:64;
  for(let i=0;i<blobs;i++){
    const a=rnd()*Math.PI*2,d=Math.pow(rnd(),.62)*86;
    const px=128+Math.cos(a)*d,py=128+Math.sin(a)*d*.92,r=20+rnd()*52;
    const g=x.createRadialGradient(px,py,1,px,py,r);
    if(kind==='fire'){
      const t=d/96; /* 中心は白熱、外側は橙→深紅でちぎれる */
      const core=t<.34?'255,246,214':t<.62?'255,196,96':t<.85?'255,122,36':'214,64,18';
      g.addColorStop(0,`rgba(${core},${.85-t*.34})`);
      g.addColorStop(.55,`rgba(${core},${.48-t*.22})`);
      g.addColorStop(1,'rgba(160,40,8,0)');
    }else{
      const v=96+Math.floor(rnd()*54); /* 灰色の濃淡、下側ほど暗く */
      g.addColorStop(0,`rgba(${v},${v-4},${v-10},.25)`);
      g.addColorStop(.6,`rgba(${v-18},${v-22},${v-28},.12)`);
      g.addColorStop(1,'rgba(60,56,52,0)');
    }
    x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill();
  }
  /* 縁を丸く落として四角い切れ目を出さない */
  x.globalCompositeOperation='destination-in';
  const m=x.createRadialGradient(128,128,40,128,128,127);
  m.addColorStop(0,'rgba(0,0,0,1)');m.addColorStop(.78,'rgba(0,0,0,.92)');m.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle=m;x.fillRect(0,0,256,256);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
const flashTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  const g=x.createRadialGradient(64,64,2,64,64,64);
  g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.35,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=g;x.fillRect(0,0,128,128);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
const fireTex=fxTexture('fire'),smokeTex=fxTexture('smoke');
const ringGeo=new THREE.RingGeometry(.84,1,56);
const fxPools={flash:[],fire:[],smoke:[],ring:[],vapor:[]};
function acquireFx(kind){
  let m=fxPools[kind].pop();
  if(!m){
    if(kind==='ring')m=new THREE.Mesh(ringGeo,new THREE.MeshBasicMaterial({transparent:true,opacity:0,
      blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
    else m=new THREE.Sprite(new THREE.SpriteMaterial({
      map:kind==='flash'?flashTex:kind==='fire'?fireTex:smokeTex,transparent:true,opacity:0,
      blending:(kind==='smoke'||kind==='vapor')?THREE.NormalBlending:THREE.AdditiveBlending,depthWrite:false}));
  }
  m.visible=true;scene.add(m);return m;
}
function releaseFx(p){
  scene.remove(p.mesh);
  const pool=fxPools[p.kind];
  if(pool&&pool.length<48)pool.push(p.mesh);
}
const DEBRIS_COLORS=[0x2b2f36,0x3d3428,0x4a3a2a,0x23272e,0x55483a];
function explode(pos,color=0xff8a2a,n=22,speed=26,life=.7,size=1){
  const crowded=G.particles.length>520;
  if(crowded)n=Math.min(n,6);
  const big=size>=.9&&!crowded;
  const q=save.quality,lite=q==='LITE',bal=q==='BALANCED';
  /* 火の粉：白熱→色→暗い残り火へ冷めながら、抗力で失速して浮き上がる */
  for(let i=0;i<n;i++){
    const lf=life*rand(.7,1.5);
    G.particles.push({kind:'ember',pos:pos.clone(),baseScale:size*rand(.7,1.9),color,
      vel:V3(rand(-1,1),rand(-1,1),rand(-1,1)).normalize().multiplyScalar(speed*rand(.3,1)),
      life:lf,maxLife:lf,grav:0});
  }
  /* 火花：速く細く、重力で弧を描く */
  const nSpark=crowded?3:Math.round(big?n*.75:Math.max(5,n*1.1));
  for(let i=0;i<nSpark;i++){
    const lf=rand(.26,.55);
    G.particles.push({kind:'spark',pos:pos.clone(),baseScale:size*rand(.7,1.5),
      color:Math.random()<.45?0xfff3c4:0xffb347,
      vel:V3(rand(-1,1),rand(-1,1),rand(-1,1)).normalize().multiplyScalar(speed*rand(1.25,2.5)),
      life:lf,maxLife:lf,grav:-15});
  }
  if(big){
    /* 破片 */
    const nDebris=clamp(Math.round(n*.38),4,lite?8:18);
    for(let i=0;i<nDebris;i++){
      const lf=rand(.8,1.55);
      G.particles.push({kind:'debris',pos:pos.clone(),baseScale:size*rand(.5,1.25),
        color:DEBRIS_COLORS[(Math.random()*DEBRIS_COLORS.length)|0],
        vel:V3(rand(-1,1),rand(-.4,1.1),rand(-1,1)).normalize().multiplyScalar(speed*rand(.5,1.15)),
        life:lf,maxLife:lf,grav:-23,
        axis:V3(rand(-1,1),rand(-1,1),rand(-1,1)).normalize(),angle:rand(0,6.28),angVel:rand(4,13)});
    }
    /* 煙：遅れて膨らみ、上昇しながら薄れる（不透明度は低く抑える） */
    const nSmoke=lite?3:bal?5:8;
    for(let i=0;i<nSmoke;i++){
      const lf=rand(1.5,2.6),mesh=acquireFx('smoke');
      mesh.material.color.set(0x5f574f);mesh.material.opacity=0;
      mesh.material.rotation=rand(0,6.28);
      mesh.position.copy(pos).add(V3(rand(-1,1),rand(-.6,1),rand(-1,1)).multiplyScalar(3.6*size));
      mesh.renderOrder=10;
      G.particles.push({kind:'smoke',mesh,life:lf,maxLife:lf,delay:rand(0,.2),
        vel:V3(rand(-1,1),rand(.55,1.15),rand(-1,1)).multiplyScalar(rand(2.4,5.2)),
        baseScale:size*rand(6,9.5),peak:lite?.15:.21,rotVel:rand(-.35,.35)});
    }
    /* 衝撃波リング：薄く短く、ボスを覆う巨大リングにしない */
    const ring=acquireFx('ring');
    ring.material.color.set(color);ring.material.opacity=.34;
    ring.position.copy(pos);ring.quaternion.copy(camera.quaternion);
    ring.scale.setScalar(4*size);ring.renderOrder=11;
    G.particles.push({kind:'ring',mesh:ring,life:.48,maxLife:.48,baseScale:Math.min(30*size,42),peak:.34});
  }
  /* 火球：中心の白熱から膨らんで冷める（大きい爆発は反対回転の2層） */
  const nFire=big?2:1;
  for(let i=0;i<nFire;i++){
    const lf=big?.88:.45,mesh=acquireFx('fire');
    mesh.material.color.set(color);mesh.material.opacity=0;
    mesh.material.rotation=rand(0,6.28);
    mesh.position.copy(pos);mesh.renderOrder=13;
    G.particles.push({kind:'fire',mesh,life:lf,maxLife:lf,delay:i*.07,
      baseScale:(big?37:17)*size*(i?.72:1),peak:big?.95:.85,rotVel:(i?-1:1)*rand(.7,1.4),color});
  }
  /* 閃光：旧版より小さく短く（白飛び抑制） */
  const flash=acquireFx('flash');
  flash.material.color.set(color);flash.material.opacity=.68;
  flash.position.copy(pos);flash.scale.setScalar(16*size);flash.renderOrder=14;
  G.particles.push({kind:'flash',mesh:flash,life:.12,maxLife:.12,baseScale:16*size,peak:.68});
}
/* 排気ベイパー：ノズル後方へ流れ、膨らみながら薄れる水蒸気パフ（プール再利用） */
function trail(pos,color=0xbfe6ff,spread=1){
  if(G.particles.length>560)return;
  const lf=rand(.34,.48),mesh=acquireFx('vapor');
  mesh.material.color.set(color);mesh.material.opacity=0;
  mesh.material.rotation=rand(0,6.28);
  mesh.position.copy(pos);mesh.renderOrder=9;
  G.particles.push({kind:'vapor',mesh,life:lf,maxLife:lf,
    vel:V3(rand(-1,1)*spread,rand(-.6,.6)*spread,rand(13,19)),
    baseScale:rand(1.5,2.3),peak:.3,rotVel:rand(-1.4,1.4)});
}

/* 損傷トレイル（v3.11.0）：HPが半分以下になった通常敵から薄い煙と火花を引く。
   既存の煙スプライト／火の粉プールを再利用し、動的ライトは足さない。
   不透明度は最大0.16に抑え、敵本体と赤い敵弾（最前面）を覆わない。 */
function damageTrail(pos){
  if(G.particles.length>560)return;
  const lite=save.quality==='LITE';
  const lf=rand(.85,1.25),mesh=acquireFx('smoke');
  mesh.material.color.set(0x3f3833);mesh.material.opacity=0;
  mesh.material.rotation=rand(0,6.28);
  mesh.position.copy(pos).add(V3(rand(-1.1,1.1),rand(.2,1.4),rand(-3.4,-1.6)));
  mesh.renderOrder=10;
  G.particles.push({kind:'smoke',mesh,life:lf,maxLife:lf,delay:0,
    vel:V3(rand(-.8,.8),rand(1.6,2.6),rand(-8,-5)),
    baseScale:rand(2.1,3.1),peak:lite?.1:.16,rotVel:rand(-.5,.5)});
  if(!lite&&Math.random()<.55){
    const sf=rand(.28,.45);
    G.particles.push({kind:'ember',pos:pos.clone().add(V3(rand(-1,1),rand(0,1),rand(-2.6,-1.2))),
      baseScale:rand(.55,.95),color:0xffb347,
      vel:V3(rand(-3,3),rand(-1,2.5),rand(-11,-6)),life:sf,maxLife:sf,grav:-7});
  }
}

/* 翼端ベイパー：旋回で翼端から伸びる白い渦のリボン（左右2本・頂点アルファ）。
   履歴点から毎フレーム帯を組み直す。頂点数52×2本で無視できる負荷。 */
const VAPOR_N=26,VAPOR_LIFE=.55;
const vaporRibbons=[-1,1].map(side=>{
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(VAPOR_N*2*3),3));
  geo.setAttribute('aAlpha',new THREE.BufferAttribute(new Float32Array(VAPOR_N*2),1));
  const idx=[];
  for(let i=0;i<VAPOR_N-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}
  geo.setIndex(idx);geo.setDrawRange(0,0);
  const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,
    uniforms:{uColor:{value:new THREE.Color(0xeaf6ff)}},
    vertexShader:`attribute float aAlpha;varying float vA;
      void main(){vA=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform vec3 uColor;varying float vA;
      void main(){gl_FragColor=vec4(uColor,vA);}`});
  const mesh=new THREE.Mesh(geo,mat);
  mesh.frustumCulled=false;mesh.renderOrder=9;scene.add(mesh);
  return {side,mesh,geo,hist:[]};
});
const _tipOff=new THREE.Vector3(),_tan=new THREE.Vector3(),_sideV=new THREE.Vector3(),_camDir=new THREE.Vector3();
let vaporFrame=0;
function updateVaporRibbons(dt,t,active=true){
  vaporFrame++;
  const arch=playerCraft?playerCraft.arch:'fighter';
  const tipX={dragon:8.7,phoenix:8.7,heli:5.9,hero:1.75,angel:4.6,kaiju:3.9,turtle:3.9,azure:1.25}[arch]||5.45;
  const tipZ=(arch==='dragon'||arch==='phoenix')?-.4:1.25;
  const bank=player?clamp(Math.abs(player.rotation.z)*1.7,0,1):0;
  const strength=active&&save.quality!=='LITE'?.1+bank*.8:0;
  camera.getWorldDirection(_camDir);
  for(const rb of vaporRibbons){
    if(active&&player&&strength>0&&(save.quality!=='BALANCED'||vaporFrame%2===0)){
      _tipOff.set(rb.side*tipX*.84,.22,tipZ).applyEuler(player.rotation).add(player.position);
      rb.hist.unshift({p:_tipOff.clone(),age:0,s:strength});
      if(rb.hist.length>VAPOR_N)rb.hist.pop();
    }
    for(const h of rb.hist)h.age+=dt;
    while(rb.hist.length&&rb.hist[rb.hist.length-1].age>VAPOR_LIFE)rb.hist.pop();
    const pos=rb.geo.attributes.position,alp=rb.geo.attributes.aAlpha;
    const n=rb.hist.length;
    for(let i=0;i<n;i++){
      const h=rb.hist[i];
      const next=rb.hist[Math.min(i+1,n-1)].p,prev=rb.hist[Math.max(i-1,0)].p;
      _tan.copy(prev).sub(next);
      _sideV.crossVectors(_tan,_camDir);
      if(_sideV.lengthSq()<1e-6)_sideV.set(1,0,0);else _sideV.normalize();
      const w=.13+h.age*1.65;
      pos.setXYZ(i*2,h.p.x+_sideV.x*w,h.p.y+_sideV.y*w,h.p.z+_sideV.z*w);
      pos.setXYZ(i*2+1,h.p.x-_sideV.x*w,h.p.y-_sideV.y*w,h.p.z-_sideV.z*w);
      const a=h.s*Math.pow(clamp(1-h.age/VAPOR_LIFE,0,1),1.7)*.5;
      alp.setX(i*2,a);alp.setX(i*2+1,a);
    }
    rb.geo.setDrawRange(0,Math.max(0,(n-1)*6));
    pos.needsUpdate=true;alp.needsUpdate=true;
    rb.mesh.visible=n>1;
  }
}

function syncParticles(){
  let ei=0,si=0,di=0;
  for(const p of G.particles){
    if(!p.pos)continue;
    const k=clamp(p.life/p.maxLife,0,1);
    if(p.kind==='spark'){
      if(si>=MAX_SPARKS)continue;
      _v3.copy(p.vel);const sp=_v3.length();
      if(sp>.01)_q0.setFromUnitVectors(UP,_v3.normalize());else _q0.identity();
      _s3.set(p.baseScale*(.4+.6*k),p.baseScale*clamp(sp/46,.5,1.9),p.baseScale*(.4+.6*k));
      _m4.compose(p.pos,_q0,_s3);
      sparkMesh.setMatrixAt(si,_m4);
      _col.set(p.color).multiplyScalar(.35+.65*k);
      sparkMesh.setColorAt(si,_col);si++;
    }else if(p.kind==='debris'){
      if(di>=MAX_DEBRIS)continue;
      _q0.setFromAxisAngle(p.axis,p.angle);
      _s3.setScalar(p.baseScale);
      _m4.compose(p.pos,_q0,_s3);
      debrisMesh.setMatrixAt(di,_m4);
      debrisMesh.setColorAt(di,_col.set(p.color));di++;
    }else{
      if(ei>=MAX_PARTICLES)continue;
      _q0.identity();
      _s3.setScalar(p.baseScale*(p.shrink?k:.3+.7*k));
      _m4.compose(p.pos,_q0,_s3);
      particleMesh.setMatrixAt(ei,_m4);
      _col.set(p.color);
      if(p.dim)_col.multiplyScalar(p.dim);
      else if(k>.72)_col.lerp(_col2.set(0xfff6dc),(k-.72)/.28*.75); /* 白熱 */
      else _col.multiplyScalar(.3+.7*(k/.72));                        /* 冷める */
      particleMesh.setColorAt(ei,_col);ei++;
    }
  }
  particleMesh.count=ei;sparkMesh.count=si;debrisMesh.count=di;
  particleMesh.instanceMatrix.needsUpdate=true;
  sparkMesh.instanceMatrix.needsUpdate=true;
  debrisMesh.instanceMatrix.needsUpdate=true;
  if(particleMesh.instanceColor)particleMesh.instanceColor.needsUpdate=true;
  if(sparkMesh.instanceColor)sparkMesh.instanceColor.needsUpdate=true;
  if(debrisMesh.instanceColor)debrisMesh.instanceColor.needsUpdate=true;
}
/* 味方弾：細い色付きビーム（白い雲にしない）。InstancedMeshで一括描画 */
const bulletGeo=new THREE.CapsuleGeometry(.34,3.4,4,8);
const MAX_BULLETS=192;
const bulletMesh=new THREE.InstancedMesh(bulletGeo,
  new THREE.MeshBasicMaterial({transparent:true,opacity:.96}),MAX_BULLETS);
bulletMesh.frustumCulled=false;bulletMesh.renderOrder=14;bulletMesh.count=0;
bulletMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
scene.add(bulletMesh);
function fireBullet(from,target,color,speed=190,dmg=16,homing=0){
  _v1.copy(target).sub(from).normalize();
  G.bullets.push({pos:from.clone(),vel:_v1.clone().multiplyScalar(speed),dmg,homing,life:2.6,color});
}
function syncBullets(){
  let idx=0;
  for(const b of G.bullets){
    if(idx>=MAX_BULLETS)break;
    _v2.copy(b.vel).normalize();
    _q0.setFromUnitVectors(UP,_v2);
    _s3.set(1,1,1);
    _m4.compose(b.pos,_q0,_s3);
    bulletMesh.setMatrixAt(idx,_m4);
    bulletMesh.setColorAt(idx,_col.set(b.color));
    idx++;
  }
  bulletMesh.count=idx;
  bulletMesh.instanceMatrix.needsUpdate=true;
  if(bulletMesh.instanceColor)bulletMesh.instanceColor.needsUpdate=true;
}
/* 敵弾：赤く太く大きく最前面。外殻・芯・輪を各InstancedMeshで一括描画 */
const MAX_EBULLETS=256;
function makeEBulletMesh(geo,mat,order){
  const m=new THREE.InstancedMesh(geo,mat,MAX_EBULLETS);
  m.frustumCulled=false;m.renderOrder=order;m.count=0;
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m);return m;
}
const eOuterMesh=makeEBulletMesh(new THREE.SphereGeometry(1.05,14,11),
  new THREE.MeshBasicMaterial({color:0xff1e1e,transparent:true,opacity:.92,depthTest:false}),40);
const eCoreMesh=makeEBulletMesh(new THREE.SphereGeometry(.48,10,8),
  new THREE.MeshBasicMaterial({color:0xfff6d8,depthTest:false}),41);
const eRingMesh=makeEBulletMesh(new THREE.TorusGeometry(1.45,.22,8,22),
  new THREE.MeshBasicMaterial({color:0x8f0000,transparent:true,opacity:.95,depthTest:false}),40);
function fireEnemyBullet(from,target,speed=52,dmg=9){
  _v1.copy(target).sub(from).normalize();
  G.enemyBullets.push({pos:from.clone(),vel:_v1.clone().multiplyScalar(speed),dmg,life:6});
}
function syncEnemyBullets(t){
  let idx=0;
  for(const b of G.enemyBullets){
    if(idx>=MAX_EBULLETS)break;
    _q0.identity();_s3.set(1,1,1);
    _m4.compose(b.pos,_q0,_s3);
    eOuterMesh.setMatrixAt(idx,_m4);eCoreMesh.setMatrixAt(idx,_m4);
    _s3.setScalar(1+Math.sin(t*11+idx)*.13);
    _m4.compose(b.pos,camera.quaternion,_s3);
    eRingMesh.setMatrixAt(idx,_m4);
    idx++;
  }
  eOuterMesh.count=eCoreMesh.count=eRingMesh.count=idx;
  eOuterMesh.instanceMatrix.needsUpdate=true;
  eCoreMesh.instanceMatrix.needsUpdate=true;
  eRingMesh.instanceMatrix.needsUpdate=true;
}
const ENEMY_ARCHS=['fighter','stealth','prop','heli','mech','fighter','stealth','angel'];
/* 敵専用パレット：暗い機体色＋マゼンタ発光で「敵」と一目で分かる。
   味方の炎色（青白い排気）と敵弾（赤）のどちらとも混同しない色に固定する */
const ENEMY_PALETTE={
  fighter:{color:0x3a2b4a,flame:0xff2ea6},stealth:{color:0x241a38,flame:0xff2ea6},
  prop:{color:0x3d3040,flame:0xff5ac8},heli:{color:0x33283e,flame:0xff2ea6},
  mech:{color:0x2e2440,flame:0xff2ea6},angel:{color:0x4a3550,flame:0xff5ac8}};
const enemyPool=new Map(),bossPool=new Map();
function acquireCraftMesh(pool,arch,bracketScale){
  if(!pool.has(arch))pool.set(arch,[]);
  const arr=pool.get(arch);
  let mesh=arr.pop();
  if(!mesh){
    const base=CRAFTS.find(c=>c.arch===arch)||CRAFTS[0];
    const hostile=pool===enemyPool;
    const craft=hostile?{...base,...ENEMY_PALETTE[arch]}:base;
    mesh=buildCraft(craft,hostile);
    /* 敵・ボスは影の投影対象から外す（受ける面が無く、影マップ描画の無駄） */
    mesh.traverse(o=>{o.castShadow=false;});
    if(hostile){
      /* 背後のマゼンタ・グロー：白い雲の上でも輪郭が浮く */
      const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:flashTex,color:0xff2ea6,
        transparent:true,opacity:.44,blending:THREE.AdditiveBlending,depthWrite:false}));
      glow.scale.set(19,14,1);glow.position.set(0,.6,2.5);glow.renderOrder=3;mesh.add(glow);
    }
    const bracket=makeBracket(bracketScale);bracket.position.y=bracketScale>10?2:1;mesh.add(bracket);
  }
  mesh.visible=true;scene.add(mesh);return mesh;
}
function releaseCraftMesh(pool,arch,mesh){
  scene.remove(mesh);
  if(!pool.has(arch))pool.set(arch,[]);
  if(pool.get(arch).length<10)pool.get(arch).push(mesh);
}
function spawnEnemy(bossMinion=false){
  const ch=chapter();
  const arch=ENEMY_ARCHS[(Math.random()*ENEMY_ARCHS.length)|0];
  const mesh=acquireCraftMesh(enemyPool,arch,10);
  const scale=rand(1.25,1.65);mesh.scale.setScalar(scale*1.18); /* 表示のみ拡大・判定は不変 */
  mesh.position.set(rand(-44,44),rand(-4,28),rand(-168,-132));
  mesh.rotation.set(0,Math.PI,0);
  const hp=(34+G.wave*5+ch.target)*diff().hp*(bossMinion?.7:1);
  G.enemies.push({mesh,hp,maxHp:hp,arch,fire:rand(1.2,2.6),phase:rand(0,7),
    speed:rand(17,25)*diff().espd,radius:6.2*scale,score:150});
}
const gatePool=[];
const gateRingGeo=new THREE.TorusGeometry(7.5,.55,10,36);
const gateRingMat=new THREE.MeshBasicMaterial({color:0xffd76a,transparent:true,opacity:.85});
const gateLabelTex=(()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');
  x.font='900 72px sans-serif';x.textAlign='center';x.fillStyle='#fff3c4';
  x.shadowColor='#f59e0b';x.shadowBlur=18;x.fillText('+1',128,88);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
const gateLabelMat=new THREE.SpriteMaterial({map:gateLabelTex,transparent:true,depthWrite:false});
function spawnGate(){
  let grp=gatePool.pop();
  if(!grp){
    grp=new THREE.Group();
    const ring=new THREE.Mesh(gateRingGeo,gateRingMat);ring.renderOrder=6;grp.add(ring);
    const label=new THREE.Sprite(gateLabelMat);label.scale.set(11,5.5,1);label.renderOrder=7;grp.add(label);
  }
  grp.visible=true;grp.rotation.set(0,0,0);
  grp.position.set(rand(-34,34),rand(0,24),-190);
  scene.add(grp);
  G.gates.push({mesh:grp,life:14});
}
function releaseGate(gt){scene.remove(gt.mesh);if(gatePool.length<8)gatePool.push(gt.mesh);}
function spawnBoss(){
  const ch=chapter();
  const mesh=acquireCraftMesh(bossPool,ch.boss,7.5);
  /* 翼幅の大きい竜は抑え、体の小さい怪獣は大きく（390px幅・占有率30%以下） */
  mesh.scale.setScalar({kaiju:3.35,turtle:3.2,azure:3.15,dragon:2.2,phoenix:2.2,mech:2.9}[ch.boss]||2.9);
  mesh.position.set(0,16,-175);mesh.rotation.set(0,Math.PI,0);
  if(!mesh.userData.auraRing){
    const aura=new THREE.Mesh(new THREE.TorusGeometry(6.1,.15,8,48),
      new THREE.MeshBasicMaterial({color:0xff3860,transparent:true,opacity:.6,depthWrite:false}));
    aura.name='orbRing';aura.position.y=2;mesh.add(aura);mesh.userData.auraRing=aura;
    const core=new THREE.Mesh(new THREE.SphereGeometry(1.15,14,10),
      new THREE.MeshBasicMaterial({color:0xfff3c4}));
    core.position.set(0,2,-3.4);mesh.add(core);
  }
  const hp=ch.bossHp*diff().bossHp*(save.mode==='bossrush'?0.82:1);
  G.boss={mesh,hp,maxHp:hp,arch:ch.boss,name:ch.bossName,fire:2.2,pattern:0,patternTimer:4,phase:rand(0,7),radius:17,_halfRadio:false,_enrageRadio:false};
  G.bossStarted=false;G.bossIntro=2.2;
  G.enemyBullets.length=0;syncEnemyBullets(0);
  $('boss-name').textContent='👑 '+ch.bossName;
  $('boss-hud').classList.remove('hidden');
  banner(ch.bossName,2400);
  radio('AWACS',ch.radio);
  {const _ln=pickBossPhaseRadio(clamp(G.chapterIdx,0,4),'spawn');if(_ln)setTimeout(()=>{if(G.boss&&G.state==='playing')radio(_ln[0],_ln[1]);},6000);}
  if(ch.bossLine)setTimeout(()=>{if(G.boss&&G.state==='playing')radio('無線',ch.bossLine);},4200);
  (BOSS_INTRO[clamp(G.chapterIdx,0,4)]||[]).forEach((ln,i)=>
    setTimeout(()=>{if(G.boss&&G.state==='playing')radio(ln[0],ln[1]);},9200+i*6500));
  playBgm('boss');noiseSe(.7,.35);se(98,.8,'sawtooth',.22,-40);
}

/* ============ 戦闘 ============ */
function nearestTarget(from){
  let best=null,bd=1e9;
  for(const e of G.enemies){const d=e.mesh.position.distanceToSquared(from);if(d<bd){bd=d;best=e.mesh.position;}}
  if(G.boss&&G.bossStarted){const d=G.boss.mesh.position.distanceToSquared(from);if(d<bd)best=G.boss.mesh.position;}
  return best;
}
function damagePlayer(amount){
  if(G.invuln>0||save.mode==='god'||G.state!=='playing')return;
  const dmg=amount*diff().dmg*(save.mode==='training'?.5:1)*(100/(100+save.equipDef*.35));
  G.hp-=dmg;G.invuln=.85;G.chain=0;
  $('damage-flash').style.opacity='1';
  setTimeout(()=>$('damage-flash').style.opacity='0',130);
  noiseSe(.25,.25);G.shake=Math.max(G.shake,.5);
  if(G.hp<=0){
    if(G.wing>1){G.wing--;G.hp=G.maxHp*.55;syncWingmen();banner('編隊損失！ 残り '+G.wing,1500);
      radio('僚機','大丈夫か！？ 後ろは任せろ、立て直せ！');explode(player.position,0xff8a2a,26,30,.8,1.2);}
    else finishMission(false);
  }
}
function killEnemy(e,idx){
  explode(e.mesh.position,0xff8a2a,26,30,.75,1.15);
  explode(e.mesh.position,0xffd76a,12,18,.5,.8);
  noiseSe(.35,.28);se(160,.3,'sawtooth',.14,-110);
  releaseCraftMesh(enemyPool,e.arch,e.mesh);G.enemies.splice(idx,1);
  G.kills++;save.kills++;G.chain++;G.chainTimer=3;
  const gain=Math.round(e.score*diff().score*(1+Math.min(G.chain,20)*.05));
  G.score+=gain;
  if(G.chain>=5)banner(G.chain+' CHAIN DOWN!',900);
  save.cr+=Math.round(18*diff().score);
}
function useSkill(i){
  if(G.state!=='playing'||G.skillCd[i]>0)return;
  if(G.missionStats){const st=G.missionStats;
    st.skillRun=st.lastSkill===i?st.skillRun+1:1;st.lastSkill=i;
    st.maxSkillRun=Math.max(st.maxSkillRun,st.skillRun);}
  const costs=[0,0,0,0];
  if(i===0){G.skillCd[0]=5;G.invuln=Math.max(G.invuln,1.5);
    player.position.x+= (player.position.x>=0?-22:22);
    banner('回避ブースト！',800);se(520,.35,'sine',.2,700);
    for(let k=0;k<16;k++)trail(player.position.clone().add(V3(rand(-3,3),rand(-2,2),rand(0,5))),0x9fdcff,2.6);
  }else if(i===1){G.skillCd[1]=9;banner('QAAM斉射！',900);se(880,.4,'square',.14,500);
    for(let k=0;k<12;k++){
      const from=player.position.clone().add(V3(rand(-5,5),rand(-1,2),-2));
      const t=nearestTarget(from)||from.clone().add(V3(rand(-30,30),rand(0,20),-160));
      fireBullet(from,t.clone().add(V3(rand(-6,6),rand(-4,4),0)),0x38e1ff,175,26,2.6);
    }
  }else if(i===2){G.skillCd[2]=12;banner('蒼天ビーム！',1000);se(140,.9,'sawtooth',.24,900);
    const dir=V3(0,.06,-1).normalize();
    const len=240,geo=new THREE.CylinderGeometry(2.5,3.4,len,14,1,true);
    const beam=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0x38e1ff,transparent:true,opacity:.72,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
    beam.position.copy(player.position).add(dir.clone().multiplyScalar(len/2));
    beam.quaternion.setFromUnitVectors(V3(0,1,0),dir);beam.renderOrder=16;scene.add(beam);
    const core=new THREE.Mesh(new THREE.CylinderGeometry(1,1.3,len,10,1,true),
      new THREE.MeshBasicMaterial({color:0xeafcff,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
    core.position.copy(beam.position);core.quaternion.copy(beam.quaternion);core.renderOrder=17;scene.add(core);
    G.beams.push({mesh:beam,core,life:.85});
    for(let ei=G.enemies.length-1;ei>=0;ei--){const e=G.enemies[ei];
      if(Math.abs(e.mesh.position.x-player.position.x)<17&&e.mesh.position.z<player.position.z){e.hp-=260;
        if(e.hp<=0)killEnemy(e,ei);}}
    if(G.boss&&G.bossStarted&&Math.abs(G.boss.mesh.position.x-player.position.x)<26)G.boss.hp-=240;
    G.shake=Math.max(G.shake,.7);
  }else if(i===3){G.skillCd[3]=22;banner('元気玉！！',1400);se(90,1.4,'sine',.3,620);
    const orb=new THREE.Mesh(new THREE.SphereGeometry(7,22,16),
      new THREE.MeshBasicMaterial({color:0xfff6d8,transparent:true,opacity:.92,blending:THREE.AdditiveBlending,depthWrite:false}));
    orb.position.copy(player.position).add(V3(0,10,-8));orb.renderOrder=18;scene.add(orb);
    G.beams.push({mesh:orb,core:null,life:1.15,orb:true});
    setTimeout(()=>{if(G.state!=='playing')return;
      for(let ei=G.enemies.length-1;ei>=0;ei--){G.enemies[ei].hp-=420;if(G.enemies[ei].hp<=0)killEnemy(G.enemies[ei],ei);}
      if(G.boss&&G.bossStarted)G.boss.hp-=380;
      G.enemyBullets.length=0;syncEnemyBullets(0);
      explode(player.position.clone().add(V3(0,6,-70)),0xffe9a8,44,52,1,1.7);
      noiseSe(.9,.4);G.shake=1.2;
    },650);
  }
  updateSkillButtons();
}
const skillBtns=[...document.querySelectorAll('#skills button')];
const skillBars=skillBtns.map(b=>b.querySelector('i'));
const SKILL_MAX=[5,9,12,22];
function updateSkillButtons(){
  for(let i=0;i<4;i++){
    skillBars[i].style.transform='scaleX('+clamp(1-G.skillCd[i]/SKILL_MAX[i],0,1)+')';
    const dis=G.skillCd[i]>0;
    if(skillBtns[i].disabled!==dis)skillBtns[i].disabled=dis;
  }
}
function applyChapterTheme(){
  const ch=chapter();
  scene.fog.color.set(ch.fog);
  skyMat.uniforms.mid.value.set(ch.sky);
  skyMat.uniforms.bot.value.set(ch.sky).lerp(new THREE.Color(0xffffff),.22);
  seaMat.uniforms.uDeep.value.set(ch.sea);
  seaMat.uniforms.uShallow.value.set(ch.sea).lerp(new THREE.Color(0xffffff),.30);
  seaMat.uniforms.uHaze.value.set(ch.fog).lerp(new THREE.Color(0xffffff),.05);
  seaMat.uniforms.uSunCol.value.set(ch.sky).lerp(new THREE.Color(0xffffff),.5);
  skyMat.uniforms.haze.value.set(ch.fog).lerp(new THREE.Color(0xffffff),.10);
  cloudMat.uniforms.uWarm.value.set(ch.sky).lerp(new THREE.Color(0xffffff),.35);
  cloudUniforms.uTint.value.set(ch.sky).lerp(new THREE.Color(0xffffff),.62);
  sun.color.set(ch.sky).lerp(new THREE.Color(0xffffff),.55);
}
function clearBattleEntities(){
  for(const e of G.enemies)releaseCraftMesh(enemyPool,e.arch,e.mesh);G.enemies.length=0;
  G.bullets.length=0;syncBullets();
  G.enemyBullets.length=0;syncEnemyBullets(0);
  for(const gt of G.gates)releaseGate(gt);G.gates.length=0;
  for(const p of G.particles)if(p.mesh)releaseFx(p);
  G.particles.length=0;syncParticles();
  for(const b of G.beams){scene.remove(b.mesh);if(b.core)scene.remove(b.core);}G.beams.length=0;
  if(G.boss){releaseCraftMesh(bossPool,G.boss.arch,G.boss.mesh);G.boss=null;G.bossStarted=false;}
}

/* ============ ミッション条件の実判定（v3.10.0） ============
   v3.9.0までは各話ミッションの条件はブリーフィング表示のみで、戦闘中に
   進み具合が見えず結果にも反映されなかった。ストーリー出撃では章の最終話
   ミッション（x-5）を今回の作戦目標として固定し、全条件種別を実測値で
   判定する。HUD左下の目標トラッカーに現在値／目標値を常時表示し、結果
   画面で達成・未達を明示、全条件達成で完全達成ボーナス（bonusCr）を払う。
   クリア／失敗そのもの（ボス撃破・自機大破）は従来通りで、条件未達でも
   章進行は止めない（評価と報酬で差が付く）。
   計測の定義（推測で達成にしない）:
   - 撃墜数=G.kills / 通過ゲート=光の輪ゲート通過回数 / 記録・生存=出撃経過秒
   - 制限時間=出撃経過秒（超過した時点で未達が確定し以後戻らない）
   - 僚機HP・護衛対象HP=編隊耐久%（編隊数と自機HPから算出、最低値を保持）
   - 低空制限=自機高度の最大値（高度換算はHUD表示と同一式）
   - 戦術変化=同じ必殺技の最大連続使用回数
   - ボスHP到達=ボス残HP%（撃破で0%）/ 節点破壊=ボス撃破で全節点停止とみなす
     のではなく、撃墜目標到達までの節点制圧進捗＋ボス撃破で完了とする
   - 指定部位のみ・巻き添え禁止=自動照準が敵・ボス以外を狙わない射撃規律
     として維持中を表示し、クリア時に達成とする（別ヒットボックスは無い） */
function formationIntegrity(){
  return clamp(Math.round(100*((Math.max(G.wing,1)-1)+clamp(G.hp/Math.max(G.maxHp,1),0,1))/2),0,100);
}
function playerAltitude(){ return player?Math.round((player.position.y+14)*4):0; }
function evalCondition(c){
  const st=G.missionStats||{};
  const label=(MISSION_CONDITION_KINDS[c.kind]||{}).label||c.kind;
  const v=c.value;
  switch(c.kind){
    case 'kills': return {label,now:G.kills+'/'+v+'体',ok:G.kills>=v,prog:clamp(G.kills/v,0,1)};
    case 'reachGate': return {label,now:(st.gates||0)+'/'+v+'か所',ok:(st.gates||0)>=v,prog:clamp((st.gates||0)/v,0,1)};
    case 'scanSec': case 'surviveSec': return {label,now:Math.floor(G.time)+'/'+v+'秒',ok:G.time>=v,prog:clamp(G.time/v,0,1)};
    case 'timeLimitSec': {const left=Math.max(0,Math.ceil(v-G.time));
      return {label,now:G.time<=v?'残り'+left+'秒':'超過',ok:G.time<=v,prog:clamp(1-G.time/v,0,1)};}
    case 'wingmanHpMin': case 'escortHpMin': {const cur=formationIntegrity();
      const low=Math.min(st.minIntegrity??100,cur);
      return {label,now:'最低'+low+'%（目標'+v+'%以上）',ok:low>=v,prog:clamp(low/Math.max(v,1),0,1)};}
    case 'maxAltitude': {const peak=st.maxAlt||0;
      return {label,now:'最高'+peak+'（上限'+v+'）',ok:peak<=v,prog:peak<=v?1:0};}
    case 'varyTactics': {const run=st.maxSkillRun||0;
      return {label,now:'同技連続 最大'+run+'回（'+v+'回まで）',ok:run<=v,prog:run<=v?1:0};}
    case 'bossHpRate': {const rate=G.boss?Math.ceil(100*G.boss.hp/G.boss.maxHp):((st.bossDown||0)>0?0:100);
      return {label,now:'残HP '+rate+'%（目標'+v+'%以下）',ok:rate<=v,prog:clamp(1-rate/100,0,1)};}
    case 'nodes': {const done=(st.bossDown||0)>0?v:Math.min(v-1,Math.floor(clamp(G.kills/Math.max(chapter().target,1),0,1)*v));
      return {label,now:done+'/'+v+'か所',ok:done>=v,prog:clamp(done/v,0,1)};}
    case 'targetOnly': return {label,now:v+'のみ照準・維持中',ok:true,prog:1};
    case 'noCollateral': return {label,now:v+'へ射撃なし・維持中',ok:true,prog:1};
    default: return {label,now:String(v),ok:false,prog:0};
  }
}
function missionEvaluation(){
  if(!G.mission)return null;
  const rows=G.mission.conditions.map(c=>({...evalCondition(c),kind:c.kind}));
  const met=rows.filter(r=>r.ok).length;
  return {mission:G.mission,rows,met,total:rows.length,complete:met===rows.length,
    rank:met===rows.length?'S':(met>=rows.length-1?'A':'B')};
}
function updateObjectiveHud(){
  const el=$('objective');if(!el)return;
  if(!G.mission||G.state!=='playing'){el.classList.add('hidden');return;}
  const ev=missionEvaluation();
  const html='<div class="obj-head">🎯 '+G.mission.id+' '+G.mission.name.split('：')[1]+
    '<span>'+ev.met+'/'+ev.total+'</span></div>'+
    ev.rows.map(r=>'<div class="obj-row '+(r.ok?'ok':'')+'"><b>'+(r.ok?'✓':'…')+'</b>'+
      '<span>'+r.label+'</span><em>'+r.now+'</em>'+
      '<i><u style="transform:scaleX('+r.prog.toFixed(3)+')"></u></i></div>').join('');
  if(el._html!==html){el._html=html;el.innerHTML=html;}
  el.classList.remove('hidden');
}

function startMission(){
  ensureAudio();
  if(save.mode==='bossrush'&&G.bossRushIdx>=CHAPTERS.length)G.bossRushIdx=0;
  G.chapterIdx=save.mode==='bossrush'?G.bossRushIdx:(save.chapter||0);
  G.runMode=save.mode;G.runChapter=G.chapterIdx;G.bossMoviePlayed=false;G._clearedBefore=[...(save.cleared||[])];
  G.mission=save.mode==='story'?getMission(clamp(G.chapterIdx,0,4),4):null;
  G.missionStats={gates:0,minIntegrity:100,maxAlt:0,skillRun:0,lastSkill:-1,maxSkillRun:0,bossDown:0};
  G._missionBonusPaid=false;
  G._survBossAt=0;G._trainBoss=false;G.storyIdx=0;G.storyTimer=7;
  {const ci=clamp(G.chapterIdx,0,4),base=CHAPTERS[ci].lines||[],extra=RADIO_EXTRA[ci]||[];
   G.storyLines=[];for(let i=0;i<Math.max(base.length,extra.length);i++){
     if(base[i])G.storyLines.push(base[i]);if(extra[i])G.storyLines.push(extra[i]);}
   for(let i=base.length;i<extra.length;i++)if(!G.storyLines.includes(extra[i]))G.storyLines.push(extra[i]);}
  applyChapterTheme();
  setPlayer(CRAFTS[save.craft||0]);
  G.state='playing';G.time=0;G.score=0;G.kills=0;G.chain=0;G.wave=0;
  G.maxHp=100+playerCraft.def*1.6+save.equipDef*1.2;G.hp=G.maxHp;G.energy=100;
  G.wing=save.mode==='god'?6:2;G.invuln=1;G.boss=null;G.bossStarted=false;
  G.skillCd=[0,0,0,0];G.spawnTimer=.4;G.fireTimer=0;
  clearBattleEntities();
  syncWingmen();save.plays++;persist();
  $('title').classList.add('hidden');$('result').classList.add('hidden');$('pause').classList.add('hidden');$('verdict').className='hidden';
  $('hud').classList.remove('hidden');$('skills').classList.remove('hidden');
  $('boss-hud').classList.add('hidden');
  updateObjectiveHud();
  const ch=chapter();
  $('hud-mission').textContent=(save.mode==='story'?ch.name+' '+ch.sub:
    MODES.find(m=>m.id===save.mode).name+'｜'+ch.name);
  $('hud-diff').textContent=diff().id+' ×'+diff().score;
  banner(save.mode==='bossrush'?'BOSS RUSH':ch.name,2100);
  radio('AWACS','こちら管制。進路良好、敵影接近中。赤い敵弾に注意してください。');
  if(save.mode==='story'&&CHOICES[clamp(G.chapterIdx,0,4)]){
    const ch2=CHOICES[clamp(G.chapterIdx,0,4)][G.choiceIdx||0];
    if(ch2&&ch2.radio)setTimeout(()=>{if(G.state==='playing')radio(ch2.radio[0],ch2.radio[1]);},5200);}
  playBgm(save.mode==='bossrush'?'boss':'battle');
  if(save.mode==='bossrush')setTimeout(()=>{if(G.state==='playing')spawnBoss();},1600);
  updateHud();updateSkillButtons();
}
function showVerdict(title,sub,kind,ms,cb){
  const v=$('verdict');
  $('verdict-title').textContent=title;
  $('verdict-sub').textContent=sub||'';
  v.className='show '+kind;
  $('banner').classList.add('hidden');
  G.state='verdict';
  $('skills').classList.add('hidden');
  if(kind==='clear'){se(784,.5,'sine',.22,392);setTimeout(()=>se(1047,.7,'sine',.22,261),220);}
  else{se(196,.9,'sawtooth',.22,-98);}
  setTimeout(()=>{v.className='hidden';if(cb)cb();},ms);
}
/* エンドロールはストーリー最終章（第5章）クリア時のみ。
   出撃時に固定した runMode/runChapter で判定し、セーブの章進行（save.chapter=4）や
   ボスラッシュ／サバイバル／練習／最強モードでは絶対に流れない。 */
const isFinalStoryClear=()=>G.runMode==='story'&&G.runChapter>=4;
function pickBossDownMovie(chapterIdx){
  // 章に対応するものを基本（70%）、残り30%はランダムな別章の撃破ムービー
  const base=clamp(chapterIdx,0,4)+1;
  if(Math.random()<.7)return 'boss_down_'+base;
  let n=1+((Math.random()*5)|0);if(n===base)n=n%5+1;
  return 'boss_down_'+n;
}
function pickEndrollMovie(){
  return ['endroll_short','endroll_2','endroll_3'][(Math.random()*3)|0];
}
/* ボス撃破報酬：武器を獲得しLvアップ。装備前後の差分を返す */
function grantBossWeapon(chapterIdx){
  const before={lv:save.weaponLv,atk:weaponAtkBonus(),
    name:save.weaponLv>0?WEAPONS[save.weaponIdx%WEAPONS.length].name:'初期武装'};
  save.weaponIdx=clamp(chapterIdx,0,4);
  save.weaponLv=Math.min(10,save.weaponLv+1);
  const w=WEAPONS[save.weaponIdx];
  const after={lv:save.weaponLv,atk:weaponAtkBonus(),name:w.name};
  persist();
  return {weapon:w,before,after};
}
function showWeaponReward(grant,cb){
  const {weapon:w,before,after}=grant;
  $('reward-weapon').textContent=w.icon+' '+w.name+' Lv.'+after.lv;
  $('reward-text').textContent=
    w.desc+'\n'+
    '武器Lv. '+before.lv+' → '+after.lv+'（レベルアップ！）\n'+
    '装備前：'+before.name+'（ATK +'+before.atk+'）\n'+
    '装備後：'+after.name+'（ATK +'+after.atk+'）  ▲+'+(after.atk-before.atk)+'\n'+
    '次の出撃から射撃威力が上がります。';
  $('reward').classList.remove('hidden');
  se(1047,.6,'sine',.22,523);setTimeout(()=>se(1568,.8,'sine',.2,392),240);
  $('btn-reward-ok').onclick=()=>{$('reward').classList.add('hidden');if(cb)cb();};
}
function finishMission(clear,skipVerdict=false){
  if(G.state!=='playing'&&G.state!=='verdict')return;
  if(!skipVerdict&&G.state==='playing'){
    if(!clear&&player){explode(player.position,0xff8a2a,52,48,1.1,1.8);player.visible=false;G.shake=1.3;}
    showVerdict(clear?'MISSION CLEAR':'MISSION FAILED',
      clear?chapter().bossName+' 撃破':'自機大破 — '+chapter().name,
      clear?'clear':'failed',2600,()=>finishMission(clear,true));
    return;
  }
  G.state='result';
  {const _o=$('objective');if(_o)_o.classList.add('hidden');}
  $('hud').classList.add('hidden');$('skills').classList.add('hidden');$('boss-hud').classList.add('hidden');
  const ch=CHAPTERS[clamp(G.runChapter??G.chapterIdx,0,4)];
  let reward=0,extra='';
  const _ev=missionEvaluation();
  if(clear){
    reward=Math.round((900+G.kills*45+G.score*.12)*diff().score);
    if(_ev&&_ev.complete&&!G._missionBonusPaid){
      G._missionBonusPaid=true;reward+=_ev.mission.reward.bonusCr;}
    save.cr+=reward;
    if(G.runMode==='story'){
      if(!save.cleared.includes(G.runChapter))save.cleared.push(G.runChapter);
      save.evolve=Math.min(5,save.cleared.length);
      extra='\n進化 Lv.'+save.evolve+' に覚醒！ 次の章が解放されました。';
      save.chapter=Math.min(4,G.runChapter+1);
    }
    if(ch.epilogue)extra+='\n\n'+ch.epilogue;
      if(G.runMode==='story'){
        const ci=clamp(G.runChapter??0,0,4);
        const wasCleared=(G._clearedBefore||[]).includes(ci);
        const key=G.hp>=G.maxHp*.98?'perfect':(G.hp<G.maxHp*.3?'struggle':(G.time<150?'fast':(wasCleared?'repeat':'firstClear')));
        const _rt=pickResultText(ci,G.choiceIdx||0,key);
        if(_rt)extra+='\n\n'+_rt;
      }
    playBgm('title');
  }
  persist();refreshTitle();
  $('result-title').textContent=clear?'🏆 MISSION CLEAR':'💥 MISSION FAILED';
  $('result-text').textContent=
    ch.name+' '+ch.sub+'\nSCORE '+G.score.toLocaleString()+'｜撃墜 '+G.kills+'｜編隊 '+G.wing+
    (clear?'\n報酬 +'+reward.toLocaleString()+' CR（無料通貨）':'\nガチャで装備を強化して再挑戦しよう。')+
    (_ev?'\n\n🎯 作戦目標 '+_ev.mission.id+'「'+_ev.mission.name+'」 評価 '+_ev.rank+'（条件 '+_ev.met+'/'+_ev.total+' 達成）\n'+
      _ev.rows.map(r=>(r.ok?'✓ ':'✗ ')+r.label+'：'+r.now).join('\n')+
      (clear&&_ev.complete?'\n完全達成ボーナス +'+_ev.mission.reward.bonusCr.toLocaleString()+' CR を含む':'')+
      (clear&&_ev.complete&&_ev.mission.successRadio?'\n\n'+_ev.mission.successRadio.map(l=>'📻 '+l[0]+'「'+l[1]+'」').join('\n'):''):'')+extra;
  $('result').classList.remove('hidden');
}
function bossDefeated(){
  const bossName=G.boss.name;
  const defeatedChapter=clamp(G.chapterIdx,0,4);
  const pos=G.boss.mesh.position.clone();
  explode(pos,0xff8a2a,60,58,1.2,1.9);explode(pos,0xffd76a,36,40,1,1.4);
  noiseSe(1.1,.45);G.shake=1.4;G.slowmo=.35;setTimeout(()=>G.slowmo=1,900);
  releaseCraftMesh(bossPool,G.boss.arch,G.boss.mesh);G.boss=null;G.bossStarted=false;
  $('boss-hud').classList.add('hidden');
  save.bossKills++;G.score+=Math.round(3000*diff().score);save.cr+=700;
  if(G.missionStats)G.missionStats.bossDown++;
  radio('AWACS','伝説の存在を撃破！ 空が、晴れていく……！');
  const grant=grantBossWeapon(defeatedChapter);
  persist();
  const movieKey=pickBossDownMovie(defeatedChapter);
  // 決着表示 → 撃破ムービー → （最終章のみエンドロール）→ 武器報酬 → 結果／次へ
  const afterMovie=(next)=>{
    G.bossMoviePlayed=true;
    if(next==='finish'&&isFinalStoryClear()){
      playMovie(pickEndrollMovie(),()=>showWeaponReward(grant,()=>finishMission(true,true)));
    }else if(next==='finish'){
      showWeaponReward(grant,()=>finishMission(true,true));
    }else{
      banner('⚔ '+grant.weapon.name+' Lv.'+grant.after.lv+' 獲得！ ATK +'+grant.after.atk,2400);
      if(save.bgm)playBgm('battle');
      next();
    }
  };
  const verdictThen=(title,sub,next)=>{
    showVerdict(title,sub,'clear',title==='BOSS DOWN'?1800:2800,()=>{
      playMovie(movieKey,()=>afterMovie(next),false,()=>{
        // 撃破ムービーが無い/再生失敗時は従来の章クリアムービーで代替し止まらない
        if(next==='finish')playMovie('chapter_clear',()=>afterMovie(next));
        else afterMovie(next);
      });
    });
  };
  if(G.runMode==='bossrush'){
    G.bossRushIdx++;
    if(G.bossRushIdx>=CHAPTERS.length){
      verdictThen('MISSION CLEAR',bossName+' 撃破 — 全ボス制覇','finish');
      return;
    }
    G.chapterIdx=G.bossRushIdx;applyChapterTheme();
    verdictThen('BOSS DOWN',bossName+' 撃破',()=>{
      G.state='playing';$('skills').classList.remove('hidden');
      setTimeout(()=>{if(G.state==='playing')spawnBoss();},900);
    });
  }else if(G.runMode==='survival'){
    G.wave++;
    verdictThen('BOSS DOWN',bossName+' 撃破',()=>{
      G.state='playing';$('skills').classList.remove('hidden');
      setTimeout(()=>{if(G.state==='playing'&&!G.boss)spawnBoss();},6000);
    });
  }else{
    verdictThen('MISSION CLEAR',bossName+' 撃破','finish');
  }
}
const hudEls={hp:$('hud-hp'),hpNum:$('hud-hp-num'),energy:$('hud-energy'),wing:$('hud-wing'),
  score:$('hud-score'),chain:$('hud-chain'),bossHp:$('boss-hp'),bossDist:$('boss-dist'),
  bossPhase:$('boss-phase'),warn:$('warn')};
let hudTimer=0;
function setText(el,v){if(el._v!==v){el._v=v;el.textContent=v;}}
function updateHud(){
  hudEls.hp.style.transform='scaleX('+clamp(G.hp/G.maxHp,0,1)+')';
  setText(hudEls.hpNum,String(Math.max(0,Math.round(G.hp))));
  hudEls.energy.style.transform='scaleX('+clamp(G.energy/100,0,1)+')';
  setText(hudEls.wing,'編隊 '+G.wing+'｜撃墜 '+G.kills);
  setText(hudEls.score,'SCORE '+G.score.toLocaleString());
  if(G.chain>=3){hudEls.chain.classList.remove('hidden');setText(hudEls.chain,'CHAIN ×'+G.chain);}
  else hudEls.chain.classList.add('hidden');
  if(G.boss){
    hudEls.bossHp.style.transform='scaleX('+clamp(G.boss.hp/G.boss.maxHp,0,1)+')';
    if(G.bossStarted&&!G.boss._halfRadio&&G.boss.hp<G.boss.maxHp*.5){G.boss._halfRadio=true;const _l=pickBossPhaseRadio(clamp(G.chapterIdx,0,4),'half');if(_l)radio(_l[0],_l[1]);}
    if(G.bossStarted&&!G.boss._enrageRadio&&G.boss.hp<G.boss.maxHp*.25){G.boss._enrageRadio=true;const _l=pickBossPhaseRadio(clamp(G.chapterIdx,0,4),'enrage');if(_l)radio(_l[0],_l[1]);}
    setText(hudEls.bossDist,'DIST '+Math.round(G.boss.mesh.position.distanceTo(player.position))+'m');
    setText(hudEls.bossPhase,!G.bossStarted?'紹介中（攻撃停止）':(G.boss.hp<G.boss.maxHp*.35?'⚠ 怒り形態':''));
  }
  let warn=false;
  for(const b of G.enemyBullets)if(b.pos.distanceToSquared(player.position)<900){warn=true;break;}
  hudEls.warn.classList.toggle('hidden',!warn||G.state!=='playing');
  if(G.missionStats&&G.state==='playing'){
    G.missionStats.minIntegrity=Math.min(G.missionStats.minIntegrity,formationIntegrity());
    G.missionStats.maxAlt=Math.max(G.missionStats.maxAlt,playerAltitude());}
  updateObjectiveHud();
}

/* ============ 更新ループ ============ */
const clock=new THREE.Clock();
let titleAngle=0,trailTimer=0,gateTimer=6;
const CAM_MODES=[[0,13,43],[0,5,21],[0,32,42]];
function animateCraft(g,t,dt){
  const parts=g.userData.anim;
  if(!parts)return;
  for(const o of parts){
    switch(o.name){
      case 'wingL':o.rotation.z=Math.sin(t*5.2)*.42;break;
      case 'wingR':o.rotation.z=-Math.sin(t*5.2)*.42;break;
      case 'rotor':o.rotation.y+=dt*38;break;
      case 'prop':o.rotation.z+=dt*42;break;
      case 'engine':{const fl=Math.sin(t*37+o.position.x*7+o.position.y*13)*.5+Math.sin(t*61+o.position.x*3)*.5;
        o.scale.set(1+fl*.14,1+fl*.14,1+fl*.3);break;}
      case 'orb':o.position.y=2.5+Math.sin(t*2.6)*.22;break;
      case 'orbRing':o.rotation.x+=dt*1.8;o.rotation.y+=dt*2.4;break;
      case 'cape':o.rotation.x=Math.PI/2.18+Math.sin(t*4.4)*.07;break;
      case 'jaw':o.rotation.x=Math.max(0,Math.sin(t*1.7))*.28;break;
    }
  }
}
function updateParticles(dt){
  for(let i=G.particles.length-1;i>=0;i--){
    const p=G.particles[i];
    if(p.delay>0){p.delay-=dt;if(p.mesh)p.mesh.material.opacity=0;continue;}
    p.life-=dt;
    const k=clamp(p.life/p.maxLife,0,1); /* 1→0 */
    if(p.kind==='flash'){
      p.mesh.material.opacity=p.peak*k;
      p.mesh.scale.setScalar(p.baseScale*(1.7-.7*k));
    }else if(p.kind==='fire'){
      const grow=1-Math.pow(k,1.6);                 /* 最初に速く膨らむ */
      p.mesh.scale.setScalar(p.baseScale*(.34+.78*grow));
      p.mesh.material.opacity=p.peak*Math.min(1,k*3.2)*(0.25+0.75*k);
      p.mesh.material.rotation+=p.rotVel*dt;
      /* 白熱→橙→深紅へ冷める（色付き爆発はその色を保って暗くなる） */
      _col.set(p.color).lerp(_col2.set(0xffffff),.68);
      if(k>.68)_col.lerp(_col2.set(0xffffff),(k-.68)/.32*.4);
      else _col.multiplyScalar(.3+.7*(k/.68));
      p.mesh.material.color.copy(_col);
      p.mesh.position.y+=dt*3.2;                    /* 炎は浮き上がる */
    }else if(p.kind==='smoke'){
      const age=1-k;
      p.mesh.position.addScaledVector(p.vel,dt);
      p.vel.multiplyScalar(Math.max(0,1-1.1*dt));p.vel.y+=dt*1.6;
      p.mesh.scale.setScalar(p.baseScale*(1+age*1.45));
      p.mesh.material.opacity=p.peak*Math.min(1,age*5)*Math.min(1,k*2.4);
      p.mesh.material.rotation+=p.rotVel*dt;
    }else if(p.kind==='vapor'){
      const age=1-k;
      p.mesh.position.addScaledVector(p.vel,dt);
      p.vel.multiplyScalar(Math.max(0,1-1.7*dt));p.vel.y+=dt*1.1;
      p.mesh.scale.setScalar(p.baseScale*(1+age*2.6));
      p.mesh.material.opacity=p.peak*Math.min(1,age*7)*k*k;
      p.mesh.material.rotation+=p.rotVel*dt;
    }else if(p.kind==='ring'){
      const age=1-k,ease=1-Math.pow(1-age,2.2);
      p.mesh.scale.setScalar(2+p.baseScale*ease);
      p.mesh.material.opacity=p.peak*k*k;
      p.mesh.quaternion.copy(camera.quaternion);
    }else{
      if(p.kind==='ember'&&!p.shrink){
        p.vel.multiplyScalar(Math.max(0,1-2.3*dt)); /* 抗力で失速 */
        p.vel.y+=dt*(2+9*(1-k));                    /* 熱で浮き上がる */
      }
      p.vel.y+=p.grav*dt;
      p.pos.addScaledVector(p.vel,dt);
      if(p.kind==='debris')p.angle+=p.angVel*dt;
    }
    if(p.life<=0){
      if(p.mesh)releaseFx(p);
      G.particles.splice(i,1);}
  }
  for(let i=G.beams.length-1;i>=0;i--){
    const b=G.beams[i];b.life-=dt;
    if(b.orb){b.mesh.position.z-=dt*95;b.mesh.scale.multiplyScalar(1+dt*1.7);}
    else{b.mesh.material.opacity=Math.max(0,b.life)*.85;if(b.core)b.core.material.opacity=Math.max(0,b.life);}
    if(b.life<=0){scene.remove(b.mesh);if(b.core)scene.remove(b.core);G.beams.splice(i,1);}
  }
}
function update(dt){
  const t=G.time;
  cloudMat.uniforms.uTime.value=t;
  cloudUniforms.uTime.value=t;
  islands.position.y=Math.sin(t*.5)*1.1;islands.rotation.y=Math.sin(t*.045)*.012;
  if(fallsTex)fallsTex.offset.y=(fallsTex.offset.y-dt*.5)%1; /* v3.7.0 滝の流れ */
  sea.position.y=-26+Math.sin(t*.7)*.7;seaMat.uniforms.uTime.value=t;
  motes.position.z=(t*26)%60;

  if(G.state==='title'||G.state==='result'){
    titleAngle+=dt*.16;
    if(player){
      player.position.set(Math.sin(titleAngle)*4,3+Math.sin(t*1.3)*.8,0);
      player.rotation.set(Math.sin(t*.9)*.06,titleAngle+Math.PI*.82,Math.sin(t*1.1)*.14);
      animateCraft(player,t,dt);
    }
    camera.position.lerp(_v2.set(Math.sin(titleAngle*.6)*17,8.5,27),.04);
    camera.lookAt(0,3.4,-8);
    updateVaporRibbons(dt,t,false);
    if(player){blobShadow.position.x=player.position.x;blobShadow.position.z=player.position.z+7;
      exhaustLight.position.set(player.position.x,player.position.y,player.position.z+8.5);
      exhaustLight.intensity=44+Math.sin(t*43)*12;}
    return;
  }
  if(G.state==='verdict'){
    if(player&&player.visible){
      player.position.y+=Math.sin(t*1.6)*dt*.8;
      player.rotation.z=lerp(player.rotation.z,0,.05);
      player.rotation.x=lerp(player.rotation.x,0,.05);
      animateCraft(player,t,dt);
    }
    _v2.set(player?player.position.x*.55:0,(player?player.position.y*.45:0)+13,43);
    camera.position.lerp(_v2,1-Math.pow(.002,dt));
    camera.lookAt(player?player.position.x*.72:0,(player?player.position.y*.6:0)+2.2,-80);
    updateParticles(dt);syncParticles();
    return;
  }
  if(G.state!=='playing')return;

  /* 移動（タッチ／マウス完結） */
  const tx=G.pointer.active?G.pointer.x*42:player.position.x*.985;
  const ty=G.pointer.active?2+G.pointer.y*25:2+Math.sin(t*1.6)*.7;
  const px=player.position.x,py=player.position.y;
  const followK=1-Math.pow(.000012,dt);
  player.position.x=lerp(player.position.x,clamp(tx,-46,46),followK);
  player.position.y=lerp(player.position.y,clamp(ty,-12,34),followK);
  player.position.z=0;
  const vx=(player.position.x-px)/Math.max(dt,.001),vy=(player.position.y-py)/Math.max(dt,.001);
  G.moveDist+=Math.hypot(player.position.x-px,player.position.y-py);
  player.rotation.z=lerp(player.rotation.z,clamp(-vx*.016,-.85,.85),.14);
  player.rotation.x=lerp(player.rotation.x,clamp(vy*.01,-.4,.4),.14);
  player.rotation.y=lerp(player.rotation.y,clamp(-vx*.006,-.4,.4),.14);
  player.visible=!(G.invuln>0&&Math.floor(t*14)%2===0&&save.mode!=='god');
  animateCraft(player,t,dt);
  blobShadow.position.x=player.position.x;blobShadow.position.z=player.position.z+7;
  blobShadow.material.opacity=clamp(.34-(player.position.y+6)*.006,.12,.34);
  const bs=1+clamp(player.position.y,-8,34)*.012;blobShadow.scale.set(13*bs,6.5*bs,1);
  exhaustLight.position.set(player.position.x,player.position.y,player.position.z+8.5);
  exhaustLight.intensity=52+Math.sin(t*43)*14+Math.sin(t*71)*8;
  updateVaporRibbons(dt,t);
  trailTimer-=dt;
  if(trailTimer<=0){trailTimer=save.quality==='LITE'?.11:.075;
    const nz=playerCraft.arch==='hero'||playerCraft.arch==='angel'?4.6:6.1;
    const nx=(playerCraft.arch==='heli'?2.6:.55);
    trail(_v2.set(player.position.x-nx,player.position.y-.1,player.position.z+nz),0xa8dcff);
    if(save.quality!=='LITE')
      trail(_v2.set(player.position.x+nx,player.position.y-.1,player.position.z+nz),0xa8dcff);}
  const wingWant=clamp(G.wing-1,0,5);
  for(let i=0;i<wingWant&&i<wingmen.length;i++){
    const w=wingmen[i],side=i%2?1:-1,row=(i/2|0)+1;
    _v2.set(player.position.x+side*row*11,player.position.y-row*1.8+Math.sin(t*2.2+i)*.8,row*9);
    w.mesh.position.lerp(_v2,1-Math.pow(.004,dt));
    w.mesh.rotation.copy(player.rotation);animateCraft(w.mesh,t+i,dt);
    w.fire-=dt;
    if(w.fire<=0&&G.bossStarted!==false){w.fire=rand(.34,.55);
      const tt=nearestTarget(w.mesh.position);
      if(tt){_v3.copy(w.mesh.position);_v3.z-=4;fireBullet(_v3,tt,playerCraft.flame,185,9,0);}}
  }

  /* カメラ */
  const cm=CAM_MODES[G.cameraMode];
  _v2.set(player.position.x*.55+cm[0],player.position.y*.45+cm[1],cm[2]);
  camera.position.lerp(_v2,1-Math.pow(.002,dt));
  if(G.shake>0){camera.position.x+=rand(-1,1)*G.shake*.7;camera.position.y+=rand(-1,1)*G.shake*.7;
    G.shake=Math.max(0,G.shake-dt*2.4);}
  camera.lookAt(player.position.x*.72,player.position.y*.6+2.2,-80);
  sun.position.set(player.position.x-140,180,-260);sun.target.position.copy(player.position);

  /* 出現 */
  const ch=chapter();
  const bossActive=!!G.boss;
  if(save.mode!=='bossrush'&&!bossActive){
    G.spawnTimer-=dt;
    const cap=save.mode==='survival'?9:7;
    if(G.spawnTimer<=0&&G.enemies.length<cap){
      G.spawnTimer=rand(1.1,2)*diff().spawn*(save.mode==='survival'?.72:1);
      spawnEnemy();
      if(Math.random()<.3)spawnEnemy();
    }
    gateTimer-=dt;
    if(gateTimer<=0){gateTimer=rand(9,15);spawnGate();}
    if(save.mode==='story'&&G.kills>=ch.target)spawnBoss();
    if(save.mode==='survival'&&G.kills>0&&G.kills%18===0&&!G._survBossAt){G._survBossAt=G.kills;spawnBoss();}
    if(save.mode==='training'&&G.kills>=8&&!G._trainBoss){G._trainBoss=true;spawnBoss();}
    if(save.mode==='god'&&G.kills>=ch.target)spawnBoss();
  }

  /* ストーリー無線劇 */
  if(G.runMode==='story'&&G.storyLines&&G.storyIdx<G.storyLines.length){
    G.storyTimer-=dt;
    if(G.storyTimer<=0){const ln=G.storyLines[G.storyIdx++];
      radio(ln[0],ln[1]);G.storyTimer=15;}
  }
  /* 自機射撃 */
  G.fireTimer-=dt;
  if(G.fireTimer<=0){
    G.fireTimer=save.mode==='god'?.075:.16;
    const tt=nearestTarget(player.position);
    const base=tt||_v4.set(player.position.x*.4,player.position.y+4,-170);
    const dmg=(13+playerCraft.atk*.14+save.equipAtk*.22+weaponAtkBonus()*.30)*(save.mode==='god'?2.4:1);
    _v2.set(player.position.x-2.4,player.position.y,player.position.z-4);
    fireBullet(_v2,base,playerCraft.flame,205,dmg,.7);
    _v2.x+=4.8;fireBullet(_v2,base,playerCraft.flame,205,dmg,.7);
    if(save.evolve>=2){_v2.set(player.position.x,player.position.y+1,player.position.z-4);
      fireBullet(_v2,base,0xffd76a,215,dmg*.8,1.1);}
    se(1180,.06,'square',.035,-500);
  }
  G.invuln=Math.max(0,G.invuln-dt);
  G.chainTimer-=dt;if(G.chainTimer<=0)G.chain=0;
  for(let i=0;i<4;i++)G.skillCd[i]=Math.max(0,G.skillCd[i]-dt);

  /* 敵 */
  for(let i=G.enemies.length-1;i>=0;i--){
    const e=G.enemies[i];
    e.mesh.position.z+=e.speed*dt;
    e.mesh.position.x+=Math.sin(t*1.7+e.phase)*dt*7;
    e.mesh.position.y+=Math.cos(t*2.1+e.phase)*dt*3.4;
    e.mesh.rotation.z=Math.sin(t*2+e.phase)*.35;
    animateCraft(e.mesh,t+e.phase,dt);
    if(e.hp<e.maxHp*.5){ /* 損傷表現：煙・火花のトレイル（上限管理はdamageTrail側） */
      e.smokeT=(e.smokeT||0)-dt;
      if(e.smokeT<=0){e.smokeT=save.quality==='LITE'?.24:.12;damageTrail(e.mesh.position);}
    }
    e.fire-=dt;
    if(e.fire<=0&&e.mesh.position.z>-185&&e.mesh.position.z<-28){
      e.fire=rand(1.15,2.1)*diff().fire;
      _v2.copy(e.mesh.position);_v2.z+=4;
      _v3.set(player.position.x+rand(-3,3),player.position.y+rand(-2,2),player.position.z);
      fireEnemyBullet(_v2,_v3,54*diff().bspd,9);
      se(320,.12,'sawtooth',.05,-140);
    }
    if(e.mesh.position.z>26){releaseCraftMesh(enemyPool,e.arch,e.mesh);G.enemies.splice(i,1);continue;}
    if(e.mesh.position.distanceTo(player.position)<e.radius+3.4){
      explode(e.mesh.position,0xff8a2a,24,30,.7,1.1);
      releaseCraftMesh(enemyPool,e.arch,e.mesh);G.enemies.splice(i,1);damagePlayer(16);
    }
  }
  /* ボス */
  if(G.boss){
    const b=G.boss;
    if(!G.bossStarted){
      G.bossIntro-=dt;
      b.mesh.position.lerp(_v2.set(0,16,-175),1-Math.pow(.01,dt));
      if(G.bossIntro<=0){G.bossStarted=true;banner('BATTLE START!',1300);
        radio('僚機','距離を保て！ 赤い弾を見切って撃ち込め！');}
    }else{
      const angry=b.hp<b.maxHp*.35;
      b.mesh.position.x=Math.sin(t*.62+b.phase)*(angry?30:22);
      b.mesh.position.y=16+Math.sin(t*1.15+b.phase)*5;
      b.mesh.position.z=-175+Math.sin(t*.45+b.phase)*13;
      b.patternTimer-=dt;
      if(b.patternTimer<=0){b.pattern=(b.pattern+1)%3;b.patternTimer=angry?3.4:4.6;
        radio('AWACS',['放射状弾幕！ 隙間へ抜けろ！','狙撃ブレス予告！ 軸線から離れろ！','子機召喚！ 周囲を警戒！'][b.pattern],false);}
      b.fire-=dt;
      if(b.fire<=0){
        b.fire=(angry?.95:1.35)*diff().fire;
        const from=_v2.copy(b.mesh.position);from.z+=8;
        if(b.pattern===0){
          for(let k=0;k<11;k++){const a=(k/11-.5)*1.25;
            _v3.set(player.position.x+Math.sin(a)*95,player.position.y+Math.cos(a)*34-12,player.position.z);
            fireEnemyBullet(from,_v3,50*diff().bspd,10);}
        }else if(b.pattern===1){
          for(let k=0;k<3;k++)setTimeout(()=>{if(G.boss&&G.bossStarted){
            _v2.copy(b.mesh.position);_v2.z+=8;
            fireEnemyBullet(_v2,player.position,76*diff().bspd,14);}},k*190);
          se(220,.5,'sawtooth',.16,320);
        }else{
          if(G.enemies.length<5){spawnEnemy(true);spawnEnemy(true);}
          fireEnemyBullet(from,player.position,58*diff().bspd,11);
        }
      }
    }
    b.mesh.rotation.y=Math.PI+Math.sin(t*.8)*.14;
    animateCraft(b.mesh,t,dt);
    if(b.hp<=0)bossDefeated();
  }
  /* 味方弾 */
  for(let i=G.bullets.length-1;i>=0;i--){
    const b=G.bullets[i];b.life-=dt;
    if(b.homing>0){b.retarget=(b.retarget||0)-dt;
      if(b.retarget<=0){b.retarget=.12;b.targetPos=nearestTarget(b.pos);}
      const tt=b.targetPos;
      if(tt){_v2.copy(tt).sub(b.pos).normalize().multiplyScalar(b.vel.length());
        b.vel.lerp(_v2,clamp(b.homing*dt,0,1));}}
    b.pos.addScaledVector(b.vel,dt);
    let dead=b.life<=0||b.pos.z<-300;
    if(!dead)for(let ei=G.enemies.length-1;ei>=0;ei--){
      const e=G.enemies[ei];
      if(b.pos.distanceToSquared(e.mesh.position)<(e.radius+2.6)**2){
        e.hp-=b.dmg;explode(b.pos,b.color,6,15,.32,.65);dead=true;
        if(e.hp<=0)killEnemy(e,ei);
        break;
      }
    }
    if(!dead&&G.boss&&G.bossStarted&&b.pos.distanceToSquared(G.boss.mesh.position)<(G.boss.radius+3)**2){
      G.boss.hp-=b.dmg;explode(b.pos,b.color,7,17,.35,.7);dead=true;G.score+=12;
    }
    if(dead)G.bullets.splice(i,1);
  }
  syncBullets();
  /* 敵弾 */
  for(let i=G.enemyBullets.length-1;i>=0;i--){
    const b=G.enemyBullets[i];b.life-=dt;
    b.pos.addScaledVector(b.vel,dt);
    let dead=b.life<=0||b.pos.z>42;
    if(!dead&&b.pos.distanceToSquared(player.position)<30){
      dead=true;damagePlayer(b.dmg);
    }
    if(dead)G.enemyBullets.splice(i,1);
  }
  syncEnemyBullets(t);
  /* ゲート */
  for(let i=G.gates.length-1;i>=0;i--){
    const gt=G.gates[i];gt.life-=dt;gt.mesh.position.z+=34*dt;gt.mesh.rotation.z+=dt*.8;
    if(gt.mesh.position.distanceToSquared(player.position)<130){
      G.wing=Math.min(6,G.wing+1);syncWingmen();banner('編隊 +1 → '+G.wing,1200);
      if(G.missionStats)G.missionStats.gates++;
      se(880,.35,'sine',.2,440);releaseGate(gt);G.gates.splice(i,1);continue;
    }
    if(gt.life<=0||gt.mesh.position.z>30){releaseGate(gt);G.gates.splice(i,1);}
  }
  /* 粒子・ビーム */
  updateParticles(dt);syncParticles();
  hudTimer-=dt;if(hudTimer<=0){hudTimer=.1;updateHud();updateSkillButtons();}
}
let dynScale=1,frameEmaMs=16,adaptCooldown=0,frameCount=0;
function baseScale(){
  const q=save.quality;
  return q==='ULTRA'?Math.min(devicePixelRatio,2):q==='HIGH'?Math.min(devicePixelRatio,1.6):
    q==='LITE'?.68:Math.min(devicePixelRatio,1.05);
}
function applyScale(){
  const scale=baseScale()*dynScale;
  renderer.setPixelRatio(scale);renderer.setSize(innerWidth,innerHeight);
  composer.setPixelRatio(scale);composer.setSize(innerWidth,innerHeight);
}
function resize(){
  const w=innerWidth,h=innerHeight;
  camera.aspect=w/h;camera.fov=w<h?76:64;camera.updateProjectionMatrix();
  const q=save.quality;
  dynScale=1;applyScale();
  bloom.enabled=(q==='ULTRA'||q==='HIGH');
  bloom.strength=q==='ULTRA'?.5:.38;
  renderer.shadowMap.enabled=(q==='ULTRA'||q==='HIGH');
  renderer.shadowMap.needsUpdate=true;
  cloudSea.visible=(q!=='LITE');
  setCloudCount(q);
}
addEventListener('resize',resize);
function loop(){
  requestAnimationFrame(loop);
  const rawFull=clock.getDelta();
  const rawDt=Math.min(rawFull,.12);
  frameCount++;
  if(renderer.shadowMap.enabled&&(frameCount&3)===0)renderer.shadowMap.needsUpdate=true;
  /* 動的解像度（BALANCED/LITEのみ。ULTRA/HIGHは選んだ画質を維持）：
     重い場面だけ一時的に描画解像度を下げ、軽くなれば自動で戻す */
  if(save.quality==='BALANCED'||save.quality==='LITE'){
    frameEmaMs=frameEmaMs*.9+Math.min(rawFull*1000,120)*.1;
    adaptCooldown-=rawFull;
    if(adaptCooldown<=0){
      if(frameEmaMs>24&&dynScale>.6){dynScale=Math.max(.6,dynScale-(frameEmaMs>40?.2:.12));applyScale();adaptCooldown=.5;}
      else if(frameEmaMs<13.5&&dynScale<1){dynScale=Math.min(1,dynScale+.08);applyScale();adaptCooldown=.8;}
      else adaptCooldown=.25;
    }
  }
  const dt=rawDt*G.slowmo;
  G.time+=dt;G.frames++;G.fpsTime+=rawDt;
  if(G.fpsTime>=1){G.fps=Math.round(G.frames/G.fpsTime);G.frames=0;G.fpsTime=0;
    if(analyser){const arr=new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteTimeDomainData(arr);
      let peak=0;for(const v of arr)peak=Math.max(peak,Math.abs(v-128));
      audioLevel=peak/128;}}
  update(dt);
  renderer.info.reset();
  if(bloom.enabled)composer.render();else renderer.render(scene,camera);
  renderHangar(G.time,rawDt);
}

/* ============ UI ============ */
function statBar(label,val){
  return `<div class="stat"><small>${label}</small><b>${val}</b><div class="bar"><i style="width:${val}%"></i></div></div>`;
}
function refreshTitle(){
  $('cr-display').textContent='💰 '+save.cr.toLocaleString()+' CR｜天井 '+save.pity+'/50｜進化 Lv.'+save.evolve;
  const c=CRAFTS[save.craft||0];
  $('craft-name').textContent=c.icon+' '+c.name;
  $('craft-desc').textContent=c.kind+'｜'+c.desc+' 装備補正 ATK +'+save.equipAtk+'／DEF +'+save.equipDef+
    (save.weaponLv>0?'｜⚔ '+WEAPONS[save.weaponIdx%WEAPONS.length].name+' Lv.'+save.weaponLv+'（ATK +'+weaponAtkBonus()+'）':'｜⚔ 武器未獲得（ボス撃破で獲得）');
  $('craft-stats').innerHTML=statBar('ATK 攻撃',c.atk)+statBar('DEF 防御',c.def)+statBar('MOB 機動',c.mob)+
    statBar('総合CP',Math.round((c.atk+c.def+c.mob)/3+save.equipAtk*.4+save.equipDef*.4));
  const _sel=$('craft-select');if(_sel&&+_sel.value!==(save.craft||0))_sel.value=String(save.craft||0);
  document.querySelectorAll('#modes button').forEach(b=>b.classList.toggle('sel',b.dataset.id===save.mode));
  document.querySelectorAll('#chapters button').forEach((b,i)=>{
    b.classList.toggle('sel',i===(save.chapter||0));
    b.textContent=(save.cleared.includes(i)?'✅ ':'')+CHAPTERS[i].name.replace(/第.章/,'第'+(i+1)+'章');
  });
  document.querySelectorAll('#diffs button').forEach((b,i)=>b.classList.toggle('sel',i===save.diff));
  document.querySelectorAll('#quality button').forEach(b=>b.classList.toggle('sel',b.dataset.id===save.quality));
  $('btn-bgm').textContent=save.bgm?'🎵 BGM: 自然音源':'🔇 BGM: OFF';
  $('btn-voice').textContent=save.voice?'📻 ナビ音声: ON':'📻 ナビ音声: OFF';
}
function buildTitle(){
  const sel=$('craft-select');
  const kinds=[...new Set(CRAFTS.map(c=>c.kind))];
  sel.innerHTML=kinds.map(k=>'<optgroup label="'+k+'">'+
    CRAFTS.filter(c=>c.kind===k).map(c=>'<option value="'+c.id+'">'+c.icon+' '+c.name+
      '（ATK'+c.atk+' DEF'+c.def+' MOB'+c.mob+'）</option>').join('')+'</optgroup>').join('');
  sel.value=String(save.craft||0);
  sel.onchange=()=>{ensureAudio();save.craft=+sel.value;persist();
    setPlayer(CRAFTS[save.craft]);refreshTitle();se(660,.12,'sine',.14,220);};
  $('modes').innerHTML=MODES.map(m=>`<button data-id="${m.id}" title="${m.desc}">${m.name}</button>`).join('');
  document.querySelectorAll('#modes button').forEach(b=>b.onclick=()=>{save.mode=b.dataset.id;persist();refreshTitle();});
  $('chapters').innerHTML=CHAPTERS.map((c,i)=>`<button data-i="${i}">${c.name}</button>`).join('');
  document.querySelectorAll('#chapters button').forEach(b=>b.onclick=()=>{
    save.chapter=+b.dataset.i;G.chapterIdx=save.chapter;persist();applyChapterTheme();refreshTitle();});
  $('diffs').innerHTML=DIFFS.map((d,i)=>`<button data-i="${i}">${d.id}</button>`).join('');
  document.querySelectorAll('#diffs button').forEach(b=>b.onclick=()=>{save.diff=+b.dataset.i;persist();refreshTitle();});
  $('quality').innerHTML=['ULTRA','HIGH','BALANCED','LITE'].map(q=>`<button data-id="${q}">画質 ${q}</button>`).join('');
  document.querySelectorAll('#quality button').forEach(b=>b.onclick=()=>{
    save.quality=b.dataset.id;persist();resize();refreshTitle();});
  refreshTitle();
}
/* ガチャ */
let bannerIdx=1,pulling=false;
function gachaInfo(){
  const b=BANNERS[bannerIdx];
  $('gacha-info').innerHTML=
    '提供割合 LR 0.7% / UR 2.3% / SSR 7% / SR 30% / R 60%（レアリティ別・個別表示）<br>'+
    '天井50連でUR/LR確定・10連SSR以上確定。無料通貨CRのみ、課金なし、コンプガチャなし。<br>'+
    '対象：'+b.items.join('／');
  $('gacha-cr').textContent='💰 '+save.cr.toLocaleString()+' CR｜天井ゲージ '+save.pity+' / 50｜装備 ATK +'+save.equipAtk+'／DEF +'+save.equipDef;
  $('btn-pull1').textContent='1回引く '+b.cost+'CR';
  $('btn-pull10').textContent='10連 '+Math.round(b.cost*9)+'CR';
  document.querySelectorAll('#gacha-banners button').forEach((el,i)=>el.classList.toggle('sel',i===bannerIdx));
}
function rollRarity(forceHigh=false){
  if(save.pity>=49)return Math.random()<.25?RARITIES[0]:RARITIES[1];
  let r=Math.random(),acc=0;
  for(const x of RARITIES){acc+=x.p;if(r<acc)return forceHigh&&(x.r==='R'||x.r==='SR')?RARITIES[2]:x;}
  return RARITIES[4];
}
async function pull(count){
  if(pulling)return;
  ensureAudio();
  const b=BANNERS[bannerIdx],cost=count===10?Math.round(b.cost*9):b.cost;
  if(save.cr<cost){$('gacha-result').textContent='CRが足りません。出撃して撃墜報酬を稼ごう（無料通貨のみ）。';return;}
  pulling=true;save.cr-=cost;
  const reels=[$('reel0'),$('reel1'),$('reel2')];
  reels.forEach(r=>{r.classList.add('spin');r.classList.remove('reach');});
  $('gacha-result').textContent='🎰 スロット回転中… リーチを狙え！';
  const icons=['✈','🐉','★','🦖','🔥','👑','◆','🛸'];
  const spinInt=setInterval(()=>reels.forEach(r=>r.textContent=icons[(Math.random()*icons.length)|0]),85);
  se(440,.5,'square',.1,440);
  const results=[];
  for(let i=0;i<count;i++){results.push(rollRarity(count===10&&i===count-1));save.pity++;save.pulls++;
    if(results[i].r==='UR'||results[i].r==='LR')save.pity=0;}
  const best=results.reduce((a,x)=>RARITIES.indexOf(x)<RARITIES.indexOf(a)?x:a,results[0]);
  await new Promise(r=>setTimeout(r,900));
  if(best.r==='UR'||best.r==='LR'||best.r==='SSR'){
    reels.forEach(r=>r.classList.add('reach'));
    $('gacha-result').textContent='🔥 リーチ！！ 確定カットイン…';
    se(880,.6,'square',.16,660);
    await new Promise(r=>setTimeout(r,750));
  }
  clearInterval(spinInt);
  reels.forEach((r,i)=>{r.classList.remove('spin');r.textContent=i===1?best.icon:icons[(Math.random()*icons.length)|0];});
  const item=b.items[(Math.random()*b.items.length)|0];
  const oldAtk=save.equipAtk,oldDef=save.equipDef;
  const gainAtk=results.reduce((s,x)=>s+x.atk,0),gainDef=results.reduce((s,x)=>s+x.def,0);
  save.equipAtk+=gainAtk;save.equipDef+=gainDef;
  save.items.push(best.r+' '+item);
  persist();
  const counts={};for(const x of results)counts[x.r]=(counts[x.r]||0)+1;
  $('gacha-result').textContent=
    (best.r==='LR'||best.r==='UR'?'🎉🎉 ':'🎉 ')+best.r+'「'+item+'」確定！（'+count+'連：'+
    Object.entries(counts).map(([k,v])=>k+'×'+v).join(' ')+'）\n'+
    '装備すると ATK +'+oldAtk+' → +'+save.equipAtk+'（+'+gainAtk+'）／ DEF +'+oldDef+' → +'+save.equipDef+'（+'+gainDef+'）\n'+
    '総合CPも上昇。次の出撃から即反映されます。';
  if(best.r==='LR'||best.r==='UR'){noiseSe(.6,.3);se(1320,.7,'sine',.2,660);}
  else se(990,.4,'sine',.16,330);
  gachaInfo();refreshTitle();pulling=false;
}
function buildGacha(){
  $('gacha-banners').innerHTML=BANNERS.map((b,i)=>`<button data-i="${i}">${b.name}</button>`).join('');
  document.querySelectorAll('#gacha-banners button').forEach(el=>el.onclick=()=>{bannerIdx=+el.dataset.i;gachaInfo();});
  $('btn-pull1').onclick=()=>pull(1);
  $('btn-pull10').onclick=()=>pull(10);
  $('btn-gacha-close').onclick=()=>$('gacha').classList.add('hidden');
  gachaInfo();
}
function showCollection(){
  const ach=[
    ['初出撃',save.plays>=1],['撃墜50',save.kills>=50],['撃墜200',save.kills>=200],
    ['ボス撃破1',save.bossKills>=1],['ボス撃破5',save.bossKills>=5],
    ['第1章クリア',save.cleared.includes(0)],['全5章クリア',save.cleared.length>=5],
    ['ガチャ50連',save.pulls>=50],['進化Lv.5',save.evolve>=5],['武器Lv.3',save.weaponLv>=3],['武器Lv.10',save.weaponLv>=10]];
  $('collection-body').innerHTML=
    '<h3>🛩 機体図鑑（全'+CRAFTS.length+'機体）</h3>'+CRAFTS.map(c=>c.icon+' '+c.name+'（'+c.kind+'）').join('<br>')+
    '<h3>👑 5大ボス</h3>'+CHAPTERS.map(c=>'・'+c.bossName+'（'+c.name+'）').join('<br>')+
    '<h3>⚔ ボス撃破武器（現在 Lv.'+save.weaponLv+'／ATK +'+weaponAtkBonus()+'）</h3>'+
    WEAPONS.map((w,i)=>w.icon+' '+w.name+'（'+CHAPTERS[i].name+'のボス撃破で獲得・Lvアップ）').join('<br>')+
    '<h3>📖 ストーリー「蒼穹の決着」</h3>2041年、自律防空ネットワーク「天穹機構ヴァルハリス」が人類の命令を拒み、空を封鎖した。機構は自然の巨獣たちを捕らえ、制御チップを埋め込んで生体兵器として操っている。統合航空団「ゼロ隊」隊長ゼロは、AWACSスカイアイ（佐伯凪）、僚機ランス（三上蓮）、堂島整備長と共に、五つの空域で伝説の存在たちと対峙し、空を取り戻す戦いに挑む。全5章・各5話（1-1〜5-5）。<br>'+
    CHAPTERS.map((c,i)=>'<b>'+c.name+' '+c.sub+'</b><br>'+(EPISODES[i]||[]).map(e=>'・'+e.title+'：'+e.synopsis+(e.quote?'「'+e.quote+'」':'')).join('<br>')).join('<br>')+
    '<h3>👥 登場人物</h3><figure class="brief-cast"><img src="assets/characters/hero-poster.webp" alt="ゼロ、佐伯凪、堂島整備長" loading="lazy"><figcaption>メインキャスト：ゼロ／佐伯凪（ショートカット美人）／堂島整備長（イケてるオヤジ）</figcaption></figure>'+
    '<div class="cast-gallery">'+
    [['hero-poster.webp','顔アップ（主役）'],['sunset-carrier.webp','夕焼けの空母'],['hero-walk.webp','英雄ウォーク'],['night-carrier.webp','夜の空母'],['carrier-deck.webp','空母デッキ'],['hangar-cast.webp','明るいハンガー'],['sunset-closeup.webp','夕焼けアップ'],['select-cast.webp','キャラ選択風'],['cast-09-last-wing.webp','夕焼けの翼'],['cast-10-hangar-laugh.webp','ハンガーの笑顔'],['cast-11-steel-wings.webp','鋼の翼'],['cast-12-last-sky.webp','最後の空へ'],['cast-13-afterburn.webp','アフターバーナー'],['cast-14-hangar-smile.webp','整備庫の三人'],['cast-15-souten.webp','蒼天の翼'],['cast-16-stealth.webp','ステルス夜行'],['cast-17-wings-dusk.webp','黄昏の翼'],['cast-18-summer.webp','夏の基地'],['cast-19-night-carrier2.webp','夜の空母II']].map(g=>'<figure><img src="assets/characters/'+g[0]+'" alt="'+g[1]+'" loading="lazy"><figcaption>'+g[1]+'</figcaption></figure>').join('')+'</div>'+
    CHARACTERS.map(c=>(c.img?'<div class="char-card"><img src="'+c.img+'" alt="'+c.name+'" loading="lazy"><div><b>'+c.name+'</b>（'+c.role+'）<br>'+c.profile+(c.conflict?'<br>葛藤：'+c.conflict:'')+(c.quote?'<br>「'+c.quote+'」':'')+'</div></div>':'<b>'+c.name+'</b>（'+c.role+'）<br>'+c.profile+(c.conflict?'<br>葛藤：'+c.conflict:'')+(c.quote?'<br>「'+c.quote+'」':''))).join('<br>')+
    '<h3>🕰 年表</h3>'+TIMELINE.map(t=>'・'+t.when+'：'+t.event).join('<br>')+
    '<h3>🎯 ミッション</h3>・章をクリアして進化Lv.を上げる（現在 Lv.'+save.evolve+'）<br>・光の輪ゲートをくぐって編隊を増やす<br>・CHAINを繋いでスコア倍率を上げる<br>・ガチャ装備でATK/DEFを強化する（現在 ATK +'+save.equipAtk+'／DEF +'+save.equipDef+'）'+
    '<h3>🏆 実績</h3>'+ach.map(([n,ok])=>(ok?'✅ ':'⬜ ')+n).join('<br>')+
    '<h3>📊 記録</h3>出撃 '+save.plays+'回｜累計撃墜 '+save.kills+'｜ボス撃破 '+save.bossKills+'｜ガチャ '+save.pulls+'連｜所持アイテム '+save.items.length+'件';
  $('collection').classList.remove('hidden');
}
/* ムービー */
let movieDone=null,lastMovieKey=null;
function playMovie(key,done,force=false,onFail=null){
  const v=$('movie');
  lastMovieKey=key;
  let settled=false;
  const finish=(ok)=>{
    if(settled)return;settled=true;
    clearTimeout(v._loadTimer);
    v.pause();v.classList.add('hidden');$('movie-skip').classList.add('hidden');
    if(save.bgm&&G.state!=='result'&&G.state!=='verdict')playBgm();
    if(ok){if(done)done();}else if(onFail){onFail();}else if(done){done();}
  };
  movieDone=()=>finish(true);
  v.src='../movie/'+key+'.mp4';v.classList.remove('hidden');
  $('movie-skip').classList.remove('hidden');
  bgmAudio.pause();
  v.onended=()=>finish(true);
  v.ontimeupdate=()=>{if(v.currentTime>=15)finish(true);}; // 動画は最大15秒（ユーザー指示 2026-12-30）
  v.onerror=()=>finish(false);
  v._loadTimer=setTimeout(()=>{if(v.readyState<2)finish(false);},12000);
  v.muted=false;
  v.play().catch(()=>{ // 音声付き自動再生が拒否されたら無音で再生、それも不可ならフォールバック
    v.muted=true;v.play().catch(()=>finish(false));});
}
$('movie-skip').onclick=()=>{const d=movieDone;movieDone=null;if(d)d();};
/* 入力：マウスは移動だけで操縦（ホバー）、タッチは相対ドラッグで指に隠れない */
let dragStart=null;
function pointerPos(e){
  const x=(e.clientX/innerWidth)*2-1,y=-((e.clientY/innerHeight)*2-1);
  G.pointer.x=clamp(x,-1,1);G.pointer.y=clamp(y,-1,1);G.pointer.active=true;
}
canvas.addEventListener('pointerdown',e=>{
  ensureAudio();
  if(e.pointerType==='mouse'){pointerPos(e);}
  else{dragStart={x:e.clientX,y:e.clientY,px:G.pointer.x,py:G.pointer.y};G.pointer.active=true;}
  canvas.setPointerCapture?.(e.pointerId);
});
canvas.addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'){pointerPos(e);return;}
  if(!dragStart)return;
  const sens=1.35;
  G.pointer.x=clamp(dragStart.px+(e.clientX-dragStart.x)/innerWidth*2*sens,-1,1);
  G.pointer.y=clamp(dragStart.py-(e.clientY-dragStart.y)/innerHeight*2*sens,-1,1);
  G.pointer.active=true;
});
canvas.addEventListener('pointerup',()=>{dragStart=null;});
canvas.addEventListener('pointercancel',()=>{dragStart=null;});
addEventListener('keydown',e=>{
  const step=.16;
  if(e.key==='ArrowLeft'||e.key==='a')G.pointer.x=clamp(G.pointer.x-step,-1,1);
  if(e.key==='ArrowRight'||e.key==='d')G.pointer.x=clamp(G.pointer.x+step,-1,1);
  if(e.key==='ArrowUp'||e.key==='w')G.pointer.y=clamp(G.pointer.y+step,-1,1);
  if(e.key==='ArrowDown'||e.key==='s')G.pointer.y=clamp(G.pointer.y-step,-1,1);
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))G.pointer.active=true;
  if(e.key>='1'&&e.key<='4')useSkill(+e.key-1);
});
document.querySelectorAll('#skills button').forEach(b=>{
  b.addEventListener('pointerdown',e=>{e.preventDefault();ensureAudio();useSkill(+b.dataset.skill);});
});
const stepCraft=d=>{ensureAudio();
  save.craft=((save.craft||0)+d+CRAFTS.length)%CRAFTS.length;
  persist();setPlayer(CRAFTS[save.craft]);refreshTitle();se(660,.12,'sine',.14,220);};
$('craft-prev').onclick=()=>stepCraft(-1);
$('craft-next').onclick=()=>stepCraft(1);
function showBriefing(){
  const ci=save.chapter||0,ch=CHAPTERS[ci];
  $('brief-title').textContent=ch.name+' '+ch.sub;
  {const casts=['night-carrier.webp','hero-walk.webp','sunset-carrier.webp','hero-poster.webp','carrier-deck.webp','hangar-cast.webp','sunset-closeup.webp','select-cast.webp','cast-09-last-wing.webp','cast-10-hangar-laugh.webp','cast-11-steel-wings.webp','cast-12-last-sky.webp','cast-13-afterburn.webp','cast-14-hangar-smile.webp','cast-15-souten.webp','cast-16-stealth.webp','cast-17-wings-dusk.webp','cast-18-summer.webp','cast-19-night-carrier2.webp'];
   const im=$('brief-cast-img'); if(im)im.src='assets/characters/'+casts[(ci*4+Math.floor(Math.random()*4))%casts.length];}
  $('brief-episodes').innerHTML=(EPISODES[ci]||[]).map((e,ei)=>{const m=getMission(ci,ei);
    return '<div class="brief-ep"><b>'+e.title+'</b>'+(e.focus?' <small>焦点：'+e.focus+'</small>':'')+'<p>'+(e.body||e.synopsis)+'</p>'+
    (e.quote?'<p class="brief-quote">「'+e.quote+'」</p>':'')+
    (m?'<p class="brief-mission">🎯 '+m.name+'：'+m.objective+'<br>条件：'+m.conditions.map(c=>((MISSION_CONDITION_KINDS[c.kind]||{}).label||c.kind)+' '+c.value+(c.unit||'')).join('／')+'<br>報酬：'+m.reward.cr+' CR（完全達成 +'+m.reward.bonusCr+'）'+(m.reward.unlock?'／解放：'+m.reward.unlock:'')+'</p>':'')+'</div>';}).join('');
  $('brief-text').textContent=ch.brief||'';
  $('brief-boss').textContent='👑 '+ch.bossName+' — '+ch.radio;
  G.choiceIdx=0;
  const box=$('brief-choices');
  if(box){box.innerHTML='<div class="brief-choice-head">作戦方針を選んでください（無線と結末が変わります）</div>'+
    (CHOICES[ci]||[]).map((c,i)=>'<button data-i="'+i+'" class="'+(i===0?'sel':'')+'"><b>'+c.label+'</b><small>'+c.desc+'</small></button>').join('');
    box.querySelectorAll('button').forEach(b=>b.onclick=()=>{G.choiceIdx=+b.dataset.i;
      box.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));se(660,.12,'sine',.14,220);});}
  $('briefing').classList.remove('hidden');
  $('briefing').scrollTop=0;
}
$('btn-brief-back').onclick=()=>$('briefing').classList.add('hidden');
$('btn-brief-start').onclick=()=>{ensureAudio();$('briefing').classList.add('hidden');
  const _ch=(save.chapter||0)+1;
  if([1,3,5].includes(_ch))playMovie('story_live_ch'+_ch,startMission,false,startMission);
  else startMission();};
$('btn-sortie').onclick=()=>{ensureAudio();
  if(save.mode==='story')showBriefing();
  else playMovie('mission_start',startMission);};
$('btn-again').onclick=()=>{ensureAudio();startMission();};
$('btn-home').onclick=()=>{G.state='title';$('result').classList.add('hidden');$('title').classList.remove('hidden');
  setPlayer(CRAFTS[save.craft||0]);refreshTitle();playBgm('title');};
$('btn-gacha').onclick=()=>{ensureAudio();gachaInfo();$('gacha').classList.remove('hidden');};
$('btn-collection').onclick=showCollection;
$('btn-collection-close').onclick=()=>$('collection').classList.add('hidden');
$('btn-trailer').onclick=()=>{ensureAudio();playMovie('intro_live',null,true,()=>playMovie('trailer_short',null,true));};
$('btn-bgm').onclick=()=>{save.bgm=!save.bgm;persist();refreshTitle();
  if(save.bgm){ensureAudio();playBgm('title');}else bgmAudio.pause();};
$('btn-voice').onclick=()=>{save.voice=!save.voice;persist();refreshTitle();
  if(!save.voice&&'speechSynthesis' in window)speechSynthesis.cancel();};
$('btn-pause').onclick=()=>{if(G.state!=='playing')return;G.state='pause';
  $('pause-info').textContent=chapter().name+'｜SCORE '+G.score+'｜撃墜 '+G.kills+'｜FPS '+G.fps;
  $('pause').classList.remove('hidden');};
$('btn-resume').onclick=()=>{G.state='playing';$('pause').classList.add('hidden');clock.getDelta();};
$('btn-quit').onclick=()=>{G.state='title';$('pause').classList.add('hidden');
  $('hud').classList.add('hidden');$('skills').classList.add('hidden');$('boss-hud').classList.add('hidden');
  $('title').classList.remove('hidden');setPlayer(CRAFTS[save.craft||0]);refreshTitle();playBgm('title');};
$('btn-camera').onclick=()=>{G.cameraMode=(G.cameraMode+1)%3;
  $('btn-camera').textContent=['TPS','近接','俯瞰'][G.cameraMode];};
/* 初期化 */
buildTitle();buildGacha();
G.chapterIdx=save.chapter||0;applyChapterTheme();
setPlayer(CRAFTS[save.craft||0]);
resize();loop();
window.__dogfightZero={get state(){return G.state;},get enemies(){return G.enemies;},
  get enemyBullets(){return G.enemyBullets;},get bullets(){return G.bullets;},
  get boss(){return G.boss;},get bossStarted(){return G.bossStarted;},
  get hp(){return G.hp;},get fps(){return G.fps;},get moveDist(){return G.moveDist;},
  get audioLevel(){return audioLevel;},get player(){return player;},get time(){return G.time;},get bossIntro(){return G.bossIntro;},
  set kills(v){G.kills=v;},get kills(){return G.kills;},
  get verdict(){return !$('verdict').classList.contains('hidden');},
  get verdictTitle(){return $('verdict-title').textContent;},
  get drawCalls(){return renderer.info.render.calls;},
  get triangles(){return renderer.info.render.triangles;},
  get lastMovie(){return lastMovieKey;},get weaponLv(){return save.weaponLv;},
  get runMode(){return G.runMode;},get runChapter(){return G.runChapter;},
  get mission(){return G.mission?{id:G.mission.id,name:G.mission.name}:null;},
  get missionEval(){const e=missionEvaluation();return e?{met:e.met,total:e.total,complete:e.complete,rank:e.rank,rows:e.rows.map(r=>({kind:r.kind,label:r.label,now:r.now,ok:r.ok}))}:null;},
  get pointer(){return G.pointer;},get hangarCraftId(){return hangar.craftId;},
  start:startMission,skill:useSkill,spawnBoss,finishMission,version:'3.11.0',
  fx:{explode:(x,y,z,size=1.15)=>explode(V3(x,y,z),0xff8a2a,26,30,.75,size),
    counts:()=>{const c={total:G.particles.length};for(const p of G.particles)c[p.kind]=(c[p.kind]||0)+1;return c;}}};
/* 出撃時の生成ヒッチをなくすため、タイトル表示中にプールを温める */
(function prewarm(){
  const jobs=[];
  for(const arch of [...new Set(ENEMY_ARCHS)])
    for(let i=0;i<2;i++)jobs.push(()=>releaseCraftMesh(enemyPool,arch,acquireCraftMesh(enemyPool,arch,10)));
  jobs.push(()=>releaseCraftMesh(bossPool,chapter().boss,acquireCraftMesh(bossPool,chapter().boss,7.5)));
  jobs.push(()=>{while(wingmen.length<5){const m=buildCraft(playerCraft);m.scale.setScalar(.7);m.visible=false;m.traverse(o=>{o.castShadow=false;});scene.add(m);wingmen.push({mesh:m,fire:0});}});
  let ji=0;
  const step=()=>{if(ji>=jobs.length)return;try{jobs[ji++]();}catch(e){}
    if(window.requestIdleCallback)requestIdleCallback(step,{timeout:400});else setTimeout(step,60);};
  setTimeout(step,700);
})();
setTimeout(()=>{
  $('loading').classList.add('hidden');
  if(!save.seenTrailer){save.seenTrailer=true;persist();
    playMovie('intro_live',()=>{if(save.bgm)playBgm('title');},true,()=>playMovie('trailer_short',()=>{if(save.bgm)playBgm('title');},true));}
  else if(save.bgm){/* 自動再生制限のため初回タップで開始 */}
  addEventListener('pointerdown',()=>{ensureAudio();if(save.bgm&&bgmAudio.paused&&$('movie').classList.contains('hidden'))playBgm(G.state==='playing'?'battle':'title');},{once:true});
},450);
