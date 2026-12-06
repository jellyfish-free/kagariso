// 神狩荘 クリスマス 2026 - Cloudflare Worker / D1
// D1 binding: DB  (production database: kagariso-christmas)
// GitHub Pages origin: https://jellyfish-free.github.io
// Anonymous device-based identity. Not secure against deliberate re-registration.

const ORIGIN = 'https://jellyfish-free.github.io';
const EVENT_START = '2026-12-01';
const TEST_MODE = false; // 本番: 実際の日本時間・2026年12月1〜24日を使用
// 共通プレゼントくじも、スロットと同じ12月1日から開始する。
const LOTTERY_START = EVENT_START;
const EVENT_END = '2026-12-24';
// No time-based cooldown. A completed request can be followed immediately by another spin.
const PRIZES = [
  { gift_type: 10, cost: 300,  title: 'ささやかなプレゼント' },
  { gift_type: 50, cost: 600,  title: 'まあまあなプレゼント' },
  { gift_type: 100, cost: 1200, title: '豪華なプレゼント' },
  { gift_type: 150, cost: 2500, title: '超豪華なプレゼント' },
];
// 「data.js」から生成した300ptプレゼント候補。ブラウザのdata.jsと同期すること。
const SMALL_GIFT_CATALOG = [
  {
    "id": "gift_small_001",
    "name": "ちょっと焦げたジンジャークッキー"
  },
  {
    "id": "gift_small_002",
    "name": "形の歪んだクリスマス型クッキー"
  },
  {
    "id": "gift_small_003",
    "name": "砂糖をまぶしすぎたラスク"
  },
  {
    "id": "gift_small_004",
    "name": "小さな焼き芋一個"
  },
  {
    "id": "gift_small_005",
    "name": "手作りのホットココアの素"
  },
  {
    "id": "gift_small_006",
    "name": "一粒だけの手作りトリュフ"
  },
  {
    "id": "gift_small_007",
    "name": "クリスマスカラーの琥珀糖三粒"
  },
  {
    "id": "gift_small_008",
    "name": "瓶詰めの自家製ジャム"
  },
  {
    "id": "gift_small_009",
    "name": "一枚だけの手焼きパンケーキ"
  },
  {
    "id": "gift_small_010",
    "name": "手作りの砂糖漬けレモン"
  },
  {
    "id": "gift_small_011",
    "name": "不格好な雪だるまマシュマロ"
  },
  {
    "id": "gift_small_012",
    "name": "三粒入りのキャラメル"
  },
  {
    "id": "gift_small_013",
    "name": "クリスマス柄の折り紙に包んだ飴玉"
  },
  {
    "id": "gift_small_014",
    "name": "手作りのシナモンシュガー"
  },
  {
    "id": "gift_small_015",
    "name": "一口サイズのフルーツケーキ"
  },
  {
    "id": "gift_small_016",
    "name": "手作りのチョコがけビスケット"
  },
  {
    "id": "gift_small_017",
    "name": "クリスマス色の寒天ゼリー"
  },
  {
    "id": "gift_small_018",
    "name": "一個だけの手作りスノーボール"
  },
  {
    "id": "gift_small_019",
    "name": "小瓶入りのミックススパイス"
  },
  {
    "id": "gift_small_020",
    "name": "手書きレシピ付きのポップコーン"
  },
  {
    "id": "gift_small_021",
    "name": "折り紙のクリスマスツリー"
  },
  {
    "id": "gift_small_022",
    "name": "手作りの紙製リース"
  },
  {
    "id": "gift_small_023",
    "name": "不揃いな星のガーランド"
  },
  {
    "id": "gift_small_024",
    "name": "手描きのクリスマスカード"
  },
  {
    "id": "gift_small_025",
    "name": "手作りのポストカード"
  },
  {
    "id": "gift_small_026",
    "name": "手作りのしおり"
  },
  {
    "id": "gift_small_027",
    "name": "クリスマス柄の手作り封筒"
  },
  {
    "id": "gift_small_028",
    "name": "一言だけ書かれた手紙"
  },
  {
    "id": "gift_small_029",
    "name": "謎の暗号が書かれたメモ"
  },
  {
    "id": "gift_small_030",
    "name": "手描きの星座カード"
  },
  {
    "id": "gift_small_031",
    "name": "手編みのぬいぐるみ"
  },
  {
    "id": "gift_small_032",
    "name": "手作りの飛び出すクリスマスカード"
  },
  {
    "id": "gift_small_033",
    "name": "クリスマス限定のしりとり帳"
  },
  {
    "id": "gift_small_034",
    "name": "手書きの冬の俳句集"
  },
  {
    "id": "gift_small_035",
    "name": "神狩荘のクリスマス新聞"
  },
  {
    "id": "gift_small_036",
    "name": "手作りの紙製メダル"
  },
  {
    "id": "gift_small_037",
    "name": "クリスマスの間違い探し"
  },
  {
    "id": "gift_small_038",
    "name": "手作りの福引券"
  },
  {
    "id": "gift_small_039",
    "name": "一日限定の住人表彰状"
  },
  {
    "id": "gift_small_040",
    "name": "誰かの落書き入りメモ帳"
  },
  {
    "id": "gift_small_041",
    "name": "毛糸で編んだ小さな星"
  },
  {
    "id": "gift_small_042",
    "name": "端切れ布のクリスマス靴下"
  },
  {
    "id": "gift_small_043",
    "name": "ボタンで作った雪だるま"
  },
  {
    "id": "gift_small_044",
    "name": "端切れのリボン飾り"
  },
  {
    "id": "gift_small_045",
    "name": "松ぼっくりのミニツリー"
  },
  {
    "id": "gift_small_046",
    "name": "木の枝のクリスマスオーナメント"
  },
  {
    "id": "gift_small_047",
    "name": "手作りのフェルト製トナカイ"
  },
  {
    "id": "gift_small_048",
    "name": "毛糸のポンポン雪玉"
  },
  {
    "id": "gift_small_049",
    "name": "手作りの布製コースター"
  },
  {
    "id": "gift_small_050",
    "name": "空き瓶のクリスマス飾り"
  },
  {
    "id": "gift_small_051",
    "name": "手描きの石ころオーナメント"
  },
  {
    "id": "gift_small_052",
    "name": "紙粘土の小さな雪だるま"
  },
  {
    "id": "gift_small_053",
    "name": "端材の木製クリスマスタグ"
  },
  {
    "id": "gift_small_054",
    "name": "手作りの毛糸タッセル"
  },
  {
    "id": "gift_small_055",
    "name": "古布で作った小さな人形"
  },
  {
    "id": "gift_small_056",
    "name": "手作りのフェルト製ブックカバー"
  },
  {
    "id": "gift_small_057",
    "name": "クリスマス柄の手縫い巾着"
  },
  {
    "id": "gift_small_058",
    "name": "手作りの紙製コースター"
  },
  {
    "id": "gift_small_059",
    "name": "糸で作った小さな星飾り"
  },
  {
    "id": "gift_small_060",
    "name": "手作りのミニほうき飾り"
  },
  {
    "id": "gift_small_061",
    "name": "片方だけの軍手"
  },
  {
    "id": "gift_small_062",
    "name": "手作りの靴磨き布"
  },
  {
    "id": "gift_small_063",
    "name": "小さなボタンの詰め合わせ"
  },
  {
    "id": "gift_small_064",
    "name": "手作りの布製眼鏡拭き"
  },
  {
    "id": "gift_small_065",
    "name": "紐で束ねた鉛筆三本"
  },
  {
    "id": "gift_small_066",
    "name": "手作りのケーブル留め"
  },
  {
    "id": "gift_small_067",
    "name": "端切れ布のハンカチ"
  },
  {
    "id": "gift_small_068",
    "name": "手作りのティッシュケース"
  },
  {
    "id": "gift_small_069",
    "name": "紙紐で作った荷札"
  },
  {
    "id": "gift_small_070",
    "name": "小さな安全ピンのセット"
  },
  {
    "id": "gift_small_071",
    "name": "手作りのブックバンド"
  },
  {
    "id": "gift_small_072",
    "name": "余り布の指ぬき"
  },
  {
    "id": "gift_small_073",
    "name": "手作りの小さな巾着袋"
  },
  {
    "id": "gift_small_074",
    "name": "紙製の靴サイズ記録カード"
  },
  {
    "id": "gift_small_075",
    "name": "手作りの洋服ブラシ用カバー"
  },
  {
    "id": "gift_small_076",
    "name": "クリスマス柄の手作り鍋敷き"
  },
  {
    "id": "gift_small_077",
    "name": "手作りの小さな雑巾"
  },
  {
    "id": "gift_small_078",
    "name": "余り革のコードホルダー"
  },
  {
    "id": "gift_small_079",
    "name": "手作りの靴紐飾り"
  },
  {
    "id": "gift_small_080",
    "name": "小さな糸巻きセット"
  },
  {
    "id": "gift_small_081",
    "name": "仮屋くんの名言（仮）湯のみ"
  },
  {
    "id": "gift_small_082",
    "name": "手作り糸電話"
  },
  {
    "id": "gift_small_083",
    "name": "手作りのポチ袋"
  },
  {
    "id": "gift_small_084",
    "name": "裏庭の土を少しだけ入れた小瓶"
  },
  {
    "id": "gift_small_085",
    "name": "中身のないクリスマス靴下"
  },
  {
    "id": "gift_small_086",
    "name": "誰かの足跡を写した紙"
  },
  {
    "id": "gift_small_087",
    "name": "一枚だけの古い切符"
  },
  {
    "id": "gift_small_088",
    "name": "13先輩のクリスマス限定指差し棒"
  },
  {
    "id": "gift_small_089",
    "name": "神狩荘・空気おすそ分け袋"
  },
  {
    "id": "gift_small_090",
    "name": "松ぼっくりツリー"
  },
  {
    "id": "gift_small_091",
    "name": "木片のクリスマスオーナメント"
  },
  {
    "id": "gift_small_092",
    "name": "手縫いクリスマス靴下"
  },
  {
    "id": "gift_small_093",
    "name": "神狩荘のミニ看板"
  },
  {
    "id": "gift_small_094",
    "name": "手作りペン立て"
  },
  {
    "id": "gift_small_095",
    "name": "鍵置きトレイ"
  },
  {
    "id": "gift_small_096",
    "name": "手作り貯金箱"
  },
  {
    "id": "gift_small_097",
    "name": "卓上ごみ箱"
  },
  {
    "id": "gift_small_098",
    "name": "手編み手袋"
  },
  {
    "id": "gift_small_099",
    "name": "手編み靴下"
  },
  {
    "id": "gift_small_100",
    "name": "特製・手編みマフラー"
  }
];

