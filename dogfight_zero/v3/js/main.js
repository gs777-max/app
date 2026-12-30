import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { EPISODES, CHARACTERS, TIMELINE, RADIO_EXTRA, CHOICES, RESULT_VARIANTS, BOSS_INTRO } from './story.js';
import { addDetail } from './detail.js';

window.__DZ_VERSION = '3.8.2';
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
renderer.toneMappingExposure=.92;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate=false;
const scene=new THREE.Scene();
scene.fog=new THREE.Fog(0xc96a38,560,1500); /* v3.5.0 大気遠近：遠景を地平線ヘイズへ溶かす（敵・ボス距離は影響外） */
const camera=new THREE.PerspectiveCamera(72,1,.1,2400);
camera.position.set(0,14,34);

const hemi=new THREE.HemisphereLight(0x8fb3e8,0x3d2c1e,.32); scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffe3b3,1.85);
sun.position.set(-140,180,-260); sun.castShadow=true;
sun.shadow.mapSize.set(512,512);
sun.shadow.camera.left=-90; sun.shadow.camera.right=90; sun.shadow.camera.top=90; sun.shadow.camera.bottom=-90;
scene.add(sun); scene.add(sun.target);
const rim=new THREE.DirectionalLight(0x7dd3fc,.85); rim.position.set(160,60,180); scene.add(rim);