const MEDIUM_GIFT_CATALOG = [
  {
    "id": "gift_medium_001",
    "name": "赤と緑のチェック柄マフラー"
  },
  {
    "id": "gift_medium_002",
    "name": "カシミヤ風の手袋"
  },
  {
    "id": "gift_medium_003",
    "name": "雪の結晶模様のニット帽"
  },
  {
    "id": "gift_medium_004",
    "name": "トナカイの刺繍入りルームウェア"
  },
  {
    "id": "gift_medium_005",
    "name": "クリスマスカラーのネクタイ"
  },
  {
    "id": "gift_medium_006",
    "name": "革製のキーホルダー"
  },
  {
    "id": "gift_medium_007",
    "name": "ウール素材のルームシューズ"
  },
  {
    "id": "gift_medium_008",
    "name": "クリスマス限定デザインの腕時計"
  },
  {
    "id": "gift_medium_009",
    "name": "赤いベルベットのポーチ"
  },
  {
    "id": "gift_medium_010",
    "name": "焼き菓子のアソートボックス"
  },
  {
    "id": "gift_medium_011",
    "name": "クリスマス限定のチョコレート詰め合わせ"
  },
  {
    "id": "gift_medium_012",
    "name": "紅茶とビスケットのギフトセット"
  },
  {
    "id": "gift_medium_013",
    "name": "ホットワイン用スパイスセット"
  },
  {
    "id": "gift_medium_014",
    "name": "小さなシュトーレンとジャムのセット"
  },
  {
    "id": "gift_medium_015",
    "name": "雪だるま型のマカロン詰め合わせ"
  },
  {
    "id": "gift_medium_016",
    "name": "高級ココアとマシュマロのセット"
  },
  {
    "id": "gift_medium_017",
    "name": "クリスマス限定ブレンドのコーヒー豆"
  },
  {
    "id": "gift_medium_018",
    "name": "はちみつとハーブティーのセット"
  },
  {
    "id": "gift_medium_019",
    "name": "ジンジャーブレッドハウスの組み立てキット"
  },
  {
    "id": "gift_medium_020",
    "name": "LEDライト付きのミニクリスマスハウス"
  },
  {
    "id": "gift_medium_021",
    "name": "木製のクリスマスオルゴール"
  },
  {
    "id": "gift_medium_022",
    "name": "少し大きめのスノードーム"
  },
  {
    "id": "gift_medium_023",
    "name": "アンティーク風のキャンドルスタンド"
  },
  {
    "id": "gift_medium_024",
    "name": "星型の間接照明"
  },
  {
    "id": "gift_medium_025",
    "name": "クリスマスリース"
  },
  {
    "id": "gift_medium_026",
    "name": "雪景色を描いた額入りアート"
  },
  {
    "id": "gift_medium_027",
    "name": "ガラス製のツリーオブジェ"
  },
  {
    "id": "gift_medium_028",
    "name": "小型のアドベントカレンダー"
  },
  {
    "id": "gift_medium_029",
    "name": "クリスマス柄のクッションカバーセット"
  },
  {
    "id": "gift_medium_030",
    "name": "ペアのクリスマスマグカップ"
  },
  {
    "id": "gift_medium_031",
    "name": "肌触りの良いブランケット"
  },
  {
    "id": "gift_medium_032",
    "name": "香りを選べるアロマキャンドルセット"
  },
  {
    "id": "gift_medium_033",
    "name": "木製のティートレイ"
  },
  {
    "id": "gift_medium_034",
    "name": "冬用の上質なタンブラー"
  },
  {
    "id": "gift_medium_035",
    "name": "クリスマス柄のテーブルランナー"
  },
  {
    "id": "gift_medium_036",
    "name": "刺繍入りのタオルセット"
  },
  {
    "id": "gift_medium_037",
    "name": "小さな卓上加湿器"
  },
  {
    "id": "gift_medium_038",
    "name": "陶器製のティーポット"
  },
  {
    "id": "gift_medium_039",
    "name": "ハンドケア用品のギフトセット"
  },
  {
    "id": "gift_medium_040",
    "name": "木製の引き出し式アドベントカレンダー"
  },
  {
    "id": "gift_medium_041",
    "name": "松ぼっくりと木の実のクリスマスリース"
  },
  {
    "id": "gift_medium_042",
    "name": "名前を刻印できる木製オーナメント"
  },
  {
    "id": "gift_medium_043",
    "name": "小さな暖炉を模したインテリアライト"
  },
  {
    "id": "gift_medium_044",
    "name": "雪の結晶をモチーフにしたガラス細工"
  },
  {
    "id": "gift_medium_045",
    "name": "クリスマス限定のテディベア"
  },
  {
    "id": "gift_medium_046",
    "name": "仕掛け絵本『クリスマスの夜』"
  },
  {
    "id": "gift_medium_047",
    "name": "ミニチュアのクリスマスマーケット"
  },
  {
    "id": "gift_medium_048",
    "name": "手紙と小さな贈り物が入ったクリスマスギフトボックス"
  },
  {
    "id": "gift_medium_049",
    "name": "金色の鍵のクリスマスオーナメント"
  },
  {
    "id": "gift_medium_050",
    "name": "真鍮のクリスマスランタン"
  },
  {
    "id": "gift_medium_051",
    "name": "木の実と深紅のリボンのクリスマスリース"
  },
  {
    "id": "gift_medium_052",
    "name": "クリスマス仕様の部屋番号プレート"
  },
  {
    "id": "gift_medium_053",
    "name": "差出人不明のクリスマスギフト"
  },
  {
    "id": "gift_medium_054",
    "name": "赤白のキャンディケイン"
  },
  {
    "id": "gift_medium_055",
    "name": "星型のシュガークッキー"
  },
  {
    "id": "gift_medium_056",
    "name": "ジンジャーブレッドマン"
  },
  {
    "id": "gift_medium_057",
    "name": "雪だるまのマシュマロ"
  },
  {
    "id": "gift_medium_058",
    "name": "チョコレートボックス"
  },
  {
    "id": "gift_medium_059",
    "name": "クリスマス柄のキャンディ缶"
  },
  {
    "id": "gift_medium_060",
    "name": "リボン付きのクッキー袋"
  },
  {
    "id": "gift_medium_061",
    "name": "小さなシュトーレン"
  },
  {
    "id": "gift_medium_062",
    "name": "ベリー味のロリポップ"
  },
  {
    "id": "gift_medium_063",
    "name": "サンタクロースのチョコレート"
  },
  {
    "id": "gift_medium_064",
    "name": "星型のミニオーナメント"
  },
  {
    "id": "gift_medium_065",
    "name": "赤いガラス玉のオーナメント"
  },
  {
    "id": "gift_medium_066",
    "name": "雪の結晶のチャーム"
  },
  {
    "id": "gift_medium_067",
    "name": "小さなサンタの置物"
  },
  {
    "id": "gift_medium_068",
    "name": "雪だるまの置物"
  },
  {
    "id": "gift_medium_069",
    "name": "木製のトナカイ飾り"
  },
  {
    "id": "gift_medium_070",
    "name": "ベル付きのミニリース"
  },
  {
    "id": "gift_medium_071",
    "name": "小さなクリスマス靴下"
  },
  {
    "id": "gift_medium_072",
    "name": "ツリー型の木製オブジェ"
  },
  {
    "id": "gift_medium_073",
    "name": "雪が舞うミニスノードーム"
  },
  {
    "id": "gift_medium_074",
    "name": "サンタ柄のポストカード"
  },
  {
    "id": "gift_medium_075",
    "name": "雪の結晶のシールセット"
  },
  {
    "id": "gift_medium_076",
    "name": "小さなツリー型のしおり"
  },
  {
    "id": "gift_medium_077",
    "name": "トナカイのキーホルダー"
  },
  {
    "id": "gift_medium_078",
    "name": "雪だるまのアクリルチャーム"
  },
  {
    "id": "gift_medium_079",
    "name": "ミニサイズのメモ帳"
  },
  {
    "id": "gift_medium_080",
    "name": "クリスマス柄のマッチ箱風ケース"
  },
  {
    "id": "gift_medium_081",
    "name": "星型のミニキーホルダー"
  },
  {
    "id": "gift_medium_082",
    "name": "雪柄のコースター"
  },
  {
    "id": "gift_medium_083",
    "name": "ミニサイズのハンドクリーム"
  },
  {
    "id": "gift_medium_084",
    "name": "クリスマス柄のハンカチ"
  },
  {
    "id": "gift_medium_085",
    "name": "ふわふわのルームソックス"
  },
  {
    "id": "gift_medium_086",
    "name": "小さな毛糸のミトン飾り"
  },
  {
    "id": "gift_medium_087",
    "name": "ホットチョコレートの素"
  },
  {
    "id": "gift_medium_088",
    "name": "シナモンの香りのサシェ"
  },
  {
    "id": "gift_medium_089",
    "name": "小さなキャンドル"
  },
  {
    "id": "gift_medium_090",
    "name": "雪柄のマグカップ"
  },
  {
    "id": "gift_medium_091",
    "name": "クリスマス柄のティーバッグセット"
  },
  {
    "id": "gift_medium_092",
    "name": "差出人のないクリスマスカード"
  },
  {
    "id": "gift_medium_093",
    "name": "古いクリスマス切手"
  },
  {
    "id": "gift_medium_094",
    "name": "小さな星形のガラス細工"
  },
  {
    "id": "gift_medium_095",
    "name": "雪の結晶を閉じ込めた瓶"
  },
  {
    "id": "gift_medium_096",
    "name": "サンタの落とし物らしい小さな鈴"
  },
  {
    "id": "gift_medium_097",
    "name": "木製のミニチュアプレゼント箱"
  },
  {
    "id": "gift_medium_098",
    "name": "クリスマスツリーの種袋"
  },
  {
    "id": "gift_medium_099",
    "name": "赤い実のついた小枝のブローチ"
  },
   {
    "id": "gift_medium_100",
    "name": "仮屋くん人形"
  },
  {
    "id": "gift_medium_101",
    "name": "新田くん人形"
  },
  {
    "id": "gift_medium_102",
    "name": "音桜くん人形"
  },
  {
    "id": "gift_medium_103",
    "name": "梧桐くん人形"
  },
  {
    "id": "gift_medium_104",
    "name": "椿くん人形"
  },
  {
    "id": "gift_medium_105",
    "name": "影澤くん人形"
  },
  {
    "id": "gift_medium_106",
    "name": "阪下くん人形"
  },
  {
    "id": "gift_medium_107",
    "name": "古藤くん人形"
  },
  {
    "id": "gift_medium_108",
    "name": "虎太郎くん人形"
  }
];

const LARGE_GIFT_CATALOG = [
  {
    "id": "gift_large_001",
    "name": "星屑のボンボンショコラ"
  },
  {
    "id": "gift_large_002",
    "name": "聖夜のブッシュ・ド・ノエル"
  },
  {
    "id": "gift_large_003",
    "name": "お菓子職人のクリスマスハウス"
  },
  {
    "id": "gift_large_004",
    "name": "王様のクリスマスフルーツケーキ"
  },
  {
    "id": "gift_large_005",
    "name": "聖夜限定の紅茶コレクション"
  },
  {
    "id": "gift_large_006",
    "name": "宝石箱のマカロン"
  },
  {
    "id": "gift_large_007",
    "name": "熟成シュトーレンの特選箱"
  },
  {
    "id": "gift_large_008",
    "name": "サンタの秘密のトリュフ缶"
  },
  {
    "id": "gift_large_009",
    "name": "冬の花蜜と蜂蜜の詰め合わせ"
  },
  {
    "id": "gift_large_010",
    "name": "オレンジピールのショコラ掛け"
  },
  {
    "id": "gift_large_011",
    "name": "英国式クリスマスプディング"
  },
  {
    "id": "gift_large_012",
    "name": "雪夜のホットチョコレートセット"
  },
  {
    "id": "gift_large_013",
    "name": "クリスマス限定のペパーミントキャンディ缶"
  },
  {
    "id": "gift_large_014",
    "name": "冬の夜食グルメボックス"
  },
  {
    "id": "gift_large_015",
    "name": "聖夜のプティフール詰め合わせ"
  },
  {
    "id": "gift_large_016",
    "name": "深紅のカシミヤマフラー"
  },
  {
    "id": "gift_large_017",
    "name": "上質な革手袋"
  },
  {
    "id": "gift_large_018",
    "name": "金細工の万年筆"
  },
  {
    "id": "gift_large_019",
    "name": "雪の結晶のシルバーペンダント"
  },
  {
    "id": "gift_large_020",
    "name": "深緑の革製カードケース"
  },
  {
    "id": "gift_large_021",
    "name": "上質なタータンチェックのストール"
  },
  {
    "id": "gift_large_022",
    "name": "アンティーク調の腕時計"
  },
  {
    "id": "gift_large_023",
    "name": "冬限定の香水"
  },
  {
    "id": "gift_large_024",
    "name": "星の箔押し入り革装ノート"
  },
  {
    "id": "gift_large_025",
    "name": "金糸刺繍のカシミヤ手袋"
  },
  {
    "id": "gift_large_026",
    "name": "雪を呼ぶ銀のベル"
  },
  {
    "id": "gift_large_027",
    "name": "明日の日付が書かれたクリスマスカード"
  },
  {
    "id": "gift_large_028",
    "name": "帰り道を指す懐中コンパス"
  },
  {
    "id": "gift_large_029",
    "name": "雪の降り続けるガラス玉"
  },
  {
    "id": "gift_large_030",
    "name": "どこにも合わないクリスマスの鍵"
  },
  {
    "id": "gift_large_031",
    "name": "消しても灯る聖夜のキャンドル"
  },
  {
    "id": "gift_large_032",
    "name": "午前零時で止まる懐中時計"
  },
  {
    "id": "gift_large_033",
    "name": "お菓子が増えるクリスマス靴下"
  },
  {
    "id": "gift_large_034",
    "name": "雪明かりを映す手鏡"
  },
  {
    "id": "gift_large_035",
    "name": "冬の息を閉じ込めた小瓶"
  },
  {
    "id": "gift_large_036",
    "name": "ひとりでに鳴るクリスマスオルゴール"
  },
  {
    "id": "gift_large_037",
    "name": "返事の届くクリスマスレター"
  },
  {
    "id": "gift_large_038",
    "name": "体温で雪が降るブローチ"
  },
  {
    "id": "gift_large_039",
    "name": "足跡の増えるクリスマス絵葉書"
  },
  {
    "id": "gift_large_040",
    "name": "呼び鈴の音がする雪の結晶"
  },
  {
    "id": "gift_large_041",
    "name": "限定制作のクリスタルスノーフレーク"
  },
  {
    "id": "gift_large_042",
    "name": "聖夜のインクセット"
  },
  {
    "id": "gift_large_043",
    "name": "冬の森のガラス標本"
  },
  {
    "id": "gift_large_044",
    "name": "星印のシーリングスタンプセット"
  },
  {
    "id": "gift_large_045",
    "name": "雪の結晶の銀製ブックマーク"
  },
  {
    "id": "gift_large_046",
    "name": "職人手作りの小鳥のオーナメント"
  },
  {
    "id": "gift_large_047",
    "name": "冬の香水コレクション"
  },
  {
    "id": "gift_large_048",
    "name": "星と月の記念コイン"
  },
  {
    "id": "gift_large_049",
    "name": "一点もののガラス細工の雪だるま"
  },
  {
    "id": "gift_large_050",
    "name": "あなた宛ての特別なクリスマスギフト"
  },
  {
    "id": "gift_large_051",
    "name": "職人仕立てのオーダーメイド革靴"
  },
  {
    "id": "gift_large_052",
    "name": "高級レザーチェルシーブーツ"
  },
  {
    "id": "gift_large_053",
    "name": "イタリア製スエードローファー"
  },
  {
    "id": "gift_large_054",
    "name": "限定モデルのレザースニーカー"
  },
  {
    "id": "gift_large_055",
    "name": "パティーヌ仕上げの革靴"
  },
  {
    "id": "gift_large_056",
    "name": "カシミヤ混の高級ソックスセット"
  },
  {
    "id": "gift_large_057",
    "name": "イタリアンレザーの高級ベルト"
  },
  {
    "id": "gift_large_058",
    "name": "リバーシブルのラグジュアリーベルト"
  },
  {
    "id": "gift_large_059",
    "name": "シルバーバックルの特注ベルト"
  },
  {
    "id": "gift_large_060",
    "name": "クロコダイルレザーのベルト"
  },
  {
    "id": "gift_large_061",
    "name": "高級レザーのカードケース"
  },
  {
    "id": "gift_large_062",
    "name": "職人仕立てのキーケース"
  },
  {
    "id": "gift_large_063",
    "name": "スイス製の機械式腕時計"
  },
  {
    "id": "gift_large_064",
    "name": "シルバーのカフリンクス"
  },
  {
    "id": "gift_large_065",
    "name": "プラチナ仕上げのタイバー"
  },
  {
    "id": "gift_large_066",
    "name": "彫金入りのシグネットリング"
  },
  {
    "id": "gift_large_067",
    "name": "天然石をあしらったシルバーブレスレット"
  },
  {
    "id": "gift_large_068",
    "name": "高級レザーの腕時計ベルトセット"
  },
  {
    "id": "gift_large_069",
    "name": "シルクの高級ネクタイ"
  },
  {
    "id": "gift_large_070",
    "name": "カシミヤの上質なネックウォーマー"
  },
  {
    "id": "gift_large_071",
    "name": "シルクのポケットチーフセット"
  },
  {
    "id": "gift_large_072",
    "name": "ウールフェルトの高級ハット"
  },
  {
    "id": "gift_large_073",
    "name": "レザー仕立てのキャスケット"
  },
  {
    "id": "gift_large_074",
    "name": "天然素材の高級カフス付きシャツ小物セット"
  },
  {
    "id": "gift_large_075",
    "name": "プラチナのチェーンネックレス"
  },
  {
    "id": "gift_large_076",
    "name": "オニキスのペンダント"
  },
  {
    "id": "gift_large_077",
    "name": "職人手作りのシルバーイヤーカフ"
  },
  {
    "id": "gift_large_078",
    "name": "高級レザーのサスペンダー"
  },
  {
    "id": "gift_large_079",
    "name": "オーダーメイドの香り付きレザーブレスレット"
  },
  {
    "id": "gift_large_080",
    "name": "宝石をあしらったラペルピン"
  }
];