new RGBELoader().load('assets/hdri/qwantani_sunset_puresky_1k.hdr',tex=>{
  tex.mapping=THREE.EquirectangularReflectionMapping;
  const pm=new THREE.PMREMGenerator(renderer);
  scene.environment=pm.fromEquirectangular(tex).texture;scene.environmentIntensity=.38;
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
      c+=vec3(1.,.72,.42)*pow(s,220.)*1.6+vec3(1.,.6,.3)*pow(s,10.)*.32;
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
      vec3 c=mix(uDeep,uShallow,clamp(fres*.52+.04,0.,1.));
      c+=sin(p.x*.045+p.y*.07+t*.8)*.012;              /* うねりの明暗 */
      vec3 r=reflect(-vdir,n);
      float sd=max(dot(r,normalize(vec3(-.4,.45,-.8))),0.);
      float sparkle=step(.965,hash(floor(p*1.7)+floor(t*2.5)));
      c+=uSunCol*(pow(sd,90.)*.45+pow(sd,420.)*(.9+sparkle*1.4)); /* 太陽の反射路と煌めき */
      c=mix(c,uHaze,smoothstep(280.,1050.,dist)*.78);   /* 地平線ヘイズへ溶ける */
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
    float fbm(vec2 p){return n(p)*.55+n(p*2.1)*.28+n(p*4.3)*.17;}
    void main(){vec2 p=vUv*30.+vec2(uTime*.018,uTime*.006);
      float d=fbm(p);float d2=n(p+vec2(.55,.25))*.7+n(p*2.1+vec2(.3,.2))*.3;
      d=d*.82+fbm(p*3.7+vec2(-uTime*.03,0.))*.18; /* v3.5.0 細部のちぎれ雲 */
      float a=smoothstep(.44,.85,d)*.58;
      vec3 c=mix(uCool,uWarm,clamp((d-d2)*2.6+.55,0.,1.));
      float edge=smoothstep(0.,.16,vUv.x)*smoothstep(1.,.84,vUv.x)*smoothstep(0.,.16,vUv.y)*smoothstep(1.,.84,vUv.y);
      gl_FragColor=vec4(c,a*edge);}`});
const cloudSea=new THREE.Mesh(new THREE.PlaneGeometry(1500,1500),cloudMat);
cloudSea.rotation.x=-Math.PI/2;cloudSea.position.y=-15;cloudSea.renderOrder=1;cloudSea.matrixAutoUpdate=false;cloudSea.updateMatrix();scene.add(cloudSea);

/* 雲スプライト */
function cloudTexture(){
  const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');
  for(let i=0;i<90;i++){const px=60+Math.random()*392,py=80+Math.random()*100,r=22+Math.random()*58;
    const g=x.createRadialGradient(px,py-r*.25,2,px,py,r);
    g.addColorStop(0,'rgba(255,244,226,.55)');g.addColorStop(.55,'rgba(255,214,178,.28)');g.addColorStop(1,'rgba(160,180,220,0)');
    x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill();}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
const cloudTex=cloudTexture(),clouds=[];
const cloudMats=[.42,.58,.72].map(op=>new THREE.SpriteMaterial({map:cloudTex,transparent:true,opacity:op,depthWrite:false}));
for(let i=0;i<28;i++){
  const s=new THREE.Sprite(cloudMats[i%3]);
  const a=rand(0,Math.PI*2),r=rand(180,720);
  s.position.set(Math.cos(a)*r,rand(-6,120),Math.sin(a)*r-140);
  const w=rand(120,320);s.scale.set(w,w*.42,1);s.renderOrder=2;
  scene.add(s);clouds.push(s);
}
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
  const mistMat=new THREE.SpriteMaterial({map:cloudTex,transparent:true,opacity:.32,depthWrite:false});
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
  const t=new THREE.CanvasTexture(c);
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;
  t.anisotropy=4;_panelTex=t;return t;
}
function M(color,rough=.42,metal=.65,extra={}){
  const k=color+'/'+rough+'/'+metal+'/'+(extra.emissive||0)+'/'+(extra.panel?1:0)+'/'+(extra.side||0)+'/'+(extra.opacity||1)+'/'+(extra.emissiveIntensity||0);
  if(!matCache.has(k)){
    const {panel,...rest}=extra;
    const opt={color,roughness:rough,metalness:metal,...rest};
    if(panel){const t=panelTexture();opt.map=t;opt.bumpMap=t;opt.bumpScale=.14;}
    matCache.set(k,new THREE.MeshStandardMaterial(opt));
  }
  return matCache.get(k);
}
const _glowCache=new Map();
function glowMat(color,op=.95){const k=color+'/'+op;
  if(!_glowCache.has(k))_glowCache.set(k,new THREE.MeshBasicMaterial({color,transparent:true,opacity:op}));
  return _glowCache.get(k);}
function mesh(geo,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;return m;}
const _wingCache=new Map();
function wingShape(len,chord,sweep,thick,mat){
  const wk=[len,chord,sweep,thick].join(',');
  if(_wingCache.has(wk))return new THREE.Mesh(_wingCache.get(wk),mat);
  const s=new THREE.Shape();
  s.moveTo(0,chord*.5);s.lineTo(len,chord*.5-sweep);s.lineTo(len,-chord*.28-sweep);s.lineTo(0,-chord*.5);s.closePath();
  const g=new THREE.ExtrudeGeometry(s,{depth:thick,bevelEnabled:true,bevelThickness:thick*.7,bevelSize:.12,bevelSegments:1});
  g.rotateX(-Math.PI/2);_wingCache.set(wk,g);
  return new THREE.Mesh(g,mat);
}
function buildFighter(c,stealth=false,prop=false){
  const g=new THREE.Group(),body=M(c.color,.46,.62,{panel:true}),dark=M(0x232b3a,.52,.55,{panel:true}),accent=M(c.flame,.4,.4,{emissive:c.flame,emissiveIntensity:.22});
  if(!_wingCache.has('fus')){const pts=[];for(let i=0;i<=12;i++){const t=i/12;pts.push(new THREE.Vector2(Math.max(.12,Math.sin(t*Math.PI*.92)*1.05*(1-t*.25)),(t-.5)*11));}
    _wingCache.set('fus',new THREE.LatheGeometry(pts,18));}
  const fus=mesh(_wingCache.get('fus'),body);fus.rotation.x=Math.PI/2;fus.scale.set(1.15,.82,1);g.add(fus);
  const nose=mesh(ConeG(.62,3.4,14),dark,0,0,-6.6);nose.rotation.x=-Math.PI/2;g.add(nose);
  const canopy=mesh(SphG(1.05,18,12),M(0x14344f,.12,.85,{emissive:0x0b2c47,emissiveIntensity:.5}),0,.78,-2.4);
  canopy.scale.set(.85,.62,1.9);g.add(canopy);
  const wl=wingShape(5.6,3.4,1.7,.16,body);wl.position.set(.7,-.1,.6);g.add(wl);
  const wr=wingShape(5.6,3.4,1.7,.16,body);wr.scale.x=-1;wr.position.set(-.7,-.1,.6);g.add(wr);
  for(const sx of[-1,1]){
    const tip=mesh(BoxG(.28,.9,2.2),accent,sx*6.15,.25,1.15);tip.rotation.z=sx*.25;g.add(tip);
    const tail=wingShape(2.5,1.9,.9,.13,body);tail.scale.x=sx;tail.position.set(sx*.55,.05,4.5);g.add(tail);
    const fin=mesh(BoxG(.16,2.1,2.3),body,sx*1.05,1.05,4.4);fin.rotation.z=sx*-.28;g.add(fin);
    const intake=mesh(BoxG(1.05,1.0,3.4),dark,sx*1.45,-.35,1.3);g.add(intake);
    const noz=mesh(CylG(.52,.66,1.1,14),dark,sx*.62,0,5.6);noz.rotation.x=Math.PI/2;g.add(noz);
    const flame=mesh(ConeG(.36,2.2,12),glowMat(0x2ea8e8,.78),sx*.62,0,7.1);
    flame.rotation.x=Math.PI/2;flame.name='engine';g.add(flame);
    for(let mi=0;mi<2;mi++){const ms=mesh(CylG(.17,.17,2.4,8),M(0xd8dee8,.4,.5),sx*(3+mi*1.7),-.55,.9);
      ms.rotation.x=Math.PI/2;g.add(ms);
      const mh=mesh(ConeG(.17,.6,8),accent,sx*(3+mi*1.7),-.55,-.55);mh.rotation.x=-Math.PI/2;g.add(mh);}
  }
  if(stealth){g.scale.set(1.25,.72,1.05);}
  if(prop){
    const propG=new THREE.Group();propG.position.set(0,0,-8.2);propG.name='prop';
    for(let i=0;i<3;i++){const b=mesh(BoxG(.42,4.6,.1),dark);b.position.y=0;
      const holder=new THREE.Group();holder.rotation.z=i*Math.PI*2/3;b.position.y=2.1;holder.add(b);propG.add(holder);}
    const disc=new THREE.Mesh(CirG(4.4,28),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false}));
    propG.add(disc);g.add(propG);
  }
  return g;
}
function buildHeli(c){
  const g=new THREE.Group(),body=M(c.color,.52,.5,{panel:true}),dark=M(0x232b3a,.55,.5,{panel:true}),accent=M(c.flame,.4,.4,{emissive:c.flame,emissiveIntensity:.28});
  const fus=mesh(SphG(2.1,18,14),body,0,0,-.6);fus.scale.set(.95,.9,1.75);g.add(fus);
  const glass=mesh(SphG(1.55,16,12),M(0x14344f,.14,.8,{emissive:0x0b2c47,emissiveIntensity:.5}),0,.25,-2.6);
  glass.scale.set(.9,.8,1);g.add(glass);
  const boom=mesh(CylG(.42,.75,7,10),body,0,.45,4.6);boom.rotation.x=Math.PI/2;g.add(boom);
  const fin=mesh(BoxG(.18,2.4,1.6),accent,0,1.1,8);g.add(fin);
  const rotor=new THREE.Group();rotor.position.set(0,2.25,-.4);rotor.name='rotor';
  for(let i=0;i<4;i++){const b=mesh(BoxG(11,.09,.62),dark);b.rotation.y=i*Math.PI/4;rotor.add(b);}
  g.add(rotor);
  const disc=new THREE.Mesh(CirG(5.6,30),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.09,side:THREE.DoubleSide,depthWrite:false}));
  disc.rotation.x=-Math.PI/2;disc.position.copy(rotor.position);g.add(disc);
  for(const sx of[-1,1]){
    const pod=mesh(BoxG(1.1,1.1,3.6),dark,sx*2.5,-.7,-.4);g.add(pod);
    for(let i=0;i<4;i++){const tube=mesh(CylG(.2,.2,.5,8),accent,sx*2.5+(i%2-.5)*.55,-.7+((i/2|0)-.5)*.55,-2.4);
      tube.rotation.x=Math.PI/2;g.add(tube);}
    const skid=mesh(CylG(.11,.11,5.4,6),dark,sx*1.5,-2.3,-.4);skid.rotation.x=Math.PI/2;g.add(skid);
  }
  return g;
}
function buildDragon(c,azure=false,phoenix=false){
  const g=new THREE.Group(),body=M(new THREE.Color(c.color).lerp(new THREE.Color(0x8a97a8),.30).getHex(),.62,.25),belly=M(0x9a8a74,.8,.05),
    accent=M(c.flame,.35,.2,{emissive:c.flame,emissiveIntensity:1.1}),dark=M(0x1c1410,.7,.1);
  const segs=azure?16:12;
  for(let i=0;i<segs;i++){
    const t=i/(segs-1),r=(azure?1.05:1.55)*(1-t*.62)*(1+Math.sin(t*Math.PI)*.28);
    const s=mesh(SphG(r,14,11),body,0,Math.sin(t*5.2)*.35,-4.6+t*11.5);
    s.scale.set(1,.92,1.25);s.name='seg'+i;g.add(s);
    if(!azure&&i>1&&i<segs-2){const spike=mesh(ConeG(.34,1.5,6),accent,0,r*.95+Math.sin(t*5.2)*.35,-4.6+t*11.5);
      spike.rotation.x=-.5;g.add(spike);}
  }
  const head=new THREE.Group();head.position.set(0,.35,-5.6);head.name='head';
  const skull=mesh(SphG(1.45,16,12),body);skull.scale.set(.95,.85,1.35);head.add(skull);
  const snout=mesh(BoxG(1.5,.85,2.1),body,0,-.28,-1.7);head.add(snout);
  const jaw=mesh(BoxG(1.25,.4,1.9),belly,0,-.85,-1.55);jaw.name='jaw';head.add(jaw);
  for(const sx of[-1,1]){
    const eye=mesh(SphG(.27,10,8),glowMat(c.flame),sx*.82,.42,-.95);head.add(eye);
    const horn=mesh(ConeG(.3,2.5,7),M(0xf2ead2,.55,.1),sx*.75,1.15,.75);
    horn.rotation.set(.85,0,sx*-.4);head.add(horn);
    for(let tI=0;tI<4;tI++){const tooth=mesh(ConeG(.11,.55,5),M(0xffffff,.4,.05),sx*(.55-tI*.06),-.72,-2.45+tI*.45);
      tooth.rotation.x=Math.PI;head.add(tooth);}
    if(azure){const whisker=mesh(CylG(.06,.02,3.4,5),M(0xf2ead2,.6,0),sx*1.35,-.3,-2);
      whisker.rotation.set(1.1,0,sx*1.15);head.add(whisker);}
  }
  if(azure){const orb=mesh(SphG(.85,16,12),glowMat(0x9be7ff,.95),0,2.5,-.4);orb.name='orb';head.add(orb);
    const ring=mesh(TorG(1.35,.09,8,28),accent,0,2.5,-.4);ring.name='orbRing';head.add(ring);}
  g.add(head);
  if(!azure){
    for(const sx of[-1,1]){
      const wing=new THREE.Group();wing.position.set(sx*1.1,1.15,-1.8);wing.name=sx<0?'wingL':'wingR';
      const shape=new THREE.Shape();
      shape.moveTo(0,0);shape.quadraticCurveTo(4.6,2.2,9.2,1.1);shape.quadraticCurveTo(7.2,-.7,5.6,-.2);
      shape.quadraticCurveTo(4.4,-1.7,3,-.7);shape.quadraticCurveTo(1.6,-1.9,0,-1.1);shape.closePath();
      const mem=new THREE.Mesh(new THREE.ShapeGeometry(shape,8),
        M(c.flame,.65,.1,{side:THREE.DoubleSide,transparent:true,opacity:.92,emissive:c.flame,emissiveIntensity:.28}));
      mem.rotation.x=-Math.PI/2.35;mem.scale.x=sx;wing.add(mem);
      for(let f=0;f<4;f++){const bone=mesh(CylG(.13,.07,4.6+f*1.15,6),dark,sx*(2.2+f*1.55),.32,-.35+f*.22);
        bone.rotation.z=Math.PI/2.25*sx;bone.rotation.y=sx*-.32;wing.add(bone);}
      g.add(wing);
      const leg=mesh(CylG(.5,.36,3.1,9),body,sx*1.55,-1.85,-1.6);leg.rotation.z=sx*.35;g.add(leg);
      for(let cl=0;cl<3;cl++){const claw=mesh(ConeG(.17,.95,6),M(0xf2ead2,.5,.05),sx*1.95+(cl-1)*.42,-3.35,-2.15);
        claw.rotation.x=-1.15;g.add(claw);}
    }
  }
  if(phoenix){for(let i=0;i<7;i++){const tail=mesh(ConeG(.42,7.5,7),accent,(i-3)*.55,-.4,9.5);
    tail.rotation.x=Math.PI/2.15;tail.rotation.z=(i-3)*.14;g.add(tail);}}
  else{const tailFin=mesh(ConeG(1.15,3.4,4),accent,0,.25,7.6);tailFin.rotation.x=Math.PI/2;tailFin.scale.set(.25,1,1);g.add(tailFin);}
  return g;
}
function buildKaiju(c,turtle=false){
  const g=new THREE.Group(),body=M(c.color,.78,.12),accent=M(c.flame,.3,.15,{emissive:c.flame,emissiveIntensity:1.25}),dark=M(0x1c222c,.8,.1);
  const torso=mesh(SphG(2.7,18,14),body,0,.2,.6);torso.scale.set(1.05,1.12,1.3);g.add(torso);
  const belly=mesh(SphG(2.05,16,12),M(0xcfd6cf,.85,.03),0,-.55,-.9);belly.scale.set(.92,1,.95);g.add(belly);
  const head=new THREE.Group();head.position.set(0,3.1,-2.1);head.name='head';
  const skull=mesh(SphG(1.5,16,12),body);skull.scale.set(.92,.88,1.3);head.add(skull);
  const snout=mesh(BoxG(1.65,.95,2.2),body,0,-.35,-1.8);head.add(snout);
  const jaw=mesh(BoxG(1.4,.42,2),M(0xcfd6cf,.85,.03),0,-1,-1.65);jaw.name='jaw';head.add(jaw);
  for(const sx of[-1,1]){
    head.add(mesh(SphG(.28,10,8),glowMat(c.flame),sx*.86,.42,-1));
    const brow=mesh(BoxG(.85,.3,.9),dark,sx*.8,.82,-1);brow.rotation.z=sx*-.3;head.add(brow);
    for(let tI=0;tI<5;tI++){const tooth=mesh(ConeG(.12,.6,5),M(0xffffff,.4,.05),sx*(.62-tI*.05),-.85,-2.6+tI*.42);
      tooth.rotation.x=Math.PI;head.add(tooth);}
  }
  g.add(head);
  if(turtle){
    const shell=mesh(SphG(3.35,20,14),M(0x55663c,.72,.18),0,1.15,1.15);
    shell.scale.set(1.12,.72,1.25);g.add(shell);
    for(let i=0;i<9;i++){const a=i/9*Math.PI*2;
      const plate=mesh(CylG(1.05,1.15,.42,6),M(0x6d7f4a,.68,.2),Math.cos(a)*1.95,3.05-Math.abs(Math.cos(a))*.55,1.15+Math.sin(a)*2.25);
      g.add(plate);}
    for(let i=0;i<14;i++){const a=i/14*Math.PI*2;
      const spike=mesh(ConeG(.3,1.25,6),accent,Math.cos(a)*3.65,1.35,1.15+Math.sin(a)*4.05);
      spike.rotation.set(Math.sin(a)*1.1,0,-Math.cos(a)*1.1);g.add(spike);}
    for(const sx of[-1,1])for(let j=0;j<3;j++){
      const jet=mesh(ConeG(.5,3,10),glowMat(0xff8a2a,.8),sx*2.7,-.7+j*.2,4.6);
      jet.rotation.x=Math.PI/2;jet.name='engine';g.add(jet);}
  }else{
    for(let rI=0;rI<3;rI++)for(let i=0;i<7;i++){
      const t=i/6,fin=mesh(ConeG(.62-t*.25,2.5-t*1.1,4),accent,(rI-1)*.85,3.15-t*2.15,-1.2+t*5.4);
      fin.rotation.x=-.42;fin.scale.set(.34,1,1);g.add(fin);}
    const tail=mesh(CylG(.28,1.25,8.5,10),body,0,-1.15,6.4);tail.rotation.x=Math.PI/2.12;g.add(tail);
    for(let i=0;i<5;i++){const fin=mesh(ConeG(.42,1.5,4),accent,0,-.55+i*.12,4.4+i*1.25);
      fin.rotation.x=-.5;fin.scale.set(.3,1,1);g.add(fin);}
  }
  for(const sx of[-1,1]){
    const arm=mesh(CylG(.62,.44,4.1,10),body,sx*3.05,-.55,-.9);
    arm.rotation.z=sx*.72;arm.rotation.x=.35;g.add(arm);
    for(let cl=0;cl<3;cl++){const claw=mesh(ConeG(.2,1.25,6),M(0xf2ead2,.5,.05),sx*4.35+(cl-1)*.5,-2.45,-1.9);
      claw.rotation.x=-1.2;g.add(claw);}
    const leg=mesh(CylG(.85,.62,3.7,10),body,sx*1.65,-3.15,.9);leg.rotation.z=sx*.18;g.add(leg);
  }
  return g;
}
function buildHero(c,angel=false){
  const g=new THREE.Group(),suit=M(c.color,.5,.35),accent=M(c.flame,.3,.3,{emissive:c.flame,emissiveIntensity:1}),
    skin=M(0xf2c49b,.65,.02),dark=M(0x232b3a,.55,.4);
  const torso=mesh(CapG(1.05,1.7,6,14),suit,0,.45,0);torso.rotation.x=Math.PI/2.25;g.add(torso);
  const chest=mesh(SphG(.92,16,12),suit,0,.95,-.85);chest.scale.set(1.22,.95,1);g.add(chest);
  const core=mesh(CylG(.42,.42,.22,20),glowMat(c.flame),0,.82,-1.72);core.rotation.x=Math.PI/2.25;g.add(core);
  const head=new THREE.Group();head.position.set(0,1.75,-1.55);head.name='head';
  head.add(mesh(SphG(.78,18,14),angel?M(0xf4f6fa,.35,.5):skin));
  const helm=mesh(SphG(.84,18,12,0,Math.PI*2,0,Math.PI*.58),suit,0,.1,.08);head.add(helm);
  const fin=mesh(BoxG(.16,1.05,1.35),accent,0,.92,.28);fin.rotation.x=.32;head.add(fin);
  for(const sx of[-1,1])head.add(mesh(SphG(.15,9,7),glowMat(0xbdf3ff),sx*.3,.08,-.72));
  g.add(head);
  if(!angel){const capeShape=new THREE.Shape();capeShape.moveTo(-1.35,0);capeShape.quadraticCurveTo(0,-.8,1.35,0);
    capeShape.quadraticCurveTo(1.9,4.8,.7,6.4);capeShape.quadraticCurveTo(0,5.7,-.7,6.4);capeShape.quadraticCurveTo(-1.9,4.8,-1.35,0);
    const cape=new THREE.Mesh(new THREE.ShapeGeometry(capeShape,10),
      M(0xb8232e,.8,0,{side:THREE.DoubleSide}));
    cape.rotation.x=Math.PI/2.18;cape.position.set(0,1.15,.35);cape.name='cape';g.add(cape);}
  for(const sx of[-1,1]){
    const shoulder=mesh(SphG(.72,14,10),suit,sx*1.42,1.02,-.72);g.add(shoulder);
    const arm=mesh(CapG(.4,2.25,5,10),suit,sx*1.78,.55,-1.85);
    arm.rotation.x=Math.PI/2.15;arm.rotation.z=sx*.16;g.add(arm);
    const fist=mesh(SphG(.52,12,9),glowMat(c.flame,.92),sx*1.95,.42,-3.55);g.add(fist);
    const leg=mesh(CapG(.46,2.7,5,10),suit,sx*.62,-.05,2.45);
    leg.rotation.x=Math.PI/2.05;g.add(leg);
    const boot=mesh(ConeG(.46,1.5,10),glowMat(0x7dd3fc,.85),sx*.62,-.02,4.85);
    boot.rotation.x=Math.PI/2;boot.name='engine';g.add(boot);
    if(angel){const wing=new THREE.Group();wing.position.set(sx*.85,1.25,-.15);wing.name=sx<0?'wingL':'wingR';
      for(let f=0;f<6;f++){const feather=mesh(ConeG(.5,4.8-f*.42,6),
        M(0xf6f9ff,.45,.25,{emissive:0xffe9a8,emissiveIntensity:.3}),sx*(1.3+f*.72),.75-f*.24,.55+f*.28);
        feather.rotation.z=sx*(1.95-f*.13);feather.scale.set(.55,1,.16);wing.add(feather);}
      g.add(wing);}
  }
  if(angel){const halo=mesh(TorG(.95,.1,8,30),glowMat(0xffe9a8),0,3.05,-1.55);
    halo.rotation.x=Math.PI/2.3;halo.name='orbRing';g.add(halo);}
  return g;
}
function buildMech(c){
  const g=buildFighter(c,true,false);
  const accent=M(c.flame,.3,.4,{emissive:c.flame,emissiveIntensity:1.1}),dark=M(0x232b3a,.45,.75);
  for(const sx of[-1,1]){
    const arm=mesh(CapG(.48,2.7,5,10),dark,sx*2.15,-.35,-.6);
    arm.rotation.x=Math.PI/2.1;g.add(arm);
    const cannon=mesh(CylG(.3,.38,3.4,10),accent,sx*2.3,-.3,-2.8);
    cannon.rotation.x=Math.PI/2;g.add(cannon);
    const leg=mesh(CapG(.55,2.8,5,10),dark,sx*1.05,-.75,3.1);
    leg.rotation.x=Math.PI/2.05;g.add(leg);
    const strip=mesh(BoxG(.18,.18,7.5),accent,sx*1.28,.42,-.4);g.add(strip);
  }
  const eye=mesh(BoxG(1.25,.24,.3),glowMat(c.flame),0,.62,-4.65);g.add(eye);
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
function buildCraft(craft){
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
  return mergeStatic(g);
}
islands.children.forEach(g=>mergeStatic(g));
/* 照準枠（小さく中空。敵本体を覆わない） */
function bracketTexture(color='#ff3b30'){
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  x.strokeStyle=color;x.lineWidth=7;x.lineCap='round';
  const L=30,P=10;
  for(const [cx,cy,dx,dy] of [[P,P,1,1],[128-P,P,-1,1],[P,128-P,1,-1],[128-P,128-P,-1,-1]]){
    x.beginPath();x.moveTo(cx+dx*L,cy);x.lineTo(cx,cy);x.lineTo(cx,cy+dy*L);x.stroke();}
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
  hangar.renderer.toneMappingExposure=1.62;
  hangar.renderer.outputColorSpace=THREE.SRGBColorSpace;
  hangar.scene=new THREE.Scene();
  hangar.camera=new THREE.PerspectiveCamera(38,1,.1,300);
  hangar.scene.add(new THREE.HemisphereLight(0xe2ecfc,0x54402c,2.3));
  const key=new THREE.DirectionalLight(0xfff0d8,4.6);key.position.set(-14,20,18);hangar.scene.add(key);
  const rimL=new THREE.DirectionalLight(0x7dd3fc,3.0);rimL.position.set(16,8,-18);hangar.scene.add(rimL);
  const fill=new THREE.DirectionalLight(0xffffff,2.1);fill.position.set(0,6,30);hangar.scene.add(fill);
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
  if(scene.environment&&hangar.scene.environment!==scene.environment){hangar.scene.environment=scene.environment;hangar.scene.environmentIntensity=.85;}
  hangar.renderer.render(hangar.scene,hangar.camera);
}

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
    const m=buildCraft(playerCraft);m.scale.setScalar(.7);scene.add(m);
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
const fxPools={flash:[],fire:[],smoke:[],ring:[]};
function acquireFx(kind){
  let m=fxPools[kind].pop();
  if(!m){
    if(kind==='ring')m=new THREE.Mesh(ringGeo,new THREE.MeshBasicMaterial({transparent:true,opacity:0,
      blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
    else m=new THREE.Sprite(new THREE.SpriteMaterial({
      map:kind==='flash'?flashTex:kind==='fire'?fireTex:smokeTex,transparent:true,opacity:0,
      blending:kind==='smoke'?THREE.NormalBlending:THREE.AdditiveBlending,depthWrite:false}));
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
function trail(pos,color){
  const lf=.32;
  G.particles.push({kind:'ember',pos:pos.clone(),baseScale:rand(.7,1.2),color,dim:.45,
    vel:V3(rand(-1,1),rand(-1,1),rand(6,12)),life:lf,maxLife:lf,grav:0,shrink:true});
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
const enemyPool=new Map(),bossPool=new Map();
function acquireCraftMesh(pool,arch,bracketScale){
  if(!pool.has(arch))pool.set(arch,[]);
  const arr=pool.get(arch);
  let mesh=arr.pop();
  if(!mesh){
    const base=CRAFTS.find(c=>c.arch===arch)||CRAFTS[0];
    mesh=buildCraft(base);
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
  const mesh=acquireCraftMesh(enemyPool,arch,8.5);
  const scale=rand(1.25,1.65);mesh.scale.setScalar(scale);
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
  const mesh=acquireCraftMesh(bossPool,ch.boss,19);
  mesh.scale.setScalar(ch.boss==='kaiju'||ch.boss==='turtle'?2.5:2.9);
  mesh.position.set(0,16,-175);mesh.rotation.set(0,Math.PI,0);
  if(!mesh.userData.auraRing){
    const aura=new THREE.Mesh(new THREE.TorusGeometry(10.5,.22,8,56),
      new THREE.MeshBasicMaterial({color:0xffd76a,transparent:true,opacity:.55,depthWrite:false}));
    aura.name='orbRing';aura.position.y=2;mesh.add(aura);mesh.userData.auraRing=aura;
    const core=new THREE.Mesh(new THREE.SphereGeometry(1.15,14,10),
      new THREE.MeshBasicMaterial({color:0xfff3c4}));
    core.position.set(0,2,-3.4);mesh.add(core);
  }
  const hp=ch.bossHp*diff().bossHp*(save.mode==='bossrush'?0.82:1);
  G.boss={mesh,hp,maxHp:hp,arch:ch.boss,name:ch.bossName,fire:2.2,pattern:0,patternTimer:4,phase:rand(0,7),radius:17};
  G.bossStarted=false;G.bossIntro=2.2;
  G.enemyBullets.length=0;syncEnemyBullets(0);
  $('boss-name').textContent='👑 '+ch.bossName;
  $('boss-hud').classList.remove('hidden');
  banner(ch.bossName,2400);
  radio('AWACS',ch.radio);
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
  const costs=[0,0,0,0];
  if(i===0){G.skillCd[0]=5;G.invuln=Math.max(G.invuln,1.5);
    player.position.x+= (player.position.x>=0?-22:22);
    banner('回避ブースト！',800);se(520,.35,'sine',.2,700);
    for(let k=0;k<16;k++)trail(player.position.clone().add(V3(rand(-3,3),rand(-2,2),rand(0,5))),0x7dd3fc);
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
function startMission(){
  ensureAudio();
  if(save.mode==='bossrush'&&G.bossRushIdx>=CHAPTERS.length)G.bossRushIdx=0;
  G.chapterIdx=save.mode==='bossrush'?G.bossRushIdx:(save.chapter||0);
  G.runMode=save.mode;G.runChapter=G.chapterIdx;G.bossMoviePlayed=false;G._clearedBefore=[...(save.cleared||[])];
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
  $('hud').classList.add('hidden');$('skills').classList.add('hidden');$('boss-hud').classList.add('hidden');
  const ch=CHAPTERS[clamp(G.runChapter??G.chapterIdx,0,4)];
  let reward=0,extra='';
  if(clear){
    reward=Math.round((900+G.kills*45+G.score*.12)*diff().score);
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
        const vars=RESULT_VARIANTS[key]||[];
        if(vars.length)extra+='\n\n'+vars[(Math.random()*vars.length)|0];
        const chc=(CHOICES[ci]||[])[G.choiceIdx||0];
        if(chc&&chc.epilogue)extra+='\n'+chc.epilogue;
      }
    playBgm('title');
  }
  persist();refreshTitle();
  $('result-title').textContent=clear?'🏆 MISSION CLEAR':'💥 MISSION FAILED';
  $('result-text').textContent=
    ch.name+' '+ch.sub+'\nSCORE '+G.score.toLocaleString()+'｜撃墜 '+G.kills+'｜編隊 '+G.wing+
    (clear?'\n報酬 +'+reward.toLocaleString()+' CR（無料通貨）':'\nガチャで装備を強化して再挑戦しよう。')+extra;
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
    setText(hudEls.bossDist,'DIST '+Math.round(G.boss.mesh.position.distanceTo(player.position))+'m');
    setText(hudEls.bossPhase,!G.bossStarted?'紹介中（攻撃停止）':(G.boss.hp<G.boss.maxHp*.35?'⚠ 怒り形態':''));
  }
  let warn=false;
  for(const b of G.enemyBullets)if(b.pos.distanceToSquared(player.position)<900){warn=true;break;}
  hudEls.warn.classList.toggle('hidden',!warn||G.state!=='playing');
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
      case 'engine':o.scale.set(1,1,1+Math.sin(t*31+o.position.x)*.22);break;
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
  for(const c of clouds){c.position.x+=dt*2.2;if(c.position.x>760)c.position.x=-760;}
  for(const g of islands.children){g.position.y+=Math.sin(t*.55+g.userData.phase)*dt*1.15;g.rotation.y+=dt*.012;}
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
  trailTimer-=dt;
  if(trailTimer<=0){trailTimer=.055;
    trail(_v2.set(player.position.x+rand(-1.4,1.4),player.position.y+rand(-.6,.2),player.position.z+5.6),playerCraft.flame);}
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
  cloudSea.visible=(q==='ULTRA'||q==='HIGH');
  clouds.forEach((c,i)=>c.visible=q==='ULTRA'||q==='HIGH'||i%2===0);
}
addEventListener('resize',resize);
function loop(){
  requestAnimationFrame(loop);
  const rawFull=clock.getDelta();
  const rawDt=Math.min(rawFull,.12);
  frameCount++;
  if(renderer.shadowMap.enabled&&(frameCount&1)===0)renderer.shadowMap.needsUpdate=true;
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
    CHAPTERS.map((c,i)=>'<b>'+c.name+' '+c.sub+'</b><br>'+(EPISODES[i]||[]).map(e=>'・'+e.title+'：'+e.synopsis).join('<br>')).join('<br>')+
    '<h3>👥 登場人物</h3><figure class="brief-cast"><img src="assets/characters/hero-poster.webp" alt="ゼロ、佐伯凪、堂島整備長" loading="lazy"><figcaption>メインキャスト：ゼロ／佐伯凪（ショートカット美人）／堂島整備長（イケてるオヤジ）</figcaption></figure>'+
    '<div class="cast-gallery">'+
    [['hero-poster.webp','顔アップ（主役）'],['sunset-carrier.webp','夕焼けの空母'],['hero-walk.webp','英雄ウォーク'],['night-carrier.webp','夜の空母'],['carrier-deck.webp','空母デッキ'],['hangar-cast.webp','明るいハンガー'],['sunset-closeup.webp','夕焼けアップ'],['select-cast.webp','キャラ選択風'],['cast-09-last-wing.webp','夕焼けの翼'],['cast-10-hangar-laugh.webp','ハンガーの笑顔'],['cast-11-steel-wings.webp','鋼の翼'],['cast-12-last-sky.webp','最後の空へ'],['cast-13-afterburn.webp','アフターバーナー'],['cast-14-hangar-smile.webp','整備庫の三人'],['cast-15-souten.webp','蒼天の翼'],['cast-16-stealth.webp','ステルス夜行'],['cast-17-wings-dusk.webp','黄昏の翼'],['cast-18-summer.webp','夏の基地'],['cast-19-night-carrier2.webp','夜の空母II']].map(g=>'<figure><img src="assets/characters/'+g[0]+'" alt="'+g[1]+'" loading="lazy"><figcaption>'+g[1]+'</figcaption></figure>').join('')+'</div>'+
    CHARACTERS.map(c=>(c.img?'<div class="char-card"><img src="'+c.img+'" alt="'+c.name+'" loading="lazy"><div><b>'+c.name+'</b>（'+c.role+'）<br>'+c.profile+'</div></div>':'<b>'+c.name+'</b>（'+c.role+'）<br>'+c.profile)).join('<br>')+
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
  $('brief-episodes').innerHTML=(EPISODES[ci]||[]).map(e=>'<div class="brief-ep"><b>'+e.title+'</b><p>'+e.synopsis+'</p></div>').join('');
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
  get pointer(){return G.pointer;},get hangarCraftId(){return hangar.craftId;},
  start:startMission,skill:useSkill,spawnBoss,finishMission,version:'3.8.2',
  fx:{explode:(x,y,z,size=1.15)=>explode(V3(x,y,z),0xff8a2a,26,30,.75,size),
    counts:()=>{const c={total:G.particles.length};for(const p of G.particles)c[p.kind]=(c[p.kind]||0)+1;return c;}}};
/* 出撃時の生成ヒッチをなくすため、タイトル表示中にプールを温める */
(function prewarm(){
  const jobs=[];
  for(const arch of [...new Set(ENEMY_ARCHS)])
    for(let i=0;i<2;i++)jobs.push(()=>releaseCraftMesh(enemyPool,arch,acquireCraftMesh(enemyPool,arch,8.5)));
  jobs.push(()=>releaseCraftMesh(bossPool,chapter().boss,acquireCraftMesh(bossPool,chapter().boss,19)));
  jobs.push(()=>{while(wingmen.length<5){const m=buildCraft(playerCraft);m.scale.setScalar(.7);m.visible=false;scene.add(m);wingmen.push({mesh:m,fire:0});}});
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