const NAMED_GIFT_CATALOG = [
  {
    "id": "gift_named_001",
    "name": "聖夜の王冠ケーキ"
  },
  {
    "id": "gift_named_002",
    "name": "七日間熟成のクリスマスパネットーネ"
  },
  {
    "id": "gift_named_003",
    "name": "雪の結晶の琥珀糖コレクション"
  },
  {
    "id": "gift_named_004",
    "name": "聖夜の宝石ゼリー"
  },
  {
    "id": "gift_named_005",
    "name": "幻の白いカカオのチョコレート"
  },
  {
    "id": "gift_named_006",
    "name": "クリスマス限定のマロングラッセ"
  },
  {
    "id": "gift_named_007",
    "name": "星降る夜の砂糖菓子セット"
  },
  {
    "id": "gift_named_008",
    "name": "特選クリスマスチーズボックス"
  },
  {
    "id": "gift_named_009",
    "name": "冬至のスパイスシュガーセット"
  },
  {
    "id": "gift_named_010",
    "name": "聖夜のミニタルトコレクション"
  },
  {
    "id": "gift_named_011",
    "name": "銀世界の和三盆干菓子"
  },
  {
    "id": "gift_named_012",
    "name": "クリスマス限定のフルーツコンフィ"
  },
  {
    "id": "gift_named_013",
    "name": "世界のクリスマス菓子詰め合わせ"
  },
  {
    "id": "gift_named_014",
    "name": "聖夜のキャラメルアソート"
  },
  {
    "id": "gift_named_015",
    "name": "ひと晩だけのクリスマスデザート券"
  },
  {
    "id": "gift_named_016",
    "name": "星座を刻んだ純銀のカフリンクス"
  },
  {
    "id": "gift_named_017",
    "name": "雪の結晶を封じた天然石のペンダント"
  },
  {
    "id": "gift_named_018",
    "name": "職人手作りのクリスマス懐中鏡"
  },
  {
    "id": "gift_named_019",
    "name": "星空の箔押しを施した革財布"
  },
  {
    "id": "gift_named_020",
    "name": "クリスマス限定のシルバータイピン"
  },
  {
    "id": "gift_named_021",
    "name": "手彫りの木製万年筆ケース"
  },
  {
    "id": "gift_named_022",
    "name": "誕生月の星を刻んだ銀のチャーム"
  },
  {
    "id": "gift_named_023",
    "name": "職人仕立てのシルクポケットチーフ"
  },
  {
    "id": "gift_named_024",
    "name": "世界に一つのクリスマス印章"
  },
  {
    "id": "gift_named_025",
    "name": "星屑を閉じ込めたガラスペンダント"
  },
  {
    "id": "gift_named_026",
    "name": "世界の銘菓・聖夜の特選アソート"
  },
  {
    "id": "gift_named_027",
    "name": "金箔仕立てのクリスマスショコラボックス"
  },
  {
    "id": "gift_named_028",
    "name": "オーダーメイドの香水"
  },
  {
    "id": "gift_named_029",
    "name": "クリスタルカットのワイングラス一客"
  },
  {
    "id": "gift_named_030",
    "name": "名入れの高級レザー小物"
  },
  {
    "id": "gift_named_031",
    "name": "クリスマス限定の宝石糖細工"
  },
  {
    "id": "gift_named_032",
    "name": "老舗パティスリーの聖夜の焼き菓子缶"
  },
  {
    "id": "gift_named_033",
    "name": "一点物の銀細工オーナメント"
  },
  {
    "id": "gift_named_034",
    "name": "特別仕立てのクリスマスティーセット"
  },
  {
    "id": "gift_named_035",
    "name": "神狩荘の聖夜限定・秘密の贈答箱"
  },
  {
    "id": "gift_named_036",
    "name": "ベルベットのテーラードベスト"
  },
  {
    "id": "gift_named_037",
    "name": "クラシカルなロングジレ"
  },
  {
    "id": "gift_named_038",
    "name": "刺繍入りのドレスシャツ"
  },
  {
    "id": "gift_named_039",
    "name": "上質なサスペンダー付きスラックス"
  },
  {
    "id": "gift_named_040",
    "name": "ウール素材のプリーツパンツ"
  },
  {
    "id": "gift_named_041",
    "name": "クリスマス限定のボウタイブラウス"
  },
  {
    "id": "gift_named_042",
    "name": "刺繍入りのロングカフスシャツ"
  },
  {
    "id": "gift_named_043",
    "name": "上質なトレンチケープ"
  },
  {
    "id": "gift_named_044",
    "name": "クラシカルなオールインワン"
  },
  {
    "id": "gift_named_045",
    "name": "高級シルクのロングガウン"
  },
  {
    "id": "gift_named_046",
    "name": "フォーマルなショールカラーのタキシード"
  },
  {
    "id": "gift_named_047",
    "name": "上質なウールのジョッパーズパンツ"
  },
  {
    "id": "gift_named_048",
    "name": "クリスマスカラーのひざ掛け"
  },
  {
    "id": "gift_named_049",
    "name": "上質なレッグウォーマー"
  },
  {
    "id": "gift_named_050",
    "name": "シルク混のロングスリップ"
  },
  {
    "id": "gift_named_051",
    "name": "一点物の刺繍入り燕尾服"
  },
  {
    "id": "gift_named_052",
    "name": "聖夜の琥珀糖ツリー"
  },
  {
    "id": "gift_named_053",
    "name": "聖夜のヴィンテージワイン"
  },
  {
    "id": "gift_named_054",
    "name": "雪待ちのブランデー"
  },
  {
    "id": "gift_named_055",
    "name": "クリスマス限定のシャンパン"
  },
  {
    "id": "gift_named_056",
    "name": "神狩荘の夜更けのウイスキー"
  },
  {
    "id": "gift_named_057",
    "name": "特選黒毛和牛のサーロイン"
  },
  {
    "id": "gift_named_058",
    "name": "熟成肉のローストビーフセット"
  },
  {
    "id": "gift_named_059",
    "name": "骨付き仔羊のローストセット"
  },
  {
    "id": "gift_named_060",
    "name": "幻の燻製肉詰め合わせ"
  },
  {
    "id": "gift_named_061",
    "name": "特選キャビアの聖夜缶"
  },
  {
    "id": "gift_named_062",
    "name": "冬の味覚・蟹尽くしセット"
  },
  {
    "id": "gift_named_063",
    "name": "白トリュフの贅沢調味料セット"
  },
  {
    "id": "gift_named_064",
    "name": "老舗の鴨鍋セット"
  },
  {
    "id": "gift_named_065",
    "name": "聖夜のフルーツチーズ熟成箱"
  },
  {
    "id": "gift_named_066",
    "name": "冬限定の高級おでん種詰め合わせ"
  },
  {
    "id": "gift_named_067",
    "name": "神狩荘の聖夜のごちそう缶"
  },
  {
    "id": "gift_named_068",
    "name": "仮屋くんのこけし"
  },
  {
    "id": "gift_named_069",
    "name": "13先輩の手形色紙"
  },
  {
    "id": "gift_named_070",
    "name": "仮屋くんのクリスマス靴下人形"
  },
  {
    "id": "gift_named_071",
    "name": "正統派サンタクロース衣装"
  },
  {
    "id": "gift_named_072",
    "name": "黒金のダークサンタ衣装"
  },
  {
    "id": "gift_named_073",
    "name": "クリスマスエルフの衣装"
  },
  {
    "id": "gift_named_074",
    "name": "トナカイのなりきりセット"
  },
  {
    "id": "gift_named_075",
    "name": "雪の王子の衣装"
  },
  {
    "id": "gift_named_076",
    "name": "くるみ割り人形の軍服"
  },
  {
    "id": "gift_named_077",
    "name": "聖夜の天使の衣装"
  },
  {
    "id": "gift_named_078",
    "name": "クリスマス紳士の正装"
  },
  {
    "id": "gift_named_079",
    "name": "雪だるまのなりきり衣装"
  },
  {
    "id": "gift_named_080",
    "name": "星降る夜の魔法使い衣装"
  },
  {
    "id": "gift_named_081",
    "name": "新田くんのクリスマス靴下人形"
  },
  {
    "id": "gift_named_082",
    "name": "音桜くんのクリスマス靴下人形"
  },
  {
    "id": "gift_named_083",
    "name": "梧桐くんのクリスマス靴下人形"
  },
  {
    "id": "gift_named_084",
    "name": "怪しいビッグテディベア"
  },
  {
    "id": "gift_named_085",
    "name": "継ぎ接ぎのビッグテディベア"
  },
  {
    "id": "gift_named_086",
    "name": "ビッグテディベア"
  },
  {
    "id": "gift_named_087",
    "name": "椿くんのクリスマス靴下人形"
  },
  {
    "id": "gift_named_088",
    "name": "影澤くんのクリスマス靴下人形"
  },
  {
    "id": "gift_named_089",
    "name": "阪下くんのクリスマス靴下人形"
  },
  {
    "id": "gift_named_090",
    "name": "古籐くんのクリスマス靴下人形"
  },
  {
    "id": "gift_named_091",
    "name": "虎太郎くんのクリスマス靴下人形"
  }
];

// ================================================================
// スロット抽選設定
// ================================================================
// 絵柄は5種類。3つのリールにそれぞれ使用するので5^3 = 125通り。
// すべての組み合わせを作成したうえで、「通常/小当たり/当たり/大当たり」
// のランクを先に確率抽選し、そのランクに属する絵柄から均等に選ぶ。
// ※ 全125通りを等確率にすると、当たりの出現率が意図どおりにならない。
const SLOT_SYMBOLS = ['🍬', '❄️', '🔔', '🎁', '⭐'];

// ランク別の出現率。weightの合計は100なので、そのまま百分率になる。
// 「通常70% / 小当たり20% / 当たり8% / 大当たり2%」
// 1回あたりの平均獲得ポイントは 2×0.70+10×0.20+30×0.08+100×0.02=7.8pt。
const SLOT_RATES = [
  { points: 2,   label: '通常',     weight: 70 },
  { points: 10,  label: '小当たり', weight: 20 },
  { points: 30,  label: '当たり',   weight: 8 },
  { points: 100, label: '大当たり', weight: 2 },
];

// 全125パターンを生成し、それぞれの獲得ポイントと判定を設定する。
// ⭐⭐⭐ は100pt、🎁🎁🎁 は30pt。
// 🍬🍬🍬・❄️❄️❄️・🔔🔔🔔 は10pt。
// ⭐がちょうど2個、または🎁がちょうど2個の組み合わせも10pt。
// それ以外（🍬🍬⭐などを含む）は2pt。
const SLOT_OUTCOMES = [];
for (const a of SLOT_SYMBOLS) {
  for (const b of SLOT_SYMBOLS) {
    for (const c of SLOT_SYMBOLS) {
      const symbols = [a, b, c];
      let points = 2;
      let label = '通常';

      if (a === '⭐' && b === '⭐' && c === '⭐') {
        points = 100;
        label = '大当たり';
      } else if (a === '🎁' && b === '🎁' && c === '🎁') {
        points = 30;
        label = '当たり';
      } else {
        const stars = symbols.filter(s => s === '⭐').length;
        const gifts = symbols.filter(s => s === '🎁').length;
        if ((a === b && b === c) || stars === 2 || gifts === 2) {
          points = 10;
          label = '小当たり';
        }
      }
      SLOT_OUTCOMES.push({ points, label, symbols });
    }
  }
}

// 重み付きで「ポイントランク」を引き、該当する絵柄から1つ選ぶ。
// randomIndex()は暗号学的乱数を使用し、偏りを減らしている。
function spinOutcome() {
  const totalWeight = SLOT_RATES.reduce((sum, item) => sum + item.weight, 0);
  const roll = randomIndex(totalWeight);
  let cumulative = 0;
  let selectedRate = SLOT_RATES[0];

  for (const rate of SLOT_RATES) {
    cumulative += rate.weight;
    if (roll < cumulative) {
      selectedRate = rate;
      break;
    }
  }

  const candidates = SLOT_OUTCOMES.filter(
    item => item.points === selectedRate.points
  );
  return candidates[randomIndex(candidates.length)];
}

// ツリー完成後のポイントのみを数える。消費しない。日付＋必要累計の両条件。
const SNOW_STAGE_RULES = [
  {min:0,date:'2026-12-01'}, {min:30000,date:'2026-12-04'},
  {min:70000,date:'2026-12-07'}, {min:130000,date:'2026-12-10'},
  {min:200000,date:'2026-12-13'}, {min:280000,date:'2026-12-16'},
  {min:370000,date:'2026-12-19'}, {min:480000,date:'2026-12-22'},
  {min:0,date:'2026-12-24',delivery:true}
];
function snowStage(points) {
  const growth=Number(points||0);
  const extra=Math.max(0,growth-480000);
  const date=todayJST(); // 本番と同じ実日付。テスト用プレビューは画面内で別途指定。
  let level=0;
  if(date>='2026-12-24')level=8;
  else for(let i=1;i<=7;i++){
    if(date>=SNOW_STAGE_RULES[i].date&&extra>=SNOW_STAGE_RULES[i].min)level=i;
    else break;
  }
  return {unlocked:growth>=480000||date>='2026-12-24',points:extra,level,rules:SNOW_STAGE_RULES};
}
function postDate() { return TEST_MODE ? '2026-12-18' : todayJST(); }
function letterSendAllowed() {const d=postDate();return d>='2026-12-01'&&d<='2026-12-23';}
function mailVisible(preview) {return todayJST()>='2026-12-24'||(TEST_MODE&&preview);}

function json(data, status = 200, requestOrigin = '') {
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
  if (requestOrigin === ORIGIN) {
    headers['Access-Control-Allow-Origin'] = ORIGIN;
    headers['Vary'] = 'Origin';
  }
  return new Response(JSON.stringify(data), { status, headers });
}
function error(message, status, origin) { return json({ success: false, error: message }, status, origin); }
function todayJST() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}
function dateAllowed(start, end = EVENT_END) { if (TEST_MODE) return true; const t = todayJST(); return t >= start && t <= end; }
function randomIndex(length) {
  // Uniform sampling without modulo bias.
  const max = Math.floor(0x100000000 / length) * length;
  const r = new Uint32Array(1);
  do { crypto.getRandomValues(r); } while (r[0] >= max);
  return r[0] % length;
}
function tokenString() {
  const bytes = new Uint8Array(32); crypto.getRandomValues(bytes);
  return Array.from(bytes, x => x.toString(16).padStart(2, '0')).join('');
}
async function hashToken(token) {
  const bytes = new TextEncoder().encode(token);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash), n => n.toString(16).padStart(2, '0')).join('');
}
async function bodyJSON(request) {
  if (Number(request.headers.get('content-length') || 0) > 12000) throw new Error('入力が大きすぎます');
  const body = await request.text();
  if (body.length > 12000) throw new Error('入力が大きすぎます');
  try { return JSON.parse(body || '{}'); } catch { throw new Error('JSON形式が正しくありません'); }
}
async function playerFor(request, env) {
  const authorization = request.headers.get('authorization') || '';
  const match = /^Bearer ([a-f0-9]{64})$/.exec(authorization);
  if (!match) return null;
  const hash = await hashToken(match[1]);
  return env.DB.prepare('SELECT id, character_name, points, total_earned, created_at FROM players WHERE access_token_hash = ?')
    .bind(hash).first();
}
function resultChanges(result) { return Number(result?.meta?.changes || 0); }

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    if (request.method === 'OPTIONS') {
      if (origin !== ORIGIN) return new Response(null, { status: 403 });
      return new Response(null, { status: 204, headers: {
        'Access-Control-Allow-Origin': ORIGIN,
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Max-Age': '86400', 'Vary': 'Origin',
      }});
    }
    if (!env.DB) return error('D1のバインディング DB が見つかりません', 500, origin);
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, '') || '/';
    try {
      if (request.method === 'GET' && (path === '/' || path === '/api/health')) {
        const tree = await env.DB.prepare('SELECT growth_points FROM tree_state WHERE id = 1').first();
        return json({ success: true, service: 'kagariso-christmas-api', test_mode: TEST_MODE, database: 'connected', tree }, 200, origin);
      }
      if (request.method === 'GET' && path === '/api/state') {
        const [tree, ranking, stock] = await env.DB.batch([
          env.DB.prepare('SELECT growth_points, updated_at FROM tree_state WHERE id = 1'),
          env.DB.prepare('SELECT character_name, total_earned FROM players ORDER BY total_earned DESC, created_at ASC LIMIT 100'),
          env.DB.prepare("SELECT gift_type, COUNT(*) AS count FROM presents WHERE status = 'available' GROUP BY gift_type ORDER BY gift_type"),
        ]);
        const totalStock = stock.results.reduce((n, s) => n + Number(s.count), 0);
        return json({ success: true, date_jst: TEST_MODE ? '2026-12-18' : todayJST(), test_mode: TEST_MODE, event_start: EVENT_START, lottery_start: LOTTERY_START, event_end: EVENT_END,
          tree: tree.results[0] || { growth_points: 0 }, snowglobe: snowStage(tree.results[0]?.growth_points), ranking: ranking.results, stock: stock.results, total_stock: totalStock }, 200, origin);
      }
      // 追加企画：宛先候補。本人は除外、同名の区別にはIDの先頭だけを付す。
      if (request.method === 'GET' && path === '/api/postoffice/recipients') {
        const p=await playerFor(request,env);
        if(!p)return error('参加者の確認が必要です',401,origin);
        const list=await env.DB.prepare('SELECT id, character_name FROM players WHERE id <> ? ORDER BY character_name,created_at LIMIT 300').bind(p.id).all();
        return json({success:true, recipients:list.results},200,origin);
      }
      // 自分の投函履歴／配達済み受信箱。宛先は公開しない。
      if (request.method === 'GET' && path === '/api/postoffice') {
        const p=await playerFor(request,env);
        if(!p)return error('参加者の確認が必要です',401,origin);
        const preview=TEST_MODE&&url.searchParams.get('preview')==='1';
        const [sent,received]=await env.DB.batch([
          env.DB.prepare('SELECT l.id,l.created_at,l.random_delivery,l.anonymous,r.character_name AS recipient_name FROM christmas_letters l LEFT JOIN players r ON r.id=l.recipient_id WHERE l.sender_id=? ORDER BY l.created_at DESC LIMIT 100').bind(p.id),
          env.DB.prepare('SELECT l.id,l.body,l.created_at,l.anonymous,l.random_delivery,s.character_name AS sender_name FROM christmas_letters l LEFT JOIN players s ON s.id=l.sender_id WHERE l.recipient_id=? ORDER BY l.created_at DESC LIMIT 100').bind(p.id)
        ]);
        return json({success:true, sent:sent.results, received:mailVisible(preview)?received.results:[], delivered:mailVisible(preview), preview, date_jst:postDate()},200,origin);
      }
      if (request.method === 'POST' && path === '/api/postoffice/send') {
        if(!letterSendAllowed())return error('手紙の投函は12月1日〜23日です',403,origin);
        const p=await playerFor(request,env);
        if(!p)return error('参加者の確認が必要です',401,origin);
        const d=await bodyJSON(request);
        const body=String(d.body||'').trim();
        if(!body||[...body].length>500||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(body))return error('手紙は1〜500文字で入力してください',400,origin);
        const isRandom=d.recipient_id==='random';
        let recipient;
        if(isRandom)recipient=await env.DB.prepare('SELECT id FROM players WHERE id<>? ORDER BY RANDOM() LIMIT 1').bind(p.id).first();
        else if(typeof d.recipient_id==='string')recipient=await env.DB.prepare('SELECT id FROM players WHERE id=? AND id<>?').bind(d.recipient_id,p.id).first();
        if(!recipient)return error('宛先が見つかりません。自分以外の登録者を選んでください',400,origin);
        // 回数の上限もINSERT時に判定し、同時投函による超過を防止する。
        const result=await env.DB.prepare(`INSERT INTO christmas_letters(id,sender_id,recipient_id,body,anonymous,random_delivery)
          SELECT ?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM christmas_letters WHERE sender_id=?)<20`)
          .bind(crypto.randomUUID(),p.id,recipient.id,body,d.anonymous===true?1:0,isRandom?1:0,p.id).run();
        if(resultChanges(result)!==1)return error('手紙は1人20通までです',409,origin);
        return json({success:true, message:'手紙を預かりました。12月24日に配達します。'},201,origin);
      }
      // 12/24記念スノードーム: 1人1個。テストWorkerのみ日付前でも受取テスト可能。
      if (path === '/api/snowglobe/commemorative' && request.method === 'GET') {
        const p=await playerFor(request,env);
        if(!p)return error('参加者の確認が必要です',401,origin);
        const row=await env.DB.prepare('SELECT id,created_at FROM christmas_commemoratives WHERE player_id=?').bind(p.id).first();
        return json({success:true,claimed:Boolean(row),claim:row||null,available:TEST_MODE||todayJST()>='2026-12-24'},200,origin);
      }
      if (path === '/api/snowglobe/commemorative' && request.method === 'POST') {
        if(!TEST_MODE && todayJST()<'2026-12-24')return error('記念スノードームは12月24日に受け取れます',403,origin);
        const p=await playerFor(request,env);
        if(!p)return error('参加者の確認が必要です',401,origin);
        await env.DB.prepare('INSERT OR IGNORE INTO christmas_commemoratives (id,player_id,title) VALUES (?,?,?)')
          .bind(crypto.randomUUID(),p.id,`${p.character_name}の記念スノードーム`).run();
        const row=await env.DB.prepare('SELECT id,title,created_at FROM christmas_commemoratives WHERE player_id=?').bind(p.id).first();
        return json({success:true,claimed:true,item:row},200,origin);
      }
      if (request.method === 'POST' && path === '/api/register') {
        const data = await bodyJSON(request);
        const name = String(data.character_name || '').trim();
        if (!name || [...name].length > 30 || /[\u0000-\u001f\u007f]/.test(name)) return error('名前は1〜30文字で入力してください', 400, origin);
        const id = crypto.randomUUID(), token = tokenString(), tokenHash = await hashToken(token);
        await env.DB.prepare('INSERT INTO players (id, character_name, access_token_hash) VALUES (?, ?, ?)').bind(id, name, tokenHash).run();
        return json({ success: true, player_id: id, character_name: name, token,
          notice: 'トークンを紛失するとこのキャラクターに戻れません。別ブラウザでの再登録を完全には防止できません。' }, 201, origin);
      }
      if (request.method === 'GET' && path === '/api/me') {
        const p = await playerFor(request, env);
        if (!p) return error('参加者情報を確認できません。初回登録してください', 401, origin);
        const today = todayJST();
        const [draw, presents, selfGift, selfPurchase] = await env.DB.batch([
          env.DB.prepare('SELECT COUNT(*) AS count FROM lottery_history WHERE player_id = ? AND draw_date = ?').bind(p.id, today),
          env.DB.prepare('SELECT COUNT(*) AS count FROM presents WHERE creator_id = ?').bind(p.id),
          env.DB.prepare('SELECT COUNT(*) AS count FROM self_gifts WHERE player_id = ? AND claim_date = ?').bind(p.id, today),
          env.DB.prepare('SELECT COUNT(*) AS count FROM self_purchases WHERE player_id = ? AND purchase_date = ?').bind(p.id,today),
        ]);
        return json({ success: true, player: p, draw_count_today: Number(draw.results[0]?.count || 0), draws_remaining: Math.max(0, 3 - Number(draw.results[0]?.count || 0)), generated_count: Number(presents.results[0]?.count || 0), self_gift_used_today: Number(selfGift.results[0]?.count || 0) > 0, self_purchase_used_today: Number(selfPurchase.results[0]?.count || 0) > 0 }, 200, origin);
      }
      if (request.method === 'GET' && path === '/api/history') {
        const p = await playerFor(request, env);
        if (!p) return error('参加者の確認が必要です', 401, origin);
        const [draws, gifts, selfGifts, purchases, commemoratives] = await env.DB.batch([
          env.DB.prepare('SELECT h.id, h.draw_date, h.drawn_at, p.gift_type, p.title, p.item_title, p.message, maker.character_name AS creator_name FROM lottery_history h JOIN presents p ON h.present_id = p.id JOIN players maker ON maker.id = p.creator_id WHERE h.player_id = ? ORDER BY h.drawn_at DESC LIMIT 100').bind(p.id),
          env.DB.prepare('SELECT gift_type, title, item_title, message, status, created_at FROM presents WHERE creator_id = ? ORDER BY created_at DESC LIMIT 100').bind(p.id),
          env.DB.prepare('SELECT gift_type, title, claim_date, created_at FROM self_gifts WHERE player_id = ? ORDER BY created_at DESC LIMIT 100').bind(p.id),
          env.DB.prepare('SELECT gift_type, gift_id, title, purchase_date, created_at FROM self_purchases WHERE player_id = ? ORDER BY created_at DESC LIMIT 100').bind(p.id),
          env.DB.prepare('SELECT c.id,c.title,c.created_at,pl.character_name AS recipient_name FROM christmas_commemoratives c JOIN players pl ON pl.id=c.player_id WHERE c.player_id=? LIMIT 1').bind(p.id),
        ]);
        return json({ success: true, draws: draws.results, generated: gifts.results, self_gifts: selfGifts.results, self_purchases: purchases.results, commemoratives: commemoratives.results }, 200, origin);
      }
      if (request.method === 'POST' && path === '/api/slot') {
        if (!dateAllowed(EVENT_START)) return error('スロットは12月1日〜24日限定です', 403, origin);
        const p = await playerFor(request, env);
        if (!p) return error('参加者の確認が必要です', 401, origin);
        const choice = spinOutcome(), spinId = crypto.randomUUID(), transactionId = crypto.randomUUID();
        // Insert one result per request; the slot_award_after_insert trigger credits points
        // and advances the shared tree in the same database statement.
        await env.DB.prepare(`
          INSERT INTO slot_history (id, player_id, symbols, earned_points)
          VALUES (?, ?, ?, ?)
        `).bind(spinId, p.id, JSON.stringify(choice.symbols), choice.points).run();
        const fresh = await env.DB.prepare('SELECT points, total_earned FROM players WHERE id = ?').bind(p.id).first();
        return json({ success: true, symbols: choice.symbols, outcome: choice.label, earned_points: choice.points, player: fresh }, 200, origin);
      }
      if (request.method === 'POST' && path === '/api/exchange') {
        if (!dateAllowed(EVENT_START)) return error('プレゼント交換は12月1日〜24日限定です', 403, origin);
        const p = await playerFor(request, env);
        if (!p) return error('参加者の確認が必要です', 401, origin);
        const data = await bodyJSON(request);
        const cost = Number(data.cost);
        const selectedId = data.gift_id == null || data.gift_id === '' ? null : String(data.gift_id);
        const messageText = String(data.message ?? '').trim();
        if ([...messageText].length > 200 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(messageText)) {
          return error('メッセージは200文字以内で入力してください', 400, origin);
        }
        let gift, selectedItem=null, title, itemTitle=null, message=null;
        if (selectedId) {
          // 全ランクの指定交換は2500pt固定。ランクごとの通常価格では受け付けない。
          // D1も「指定交換＝メッセージあり」のルールで2500ptを原子的に引き落とす。
          if (cost !== 2500) return error('指定交換は一律2,500ptです', 400, origin);
          if (!messageText) return error('指定交換にはメッセージが必要です', 400, origin);
          const lists=[
            [10,SMALL_GIFT_CATALOG], [50,MEDIUM_GIFT_CATALOG],
            [100,LARGE_GIFT_CATALOG], [150,NAMED_GIFT_CATALOG],
          ];
          for (const [giftType,list] of lists) {
            const found=list.find(x=>x.id===selectedId);
            if (found) { selectedItem=found; gift=PRIZES.find(x=>x.gift_type===giftType); break; }
          }
          if (!selectedItem || !gift) return error('指定したプレゼントが存在しません', 400, origin);
          message=messageText;
          // 画像参照用に通常ランクは品名をタイトルに、超豪華は item_title に保存。
          title=gift.gift_type===150 ? `${p.character_name}からのプレゼント` : selectedItem.name;
          itemTitle=gift.gift_type===150 ? selectedItem.name : null;
        } else {
          // 従来のランダム交換。300/600/1200ptに変更なし。
          gift=PRIZES.find(x=>x.cost===cost && x.gift_type!==150);
          if (!gift) return error('通常の交換種類が不正です', 400, origin);
          if (messageText) return error('ランダム交換にはメッセージを指定できません', 400, origin);
          const list=gift.gift_type===10 ? SMALL_GIFT_CATALOG : gift.gift_type===50 ? MEDIUM_GIFT_CATALOG : LARGE_GIFT_CATALOG;
          title=list[randomIndex(list.length)].name;
        }
        const presentId=crypto.randomUUID();
        try {
          await env.DB.prepare('INSERT INTO presents (id, creator_id, gift_type, title, item_title, message) VALUES (?, ?, ?, ?, ?, ?)')
            .bind(presentId, p.id, gift.gift_type, title, itemTitle, message).run();
        } catch (e) {
          if (String(e).includes('INSUFFICIENT_POINTS')) return error('ポイントが足りません', 409, origin);
          throw e;
        }
        const balance=await env.DB.prepare('SELECT points, total_earned FROM players WHERE id = ?').bind(p.id).first();
        return json({ success:true, present:{id:presentId,gift_type:gift.gift_type,cost,title,item_title:itemTitle,message}, player:balance },200,origin);
      }
      if (request.method === 'POST' && path === '/api/self-gift') {
        if (!dateAllowed(EVENT_START)) return error('自分へのプレゼント交換は12月1日〜24日限定です', 403, origin);
        const p = await playerFor(request, env);
        if (!p) return error('参加者の確認が必要です', 401, origin);
        const today = todayJST();
        // 3つの価格帯を等確率で選択し、その価格帯の個別プレゼントを抽選。
        const giftType = [10,50,100][randomIndex(3)];
        const catalog = giftType === 10 ? SMALL_GIFT_CATALOG : giftType === 50 ? MEDIUM_GIFT_CATALOG : LARGE_GIFT_CATALOG;
        const selectedGift = catalog[randomIndex(catalog.length)];
        try {
          await env.DB.prepare('INSERT INTO self_gifts (id, player_id, gift_type, title, claim_date) VALUES (?, ?, ?, ?, ?)')
            .bind(crypto.randomUUID(), p.id, giftType, selectedGift.name, today).run();
        } catch (e) {
          const detail = String(e);
          if (detail.includes('SELF_GIFT_ALREADY_CLAIMED') || detail.includes('UNIQUE constraint failed')) return error('自分へのプレゼントは本日すでに交換済みです', 409, origin);
          if (detail.includes('INSUFFICIENT_POINTS')) return error('800pt以上必要です', 409, origin);
          throw e;
        }
        const balance = await env.DB.prepare('SELECT points, total_earned FROM players WHERE id = ?').bind(p.id).first();
        return json({ success: true, gift: { gift_type: giftType, title: selectedGift.name, cost: 800 }, player: balance, self_gift_used_today: true }, 200, origin);
      }
      // 5,000ptの指定購入：1人1日1回、共通くじの在庫には入らない。
      // DBのトリガーが残高確認・減算・当日重複防止を原子的に処理する。
      if (request.method === 'POST' && path === '/api/self-purchase') {
        if (!dateAllowed(EVENT_START)) return error('指定購入は12月1日〜24日限定です', 403, origin);
        const p = await playerFor(request, env);
        if (!p) return error('参加者の確認が必要です', 401, origin);
        const data = await bodyJSON(request);
        const giftId = String(data.gift_id || '');
        const all = [[10, SMALL_GIFT_CATALOG], [50, MEDIUM_GIFT_CATALOG], [100, LARGE_GIFT_CATALOG], [150, NAMED_GIFT_CATALOG]];
        const selected = all.flatMap(([type, catalog]) => catalog.map(item => ({...item, gift_type:type}))).find(x => x.id === giftId);
        if (!selected) return error('指定したプレゼントが見つかりません', 400, origin);
        const today = todayJST();
        try {
          await env.DB.prepare('INSERT INTO self_purchases(id, player_id, gift_type, gift_id, title, purchase_date) VALUES (?, ?, ?, ?, ?, ?)')
            .bind(crypto.randomUUID(), p.id, selected.gift_type, selected.id, selected.name, today).run();
        } catch (e) {
          const detail = String(e);
          if (detail.includes('SELF_PURCHASE_ALREADY_USED') || detail.includes('UNIQUE constraint failed')) return error('指定購入は本日すでに利用済みです', 409, origin);
          if (detail.includes('INSUFFICIENT_POINTS')) return error('指定購入には5,000pt必要です', 409, origin);
          throw e;
        }
        const balance = await env.DB.prepare('SELECT points, total_earned FROM players WHERE id = ?').bind(p.id).first();
        return json({success:true, gift:{id:selected.id,title:selected.name,gift_type:selected.gift_type,cost:5000}, player:balance,self_purchase_used_today:true},200,origin);
      }
      if (request.method === 'POST' && path === '/api/draw') {
        if (!dateAllowed(LOTTERY_START)) return error('くじは12月1日〜24日限定です', 403, origin);
        const p = await playerFor(request, env);
        if (!p) return error('参加者の確認が必要です', 401, origin);
        const date = todayJST(), drawId = crypto.randomUUID();
        // Atomic lottery claim: one INSERT performs max 3/day check; trigger marks prize claimed.
        // SQLite serializes this write, so concurrent draws cannot claim the same present.
        let picked;
        try {
          picked = await env.DB.prepare(`
            INSERT INTO lottery_history (id, player_id, present_id, draw_date)
            SELECT ?, ?, pr.id, ? FROM presents pr
            WHERE pr.status = 'available'
              AND (SELECT COUNT(*) FROM lottery_history WHERE player_id = ? AND draw_date = ?) < 3
            ORDER BY RANDOM() LIMIT 1
            RETURNING present_id
          `).bind(drawId, p.id, date, p.id, date).first();
        } catch (e) { throw e; }
        if (!picked) {
          const [counts, remaining] = await env.DB.batch([
            env.DB.prepare('SELECT COUNT(*) AS count FROM lottery_history WHERE player_id = ? AND draw_date = ?').bind(p.id, date),
            env.DB.prepare("SELECT COUNT(*) AS count FROM presents WHERE status = 'available'"),
          ]);
          if (Number(counts.results[0].count) >= 3) return error('本日のくじは3回終了しています', 409, origin);
          if (Number(remaining.results[0].count) === 0) return error('プレゼントはすべてなくなりました', 409, origin);
          return error('抽選を完了できませんでした。再試行してください', 409, origin);
        }
        const prize = await env.DB.prepare('SELECT pr.id, pr.gift_type, pr.title, pr.item_title, pr.message, creator.character_name AS creator_name FROM presents pr JOIN players creator ON creator.id = pr.creator_id WHERE pr.id = ?').bind(picked.present_id).first();
        const counter = await env.DB.prepare('SELECT COUNT(*) AS count FROM lottery_history WHERE player_id = ? AND draw_date = ?').bind(p.id, date).first();
        return json({ success: true, prize, draw_count_today: Number(counter.count), draws_remaining: Math.max(0, 3 - Number(counter.count)) }, 200, origin);
      }
      return error('指定されたAPIがありません', 404, origin);
    } catch (e) {
      // Avoid returning database internals to the browser.
      console.error('API error:', String(e));
      return error('サーバー処理に失敗しました。時間を置いて再試行してください', 500, origin);
    }
  },
};
