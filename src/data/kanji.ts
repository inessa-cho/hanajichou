export type KanjiWord = { word: string; reading: string; meaning: string };
export type KanjiExample = { japanese: string; reading: string; korean: string };
export type Kanji = {
  id: string;
  kanji: string;
  level: "N4" | "N3";
  koreanMeaning: string;
  onyomi: string[];
  kunyomi: string[];
  words: KanjiWord[];
  examples: KanjiExample[];
};

export const KANJI_DATA: Kanji[] = [
  {
    "id": "sei-shizuka",
    "kanji": "静",
    "level": "N3",
    "koreanMeaning": "고요할 정",
    "onyomi": [
      "セイ"
    ],
    "kunyomi": [
      "しず",
      "しずか"
    ],
    "words": [
      {
        "word": "静か",
        "reading": "しずか",
        "meaning": "조용함"
      },
      {
        "word": "冷静",
        "reading": "れいせい",
        "meaning": "냉정함"
      },
      {
        "word": "静止",
        "reading": "せいし",
        "meaning": "정지"
      }
    ],
    "examples": [
      {
        "japanese": "この町は夜になると静かです。",
        "reading": "この まちは よるに なると しずかです。",
        "korean": "이 마을은 밤이 되면 조용합니다."
      },
      {
        "japanese": "彼は冷静に状況を判断した。",
        "reading": "かれは れいせいに じょうきょうを はんだんした。",
        "korean": "그는 냉정하게 상황을 판단했다."
      }
    ]
  },
  {
    "id": "hana",
    "kanji": "花",
    "level": "N4",
    "koreanMeaning": "꽃 화",
    "onyomi": [
      "カ"
    ],
    "kunyomi": [
      "はな"
    ],
    "words": [
      {
        "word": "花",
        "reading": "はな",
        "meaning": "꽃"
      },
      {
        "word": "花見",
        "reading": "はなみ",
        "meaning": "꽃구경"
      },
      {
        "word": "生花",
        "reading": "いけばな",
        "meaning": "꽃꽂이"
      }
    ],
    "examples": [
      {
        "japanese": "春に桜の花が咲きます。",
        "reading": "はるに さくらの はなが さきます。",
        "korean": "봄에 벚꽃이 핍니다."
      },
      {
        "japanese": "友達と花見に行く予定です。",
        "reading": "ともだちと はなみに いく よていです。",
        "korean": "친구와 꽃구경 갈 예정입니다."
      }
    ]
  },
  {
    "id": "kaze",
    "kanji": "風",
    "level": "N4",
    "koreanMeaning": "바람 풍",
    "onyomi": [
      "フウ"
    ],
    "kunyomi": [
      "かぜ"
    ],
    "words": [
      {
        "word": "風",
        "reading": "かぜ",
        "meaning": "바람"
      },
      {
        "word": "台風",
        "reading": "たいふう",
        "meaning": "태풍"
      },
      {
        "word": "風景",
        "reading": "ふうけい",
        "meaning": "풍경"
      }
    ],
    "examples": [
      {
        "japanese": "今日は風が強いです。",
        "reading": "きょうは かぜが つよいです。",
        "korean": "오늘은 바람이 강합니다."
      },
      {
        "japanese": "この村の風景は絵のようだ。",
        "reading": "この むらの ふうけいは えの ようだ。",
        "korean": "이 마을의 풍경은 그림 같다."
      }
    ]
  },
  {
    "id": "tsuki",
    "kanji": "月",
    "level": "N4",
    "koreanMeaning": "달 월",
    "onyomi": [
      "ゲツ",
      "ガツ"
    ],
    "kunyomi": [
      "つき"
    ],
    "words": [
      {
        "word": "月",
        "reading": "つき",
        "meaning": "달"
      },
      {
        "word": "今月",
        "reading": "こんげつ",
        "meaning": "이번 달"
      },
      {
        "word": "月見",
        "reading": "つきみ",
        "meaning": "달구경"
      }
    ],
    "examples": [
      {
        "japanese": "夜空に月が美しく光っている。",
        "reading": "よぞらに つきが うつくしく ひかっている。",
        "korean": "밤하늘에 달이 아름답게 빛나고 있다."
      },
      {
        "japanese": "今月の予定を確認しましょう。",
        "reading": "こんげつの よていを かくにんしましょう。",
        "korean": "이번 달 일정을 확인합시다."
      }
    ]
  },
  {
    "id": "yama",
    "kanji": "山",
    "level": "N4",
    "koreanMeaning": "메 산",
    "onyomi": [
      "サン"
    ],
    "kunyomi": [
      "やま"
    ],
    "words": [
      {
        "word": "山",
        "reading": "やま",
        "meaning": "산"
      },
      {
        "word": "富士山",
        "reading": "ふじさん",
        "meaning": "후지산"
      },
      {
        "word": "登山",
        "reading": "とざん",
        "meaning": "등산"
      }
    ],
    "examples": [
      {
        "japanese": "日本には山がたくさんあります。",
        "reading": "にほんには やまが たくさん あります。",
        "korean": "일본에는 산이 많이 있습니다."
      },
      {
        "japanese": "週末に登山を楽しむ人が多い。",
        "reading": "しゅうまつに とざんを たのしむ ひとが おおい。",
        "korean": "주말에 등산을 즐기는 사람이 많다."
      }
    ]
  },
  {
    "id": "mizu",
    "kanji": "水",
    "level": "N4",
    "koreanMeaning": "물 수",
    "onyomi": [
      "スイ"
    ],
    "kunyomi": [
      "みず"
    ],
    "words": [
      {
        "word": "水",
        "reading": "みず",
        "meaning": "물"
      },
      {
        "word": "水曜日",
        "reading": "すいようび",
        "meaning": "수요일"
      },
      {
        "word": "海水",
        "reading": "かいすい",
        "meaning": "바닷물"
      }
    ],
    "examples": [
      {
        "japanese": "冷たい水を一杯ください。",
        "reading": "つめたい みずを いっぱい ください。",
        "korean": "차가운 물 한 잔 주세요."
      },
      {
        "japanese": "海水は塩分を含んでいる。",
        "reading": "かいすいは えんぶんを ふくんでいる。",
        "korean": "바닷물은 염분을 함유하고 있다."
      }
    ]
  },
  {
    "id": "hi",
    "kanji": "火",
    "level": "N4",
    "koreanMeaning": "불 화",
    "onyomi": [
      "カ"
    ],
    "kunyomi": [
      "ひ"
    ],
    "words": [
      {
        "word": "火",
        "reading": "ひ",
        "meaning": "불"
      },
      {
        "word": "火曜日",
        "reading": "かようび",
        "meaning": "화요일"
      },
      {
        "word": "花火",
        "reading": "はなび",
        "meaning": "불꽃놀이"
      }
    ],
    "examples": [
      {
        "japanese": "夏の夜、花火が空に広がった。",
        "reading": "なつの よる、はなびが そらに ひろがった。",
        "korean": "여름밤, 불꽃이 하늘에 퍼졌다."
      },
      {
        "japanese": "火の扱いには気をつけてください。",
        "reading": "ひの あつかいには きを つけて ください。",
        "korean": "불 다룰 때는 조심해 주세요."
      }
    ]
  },
  {
    "id": "ki",
    "kanji": "木",
    "level": "N4",
    "koreanMeaning": "나무 목",
    "onyomi": [
      "モク",
      "ボク"
    ],
    "kunyomi": [
      "き"
    ],
    "words": [
      {
        "word": "木",
        "reading": "き",
        "meaning": "나무"
      },
      {
        "word": "木曜日",
        "reading": "もくようび",
        "meaning": "목요일"
      },
      {
        "word": "並木",
        "reading": "なみき",
        "meaning": "가로수"
      }
    ],
    "examples": [
      {
        "japanese": "庭に大きな木があります。",
        "reading": "にわに おおきな きが あります。",
        "korean": "정원에 큰 나무가 있습니다."
      },
      {
        "japanese": "秋の並木道はとても美しい。",
        "reading": "あきの なみきみちは とても うつくしい。",
        "korean": "가을 가로수길은 매우 아름답다."
      }
    ]
  },
  {
    "id": "kokoro",
    "kanji": "心",
    "level": "N3",
    "koreanMeaning": "마음 심",
    "onyomi": [
      "シン"
    ],
    "kunyomi": [
      "こころ"
    ],
    "words": [
      {
        "word": "心",
        "reading": "こころ",
        "meaning": "마음"
      },
      {
        "word": "安心",
        "reading": "あんしん",
        "meaning": "안심"
      },
      {
        "word": "中心",
        "reading": "ちゅうしん",
        "meaning": "중심"
      }
    ],
    "examples": [
      {
        "japanese": "彼の優しい心に感動した。",
        "reading": "かれの やさしい こころに かんどうした。",
        "korean": "그의 다정한 마음에 감동했다."
      },
      {
        "japanese": "無事に着いたと聞いて安心した。",
        "reading": "ぶじに ついたと きいて あんしんした。",
        "korean": "무사히 도착했다고 듣고 안심했다."
      }
    ]
  },
  {
    "id": "yume",
    "kanji": "夢",
    "level": "N3",
    "koreanMeaning": "꿈 몽",
    "onyomi": [
      "ム"
    ],
    "kunyomi": [
      "ゆめ"
    ],
    "words": [
      {
        "word": "夢",
        "reading": "ゆめ",
        "meaning": "꿈"
      },
      {
        "word": "初夢",
        "reading": "はつゆめ",
        "meaning": "새해 첫 꿈"
      },
      {
        "word": "悪夢",
        "reading": "あくむ",
        "meaning": "악몽"
      }
    ],
    "examples": [
      {
        "japanese": "子供の頃の夢を今も覚えている。",
        "reading": "こどもの ころの ゆめを いまも おぼえている。",
        "korean": "어릴 적 꿈을 지금도 기억하고 있다."
      },
      {
        "japanese": "夢を叶えるために毎日努力する。",
        "reading": "ゆめを かなえる ために まいにち どりょくする。",
        "korean": "꿈을 이루기 위해 매일 노력한다."
      }
    ]
  },
  {
    "id": "hikari",
    "kanji": "光",
    "level": "N3",
    "koreanMeaning": "빛 광",
    "onyomi": [
      "コウ"
    ],
    "kunyomi": [
      "ひかり",
      "ひか"
    ],
    "words": [
      {
        "word": "光",
        "reading": "ひかり",
        "meaning": "빛"
      },
      {
        "word": "日光",
        "reading": "にっこう",
        "meaning": "햇빛"
      },
      {
        "word": "観光",
        "reading": "かんこう",
        "meaning": "관광"
      }
    ],
    "examples": [
      {
        "japanese": "朝の光が部屋に差し込む。",
        "reading": "あさの ひかりが へやに さしこむ。",
        "korean": "아침 빛이 방으로 비쳐 든다."
      },
      {
        "japanese": "京都は観光地として有名だ。",
        "reading": "きょうとは かんこうちとして ゆうめいだ。",
        "korean": "교토는 관광지로 유명하다."
      }
    ]
  },
  {
    "id": "kotoba",
    "kanji": "言",
    "level": "N3",
    "koreanMeaning": "말씀 언",
    "onyomi": [
      "ゲン",
      "ゴン"
    ],
    "kunyomi": [
      "い",
      "こと"
    ],
    "words": [
      {
        "word": "言葉",
        "reading": "ことば",
        "meaning": "말, 언어"
      },
      {
        "word": "言う",
        "reading": "いう",
        "meaning": "말하다"
      },
      {
        "word": "方言",
        "reading": "ほうげん",
        "meaning": "방언"
      }
    ],
    "examples": [
      {
        "japanese": "優しい言葉に救われた。",
        "reading": "やさしい ことばに すくわれた。",
        "korean": "따뜻한 말에 위로받았다."
      },
      {
        "japanese": "彼は関西の方言を話す。",
        "reading": "かれは かんさいの ほうげんを はなす。",
        "korean": "그는 간사이 방언을 쓴다."
      }
    ]
  },
  {
    "id": "michi",
    "kanji": "道",
    "level": "N4",
    "koreanMeaning": "길 도",
    "onyomi": [
      "ドウ"
    ],
    "kunyomi": [
      "みち"
    ],
    "words": [
      {
        "word": "道",
        "reading": "みち",
        "meaning": "길"
      },
      {
        "word": "道路",
        "reading": "どうろ",
        "meaning": "도로"
      },
      {
        "word": "書道",
        "reading": "しょどう",
        "meaning": "서예"
      }
    ],
    "examples": [
      {
        "japanese": "この道をまっすぐ行ってください。",
        "reading": "この みちを まっすぐ いって ください。",
        "korean": "이 길을 곧장 가 주세요."
      },
      {
        "japanese": "祖母は書道を習っている。",
        "reading": "そぼは しょどうを ならっている。",
        "korean": "할머니는 서예를 배우고 있다."
      }
    ]
  },
  {
    "id": "ai",
    "kanji": "愛",
    "level": "N3",
    "koreanMeaning": "사랑 애",
    "onyomi": [
      "アイ"
    ],
    "kunyomi": [
      "あい"
    ],
    "words": [
      {
        "word": "愛",
        "reading": "あい",
        "meaning": "사랑"
      },
      {
        "word": "愛情",
        "reading": "あいじょう",
        "meaning": "애정"
      },
      {
        "word": "恋愛",
        "reading": "れんあい",
        "meaning": "연애"
      }
    ],
    "examples": [
      {
        "japanese": "家族への愛はいつも変わらない。",
        "reading": "かぞくへの あいは いつも かわらない。",
        "korean": "가족을 향한 사랑은 언제나 변하지 않는다."
      },
      {
        "japanese": "この映画は静かな恋愛を描いている。",
        "reading": "この えいがは しずかな れんあいを えがいている。",
        "korean": "이 영화는 조용한 연애를 그리고 있다."
      }
    ]
  },
  {
    "id": "sora",
    "kanji": "空",
    "level": "N4",
    "koreanMeaning": "빌 공",
    "onyomi": [
      "クウ"
    ],
    "kunyomi": [
      "そら",
      "から",
      "あ"
    ],
    "words": [
      {
        "word": "空",
        "reading": "そら",
        "meaning": "하늘"
      },
      {
        "word": "空港",
        "reading": "くうこう",
        "meaning": "공항"
      },
      {
        "word": "青空",
        "reading": "あおぞら",
        "meaning": "푸른 하늘"
      }
    ],
    "examples": [
      {
        "japanese": "青空を眺めて深呼吸した。",
        "reading": "あおぞらを ながめて しんこきゅうした。",
        "korean": "푸른 하늘을 바라보며 심호흡했다."
      },
      {
        "japanese": "空港まで電車で行きます。",
        "reading": "くうこうまで でんしゃで いきます。",
        "korean": "공항까지 전철로 갑니다."
      }
    ]
  },
  {
    "id": "umi",
    "kanji": "海",
    "level": "N4",
    "koreanMeaning": "바다 해",
    "onyomi": [
      "カイ"
    ],
    "kunyomi": [
      "うみ"
    ],
    "words": [
      {
        "word": "海",
        "reading": "うみ",
        "meaning": "바다"
      },
      {
        "word": "海外",
        "reading": "かいがい",
        "meaning": "해외"
      },
      {
        "word": "海岸",
        "reading": "かいがん",
        "meaning": "해안"
      }
    ],
    "examples": [
      {
        "japanese": "夏休みに海へ行きたい。",
        "reading": "なつやすみに うみへ いきたい。",
        "korean": "여름 방학에 바다에 가고 싶다."
      },
      {
        "japanese": "彼女は海外で働いている。",
        "reading": "かのじょは かいがいで はたらいている。",
        "korean": "그녀는 해외에서 일하고 있다."
      }
    ]
  },
  {
    "id": "ame",
    "kanji": "雨",
    "level": "N4",
    "koreanMeaning": "비 우",
    "onyomi": [
      "ウ"
    ],
    "kunyomi": [
      "あめ"
    ],
    "words": [
      {
        "word": "雨",
        "reading": "あめ",
        "meaning": "비"
      },
      {
        "word": "梅雨",
        "reading": "つゆ",
        "meaning": "장마"
      },
      {
        "word": "大雨",
        "reading": "おおあめ",
        "meaning": "폭우"
      }
    ],
    "examples": [
      {
        "japanese": "静かな雨の音が心地よい。",
        "reading": "しずかな あめの おとが ここちよい。",
        "korean": "조용한 빗소리가 기분 좋다."
      },
      {
        "japanese": "梅雨の季節は湿度が高い。",
        "reading": "つゆの きせつは しつどが たかい。",
        "korean": "장마철은 습도가 높다."
      }
    ]
  },
  {
    "id": "toki",
    "kanji": "時",
    "level": "N4",
    "koreanMeaning": "때 시",
    "onyomi": [
      "ジ"
    ],
    "kunyomi": [
      "とき"
    ],
    "words": [
      {
        "word": "時間",
        "reading": "じかん",
        "meaning": "시간"
      },
      {
        "word": "時計",
        "reading": "とけい",
        "meaning": "시계"
      },
      {
        "word": "同時",
        "reading": "どうじ",
        "meaning": "동시"
      }
    ],
    "examples": [
      {
        "japanese": "時間はあっという間に過ぎる。",
        "reading": "じかんは あっという まに すぎる。",
        "korean": "시간은 순식간에 지나간다."
      },
      {
        "japanese": "二人は同時に振り向いた。",
        "reading": "ふたりは どうじに ふりむいた。",
        "korean": "두 사람은 동시에 뒤돌아봤다."
      }
    ]
  },
  {
    "id": "omou",
    "kanji": "思",
    "level": "N3",
    "koreanMeaning": "생각 사",
    "onyomi": [
      "シ"
    ],
    "kunyomi": [
      "おも"
    ],
    "words": [
      {
        "word": "思う",
        "reading": "おもう",
        "meaning": "생각하다"
      },
      {
        "word": "思い出",
        "reading": "おもいで",
        "meaning": "추억"
      },
      {
        "word": "意思",
        "reading": "いし",
        "meaning": "의사"
      }
    ],
    "examples": [
      {
        "japanese": "彼のことをいつも思っている。",
        "reading": "かれの ことを いつも おもっている。",
        "korean": "그를 늘 생각하고 있다."
      },
      {
        "japanese": "この写真は大切な思い出です。",
        "reading": "この しゃしんは たいせつな おもいでです。",
        "korean": "이 사진은 소중한 추억입니다."
      }
    ]
  },
  {
    "id": "shiro",
    "kanji": "白",
    "level": "N4",
    "koreanMeaning": "흰 백",
    "onyomi": [
      "ハク"
    ],
    "kunyomi": [
      "しろ",
      "しろ・い"
    ],
    "words": [
      {
        "word": "白",
        "reading": "しろ",
        "meaning": "흰색"
      },
      {
        "word": "白い",
        "reading": "しろい",
        "meaning": "하얗다"
      },
      {
        "word": "告白",
        "reading": "こくはく",
        "meaning": "고백"
      }
    ],
    "examples": [
      {
        "japanese": "白い紙に静かに文字を書く。",
        "reading": "しろい かみに しずかに もじを かく。",
        "korean": "하얀 종이에 조용히 글자를 쓴다."
      },
      {
        "japanese": "彼はついに告白した。",
        "reading": "かれは ついに こくはくした。",
        "korean": "그는 마침내 고백했다."
      }
    ]
  },
  {
    "id": "n4-chikai-kin",
    "kanji": "近",
    "level": "N4",
    "koreanMeaning": "가까울 근",
    "onyomi": [
      "キン"
    ],
    "kunyomi": [
      "ちかい"
    ],
    "words": [
      {
        "word": "近い",
        "reading": "ちかい",
        "meaning": "가깝다"
      },
      {
        "word": "最近",
        "reading": "さいきん",
        "meaning": "최근"
      },
      {
        "word": "近所",
        "reading": "きんじょ",
        "meaning": "근처, 이웃 동네"
      }
    ],
    "examples": [
      {
        "japanese": "駅は家から近いです。",
        "reading": "えき は いえ から ちかい です。",
        "korean": "역은 집에서 가깝습니다."
      },
      {
        "japanese": "最近、運動を始めました。",
        "reading": "さいきん、うんどう を はじめました。",
        "korean": "최근에 운동을 시작했습니다."
      }
    ]
  },
  {
    "id": "n4-tooi-en",
    "kanji": "遠",
    "level": "N4",
    "koreanMeaning": "멀 원",
    "onyomi": [
      "エン"
    ],
    "kunyomi": [
      "とおい"
    ],
    "words": [
      {
        "word": "遠い",
        "reading": "とおい",
        "meaning": "멀다"
      },
      {
        "word": "遠足",
        "reading": "えんそく",
        "meaning": "소풍"
      },
      {
        "word": "遠慮",
        "reading": "えんりょ",
        "meaning": "사양, 배려"
      }
    ],
    "examples": [
      {
        "japanese": "学校はここから遠いです。",
        "reading": "がっこう は ここ から とおい です。",
        "korean": "학교는 여기서 멉니다."
      },
      {
        "japanese": "遠慮しないで、何でも聞いてください。",
        "reading": "えんりょ しないで、なんでも きいて ください。",
        "korean": "사양하지 말고 무엇이든 물어보세요."
      }
    ]
  },
  {
    "id": "n3-kimeru-ketsu",
    "kanji": "決",
    "level": "N3",
    "koreanMeaning": "결단할 결",
    "onyomi": [
      "ケツ"
    ],
    "kunyomi": [
      "きめる",
      "きまる"
    ],
    "words": [
      {
        "word": "決める",
        "reading": "きめる",
        "meaning": "정하다, 결정하다"
      },
      {
        "word": "決まる",
        "reading": "きまる",
        "meaning": "정해지다, 결정되다"
      },
      {
        "word": "決定",
        "reading": "けってい",
        "meaning": "결정"
      }
    ],
    "examples": [
      {
        "japanese": "昼ご飯はカレーに決めました。",
        "reading": "ひるごはん は カレー に きめました。",
        "korean": "점심은 카레로 정했습니다."
      },
      {
        "japanese": "会議で新しい計画が決まりました。",
        "reading": "かいぎ で あたらしい けいかく が きまりました。",
        "korean": "회의에서 새로운 계획이 결정되었습니다."
      }
    ]
  },
  {
    "id": "n3-ukeru-ju",
    "kanji": "受",
    "level": "N3",
    "koreanMeaning": "받을 수",
    "onyomi": [
      "ジュ"
    ],
    "kunyomi": [
      "うける",
      "うかる"
    ],
    "words": [
      {
        "word": "受ける",
        "reading": "うける",
        "meaning": "받다, 응시하다"
      },
      {
        "word": "受付",
        "reading": "うけつけ",
        "meaning": "접수, 접수처"
      },
      {
        "word": "受験",
        "reading": "じゅけん",
        "meaning": "수험, 시험 응시"
      }
    ],
    "examples": [
      {
        "japanese": "受付で名前を書いてください。",
        "reading": "うけつけ で なまえ を かいて ください。",
        "korean": "접수처에서 이름을 써 주세요."
      },
      {
        "japanese": "来月、日本語の試験を受ける予定です。",
        "reading": "らいげつ、にほんご の しけん を うける よてい です。",
        "korean": "다음 달에 일본어 시험을 볼 예정입니다."
      }
    ]
  },
  {
    "id": "n3-kawaru-hen",
    "kanji": "変",
    "level": "N3",
    "koreanMeaning": "변할 변",
    "onyomi": [
      "ヘン"
    ],
    "kunyomi": [
      "かわる",
      "かえる"
    ],
    "words": [
      {
        "word": "変わる",
        "reading": "かわる",
        "meaning": "변하다, 바뀌다"
      },
      {
        "word": "変える",
        "reading": "かえる",
        "meaning": "바꾸다"
      },
      {
        "word": "大変",
        "reading": "たいへん",
        "meaning": "힘듦, 큰일"
      }
    ],
    "examples": [
      {
        "japanese": "天気が急に変わりました。",
        "reading": "てんき が きゅう に かわりました。",
        "korean": "날씨가 갑자기 변했습니다."
      },
      {
        "japanese": "生活習慣を変えるのは簡単ではありません。",
        "reading": "せいかつ しゅうかん を かえる の は かんたん では ありません。",
        "korean": "생활 습관을 바꾸는 것은 쉽지 않습니다."
      }
    ]
  },
  {
    "id": "n3-tsuzuku-zoku",
    "kanji": "続",
    "level": "N3",
    "koreanMeaning": "이을 속",
    "onyomi": [
      "ゾク"
    ],
    "kunyomi": [
      "つづく",
      "つづける"
    ],
    "words": [
      {
        "word": "続く",
        "reading": "つづく",
        "meaning": "계속되다"
      },
      {
        "word": "続ける",
        "reading": "つづける",
        "meaning": "계속하다"
      },
      {
        "word": "連続",
        "reading": "れんぞく",
        "meaning": "연속"
      }
    ],
    "examples": [
      {
        "japanese": "雨が三日間続きました。",
        "reading": "あめ が みっかかん つづきました。",
        "korean": "비가 사흘 동안 계속되었습니다."
      },
      {
        "japanese": "健康のために、毎日運動を続けています。",
        "reading": "けんこう の ため に、まいにち うんどう を つづけて います。",
        "korean": "건강을 위해 매일 운동을 계속하고 있습니다."
      }
    ]
  },
  {
    "id": "n3-kanarazu-hitsu",
    "kanji": "必",
    "level": "N3",
    "koreanMeaning": "반드시 필",
    "onyomi": [
      "ヒツ"
    ],
    "kunyomi": [
      "かならず"
    ],
    "words": [
      {
        "word": "必ず",
        "reading": "かならず",
        "meaning": "반드시"
      },
      {
        "word": "必要",
        "reading": "ひつよう",
        "meaning": "필요, 필요함"
      },
      {
        "word": "必死",
        "reading": "ひっし",
        "meaning": "필사적임"
      }
    ],
    "examples": [
      {
        "japanese": "出かける前に、必ず鍵をかけます。",
        "reading": "でかける まえ に、かならず かぎ を かけます。",
        "korean": "외출하기 전에 반드시 문을 잠급니다."
      },
      {
        "japanese": "この仕事には経験が必要です。",
        "reading": "この しごと に は けいけん が ひつよう です。",
        "korean": "이 일에는 경험이 필요합니다."
      }
    ]
  },
  {
    "id": "n3-erabu-sen",
    "kanji": "選",
    "level": "N3",
    "koreanMeaning": "가릴 선",
    "onyomi": [
      "セン"
    ],
    "kunyomi": [
      "えらぶ"
    ],
    "words": [
      {
        "word": "選ぶ",
        "reading": "えらぶ",
        "meaning": "고르다, 선택하다"
      },
      {
        "word": "選手",
        "reading": "せんしゅ",
        "meaning": "선수"
      },
      {
        "word": "選択",
        "reading": "せんたく",
        "meaning": "선택"
      }
    ],
    "examples": [
      {
        "japanese": "好きな色を一つ選んでください。",
        "reading": "すきな いろ を ひとつ えらんで ください。",
        "korean": "좋아하는 색을 하나 골라 주세요."
      },
      {
        "japanese": "彼は大会の選手に選ばれました。",
        "reading": "かれ は たいかい の せんしゅ に えらばれました。",
        "korean": "그는 대회 선수로 선발되었습니다."
      }
    ]
  },
  {
    "id": "n3-heru-kei",
    "kanji": "経",
    "level": "N3",
    "koreanMeaning": "지날 경",
    "onyomi": [
      "ケイ",
      "キョウ"
    ],
    "kunyomi": [
      "へる",
      "たつ"
    ],
    "words": [
      {
        "word": "経験",
        "reading": "けいけん",
        "meaning": "경험"
      },
      {
        "word": "経済",
        "reading": "けいざい",
        "meaning": "경제"
      },
      {
        "word": "経由",
        "reading": "けいゆ",
        "meaning": "경유"
      }
    ],
    "examples": [
      {
        "japanese": "日本で働いた経験があります。",
        "reading": "にほん で はたらいた けいけん が あります。",
        "korean": "일본에서 일한 경험이 있습니다."
      },
      {
        "japanese": "ソウルを経由して大阪へ行きます。",
        "reading": "ソウル を けいゆ して おおさか へ いきます。",
        "korean": "서울을 경유해서 오사카에 갑니다."
      }
    ]
  },
  {
    "id": "n3-kankei-kan",
    "kanji": "関",
    "level": "N3",
    "koreanMeaning": "관계할 관",
    "onyomi": [
      "カン"
    ],
    "kunyomi": [
      "かかわる",
      "せき"
    ],
    "words": [
      {
        "word": "関係",
        "reading": "かんけい",
        "meaning": "관계"
      },
      {
        "word": "関心",
        "reading": "かんしん",
        "meaning": "관심"
      },
      {
        "word": "関する",
        "reading": "かんする",
        "meaning": "관하다, 관련되다"
      }
    ],
    "examples": [
      {
        "japanese": "二人の関係はとても良いです。",
        "reading": "ふたり の かんけい は とても いい です。",
        "korean": "두 사람의 관계는 매우 좋습니다."
      },
      {
        "japanese": "環境問題に関心を持つ人が増えています。",
        "reading": "かんきょう もんだい に かんしん を もつ ひと が ふえて います。",
        "korean": "환경 문제에 관심을 가지는 사람이 늘고 있습니다."
      }
    ]
  },
  {
    "id": "tabi-ryo",
    "kanji": "旅",
    "level": "N4",
    "koreanMeaning": "나그네 려",
    "onyomi": [
      "リョ"
    ],
    "kunyomi": [
      "たび"
    ],
    "words": [
      {
        "word": "旅行",
        "reading": "りょこう",
        "meaning": "여행"
      },
      {
        "word": "旅館",
        "reading": "りょかん",
        "meaning": "여관"
      },
      {
        "word": "旅人",
        "reading": "たびびと",
        "meaning": "나그네, 여행자"
      }
    ],
    "examples": [
      {
        "japanese": "家族と京都へ旅行しました。",
        "reading": "かぞくと きょうとへ りょこうしました。",
        "korean": "가족과 교토로 여행을 갔습니다."
      },
      {
        "japanese": "旅館に着いたら、まず温泉に入りましょう。",
        "reading": "りょかんに ついたら、まず おんせんに はいりましょう。",
        "korean": "여관에 도착하면 우선 온천에 들어갑시다."
      }
    ]
  },
  {
    "id": "hakaru-ryo",
    "kanji": "料",
    "level": "N4",
    "koreanMeaning": "헤아릴 료",
    "onyomi": [
      "リョウ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "料理",
        "reading": "りょうり",
        "meaning": "요리"
      },
      {
        "word": "料金",
        "reading": "りょうきん",
        "meaning": "요금"
      },
      {
        "word": "無料",
        "reading": "むりょう",
        "meaning": "무료"
      }
    ],
    "examples": [
      {
        "japanese": "母は料理が上手です。",
        "reading": "ははは りょうりが じょうずです。",
        "korean": "어머니는 요리를 잘하십니다."
      },
      {
        "japanese": "このサービスは学生なら無料で利用できます。",
        "reading": "この サービスは がくせいなら むりょうで りようできます。",
        "korean": "이 서비스는 학생이라면 무료로 이용할 수 있습니다."
      }
    ]
  },
  {
    "id": "osameru-ri",
    "kanji": "理",
    "level": "N4",
    "koreanMeaning": "다스릴 리",
    "onyomi": [
      "リ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "理由",
        "reading": "りゆう",
        "meaning": "이유"
      },
      {
        "word": "理解",
        "reading": "りかい",
        "meaning": "이해"
      },
      {
        "word": "無理",
        "reading": "むり",
        "meaning": "무리"
      }
    ],
    "examples": [
      {
        "japanese": "遅れた理由を話してください。",
        "reading": "おくれた りゆうを はなしてください。",
        "korean": "늦은 이유를 말해 주세요."
      },
      {
        "japanese": "説明を聞いて、問題の原因を理解しました。",
        "reading": "せつめいを きいて、もんだいの げんいんを りかいしました。",
        "korean": "설명을 듣고 문제의 원인을 이해했습니다."
      }
    ]
  },
  {
    "id": "sumu-ju",
    "kanji": "住",
    "level": "N4",
    "koreanMeaning": "살 주",
    "onyomi": [
      "ジュウ"
    ],
    "kunyomi": [
      "すむ"
    ],
    "words": [
      {
        "word": "住所",
        "reading": "じゅうしょ",
        "meaning": "주소"
      },
      {
        "word": "住民",
        "reading": "じゅうみん",
        "meaning": "주민"
      },
      {
        "word": "住宅",
        "reading": "じゅうたく",
        "meaning": "주택"
      }
    ],
    "examples": [
      {
        "japanese": "ここに住所を書いてください。",
        "reading": "ここに じゅうしょを かいてください。",
        "korean": "여기에 주소를 써 주세요."
      },
      {
        "japanese": "この地域では住民の数が増えています。",
        "reading": "この ちいきでは じゅうみんの かずが ふえています。",
        "korean": "이 지역에서는 주민 수가 늘고 있습니다."
      }
    ]
  },
  {
    "id": "tsukau-shi",
    "kanji": "使",
    "level": "N4",
    "koreanMeaning": "부릴 사",
    "onyomi": [
      "シ"
    ],
    "kunyomi": [
      "つかう"
    ],
    "words": [
      {
        "word": "使う",
        "reading": "つかう",
        "meaning": "사용하다"
      },
      {
        "word": "使用",
        "reading": "しよう",
        "meaning": "사용"
      },
      {
        "word": "使い方",
        "reading": "つかいかた",
        "meaning": "사용법"
      }
    ],
    "examples": [
      {
        "japanese": "このペンを使ってもいいですか。",
        "reading": "この ペンを つかっても いいですか。",
        "korean": "이 펜을 사용해도 됩니까?"
      },
      {
        "japanese": "機械を使用する前に、説明書を読んでください。",
        "reading": "きかいを しようする まえに、せつめいしょを よんでください。",
        "korean": "기계를 사용하기 전에 설명서를 읽어 주세요."
      }
    ]
  },
  {
    "id": "shiraberu-cho",
    "kanji": "調",
    "level": "N3",
    "koreanMeaning": "고를 조",
    "onyomi": [
      "チョウ"
    ],
    "kunyomi": [
      "しらべる",
      "ととのう",
      "ととのえる"
    ],
    "words": [
      {
        "word": "調べる",
        "reading": "しらべる",
        "meaning": "조사하다, 알아보다"
      },
      {
        "word": "調子",
        "reading": "ちょうし",
        "meaning": "상태, 컨디션"
      },
      {
        "word": "強調",
        "reading": "きょうちょう",
        "meaning": "강조"
      }
    ],
    "examples": [
      {
        "japanese": "分からない言葉を辞書で調べました。",
        "reading": "わからない ことばを じしょで しらべました。",
        "korean": "모르는 말을 사전에서 찾아보았습니다."
      },
      {
        "japanese": "先生は毎日復習することの大切さを強調しました。",
        "reading": "せんせいは まいにち ふくしゅうする ことの たいせつさを きょうちょうしました。",
        "korean": "선생님은 매일 복습하는 것의 중요성을 강조했습니다."
      }
    ]
  },
  {
    "id": "fueru-zo",
    "kanji": "増",
    "level": "N3",
    "koreanMeaning": "더할 증",
    "onyomi": [
      "ゾウ"
    ],
    "kunyomi": [
      "ふえる",
      "ふやす",
      "ます"
    ],
    "words": [
      {
        "word": "増える",
        "reading": "ふえる",
        "meaning": "늘다"
      },
      {
        "word": "増加",
        "reading": "ぞうか",
        "meaning": "증가"
      },
      {
        "word": "急増",
        "reading": "きゅうぞう",
        "meaning": "급증"
      }
    ],
    "examples": [
      {
        "japanese": "最近、外国人の観光客が増えました。",
        "reading": "さいきん、がいこくじんの かんこうきゃくが ふえました。",
        "korean": "최근 외국인 관광객이 늘었습니다."
      },
      {
        "japanese": "利用者の急増により、サーバーに問題が起きました。",
        "reading": "りようしゃの きゅうぞうに より、サーバーに もんだいが おきました。",
        "korean": "이용자의 급증으로 서버에 문제가 발생했습니다."
      }
    ]
  },
  {
    "id": "heru-gen",
    "kanji": "減",
    "level": "N3",
    "koreanMeaning": "덜 감",
    "onyomi": [
      "ゲン"
    ],
    "kunyomi": [
      "へる",
      "へらす"
    ],
    "words": [
      {
        "word": "減る",
        "reading": "へる",
        "meaning": "줄다"
      },
      {
        "word": "減少",
        "reading": "げんしょう",
        "meaning": "감소"
      },
      {
        "word": "削減",
        "reading": "さくげん",
        "meaning": "삭감, 감축"
      }
    ],
    "examples": [
      {
        "japanese": "運動すると体重が減ります。",
        "reading": "うんどうすると たいじゅうが へります。",
        "korean": "운동하면 체중이 줄어듭니다."
      },
      {
        "japanese": "会社は無駄な費用を削減する方針です。",
        "reading": "かいしゃは むだな ひようを さくげんする ほうしんです。",
        "korean": "회사는 불필요한 비용을 절감할 방침입니다."
      }
    ]
  },
  {
    "id": "nokoru-zan",
    "kanji": "残",
    "level": "N3",
    "koreanMeaning": "남을 잔",
    "onyomi": [
      "ザン"
    ],
    "kunyomi": [
      "のこる",
      "のこす"
    ],
    "words": [
      {
        "word": "残る",
        "reading": "のこる",
        "meaning": "남다"
      },
      {
        "word": "残業",
        "reading": "ざんぎょう",
        "meaning": "야근, 초과 근무"
      },
      {
        "word": "残念",
        "reading": "ざんねん",
        "meaning": "유감, 아쉬움"
      }
    ],
    "examples": [
      {
        "japanese": "冷蔵庫にケーキが一つ残っています。",
        "reading": "れいぞうこに ケーキが ひとつ のこっています。",
        "korean": "냉장고에 케이크가 하나 남아 있습니다."
      },
      {
        "japanese": "仕事が終わらなかったので、二時間残業しました。",
        "reading": "しごとが おわらなかったので、にじかん ざんぎょうしました。",
        "korean": "일이 끝나지 않아서 두 시간 야근했습니다."
      }
    ]
  },
  {
    "id": "mitomeru-nin",
    "kanji": "認",
    "level": "N3",
    "koreanMeaning": "알 인",
    "onyomi": [
      "ニン"
    ],
    "kunyomi": [
      "みとめる"
    ],
    "words": [
      {
        "word": "認める",
        "reading": "みとめる",
        "meaning": "인정하다"
      },
      {
        "word": "確認",
        "reading": "かくにん",
        "meaning": "확인"
      },
      {
        "word": "承認",
        "reading": "しょうにん",
        "meaning": "승인"
      }
    ],
    "examples": [
      {
        "japanese": "名前と住所を確認してください。",
        "reading": "なまえと じゅうしょを かくにんしてください。",
        "korean": "이름과 주소를 확인해 주세요."
      },
      {
        "japanese": "計画を進めるには、部長の承認が必要です。",
        "reading": "けいかくを すすめるには、ぶちょうの しょうにんが ひつようです。",
        "korean": "계획을 추진하려면 부장의 승인이 필요합니다."
      }
    ]
  },
  {
    "id": "n4-un",
    "kanji": "運",
    "level": "N4",
    "koreanMeaning": "옮길 운",
    "onyomi": [
      "ウン"
    ],
    "kunyomi": [
      "はこぶ"
    ],
    "words": [
      {
        "word": "運ぶ",
        "reading": "はこぶ",
        "meaning": "나르다, 운반하다"
      },
      {
        "word": "運転",
        "reading": "うんてん",
        "meaning": "운전"
      },
      {
        "word": "運動",
        "reading": "うんどう",
        "meaning": "운동"
      }
    ],
    "examples": [
      {
        "japanese": "荷物を運びます。",
        "reading": "にもつを はこびます。",
        "korean": "짐을 나릅니다."
      },
      {
        "japanese": "健康のために毎朝運動しています。",
        "reading": "けんこうの ために まいあさ うんどうして います。",
        "korean": "건강을 위해 매일 아침 운동하고 있습니다."
      }
    ]
  },
  {
    "id": "n4-kai",
    "kanji": "開",
    "level": "N4",
    "koreanMeaning": "열 개",
    "onyomi": [
      "カイ"
    ],
    "kunyomi": [
      "ひらく",
      "ひらける",
      "あく",
      "あける"
    ],
    "words": [
      {
        "word": "開ける",
        "reading": "あける",
        "meaning": "열다"
      },
      {
        "word": "開く",
        "reading": "ひらく",
        "meaning": "열다, 개최하다"
      },
      {
        "word": "開会",
        "reading": "かいかい",
        "meaning": "개회"
      }
    ],
    "examples": [
      {
        "japanese": "窓を開けてください。",
        "reading": "まどを あけて ください。",
        "korean": "창문을 열어 주세요."
      },
      {
        "japanese": "来月、新しい店を開く予定です。",
        "reading": "らいげつ、あたらしい みせを ひらく よていです。",
        "korean": "다음 달에 새 가게를 열 예정입니다."
      }
    ]
  },
  {
    "id": "n4-hei",
    "kanji": "閉",
    "level": "N4",
    "koreanMeaning": "닫을 폐",
    "onyomi": [
      "ヘイ"
    ],
    "kunyomi": [
      "とじる",
      "とざす",
      "しまる",
      "しめる"
    ],
    "words": [
      {
        "word": "閉める",
        "reading": "しめる",
        "meaning": "닫다"
      },
      {
        "word": "閉まる",
        "reading": "しまる",
        "meaning": "닫히다"
      },
      {
        "word": "閉店",
        "reading": "へいてん",
        "meaning": "폐점, 가게를 닫음"
      }
    ],
    "examples": [
      {
        "japanese": "ドアを閉めました。",
        "reading": "ドアを しめました。",
        "korean": "문을 닫았습니다."
      },
      {
        "japanese": "この店は夜九時に閉店します。",
        "reading": "この みせは よる くじに へいてんします。",
        "korean": "이 가게는 밤 9시에 문을 닫습니다."
      }
    ]
  },
  {
    "id": "n4-shuu",
    "kanji": "集",
    "level": "N4",
    "koreanMeaning": "모을 집",
    "onyomi": [
      "シュウ"
    ],
    "kunyomi": [
      "あつまる",
      "あつめる",
      "つどう"
    ],
    "words": [
      {
        "word": "集まる",
        "reading": "あつまる",
        "meaning": "모이다"
      },
      {
        "word": "集める",
        "reading": "あつめる",
        "meaning": "모으다"
      },
      {
        "word": "集合",
        "reading": "しゅうごう",
        "meaning": "집합"
      }
    ],
    "examples": [
      {
        "japanese": "駅の前に集まりましょう。",
        "reading": "えきの まえに あつまりましょう。",
        "korean": "역 앞에 모입시다."
      },
      {
        "japanese": "趣味で外国の切手を集めています。",
        "reading": "しゅみで がいこくの きってを あつめて います。",
        "korean": "취미로 외국 우표를 모으고 있습니다."
      }
    ]
  },
  {
    "id": "n4-sen",
    "kanji": "洗",
    "level": "N4",
    "koreanMeaning": "씻을 세",
    "onyomi": [
      "セン"
    ],
    "kunyomi": [
      "あらう"
    ],
    "words": [
      {
        "word": "洗う",
        "reading": "あらう",
        "meaning": "씻다"
      },
      {
        "word": "洗濯",
        "reading": "せんたく",
        "meaning": "세탁, 빨래"
      },
      {
        "word": "洗面所",
        "reading": "せんめんじょ",
        "meaning": "세면실"
      }
    ],
    "examples": [
      {
        "japanese": "食事の前に手を洗います。",
        "reading": "しょくじの まえに てを あらいます。",
        "korean": "식사 전에 손을 씻습니다."
      },
      {
        "japanese": "雨が降りそうなので、先に洗濯をします。",
        "reading": "あめが ふりそうなので、さきに せんたくを します。",
        "korean": "비가 올 것 같아서 먼저 빨래를 합니다."
      }
    ]
  },
  {
    "id": "n3-shin",
    "kanji": "深",
    "level": "N3",
    "koreanMeaning": "깊을 심",
    "onyomi": [
      "シン"
    ],
    "kunyomi": [
      "ふかい",
      "ふかまる",
      "ふかめる"
    ],
    "words": [
      {
        "word": "深い",
        "reading": "ふかい",
        "meaning": "깊다"
      },
      {
        "word": "深夜",
        "reading": "しんや",
        "meaning": "심야, 한밤중"
      },
      {
        "word": "深刻",
        "reading": "しんこく",
        "meaning": "심각함"
      }
    ],
    "examples": [
      {
        "japanese": "この川はとても深いです。",
        "reading": "この かわは とても ふかいです。",
        "korean": "이 강은 매우 깊습니다."
      },
      {
        "japanese": "環境問題はますます深刻になっています。",
        "reading": "かんきょう もんだいは ますます しんこくに なって います。",
        "korean": "환경 문제는 점점 더 심각해지고 있습니다."
      }
    ]
  },
  {
    "id": "n3-chi",
    "kanji": "遅",
    "level": "N3",
    "koreanMeaning": "늦을 지",
    "onyomi": [
      "チ"
    ],
    "kunyomi": [
      "おそい",
      "おくれる",
      "おくらす"
    ],
    "words": [
      {
        "word": "遅い",
        "reading": "おそい",
        "meaning": "늦다, 느리다"
      },
      {
        "word": "遅れる",
        "reading": "おくれる",
        "meaning": "늦다, 지연되다"
      },
      {
        "word": "遅刻",
        "reading": "ちこく",
        "meaning": "지각"
      }
    ],
    "examples": [
      {
        "japanese": "今日は帰りが遅くなります。",
        "reading": "きょうは かえりが おそく なります。",
        "korean": "오늘은 귀가가 늦어집니다."
      },
      {
        "japanese": "電車が遅れたため、会議に遅刻しました。",
        "reading": "でんしゃが おくれた ため、かいぎに ちこくしました。",
        "korean": "전철이 지연되어 회의에 지각했습니다."
      }
    ]
  },
  {
    "id": "n3-shou",
    "kanji": "勝",
    "level": "N3",
    "koreanMeaning": "이길 승",
    "onyomi": [
      "ショウ"
    ],
    "kunyomi": [
      "かつ",
      "まさる"
    ],
    "words": [
      {
        "word": "勝つ",
        "reading": "かつ",
        "meaning": "이기다"
      },
      {
        "word": "勝利",
        "reading": "しょうり",
        "meaning": "승리"
      },
      {
        "word": "優勝",
        "reading": "ゆうしょう",
        "meaning": "우승"
      }
    ],
    "examples": [
      {
        "japanese": "次の試合は必ず勝ちたいです。",
        "reading": "つぎの しあいは かならず かちたいです。",
        "korean": "다음 시합은 반드시 이기고 싶습니다."
      },
      {
        "japanese": "選手たちは優勝を目指して練習を重ねました。",
        "reading": "せんしゅたちは ゆうしょうを めざして れんしゅうを かさねました。",
        "korean": "선수들은 우승을 목표로 연습을 거듭했습니다."
      }
    ]
  },
  {
    "id": "n3-fu",
    "kanji": "負",
    "level": "N3",
    "koreanMeaning": "질 부",
    "onyomi": [
      "フ"
    ],
    "kunyomi": [
      "まける",
      "まかす",
      "おう"
    ],
    "words": [
      {
        "word": "負ける",
        "reading": "まける",
        "meaning": "지다, 패배하다"
      },
      {
        "word": "勝負",
        "reading": "しょうぶ",
        "meaning": "승부"
      },
      {
        "word": "負担",
        "reading": "ふたん",
        "meaning": "부담"
      }
    ],
    "examples": [
      {
        "japanese": "昨日の試合で負けました。",
        "reading": "きのうの しあいで まけました。",
        "korean": "어제 시합에서 졌습니다."
      },
      {
        "japanese": "費用の負担を減らす方法を検討しています。",
        "reading": "ひようの ふたんを へらす ほうほうを けんとうして います。",
        "korean": "비용 부담을 줄이는 방법을 검토하고 있습니다."
      }
    ]
  },
  {
    "id": "n3-kyuu",
    "kanji": "求",
    "level": "N3",
    "koreanMeaning": "구할 구",
    "onyomi": [
      "キュウ"
    ],
    "kunyomi": [
      "もとめる"
    ],
    "words": [
      {
        "word": "求める",
        "reading": "もとめる",
        "meaning": "구하다, 요구하다"
      },
      {
        "word": "要求",
        "reading": "ようきゅう",
        "meaning": "요구"
      },
      {
        "word": "求人",
        "reading": "きゅうじん",
        "meaning": "구인"
      }
    ],
    "examples": [
      {
        "japanese": "駅の近くで仕事を求めています。",
        "reading": "えきの ちかくで しごとを もとめて います。",
        "korean": "역 근처에서 일자리를 구하고 있습니다."
      },
      {
        "japanese": "会社は利用者の要求に応える必要があります。",
        "reading": "かいしゃは りようしゃの ようきゅうに こたえる ひつようが あります。",
        "korean": "회사는 이용자의 요구에 부응할 필요가 있습니다."
      }
    ]
  },
  {
    "id": "n4-ki-rise",
    "kanji": "起",
    "level": "N4",
    "koreanMeaning": "일어날 기",
    "onyomi": [
      "キ"
    ],
    "kunyomi": [
      "おきる",
      "おこる",
      "おこす"
    ],
    "words": [
      {
        "word": "起きる",
        "reading": "おきる",
        "meaning": "일어나다"
      },
      {
        "word": "起こす",
        "reading": "おこす",
        "meaning": "일으키다, 깨우다"
      },
      {
        "word": "起床",
        "reading": "きしょう",
        "meaning": "기상"
      }
    ],
    "examples": [
      {
        "japanese": "毎朝六時に起きます。",
        "reading": "まいあさ ろくじに おきます。",
        "korean": "매일 아침 6시에 일어납니다."
      },
      {
        "japanese": "問題が起きたら、すぐ先生に知らせてください。",
        "reading": "もんだいが おきたら、すぐ せんせいに しらせて ください。",
        "korean": "문제가 생기면 바로 선생님께 알려 주세요."
      }
    ]
  },
  {
    "id": "n4-chaku-wear",
    "kanji": "着",
    "level": "N4",
    "koreanMeaning": "붙을 착",
    "onyomi": [
      "チャク"
    ],
    "kunyomi": [
      "きる",
      "つく",
      "つける"
    ],
    "words": [
      {
        "word": "着る",
        "reading": "きる",
        "meaning": "입다"
      },
      {
        "word": "到着",
        "reading": "とうちゃく",
        "meaning": "도착"
      },
      {
        "word": "着物",
        "reading": "きもの",
        "meaning": "기모노, 일본 전통 의상"
      }
    ],
    "examples": [
      {
        "japanese": "新しいコートを着ました。",
        "reading": "あたらしい コートを きました。",
        "korean": "새 코트를 입었습니다."
      },
      {
        "japanese": "電車は予定どおり駅に到着した。",
        "reading": "でんしゃは よていどおり えきに とうちゃくした。",
        "korean": "전철은 예정대로 역에 도착했다."
      }
    ]
  },
  {
    "id": "n4-do-work",
    "kanji": "働",
    "level": "N4",
    "koreanMeaning": "일할 동",
    "onyomi": [
      "ドウ"
    ],
    "kunyomi": [
      "はたらく"
    ],
    "words": [
      {
        "word": "働く",
        "reading": "はたらく",
        "meaning": "일하다"
      },
      {
        "word": "労働",
        "reading": "ろうどう",
        "meaning": "노동"
      },
      {
        "word": "共働き",
        "reading": "ともばたらき",
        "meaning": "맞벌이"
      }
    ],
    "examples": [
      {
        "japanese": "父は銀行で働いています。",
        "reading": "ちちは ぎんこうで はたらいて います。",
        "korean": "아버지는 은행에서 일하고 계십니다."
      },
      {
        "japanese": "働き方を変える会社が増えている。",
        "reading": "はたらきかたを かえる かいしゃが ふえて いる。",
        "korean": "일하는 방식을 바꾸는 회사가 늘고 있다."
      }
    ]
  },
  {
    "id": "n4-ken-build",
    "kanji": "建",
    "level": "N4",
    "koreanMeaning": "세울 건",
    "onyomi": [
      "ケン"
    ],
    "kunyomi": [
      "たてる",
      "たつ"
    ],
    "words": [
      {
        "word": "建てる",
        "reading": "たてる",
        "meaning": "세우다, 짓다"
      },
      {
        "word": "建物",
        "reading": "たてもの",
        "meaning": "건물"
      },
      {
        "word": "建設",
        "reading": "けんせつ",
        "meaning": "건설"
      }
    ],
    "examples": [
      {
        "japanese": "駅の前に新しいホテルを建てています。",
        "reading": "えきの まえに あたらしい ホテルを たてて います。",
        "korean": "역 앞에 새 호텔을 짓고 있습니다."
      },
      {
        "japanese": "この建物は百年前に建てられた。",
        "reading": "この たてものは ひゃくねんまえに たてられた。",
        "korean": "이 건물은 백 년 전에 지어졌다."
      }
    ]
  },
  {
    "id": "n4-oku-house",
    "kanji": "屋",
    "level": "N4",
    "koreanMeaning": "집 옥",
    "onyomi": [
      "オク"
    ],
    "kunyomi": [
      "や"
    ],
    "words": [
      {
        "word": "部屋",
        "reading": "へや",
        "meaning": "방"
      },
      {
        "word": "屋上",
        "reading": "おくじょう",
        "meaning": "옥상"
      },
      {
        "word": "本屋",
        "reading": "ほんや",
        "meaning": "서점"
      }
    ],
    "examples": [
      {
        "japanese": "私の部屋は二階です。",
        "reading": "わたしの へやは にかいです。",
        "korean": "제 방은 2층에 있습니다."
      },
      {
        "japanese": "雨なので、屋内で遊びましょう。",
        "reading": "あめなので、おくないで あそびましょう。",
        "korean": "비가 오므로 실내에서 놉시다."
      }
    ]
  },
  {
    "id": "n3-todoke-deliver",
    "kanji": "届",
    "level": "N3",
    "koreanMeaning": "이를 계",
    "onyomi": [],
    "kunyomi": [
      "とどく",
      "とどける"
    ],
    "words": [
      {
        "word": "届く",
        "reading": "とどく",
        "meaning": "도착하다, 닿다"
      },
      {
        "word": "届ける",
        "reading": "とどける",
        "meaning": "전달하다, 배달하다"
      },
      {
        "word": "届出",
        "reading": "とどけで",
        "meaning": "신고, 신고서"
      }
    ],
    "examples": [
      {
        "japanese": "荷物が今日届きました。",
        "reading": "にもつが きょう とどきました。",
        "korean": "짐이 오늘 도착했습니다."
      },
      {
        "japanese": "住所が変わったら、役所に届け出てください。",
        "reading": "じゅうしょが かわったら、やくしょに とどけでて ください。",
        "korean": "주소가 바뀌면 관공서에 신고해 주세요."
      }
    ]
  },
  {
    "id": "n3-sai-festival",
    "kanji": "祭",
    "level": "N3",
    "koreanMeaning": "제사 제",
    "onyomi": [
      "サイ"
    ],
    "kunyomi": [
      "まつる",
      "まつり"
    ],
    "words": [
      {
        "word": "祭り",
        "reading": "まつり",
        "meaning": "축제"
      },
      {
        "word": "文化祭",
        "reading": "ぶんかさい",
        "meaning": "문화제, 학교 축제"
      },
      {
        "word": "祭典",
        "reading": "さいてん",
        "meaning": "축전, 성대한 행사"
      }
    ],
    "examples": [
      {
        "japanese": "日曜日に町の祭りがあります。",
        "reading": "にちようびに まちの まつりが あります。",
        "korean": "일요일에 마을 축제가 있습니다."
      },
      {
        "japanese": "文化祭では、学生たちが自分で店を開きます。",
        "reading": "ぶんかさいでは、がくせいたちが じぶんで みせを ひらきます。",
        "korean": "문화제에서는 학생들이 직접 가게를 엽니다."
      }
    ]
  },
  {
    "id": "n3-sa-inspect",
    "kanji": "査",
    "level": "N3",
    "koreanMeaning": "조사할 사",
    "onyomi": [
      "サ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "検査",
        "reading": "けんさ",
        "meaning": "검사"
      },
      {
        "word": "調査",
        "reading": "ちょうさ",
        "meaning": "조사"
      },
      {
        "word": "審査",
        "reading": "しんさ",
        "meaning": "심사"
      }
    ],
    "examples": [
      {
        "japanese": "病院で検査を受けました。",
        "reading": "びょういんで けんさを うけました。",
        "korean": "병원에서 검사를 받았습니다."
      },
      {
        "japanese": "事故の原因を詳しく調査している。",
        "reading": "じこの げんいんを くわしく ちょうさして いる。",
        "korean": "사고의 원인을 자세히 조사하고 있다."
      }
    ]
  },
  {
    "id": "n3-do-effort",
    "kanji": "努",
    "level": "N3",
    "koreanMeaning": "힘쓸 노",
    "onyomi": [
      "ド"
    ],
    "kunyomi": [
      "つとめる"
    ],
    "words": [
      {
        "word": "努力",
        "reading": "どりょく",
        "meaning": "노력"
      },
      {
        "word": "努める",
        "reading": "つとめる",
        "meaning": "힘쓰다, 노력하다"
      },
      {
        "word": "努力家",
        "reading": "どりょくか",
        "meaning": "노력가"
      }
    ],
    "examples": [
      {
        "japanese": "毎日、努力しています。",
        "reading": "まいにち、どりょくして います。",
        "korean": "매일 노력하고 있습니다."
      },
      {
        "japanese": "目標を達成するために、努力を続けることが大切だ。",
        "reading": "もくひょうを たっせいする ために、どりょくを つづける ことが たいせつだ。",
        "korean": "목표를 달성하기 위해 노력을 계속하는 것이 중요하다."
      }
    ]
  },
  {
    "id": "n3-hai-distribute",
    "kanji": "配",
    "level": "N3",
    "koreanMeaning": "나눌 배",
    "onyomi": [
      "ハイ"
    ],
    "kunyomi": [
      "くばる"
    ],
    "words": [
      {
        "word": "配る",
        "reading": "くばる",
        "meaning": "나누어 주다, 배부하다"
      },
      {
        "word": "配達",
        "reading": "はいたつ",
        "meaning": "배달"
      },
      {
        "word": "心配",
        "reading": "しんぱい",
        "meaning": "걱정"
      }
    ],
    "examples": [
      {
        "japanese": "先生がプリントを配りました。",
        "reading": "せんせいが プリントを くばりました。",
        "korean": "선생님이 인쇄물을 나누어 주셨습니다."
      },
      {
        "japanese": "旅行の準備はできたので、何も心配しなくていい。",
        "reading": "りょこうの じゅんびは できたので、なにも しんぱいしなくて いい。",
        "korean": "여행 준비는 끝났으니 아무것도 걱정하지 않아도 된다."
      }
    ]
  },
  {
    "id": "n4-kasu",
    "kanji": "貸",
    "level": "N4",
    "koreanMeaning": "빌릴 대",
    "onyomi": [
      "タイ"
    ],
    "kunyomi": [
      "かす"
    ],
    "words": [
      {
        "word": "貸す",
        "reading": "かす",
        "meaning": "빌려주다"
      },
      {
        "word": "貸出",
        "reading": "かしだし",
        "meaning": "대출, 빌려줌"
      },
      {
        "word": "賃貸",
        "reading": "ちんたい",
        "meaning": "임대"
      }
    ],
    "examples": [
      {
        "japanese": "この本を一週間貸します。",
        "reading": "この ほんを いっしゅうかん かします。",
        "korean": "이 책을 일주일 동안 빌려줍니다."
      },
      {
        "japanese": "駅の近くで部屋を賃貸しています。",
        "reading": "えきの ちかくで へやを ちんたいして います。",
        "korean": "역 근처에서 방을 임대하고 있습니다."
      }
    ]
  },
  {
    "id": "n4-okuru",
    "kanji": "送",
    "level": "N4",
    "koreanMeaning": "보낼 송",
    "onyomi": [
      "ソウ"
    ],
    "kunyomi": [
      "おくる"
    ],
    "words": [
      {
        "word": "送る",
        "reading": "おくる",
        "meaning": "보내다"
      },
      {
        "word": "放送",
        "reading": "ほうそう",
        "meaning": "방송"
      },
      {
        "word": "送料",
        "reading": "そうりょう",
        "meaning": "배송료"
      }
    ],
    "examples": [
      {
        "japanese": "母に写真を送ります。",
        "reading": "ははに しゃしんを おくります。",
        "korean": "어머니에게 사진을 보냅니다."
      },
      {
        "japanese": "この試合は全国に生放送されます。",
        "reading": "この しあいは ぜんこくに なまほうそうされます。",
        "korean": "이 경기는 전국에 생방송됩니다."
      }
    ]
  },
  {
    "id": "n4-owaru",
    "kanji": "終",
    "level": "N4",
    "koreanMeaning": "마칠 종",
    "onyomi": [
      "シュウ"
    ],
    "kunyomi": [
      "おわる",
      "おえる"
    ],
    "words": [
      {
        "word": "終わる",
        "reading": "おわる",
        "meaning": "끝나다"
      },
      {
        "word": "最終",
        "reading": "さいしゅう",
        "meaning": "최종"
      },
      {
        "word": "終了",
        "reading": "しゅうりょう",
        "meaning": "종료"
      }
    ],
    "examples": [
      {
        "japanese": "授業は五時に終わります。",
        "reading": "じゅぎょうは ごじに おわります。",
        "korean": "수업은 다섯 시에 끝납니다."
      },
      {
        "japanese": "最終的な結論は来週発表します。",
        "reading": "さいしゅうてきな けつろんは らいしゅう はっぴょうします。",
        "korean": "최종적인 결론은 다음 주에 발표합니다."
      }
    ]
  },
  {
    "id": "n4-hajimaru",
    "kanji": "始",
    "level": "N4",
    "koreanMeaning": "비로소 시",
    "onyomi": [
      "シ"
    ],
    "kunyomi": [
      "はじめる",
      "はじまる"
    ],
    "words": [
      {
        "word": "始まる",
        "reading": "はじまる",
        "meaning": "시작되다"
      },
      {
        "word": "開始",
        "reading": "かいし",
        "meaning": "개시, 시작"
      },
      {
        "word": "始発",
        "reading": "しはつ",
        "meaning": "첫차"
      }
    ],
    "examples": [
      {
        "japanese": "会議は九時に始まります。",
        "reading": "かいぎは くじに はじまります。",
        "korean": "회의는 아홉 시에 시작됩니다."
      },
      {
        "japanese": "始発電車に間に合うように、早く家を出ました。",
        "reading": "しはつでんしゃに まにあうように、はやく いえを でました。",
        "korean": "첫차 시간에 맞추기 위해 일찍 집을 나섰습니다."
      }
    ]
  },
  {
    "id": "n4-narau",
    "kanji": "習",
    "level": "N4",
    "koreanMeaning": "익힐 습",
    "onyomi": [
      "シュウ"
    ],
    "kunyomi": [
      "ならう"
    ],
    "words": [
      {
        "word": "習う",
        "reading": "ならう",
        "meaning": "배우다"
      },
      {
        "word": "練習",
        "reading": "れんしゅう",
        "meaning": "연습"
      },
      {
        "word": "習慣",
        "reading": "しゅうかん",
        "meaning": "습관"
      }
    ],
    "examples": [
      {
        "japanese": "毎日日本語を習っています。",
        "reading": "まいにち にほんごを ならって います。",
        "korean": "매일 일본어를 배우고 있습니다."
      },
      {
        "japanese": "健康のために、毎朝歩く習慣をつけました。",
        "reading": "けんこうの ために、まいあさ あるく しゅうかんを つけました。",
        "korean": "건강을 위해 매일 아침 걷는 습관을 들였습니다."
      }
    ]
  },
  {
    "id": "n3-kanji",
    "kanji": "感",
    "level": "N3",
    "koreanMeaning": "느낄 감",
    "onyomi": [
      "カン"
    ],
    "kunyomi": [
      "かんじる"
    ],
    "words": [
      {
        "word": "感じる",
        "reading": "かんじる",
        "meaning": "느끼다"
      },
      {
        "word": "感動",
        "reading": "かんどう",
        "meaning": "감동"
      },
      {
        "word": "実感",
        "reading": "じっかん",
        "meaning": "실감"
      }
    ],
    "examples": [
      {
        "japanese": "この映画を見て感動しました。",
        "reading": "この えいがを みて かんどうしました。",
        "korean": "이 영화를 보고 감동했습니다."
      },
      {
        "japanese": "現場を訪れて、問題の深刻さを実感しました。",
        "reading": "げんばを おとずれて、もんだいの しんこくさを じっかんしました。",
        "korean": "현장을 방문하고 문제의 심각성을 실감했습니다."
      }
    ]
  },
  {
    "id": "n3-tashika",
    "kanji": "確",
    "level": "N3",
    "koreanMeaning": "굳을 확",
    "onyomi": [
      "カク"
    ],
    "kunyomi": [
      "たしか",
      "たしかめる"
    ],
    "words": [
      {
        "word": "確認",
        "reading": "かくにん",
        "meaning": "확인"
      },
      {
        "word": "正確",
        "reading": "せいかく",
        "meaning": "정확함"
      },
      {
        "word": "確かめる",
        "reading": "たしかめる",
        "meaning": "확인하다"
      }
    ],
    "examples": [
      {
        "japanese": "住所をもう一度確認してください。",
        "reading": "じゅうしょを もう いちど かくにんして ください。",
        "korean": "주소를 다시 한번 확인해 주세요."
      },
      {
        "japanese": "正確な情報かどうか、発表前に確かめる必要があります。",
        "reading": "せいかくな じょうほうか どうか、はっぴょうまえに たしかめる ひつようが あります。",
        "korean": "정확한 정보인지 발표 전에 확인할 필요가 있습니다."
      }
    ]
  },
  {
    "id": "n3-sai",
    "kanji": "際",
    "level": "N3",
    "koreanMeaning": "즈음 제",
    "onyomi": [
      "サイ"
    ],
    "kunyomi": [
      "きわ"
    ],
    "words": [
      {
        "word": "実際",
        "reading": "じっさい",
        "meaning": "실제"
      },
      {
        "word": "国際",
        "reading": "こくさい",
        "meaning": "국제"
      },
      {
        "word": "交際",
        "reading": "こうさい",
        "meaning": "교제"
      }
    ],
    "examples": [
      {
        "japanese": "実際に使ってみました。",
        "reading": "じっさいに つかって みました。",
        "korean": "실제로 사용해 보았습니다."
      },
      {
        "japanese": "国際会議の際には、身分証明書を提示してください。",
        "reading": "こくさいかいぎの さいには、みぶんしょうめいしょを ていじして ください。",
        "korean": "국제회의 때에는 신분증을 제시해 주세요."
      }
    ]
  },
  {
    "id": "n3-makaseru",
    "kanji": "任",
    "level": "N3",
    "koreanMeaning": "맡길 임",
    "onyomi": [
      "ニン"
    ],
    "kunyomi": [
      "まかせる",
      "まかす"
    ],
    "words": [
      {
        "word": "任せる",
        "reading": "まかせる",
        "meaning": "맡기다"
      },
      {
        "word": "責任",
        "reading": "せきにん",
        "meaning": "책임"
      },
      {
        "word": "任務",
        "reading": "にんむ",
        "meaning": "임무"
      }
    ],
    "examples": [
      {
        "japanese": "この仕事は私に任せてください。",
        "reading": "この しごとは わたしに まかせて ください。",
        "korean": "이 일은 저에게 맡겨 주세요."
      },
      {
        "japanese": "責任者は状況を確認した上で、最終的な判断を下しました。",
        "reading": "せきにんしゃは じょうきょうを かくにんした うえで、さいしゅうてきな はんだんを くだしました。",
        "korean": "책임자는 상황을 확인한 뒤 최종적인 판단을 내렸습니다."
      }
    ]
  },
  {
    "id": "n3-aratameru",
    "kanji": "改",
    "level": "N3",
    "koreanMeaning": "고칠 개",
    "onyomi": [
      "カイ"
    ],
    "kunyomi": [
      "あらためる",
      "あらたまる"
    ],
    "words": [
      {
        "word": "改める",
        "reading": "あらためる",
        "meaning": "고치다, 새롭게 하다"
      },
      {
        "word": "改善",
        "reading": "かいぜん",
        "meaning": "개선"
      },
      {
        "word": "改正",
        "reading": "かいせい",
        "meaning": "개정"
      }
    ],
    "examples": [
      {
        "japanese": "計画を少し改めました。",
        "reading": "けいかくを すこし あらためました。",
        "korean": "계획을 조금 수정했습니다."
      },
      {
        "japanese": "制度の問題点を改善するため、専門家の意見が求められました。",
        "reading": "せいどの もんだいてんを かいぜんする ため、せんもんかの いけんが もとめられました。",
        "korean": "제도의 문제점을 개선하기 위해 전문가의 의견이 요구되었습니다."
      }
    ]
  },
  {
    "id": "n4-kyuu-urgent",
    "kanji": "急",
    "level": "N4",
    "koreanMeaning": "급할 급",
    "onyomi": [
      "キュウ"
    ],
    "kunyomi": [
      "いそぐ"
    ],
    "words": [
      {
        "word": "急ぐ",
        "reading": "いそぐ",
        "meaning": "서두르다"
      },
      {
        "word": "急行",
        "reading": "きゅうこう",
        "meaning": "급행"
      },
      {
        "word": "緊急",
        "reading": "きんきゅう",
        "meaning": "긴급"
      }
    ],
    "examples": [
      {
        "japanese": "急いで駅へ行きます。",
        "reading": "いそいで えき へ いきます。",
        "korean": "서둘러 역에 갑니다."
      },
      {
        "japanese": "緊急の場合は、この番号に連絡してください。",
        "reading": "きんきゅう の ばあい は、この ばんごう に れんらく して ください。",
        "korean": "긴급한 경우에는 이 번호로 연락해 주세요."
      }
    ]
  },
  {
    "id": "n4-tou-answer",
    "kanji": "答",
    "level": "N4",
    "koreanMeaning": "대답 답",
    "onyomi": [
      "トウ"
    ],
    "kunyomi": [
      "こたえる",
      "こたえ"
    ],
    "words": [
      {
        "word": "答える",
        "reading": "こたえる",
        "meaning": "대답하다"
      },
      {
        "word": "回答",
        "reading": "かいとう",
        "meaning": "회답, 응답"
      },
      {
        "word": "正答",
        "reading": "せいとう",
        "meaning": "정답"
      }
    ],
    "examples": [
      {
        "japanese": "質問に答えてください。",
        "reading": "しつもん に こたえて ください。",
        "korean": "질문에 대답해 주세요."
      },
      {
        "japanese": "すぐに答えを出さず、よく考えることが大切です。",
        "reading": "すぐ に こたえ を ださず、よく かんがえる こと が たいせつ です。",
        "korean": "바로 답을 내리지 않고 잘 생각하는 것이 중요합니다."
      }
    ]
  },
  {
    "id": "n4-ka-song",
    "kanji": "歌",
    "level": "N4",
    "koreanMeaning": "노래 가",
    "onyomi": [
      "カ"
    ],
    "kunyomi": [
      "うた",
      "うたう"
    ],
    "words": [
      {
        "word": "歌う",
        "reading": "うたう",
        "meaning": "노래하다"
      },
      {
        "word": "歌手",
        "reading": "かしゅ",
        "meaning": "가수"
      },
      {
        "word": "歌詞",
        "reading": "かし",
        "meaning": "가사"
      }
    ],
    "examples": [
      {
        "japanese": "妹は日本の歌が好きです。",
        "reading": "いもうと は にほん の うた が すき です。",
        "korean": "여동생은 일본 노래를 좋아합니다."
      },
      {
        "japanese": "その歌手の歌声は、多くの人の心を動かした。",
        "reading": "その かしゅ の うたごえ は、おおく の ひと の こころ を うごかした。",
        "korean": "그 가수의 노랫소리는 많은 사람의 마음을 움직였다."
      }
    ]
  },
  {
    "id": "n4-byou-illness",
    "kanji": "病",
    "level": "N4",
    "koreanMeaning": "병 병",
    "onyomi": [
      "ビョウ"
    ],
    "kunyomi": [
      "やむ",
      "やまい"
    ],
    "words": [
      {
        "word": "病気",
        "reading": "びょうき",
        "meaning": "병, 질병"
      },
      {
        "word": "病院",
        "reading": "びょういん",
        "meaning": "병원"
      },
      {
        "word": "看病",
        "reading": "かんびょう",
        "meaning": "간병"
      }
    ],
    "examples": [
      {
        "japanese": "父は病院で働いています。",
        "reading": "ちち は びょういん で はたらいて います。",
        "korean": "아버지는 병원에서 일하고 계십니다."
      },
      {
        "japanese": "病気が治るまで、無理をしないほうがいい。",
        "reading": "びょうき が なおる まで、むり を しない ほう が いい。",
        "korean": "병이 나을 때까지 무리하지 않는 편이 좋다."
      }
    ]
  },
  {
    "id": "n4-ken-test",
    "kanji": "験",
    "level": "N4",
    "koreanMeaning": "시험 험",
    "onyomi": [
      "ケン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "試験",
        "reading": "しけん",
        "meaning": "시험"
      },
      {
        "word": "経験",
        "reading": "けいけん",
        "meaning": "경험"
      },
      {
        "word": "受験",
        "reading": "じゅけん",
        "meaning": "수험, 시험을 치름"
      }
    ],
    "examples": [
      {
        "japanese": "来週、日本語の試験があります。",
        "reading": "らいしゅう、にほんご の しけん が あります。",
        "korean": "다음 주에 일본어 시험이 있습니다."
      },
      {
        "japanese": "海外で働いた経験が、今の仕事に役立っている。",
        "reading": "かいがい で はたらいた けいけん が、いま の しごと に やくだって いる。",
        "korean": "해외에서 일한 경험이 지금 하는 일에 도움이 되고 있다."
      }
    ]
  },
  {
    "id": "n3-ren-connect",
    "kanji": "連",
    "level": "N3",
    "koreanMeaning": "잇닿을 련",
    "onyomi": [
      "レン"
    ],
    "kunyomi": [
      "つらなる",
      "つらねる",
      "つれる"
    ],
    "words": [
      {
        "word": "連絡",
        "reading": "れんらく",
        "meaning": "연락"
      },
      {
        "word": "連続",
        "reading": "れんぞく",
        "meaning": "연속"
      },
      {
        "word": "連休",
        "reading": "れんきゅう",
        "meaning": "연휴"
      }
    ],
    "examples": [
      {
        "japanese": "あとで連絡します。",
        "reading": "あと で れんらく します。",
        "korean": "나중에 연락하겠습니다."
      },
      {
        "japanese": "連日の雨で、試合の日程が変更された。",
        "reading": "れんじつ の あめ で、しあい の にってい が へんこう された。",
        "korean": "연일 내린 비로 경기 일정이 변경되었다."
      }
    ]
  },
  {
    "id": "n3-shin-advance",
    "kanji": "進",
    "level": "N3",
    "koreanMeaning": "나아갈 진",
    "onyomi": [
      "シン"
    ],
    "kunyomi": [
      "すすむ",
      "すすめる"
    ],
    "words": [
      {
        "word": "進む",
        "reading": "すすむ",
        "meaning": "나아가다"
      },
      {
        "word": "進学",
        "reading": "しんがく",
        "meaning": "진학"
      },
      {
        "word": "前進",
        "reading": "ぜんしん",
        "meaning": "전진"
      }
    ],
    "examples": [
      {
        "japanese": "まっすぐ進んでください。",
        "reading": "まっすぐ すすんで ください。",
        "korean": "곧장 가 주세요."
      },
      {
        "japanese": "技術が進歩すれば、生活はさらに便利になる。",
        "reading": "ぎじゅつ が しんぽ すれば、せいかつ は さらに べんり に なる。",
        "korean": "기술이 발전하면 생활은 더욱 편리해진다."
      }
    ]
  },
  {
    "id": "n3-tai-retreat",
    "kanji": "退",
    "level": "N3",
    "koreanMeaning": "물러날 퇴",
    "onyomi": [
      "タイ"
    ],
    "kunyomi": [
      "しりぞく",
      "しりぞける"
    ],
    "words": [
      {
        "word": "退院",
        "reading": "たいいん",
        "meaning": "퇴원"
      },
      {
        "word": "退職",
        "reading": "たいしょく",
        "meaning": "퇴직"
      },
      {
        "word": "早退",
        "reading": "そうたい",
        "meaning": "조퇴"
      }
    ],
    "examples": [
      {
        "japanese": "母は昨日退院しました。",
        "reading": "はは は きのう たいいん しました。",
        "korean": "어머니는 어제 퇴원하셨습니다."
      },
      {
        "japanese": "健康上の理由で、彼は会社を退職することにした。",
        "reading": "けんこうじょう の りゆう で、かれ は かいしゃ を たいしょく する こと に した。",
        "korean": "건강상의 이유로 그는 회사를 퇴직하기로 했다."
      }
    ]
  },
  {
    "id": "n3-yo-advance",
    "kanji": "予",
    "level": "N3",
    "koreanMeaning": "미리 예",
    "onyomi": [
      "ヨ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "予定",
        "reading": "よてい",
        "meaning": "예정"
      },
      {
        "word": "予約",
        "reading": "よやく",
        "meaning": "예약"
      },
      {
        "word": "予習",
        "reading": "よしゅう",
        "meaning": "예습"
      }
    ],
    "examples": [
      {
        "japanese": "明日の予定を確認します。",
        "reading": "あした の よてい を かくにん します。",
        "korean": "내일 일정을 확인합니다."
      },
      {
        "japanese": "参加するには、事前に予約しておく必要があります。",
        "reading": "さんか する には、じぜん に よやく して おく ひつよう が あります。",
        "korean": "참가하려면 사전에 예약해 둘 필요가 있습니다."
      }
    ]
  },
  {
    "id": "n3-choku-straight",
    "kanji": "直",
    "level": "N3",
    "koreanMeaning": "곧을 직",
    "onyomi": [
      "チョク",
      "ジキ"
    ],
    "kunyomi": [
      "なおす",
      "なおる"
    ],
    "words": [
      {
        "word": "直す",
        "reading": "なおす",
        "meaning": "고치다"
      },
      {
        "word": "直接",
        "reading": "ちょくせつ",
        "meaning": "직접"
      },
      {
        "word": "正直",
        "reading": "しょうじき",
        "meaning": "정직함, 솔직함"
      }
    ],
    "examples": [
      {
        "japanese": "壊れた時計を直しました。",
        "reading": "こわれた とけい を なおしました。",
        "korean": "고장 난 시계를 고쳤습니다."
      },
      {
        "japanese": "問題を正直に認めることが、信頼を取り戻す第一歩だ。",
        "reading": "もんだい を しょうじき に みとめる こと が、しんらい を とりもどす だいいっぽ だ。",
        "korean": "문제를 솔직하게 인정하는 것이 신뢰를 되찾는 첫걸음이다."
      }
    ]
  },
  {
    "id": "n4-kyo-teach",
    "kanji": "教",
    "level": "N4",
    "koreanMeaning": "가르칠 교",
    "onyomi": [
      "キョウ"
    ],
    "kunyomi": [
      "おしえる",
      "おそわる"
    ],
    "words": [
      {
        "word": "教える",
        "reading": "おしえる",
        "meaning": "가르치다"
      },
      {
        "word": "教室",
        "reading": "きょうしつ",
        "meaning": "교실"
      },
      {
        "word": "教育",
        "reading": "きょういく",
        "meaning": "교육"
      }
    ],
    "examples": [
      {
        "japanese": "父が弟に数学を教えています。",
        "reading": "ちちが おとうとに すうがくを おしえています。",
        "korean": "아버지가 남동생에게 수학을 가르치고 있습니다."
      },
      {
        "japanese": "子どもの教育について家族で話し合いました。",
        "reading": "こどもの きょういくについて かぞくで はなしあいました。",
        "korean": "아이의 교육에 관해 가족끼리 의논했습니다."
      }
    ]
  },
  {
    "id": "n4-chi-know",
    "kanji": "知",
    "level": "N4",
    "koreanMeaning": "알 지",
    "onyomi": [
      "チ"
    ],
    "kunyomi": [
      "しる"
    ],
    "words": [
      {
        "word": "知る",
        "reading": "しる",
        "meaning": "알다"
      },
      {
        "word": "知識",
        "reading": "ちしき",
        "meaning": "지식"
      },
      {
        "word": "知人",
        "reading": "ちじん",
        "meaning": "지인"
      }
    ],
    "examples": [
      {
        "japanese": "私はその人の名前を知っています。",
        "reading": "わたしは その ひとの なまえを しっています。",
        "korean": "저는 그 사람의 이름을 알고 있습니다."
      },
      {
        "japanese": "旅行を通して地域の文化について知識を得ました。",
        "reading": "りょこうを とおして ちいきの ぶんかについて ちしきを えました。",
        "korean": "여행을 통해 지역 문화에 관한 지식을 얻었습니다."
      }
    ]
  },
  {
    "id": "n4-ei-reflect",
    "kanji": "映",
    "level": "N4",
    "koreanMeaning": "비칠 영",
    "onyomi": [
      "エイ"
    ],
    "kunyomi": [
      "うつる",
      "うつす",
      "はえる"
    ],
    "words": [
      {
        "word": "映画",
        "reading": "えいが",
        "meaning": "영화"
      },
      {
        "word": "上映",
        "reading": "じょうえい",
        "meaning": "상영"
      },
      {
        "word": "映る",
        "reading": "うつる",
        "meaning": "비치다; 화면에 나오다"
      }
    ],
    "examples": [
      {
        "japanese": "昨日、友達と映画を見ました。",
        "reading": "きのう、 ともだちと えいがを みました。",
        "korean": "어제 친구와 영화를 봤습니다."
      },
      {
        "japanese": "この作品は来月から全国の映画館で上映されます。",
        "reading": "この さくひんは らいげつから ぜんこくの えいがかんで じょうえいされます。",
        "korean": "이 작품은 다음 달부터 전국 영화관에서 상영됩니다."
      }
    ]
  },
  {
    "id": "n4-ki-return",
    "kanji": "帰",
    "level": "N4",
    "koreanMeaning": "돌아갈 귀",
    "onyomi": [
      "キ"
    ],
    "kunyomi": [
      "かえる",
      "かえす"
    ],
    "words": [
      {
        "word": "帰る",
        "reading": "かえる",
        "meaning": "돌아가다"
      },
      {
        "word": "帰国",
        "reading": "きこく",
        "meaning": "귀국"
      },
      {
        "word": "帰宅",
        "reading": "きたく",
        "meaning": "귀가"
      }
    ],
    "examples": [
      {
        "japanese": "今日は六時に家へ帰ります。",
        "reading": "きょうは ろくじに いえへ かえります。",
        "korean": "오늘은 여섯 시에 집으로 돌아갑니다."
      },
      {
        "japanese": "仕事が長引いたため、帰宅が遅くなりました。",
        "reading": "しごとが ながびいた ため、 きたくが おそく なりました。",
        "korean": "일이 길어진 탓에 귀가가 늦어졌습니다."
      }
    ]
  },
  {
    "id": "n4-fuku-clothes",
    "kanji": "服",
    "level": "N4",
    "koreanMeaning": "옷 복",
    "onyomi": [
      "フク"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "服",
        "reading": "ふく",
        "meaning": "옷"
      },
      {
        "word": "洋服",
        "reading": "ようふく",
        "meaning": "양복; 서양식 옷"
      },
      {
        "word": "制服",
        "reading": "せいふく",
        "meaning": "제복; 교복"
      }
    ],
    "examples": [
      {
        "japanese": "新しい服を買いました。",
        "reading": "あたらしい ふくを かいました。",
        "korean": "새 옷을 샀습니다."
      },
      {
        "japanese": "この学校では、生徒は制服を着ることになっています。",
        "reading": "この がっこうでは、 せいとは せいふくを きる ことに なっています。",
        "korean": "이 학교에서는 학생들이 교복을 입도록 되어 있습니다."
      }
    ]
  },
  {
    "id": "n3-dan-talk",
    "kanji": "談",
    "level": "N3",
    "koreanMeaning": "말씀 담",
    "onyomi": [
      "ダン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "相談",
        "reading": "そうだん",
        "meaning": "상담; 의논"
      },
      {
        "word": "会談",
        "reading": "かいだん",
        "meaning": "회담"
      },
      {
        "word": "談話",
        "reading": "だんわ",
        "meaning": "담화; 이야기"
      }
    ],
    "examples": [
      {
        "japanese": "先生に進路を相談しました。",
        "reading": "せんせいに しんろを そうだんしました。",
        "korean": "선생님께 진로를 상담했습니다."
      },
      {
        "japanese": "両国の代表は経済協力について会談を行いました。",
        "reading": "りょうこくの だいひょうは けいざい きょうりょくについて かいだんを おこないました。",
        "korean": "양국 대표는 경제 협력에 관해 회담을 진행했습니다."
      }
    ]
  },
  {
    "id": "n3-yaku-promise",
    "kanji": "約",
    "level": "N3",
    "koreanMeaning": "맺을 약",
    "onyomi": [
      "ヤク"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "約束",
        "reading": "やくそく",
        "meaning": "약속"
      },
      {
        "word": "予約",
        "reading": "よやく",
        "meaning": "예약"
      },
      {
        "word": "節約",
        "reading": "せつやく",
        "meaning": "절약"
      }
    ],
    "examples": [
      {
        "japanese": "友達と会う約束をしました。",
        "reading": "ともだちと あう やくそくを しました。",
        "korean": "친구와 만나기로 약속했습니다."
      },
      {
        "japanese": "電気を節約するため、使わない部屋の照明を消しています。",
        "reading": "でんきを せつやくする ため、 つかわない へやの しょうめいを けしています。",
        "korean": "전기를 절약하기 위해 사용하지 않는 방의 조명을 끄고 있습니다."
      }
    ]
  },
  {
    "id": "n3-ho-report",
    "kanji": "報",
    "level": "N3",
    "koreanMeaning": "갚을 보",
    "onyomi": [
      "ホウ"
    ],
    "kunyomi": [
      "むくいる"
    ],
    "words": [
      {
        "word": "報告",
        "reading": "ほうこく",
        "meaning": "보고"
      },
      {
        "word": "情報",
        "reading": "じょうほう",
        "meaning": "정보"
      },
      {
        "word": "天気予報",
        "reading": "てんきよほう",
        "meaning": "일기 예보"
      }
    ],
    "examples": [
      {
        "japanese": "天気予報では、明日は雪です。",
        "reading": "てんきよほうでは、 あしたは ゆきです。",
        "korean": "일기 예보에 따르면 내일은 눈이 옵니다."
      },
      {
        "japanese": "調査の結果をまとめて、担当者に報告してください。",
        "reading": "ちょうさの けっかを まとめて、 たんとうしゃに ほうこくして ください。",
        "korean": "조사 결과를 정리해서 담당자에게 보고해 주세요."
      }
    ]
  },
  {
    "id": "n3-hi-compare",
    "kanji": "比",
    "level": "N3",
    "koreanMeaning": "견줄 비",
    "onyomi": [
      "ヒ"
    ],
    "kunyomi": [
      "くらべる"
    ],
    "words": [
      {
        "word": "比べる",
        "reading": "くらべる",
        "meaning": "비교하다"
      },
      {
        "word": "比較",
        "reading": "ひかく",
        "meaning": "비교"
      },
      {
        "word": "比率",
        "reading": "ひりつ",
        "meaning": "비율"
      }
    ],
    "examples": [
      {
        "japanese": "二つの商品を比べてみました。",
        "reading": "ふたつの しょうひんを くらべて みました。",
        "korean": "두 상품을 비교해 보았습니다."
      },
      {
        "japanese": "去年と比較すると、外国人の利用者が増えています。",
        "reading": "きょねんと ひかくすると、 がいこくじんの りようしゃが ふえています。",
        "korean": "작년과 비교하면 외국인 이용자가 늘고 있습니다."
      }
    ]
  },
  {
    "id": "n3-shu-protect",
    "kanji": "守",
    "level": "N3",
    "koreanMeaning": "지킬 수",
    "onyomi": [
      "シュ",
      "ス"
    ],
    "kunyomi": [
      "まもる"
    ],
    "words": [
      {
        "word": "守る",
        "reading": "まもる",
        "meaning": "지키다"
      },
      {
        "word": "留守",
        "reading": "るす",
        "meaning": "부재; 집을 비움"
      },
      {
        "word": "守備",
        "reading": "しゅび",
        "meaning": "수비"
      }
    ],
    "examples": [
      {
        "japanese": "交通ルールを守ってください。",
        "reading": "こうつう ルールを まもって ください。",
        "korean": "교통 규칙을 지켜 주세요."
      },
      {
        "japanese": "留守の間、隣の人が荷物を預かってくれました。",
        "reading": "るすの あいだ、 となりの ひとが にもつを あずかって くれました。",
        "korean": "집을 비운 동안 이웃 사람이 짐을 맡아 주었습니다."
      }
    ]
  },
  {
    "id": "kangaeru-kou",
    "kanji": "考",
    "level": "N4",
    "koreanMeaning": "생각할 고",
    "onyomi": [
      "コウ"
    ],
    "kunyomi": [
      "かんがえる"
    ],
    "words": [
      {
        "word": "考える",
        "reading": "かんがえる",
        "meaning": "생각하다"
      },
      {
        "word": "考え方",
        "reading": "かんがえかた",
        "meaning": "사고방식"
      },
      {
        "word": "参考",
        "reading": "さんこう",
        "meaning": "참고"
      }
    ],
    "examples": [
      {
        "japanese": "もう少し考えてから答えます。",
        "reading": "もう すこし かんがえてから こたえます。",
        "korean": "조금 더 생각한 뒤에 대답하겠습니다."
      },
      {
        "japanese": "この計画は環境への影響も考える必要がある。",
        "reading": "この けいかくは かんきょうへの えいきょうも かんがえる ひつようが ある。",
        "korean": "이 계획은 환경에 미치는 영향도 고려할 필요가 있다."
      }
    ]
  },
  {
    "id": "tsuyoi-kyou",
    "kanji": "強",
    "level": "N4",
    "koreanMeaning": "강할 강",
    "onyomi": [
      "キョウ",
      "ゴウ"
    ],
    "kunyomi": [
      "つよい",
      "つよまる",
      "つよめる",
      "しいる"
    ],
    "words": [
      {
        "word": "強い",
        "reading": "つよい",
        "meaning": "강하다"
      },
      {
        "word": "勉強",
        "reading": "べんきょう",
        "meaning": "공부"
      },
      {
        "word": "強引",
        "reading": "ごういん",
        "meaning": "강압적임, 억지스러움"
      }
    ],
    "examples": [
      {
        "japanese": "このかばんは軽くて強いです。",
        "reading": "この かばんは かるくて つよいです。",
        "korean": "이 가방은 가볍고 튼튼합니다."
      },
      {
        "japanese": "自分の意見を強く主張しすぎないほうがいい。",
        "reading": "じぶんの いけんを つよく しゅちょうしすぎない ほうが いい。",
        "korean": "자기 의견을 너무 강하게 주장하지 않는 편이 좋다."
      }
    ]
  },
  {
    "id": "yowai-jaku",
    "kanji": "弱",
    "level": "N4",
    "koreanMeaning": "약할 약",
    "onyomi": [
      "ジャク"
    ],
    "kunyomi": [
      "よわい",
      "よわる",
      "よわまる",
      "よわめる"
    ],
    "words": [
      {
        "word": "弱い",
        "reading": "よわい",
        "meaning": "약하다"
      },
      {
        "word": "弱点",
        "reading": "じゃくてん",
        "meaning": "약점"
      },
      {
        "word": "弱気",
        "reading": "よわき",
        "meaning": "소극적임, 자신이 없음"
      }
    ],
    "examples": [
      {
        "japanese": "私は朝に弱いです。",
        "reading": "わたしは あさに よわいです。",
        "korean": "저는 아침에 약합니다."
      },
      {
        "japanese": "弱点を認めることは、成長への第一歩だ。",
        "reading": "じゃくてんを みとめる ことは、せいちょうへの だいいっぽだ。",
        "korean": "약점을 인정하는 것은 성장으로 가는 첫걸음이다."
      }
    ]
  },
  {
    "id": "tokubetsu-toku",
    "kanji": "特",
    "level": "N4",
    "koreanMeaning": "특별할 특",
    "onyomi": [
      "トク"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "特別",
        "reading": "とくべつ",
        "meaning": "특별함"
      },
      {
        "word": "特に",
        "reading": "とくに",
        "meaning": "특히"
      },
      {
        "word": "特徴",
        "reading": "とくちょう",
        "meaning": "특징"
      }
    ],
    "examples": [
      {
        "japanese": "今日は特に寒いです。",
        "reading": "きょうは とくに さむいです。",
        "korean": "오늘은 특히 춥습니다."
      },
      {
        "japanese": "この地域には、特別な許可がないと入れない。",
        "reading": "この ちいきには、とくべつな きょかが ないと はいれない。",
        "korean": "이 지역에는 특별한 허가가 없으면 들어갈 수 없다."
      }
    ]
  },
  {
    "id": "wakareru-betsu",
    "kanji": "別",
    "level": "N4",
    "koreanMeaning": "나눌 별",
    "onyomi": [
      "ベツ"
    ],
    "kunyomi": [
      "わかれる"
    ],
    "words": [
      {
        "word": "別れる",
        "reading": "わかれる",
        "meaning": "헤어지다"
      },
      {
        "word": "別々",
        "reading": "べつべつ",
        "meaning": "각각, 따로따로"
      },
      {
        "word": "区別",
        "reading": "くべつ",
        "meaning": "구별"
      }
    ],
    "examples": [
      {
        "japanese": "駅で友達と別れました。",
        "reading": "えきで ともだちと わかれました。",
        "korean": "역에서 친구와 헤어졌습니다."
      },
      {
        "japanese": "事実と意見を区別して考えるべきだ。",
        "reading": "じじつと いけんを くべつして かんがえるべきだ。",
        "korean": "사실과 의견을 구별해서 생각해야 한다."
      }
    ]
  },
  {
    "id": "joukyou-jou",
    "kanji": "状",
    "level": "N3",
    "koreanMeaning": "형상 상",
    "onyomi": [
      "ジョウ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "状態",
        "reading": "じょうたい",
        "meaning": "상태"
      },
      {
        "word": "状況",
        "reading": "じょうきょう",
        "meaning": "상황"
      },
      {
        "word": "招待状",
        "reading": "しょうたいじょう",
        "meaning": "초대장"
      }
    ],
    "examples": [
      {
        "japanese": "申込書に今の状況を書いてください。",
        "reading": "もうしこみしょに いまの じょうきょうを かいてください。",
        "korean": "신청서에 현재 상황을 적어 주세요."
      },
      {
        "japanese": "道路の状況によって、到着時刻が変わる可能性がある。",
        "reading": "どうろの じょうきょうによって、とうちゃくじこくが かわる かのうせいが ある。",
        "korean": "도로 상황에 따라 도착 시각이 달라질 가능성이 있다."
      }
    ]
  },
  {
    "id": "teikyou-kyou",
    "kanji": "供",
    "level": "N3",
    "koreanMeaning": "이바지할 공",
    "onyomi": [
      "キョウ",
      "ク"
    ],
    "kunyomi": [
      "そなえる",
      "とも"
    ],
    "words": [
      {
        "word": "子供",
        "reading": "こども",
        "meaning": "아이, 어린이"
      },
      {
        "word": "提供",
        "reading": "ていきょう",
        "meaning": "제공"
      },
      {
        "word": "供給",
        "reading": "きょうきゅう",
        "meaning": "공급"
      }
    ],
    "examples": [
      {
        "japanese": "子供たちは公園で遊んでいます。",
        "reading": "こどもたちは こうえんで あそんでいます。",
        "korean": "아이들은 공원에서 놀고 있습니다."
      },
      {
        "japanese": "会社は社員に研修の機会を提供している。",
        "reading": "かいしゃは しゃいんに けんしゅうの きかいを ていきょうしている。",
        "korean": "회사는 사원들에게 연수 기회를 제공하고 있다."
      }
    ]
  },
  {
    "id": "kouka-kou",
    "kanji": "効",
    "level": "N3",
    "koreanMeaning": "효력 효",
    "onyomi": [
      "コウ"
    ],
    "kunyomi": [
      "きく"
    ],
    "words": [
      {
        "word": "効果",
        "reading": "こうか",
        "meaning": "효과"
      },
      {
        "word": "有効",
        "reading": "ゆうこう",
        "meaning": "유효함"
      },
      {
        "word": "効く",
        "reading": "きく",
        "meaning": "효과가 있다, 듣다"
      }
    ],
    "examples": [
      {
        "japanese": "この薬はよく効きます。",
        "reading": "この くすりは よく ききます。",
        "korean": "이 약은 효과가 좋습니다."
      },
      {
        "japanese": "新しい制度がどれほど効果的か、慎重に確認する必要がある。",
        "reading": "あたらしい せいどが どれほど こうかてきか、しんちょうに かくにんする ひつようが ある。",
        "korean": "새 제도가 얼마나 효과적인지 신중하게 확인할 필요가 있다."
      }
    ]
  },
  {
    "id": "genzai-gen",
    "kanji": "現",
    "level": "N3",
    "koreanMeaning": "나타날 현",
    "onyomi": [
      "ゲン"
    ],
    "kunyomi": [
      "あらわれる",
      "あらわす"
    ],
    "words": [
      {
        "word": "現在",
        "reading": "げんざい",
        "meaning": "현재"
      },
      {
        "word": "現実",
        "reading": "げんじつ",
        "meaning": "현실"
      },
      {
        "word": "表現",
        "reading": "ひょうげん",
        "meaning": "표현"
      }
    ],
    "examples": [
      {
        "japanese": "私は現在、ソウルに住んでいます。",
        "reading": "わたしは げんざい、ソウルに すんでいます。",
        "korean": "저는 현재 서울에 살고 있습니다."
      },
      {
        "japanese": "理想と現実の違いを受け入れるのは簡単ではない。",
        "reading": "りそうと げんじつの ちがいを うけいれるのは かんたんでは ない。",
        "korean": "이상과 현실의 차이를 받아들이는 것은 쉽지 않다."
      }
    ]
  },
  {
    "id": "nozomu-bou",
    "kanji": "望",
    "level": "N3",
    "koreanMeaning": "바랄 망",
    "onyomi": [
      "ボウ"
    ],
    "kunyomi": [
      "のぞむ"
    ],
    "words": [
      {
        "word": "希望",
        "reading": "きぼう",
        "meaning": "희망"
      },
      {
        "word": "望む",
        "reading": "のぞむ",
        "meaning": "바라다"
      },
      {
        "word": "失望",
        "reading": "しつぼう",
        "meaning": "실망"
      }
    ],
    "examples": [
      {
        "japanese": "みんなが平和を望んでいます。",
        "reading": "みんなが へいわを のぞんでいます。",
        "korean": "모두가 평화를 바라고 있습니다."
      },
      {
        "japanese": "多くの市民が、制度の改善を望んでいる。",
        "reading": "おおくの しみんが、せいどの かいぜんを のぞんでいる。",
        "korean": "많은 시민이 제도의 개선을 바라고 있다."
      }
    ]
  },
  {
    "id": "n4-hatsu",
    "kanji": "発",
    "level": "N4",
    "koreanMeaning": "필 발",
    "onyomi": [
      "ハツ"
    ],
    "kunyomi": [
      "たつ"
    ],
    "words": [
      {
        "word": "発音",
        "reading": "はつおん",
        "meaning": "발음"
      },
      {
        "word": "出発",
        "reading": "しゅっぱつ",
        "meaning": "출발"
      },
      {
        "word": "発見",
        "reading": "はっけん",
        "meaning": "발견"
      }
    ],
    "examples": [
      {
        "japanese": "日本語の発音を練習します。",
        "reading": "にほんご の はつおん を れんしゅう します。",
        "korean": "일본어 발음을 연습합니다."
      },
      {
        "japanese": "電車は午前九時に出発する予定です。",
        "reading": "でんしゃ は ごぜん くじ に しゅっぱつ する よてい です。",
        "korean": "전철은 오전 9시에 출발할 예정입니다."
      }
    ]
  },
  {
    "id": "n4-chu",
    "kanji": "注",
    "level": "N4",
    "koreanMeaning": "부을 주",
    "onyomi": [
      "チュウ"
    ],
    "kunyomi": [
      "そそぐ"
    ],
    "words": [
      {
        "word": "注意",
        "reading": "ちゅうい",
        "meaning": "주의"
      },
      {
        "word": "注文",
        "reading": "ちゅうもん",
        "meaning": "주문"
      },
      {
        "word": "注射",
        "reading": "ちゅうしゃ",
        "meaning": "주사"
      }
    ],
    "examples": [
      {
        "japanese": "足元に注意してください。",
        "reading": "あしもと に ちゅうい して ください。",
        "korean": "발밑을 주의해 주세요."
      },
      {
        "japanese": "インターネットで商品を注文しました。",
        "reading": "インターネット で しょうひん を ちゅうもん しました。",
        "korean": "인터넷으로 상품을 주문했습니다."
      }
    ]
  },
  {
    "id": "n4-i",
    "kanji": "意",
    "level": "N4",
    "koreanMeaning": "뜻 의",
    "onyomi": [
      "イ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "意味",
        "reading": "いみ",
        "meaning": "의미"
      },
      {
        "word": "意見",
        "reading": "いけん",
        "meaning": "의견"
      },
      {
        "word": "用意",
        "reading": "ようい",
        "meaning": "준비"
      }
    ],
    "examples": [
      {
        "japanese": "この言葉の意味を教えてください。",
        "reading": "この ことば の いみ を おしえて ください。",
        "korean": "이 말의 의미를 알려 주세요."
      },
      {
        "japanese": "会議で自分の意見をはっきり述べました。",
        "reading": "かいぎ で じぶん の いけん を はっきり のべました。",
        "korean": "회의에서 자신의 의견을 분명히 말했습니다."
      }
    ]
  },
  {
    "id": "n4-shitsu",
    "kanji": "質",
    "level": "N4",
    "koreanMeaning": "바탕 질",
    "onyomi": [
      "シツ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "質問",
        "reading": "しつもん",
        "meaning": "질문"
      },
      {
        "word": "品質",
        "reading": "ひんしつ",
        "meaning": "품질"
      },
      {
        "word": "性質",
        "reading": "せいしつ",
        "meaning": "성질"
      }
    ],
    "examples": [
      {
        "japanese": "先生に質問があります。",
        "reading": "せんせい に しつもん が あります。",
        "korean": "선생님께 질문이 있습니다."
      },
      {
        "japanese": "この会社は商品の品質を重視しています。",
        "reading": "この かいしゃ は しょうひん の ひんしつ を じゅうし して います。",
        "korean": "이 회사는 상품의 품질을 중시하고 있습니다."
      }
    ]
  },
  {
    "id": "n4-shi",
    "kanji": "試",
    "level": "N4",
    "koreanMeaning": "시험할 시",
    "onyomi": [
      "シ"
    ],
    "kunyomi": [
      "こころみる",
      "ためす"
    ],
    "words": [
      {
        "word": "試験",
        "reading": "しけん",
        "meaning": "시험"
      },
      {
        "word": "試合",
        "reading": "しあい",
        "meaning": "경기"
      },
      {
        "word": "試す",
        "reading": "ためす",
        "meaning": "시험해 보다"
      }
    ],
    "examples": [
      {
        "japanese": "来週、日本語の試験があります。",
        "reading": "らいしゅう、にほんご の しけん が あります。",
        "korean": "다음 주에 일본어 시험이 있습니다."
      },
      {
        "japanese": "新しい方法を一度試してみましょう。",
        "reading": "あたらしい ほうほう を いちど ためして みましょう。",
        "korean": "새로운 방법을 한 번 시험해 봅시다."
      }
    ]
  },
  {
    "id": "n3-jo",
    "kanji": "乗",
    "level": "N3",
    "koreanMeaning": "탈 승",
    "onyomi": [
      "ジョウ"
    ],
    "kunyomi": [
      "のる",
      "のせる"
    ],
    "words": [
      {
        "word": "乗車",
        "reading": "じょうしゃ",
        "meaning": "승차"
      },
      {
        "word": "乗客",
        "reading": "じょうきゃく",
        "meaning": "승객"
      },
      {
        "word": "乗り換え",
        "reading": "のりかえ",
        "meaning": "환승"
      }
    ],
    "examples": [
      {
        "japanese": "毎朝、駅で電車に乗ります。",
        "reading": "まいあさ、えき で でんしゃ に のります。",
        "korean": "매일 아침 역에서 전철을 탑니다."
      },
      {
        "japanese": "次の駅で地下鉄に乗り換えてください。",
        "reading": "つぎ の えき で ちかてつ に のりかえて ください。",
        "korean": "다음 역에서 지하철로 갈아타 주세요."
      }
    ]
  },
  {
    "id": "n3-ko",
    "kanji": "降",
    "level": "N3",
    "koreanMeaning": "내릴 강",
    "onyomi": [
      "コウ"
    ],
    "kunyomi": [
      "おりる",
      "おろす",
      "ふる"
    ],
    "words": [
      {
        "word": "降車",
        "reading": "こうしゃ",
        "meaning": "하차"
      },
      {
        "word": "降水量",
        "reading": "こうすいりょう",
        "meaning": "강수량"
      },
      {
        "word": "以降",
        "reading": "いこう",
        "meaning": "이후"
      }
    ],
    "examples": [
      {
        "japanese": "午後から雨が降るそうです。",
        "reading": "ごご から あめ が ふる そう です。",
        "korean": "오후부터 비가 온다고 합니다."
      },
      {
        "japanese": "十時以降は建物に入れません。",
        "reading": "じゅうじ いこう は たてもの に はいれません。",
        "korean": "10시 이후에는 건물에 들어갈 수 없습니다."
      }
    ]
  },
  {
    "id": "n3-ketsu",
    "kanji": "結",
    "level": "N3",
    "koreanMeaning": "맺을 결",
    "onyomi": [
      "ケツ"
    ],
    "kunyomi": [
      "むすぶ"
    ],
    "words": [
      {
        "word": "結婚",
        "reading": "けっこん",
        "meaning": "결혼"
      },
      {
        "word": "結果",
        "reading": "けっか",
        "meaning": "결과"
      },
      {
        "word": "結ぶ",
        "reading": "むすぶ",
        "meaning": "맺다"
      }
    ],
    "examples": [
      {
        "japanese": "姉は来年結婚します。",
        "reading": "あね は らいねん けっこん します。",
        "korean": "언니는 내년에 결혼합니다."
      },
      {
        "japanese": "努力した結果、目標を達成できました。",
        "reading": "どりょく した けっか、もくひょう を たっせい できました。",
        "korean": "노력한 결과 목표를 달성할 수 있었습니다."
      }
    ]
  },
  {
    "id": "n3-sotsu",
    "kanji": "卒",
    "level": "N3",
    "koreanMeaning": "마칠 졸",
    "onyomi": [
      "ソツ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "卒業",
        "reading": "そつぎょう",
        "meaning": "졸업"
      },
      {
        "word": "卒業式",
        "reading": "そつぎょうしき",
        "meaning": "졸업식"
      },
      {
        "word": "大卒",
        "reading": "だいそつ",
        "meaning": "대졸"
      }
    ],
    "examples": [
      {
        "japanese": "兄は今年大学を卒業します。",
        "reading": "あに は ことし だいがく を そつぎょう します。",
        "korean": "형은 올해 대학교를 졸업합니다."
      },
      {
        "japanese": "卒業後は日本の会社に就職するつもりです。",
        "reading": "そつぎょうご は にほん の かいしゃ に しゅうしょく する つもり です。",
        "korean": "졸업 후에는 일본 회사에 취직할 생각입니다."
      }
    ]
  },
  {
    "id": "n3-shu",
    "kanji": "種",
    "level": "N3",
    "koreanMeaning": "씨 종",
    "onyomi": [
      "シュ"
    ],
    "kunyomi": [
      "たね"
    ],
    "words": [
      {
        "word": "種類",
        "reading": "しゅるい",
        "meaning": "종류"
      },
      {
        "word": "種目",
        "reading": "しゅもく",
        "meaning": "종목"
      },
      {
        "word": "一種",
        "reading": "いっしゅ",
        "meaning": "일종"
      }
    ],
    "examples": [
      {
        "japanese": "庭に花の種をまきました。",
        "reading": "にわ に はな の たね を まきました。",
        "korean": "정원에 꽃씨를 뿌렸습니다."
      },
      {
        "japanese": "この店では多くの種類の商品を扱っています。",
        "reading": "この みせ では おおく の しゅるい の しょうひん を あつかって います。",
        "korean": "이 가게에서는 많은 종류의 상품을 취급하고 있습니다."
      }
    ]
  },
  {
    "id": "ba-place-n4",
    "kanji": "場",
    "level": "N4",
    "koreanMeaning": "마당 장",
    "onyomi": [
      "ジョウ"
    ],
    "kunyomi": [
      "ば"
    ],
    "words": [
      {
        "word": "場所",
        "reading": "ばしょ",
        "meaning": "장소"
      },
      {
        "word": "会場",
        "reading": "かいじょう",
        "meaning": "행사장, 회장"
      },
      {
        "word": "場合",
        "reading": "ばあい",
        "meaning": "경우"
      }
    ],
    "examples": [
      {
        "japanese": "この場所で待ってください。",
        "reading": "この ばしょで まって ください。",
        "korean": "이 장소에서 기다려 주세요."
      },
      {
        "japanese": "雨の場合、試合は中止になります。",
        "reading": "あめの ばあい、しあいは ちゅうしに なります。",
        "korean": "비가 올 경우 경기는 취소됩니다."
      }
    ]
  },
  {
    "id": "dou-same-n4",
    "kanji": "同",
    "level": "N4",
    "koreanMeaning": "한가지 동",
    "onyomi": [
      "ドウ"
    ],
    "kunyomi": [
      "おなじ"
    ],
    "words": [
      {
        "word": "同じ",
        "reading": "おなじ",
        "meaning": "같음, 같은"
      },
      {
        "word": "同時",
        "reading": "どうじ",
        "meaning": "동시"
      },
      {
        "word": "同僚",
        "reading": "どうりょう",
        "meaning": "동료"
      }
    ],
    "examples": [
      {
        "japanese": "私も同じ意見です。",
        "reading": "わたしも おなじ いけんです。",
        "korean": "저도 같은 의견입니다."
      },
      {
        "japanese": "二つの仕事を同時に進めるのは難しいです。",
        "reading": "ふたつの しごとを どうじに すすめるのは むずかしいです。",
        "korean": "두 가지 일을 동시에 진행하는 것은 어렵습니다."
      }
    ]
  },
  {
    "id": "ho-walk-n4",
    "kanji": "歩",
    "level": "N4",
    "koreanMeaning": "걸음 보",
    "onyomi": [
      "ホ",
      "ブ"
    ],
    "kunyomi": [
      "あるく",
      "あゆむ"
    ],
    "words": [
      {
        "word": "歩く",
        "reading": "あるく",
        "meaning": "걷다"
      },
      {
        "word": "散歩",
        "reading": "さんぽ",
        "meaning": "산책"
      },
      {
        "word": "一歩",
        "reading": "いっぽ",
        "meaning": "한 걸음"
      }
    ],
    "examples": [
      {
        "japanese": "毎朝、駅まで歩きます。",
        "reading": "まいあさ、えきまで あるきます。",
        "korean": "매일 아침 역까지 걸어갑니다."
      },
      {
        "japanese": "目標に向かって一歩ずつ歩んでいます。",
        "reading": "もくひょうに むかって いっぽずつ あゆんで います。",
        "korean": "목표를 향해 한 걸음씩 나아가고 있습니다."
      }
    ]
  },
  {
    "id": "aku-bad-n4",
    "kanji": "悪",
    "level": "N4",
    "koreanMeaning": "악할 악",
    "onyomi": [
      "アク"
    ],
    "kunyomi": [
      "わるい"
    ],
    "words": [
      {
        "word": "悪い",
        "reading": "わるい",
        "meaning": "나쁘다"
      },
      {
        "word": "最悪",
        "reading": "さいあく",
        "meaning": "최악"
      },
      {
        "word": "悪化",
        "reading": "あっか",
        "meaning": "악화"
      }
    ],
    "examples": [
      {
        "japanese": "今日は気分が悪いです。",
        "reading": "きょうは きぶんが わるいです。",
        "korean": "오늘은 기분이 좋지 않습니다."
      },
      {
        "japanese": "天候が悪化したため、出発を延期しました。",
        "reading": "てんこうが あっかした ため、しゅっぱつを えんきしました。",
        "korean": "날씨가 악화되어 출발을 연기했습니다."
      }
    ]
  },
  {
    "id": "do-degree-n4",
    "kanji": "度",
    "level": "N4",
    "koreanMeaning": "법도 도",
    "onyomi": [
      "ド"
    ],
    "kunyomi": [
      "たび"
    ],
    "words": [
      {
        "word": "今度",
        "reading": "こんど",
        "meaning": "이번, 다음번"
      },
      {
        "word": "温度",
        "reading": "おんど",
        "meaning": "온도"
      },
      {
        "word": "程度",
        "reading": "ていど",
        "meaning": "정도"
      }
    ],
    "examples": [
      {
        "japanese": "今度の日曜日に会いましょう。",
        "reading": "こんどの にちようびに あいましょう。",
        "korean": "이번 일요일에 만납시다."
      },
      {
        "japanese": "部屋の温度を適当な程度に保ってください。",
        "reading": "へやの おんどを てきとうな ていどに たもって ください。",
        "korean": "방의 온도를 적당한 수준으로 유지해 주세요."
      }
    ]
  },
  {
    "id": "ken-matter-n3",
    "kanji": "件",
    "level": "N3",
    "koreanMeaning": "물건 건",
    "onyomi": [
      "ケン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "事件",
        "reading": "じけん",
        "meaning": "사건"
      },
      {
        "word": "条件",
        "reading": "じょうけん",
        "meaning": "조건"
      },
      {
        "word": "用件",
        "reading": "ようけん",
        "meaning": "용건"
      }
    ],
    "examples": [
      {
        "japanese": "先生に用件を伝えました。",
        "reading": "せんせいに ようけんを つたえました。",
        "korean": "선생님께 용건을 전했습니다."
      },
      {
        "japanese": "この条件に合う人を探しています。",
        "reading": "この じょうけんに あう ひとを さがして います。",
        "korean": "이 조건에 맞는 사람을 찾고 있습니다."
      }
    ]
  },
  {
    "id": "satsu-observe-n3",
    "kanji": "察",
    "level": "N3",
    "koreanMeaning": "살필 찰",
    "onyomi": [
      "サツ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "警察",
        "reading": "けいさつ",
        "meaning": "경찰"
      },
      {
        "word": "観察",
        "reading": "かんさつ",
        "meaning": "관찰"
      },
      {
        "word": "察する",
        "reading": "さっする",
        "meaning": "헤아리다, 짐작하다"
      }
    ],
    "examples": [
      {
        "japanese": "警察に連絡してください。",
        "reading": "けいさつに れんらくして ください。",
        "korean": "경찰에 연락해 주세요."
      },
      {
        "japanese": "彼の表情から不安を察することができました。",
        "reading": "かれの ひょうじょうから ふあんを さっする ことが できました。",
        "korean": "그의 표정에서 불안을 헤아릴 수 있었습니다."
      }
    ]
  },
  {
    "id": "nou-ability-n3",
    "kanji": "能",
    "level": "N3",
    "koreanMeaning": "능할 능",
    "onyomi": [
      "ノウ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "能力",
        "reading": "のうりょく",
        "meaning": "능력"
      },
      {
        "word": "可能",
        "reading": "かのう",
        "meaning": "가능"
      },
      {
        "word": "機能",
        "reading": "きのう",
        "meaning": "기능"
      }
    ],
    "examples": [
      {
        "japanese": "この機械には便利な機能があります。",
        "reading": "この きかいには べんりな きのうが あります。",
        "korean": "이 기계에는 편리한 기능이 있습니다."
      },
      {
        "japanese": "経験を積めば、自分の能力をさらに伸ばすことが可能です。",
        "reading": "けいけんを つめば、じぶんの のうりょくを さらに のばす ことが かのうです。",
        "korean": "경험을 쌓으면 자신의 능력을 더욱 키울 수 있습니다."
      }
    ]
  },
  {
    "id": "you-contain-n3",
    "kanji": "容",
    "level": "N3",
    "koreanMeaning": "얼굴 용",
    "onyomi": [
      "ヨウ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "内容",
        "reading": "ないよう",
        "meaning": "내용"
      },
      {
        "word": "容易",
        "reading": "ようい",
        "meaning": "용이함, 쉬움"
      },
      {
        "word": "容器",
        "reading": "ようき",
        "meaning": "용기, 그릇"
      }
    ],
    "examples": [
      {
        "japanese": "箱の内容を確認しました。",
        "reading": "はこの ないようを かくにんしました。",
        "korean": "상자의 내용을 확인했습니다."
      },
      {
        "japanese": "この容器は熱に強く、容易には壊れません。",
        "reading": "この ようきは ねつに つよく、よういには こわれません。",
        "korean": "이 용기는 열에 강해서 쉽게 깨지지 않습니다."
      }
    ]
  },
  {
    "id": "ei-shadow-n3",
    "kanji": "影",
    "level": "N3",
    "koreanMeaning": "그림자 영",
    "onyomi": [
      "エイ"
    ],
    "kunyomi": [
      "かげ"
    ],
    "words": [
      {
        "word": "影",
        "reading": "かげ",
        "meaning": "그림자"
      },
      {
        "word": "影響",
        "reading": "えいきょう",
        "meaning": "영향"
      },
      {
        "word": "撮影",
        "reading": "さつえい",
        "meaning": "촬영"
      }
    ],
    "examples": [
      {
        "japanese": "木の影で少し休みました。",
        "reading": "きの かげで すこし やすみました。",
        "korean": "나무 그늘에서 잠시 쉬었습니다."
      },
      {
        "japanese": "その政策は地域の生活に大きな影響を与えました。",
        "reading": "その せいさくは ちいきの せいかつに おおきな えいきょうを あたえました。",
        "korean": "그 정책은 지역 생활에 큰 영향을 미쳤습니다."
      }
    ]
  },
  {
    "id": "voice-sei",
    "kanji": "声",
    "level": "N4",
    "koreanMeaning": "소리 성",
    "onyomi": [
      "セイ"
    ],
    "kunyomi": [
      "こえ",
      "こわ"
    ],
    "words": [
      {
        "word": "声",
        "reading": "こえ",
        "meaning": "목소리"
      },
      {
        "word": "大声",
        "reading": "おおごえ",
        "meaning": "큰 소리"
      },
      {
        "word": "音声",
        "reading": "おんせい",
        "meaning": "음성"
      }
    ],
    "examples": [
      {
        "japanese": "大きな声で話してください。",
        "reading": "おおきな こえで はなして ください。",
        "korean": "큰 소리로 말해 주세요."
      },
      {
        "japanese": "電話の音声が途中で聞こえなくなった。",
        "reading": "でんわの おんせいが とちゅうで きこえなく なった。",
        "korean": "전화 음성이 도중에 들리지 않게 되었다."
      }
    ]
  },
  {
    "id": "face-gan",
    "kanji": "顔",
    "level": "N4",
    "koreanMeaning": "얼굴 안",
    "onyomi": [
      "ガン"
    ],
    "kunyomi": [
      "かお"
    ],
    "words": [
      {
        "word": "顔",
        "reading": "かお",
        "meaning": "얼굴"
      },
      {
        "word": "笑顔",
        "reading": "えがお",
        "meaning": "웃는 얼굴, 미소"
      },
      {
        "word": "洗顔",
        "reading": "せんがん",
        "meaning": "세안"
      }
    ],
    "examples": [
      {
        "japanese": "朝、顔を洗います。",
        "reading": "あさ、かおを あらいます。",
        "korean": "아침에 얼굴을 씻습니다."
      },
      {
        "japanese": "彼女は笑顔で客を迎えた。",
        "reading": "かのじょは えがおで きゃくを むかえた。",
        "korean": "그녀는 미소로 손님을 맞이했다."
      }
    ]
  },
  {
    "id": "head-tou",
    "kanji": "頭",
    "level": "N4",
    "koreanMeaning": "머리 두",
    "onyomi": [
      "トウ",
      "ズ"
    ],
    "kunyomi": [
      "あたま",
      "かしら"
    ],
    "words": [
      {
        "word": "頭",
        "reading": "あたま",
        "meaning": "머리"
      },
      {
        "word": "先頭",
        "reading": "せんとう",
        "meaning": "선두, 맨 앞"
      },
      {
        "word": "頭痛",
        "reading": "ずつう",
        "meaning": "두통"
      }
    ],
    "examples": [
      {
        "japanese": "今日は少し頭が痛いです。",
        "reading": "きょうは すこし あたまが いたいです。",
        "korean": "오늘은 머리가 조금 아픕니다."
      },
      {
        "japanese": "彼は列の先頭に立っていた。",
        "reading": "かれは れつの せんとうに たって いた。",
        "korean": "그는 줄의 맨 앞에 서 있었다."
      }
    ]
  },
  {
    "id": "goods-hin",
    "kanji": "品",
    "level": "N4",
    "koreanMeaning": "물건 품",
    "onyomi": [
      "ヒン"
    ],
    "kunyomi": [
      "しな"
    ],
    "words": [
      {
        "word": "商品",
        "reading": "しょうひん",
        "meaning": "상품"
      },
      {
        "word": "品質",
        "reading": "ひんしつ",
        "meaning": "품질"
      },
      {
        "word": "作品",
        "reading": "さくひん",
        "meaning": "작품"
      }
    ],
    "examples": [
      {
        "japanese": "この商品は人気があります。",
        "reading": "この しょうひんは にんきが あります。",
        "korean": "이 상품은 인기가 있습니다."
      },
      {
        "japanese": "値段より品質を重視して選びました。",
        "reading": "ねだんより ひんしつを じゅうしして えらびました。",
        "korean": "가격보다 품질을 중시해서 골랐습니다."
      }
    ]
  },
  {
    "id": "convenience-ben",
    "kanji": "便",
    "level": "N4",
    "koreanMeaning": "편할 편",
    "onyomi": [
      "ベン",
      "ビン"
    ],
    "kunyomi": [
      "たより"
    ],
    "words": [
      {
        "word": "便利",
        "reading": "べんり",
        "meaning": "편리함"
      },
      {
        "word": "郵便",
        "reading": "ゆうびん",
        "meaning": "우편"
      },
      {
        "word": "便り",
        "reading": "たより",
        "meaning": "소식, 편지"
      }
    ],
    "examples": [
      {
        "japanese": "駅の近くは便利です。",
        "reading": "えきの ちかくは べんりです。",
        "korean": "역 근처는 편리합니다."
      },
      {
        "japanese": "海外にいる友人から便りが届いた。",
        "reading": "かいがいに いる ゆうじんから たよりが とどいた。",
        "korean": "해외에 있는 친구에게서 소식이 왔다."
      }
    ]
  },
  {
    "id": "deliberation-gi",
    "kanji": "議",
    "level": "N3",
    "koreanMeaning": "의논할 의",
    "onyomi": [
      "ギ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "会議",
        "reading": "かいぎ",
        "meaning": "회의"
      },
      {
        "word": "議員",
        "reading": "ぎいん",
        "meaning": "의원"
      },
      {
        "word": "議論",
        "reading": "ぎろん",
        "meaning": "의논, 토론"
      }
    ],
    "examples": [
      {
        "japanese": "午後に会議があります。",
        "reading": "ごごに かいぎが あります。",
        "korean": "오후에 회의가 있습니다."
      },
      {
        "japanese": "その問題について議論を続ける必要がある。",
        "reading": "その もんだいに ついて ぎろんを つづける ひつようが ある。",
        "korean": "그 문제에 관해 논의를 계속할 필요가 있다."
      }
    ]
  },
  {
    "id": "authority-ken",
    "kanji": "権",
    "level": "N3",
    "koreanMeaning": "권세 권",
    "onyomi": [
      "ケン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "権利",
        "reading": "けんり",
        "meaning": "권리"
      },
      {
        "word": "人権",
        "reading": "じんけん",
        "meaning": "인권"
      },
      {
        "word": "権力",
        "reading": "けんりょく",
        "meaning": "권력"
      }
    ],
    "examples": [
      {
        "japanese": "誰にでも学ぶ権利があります。",
        "reading": "だれにでも まなぶ けんりが あります。",
        "korean": "누구에게나 배울 권리가 있습니다."
      },
      {
        "japanese": "基本的な人権は法律によって保障されている。",
        "reading": "きほんてきな じんけんは ほうりつに よって ほしょうされて いる。",
        "korean": "기본적인 인권은 법률에 의해 보장되어 있다."
      }
    ]
  },
  {
    "id": "system-sei",
    "kanji": "制",
    "level": "N3",
    "koreanMeaning": "절제할 제",
    "onyomi": [
      "セイ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "制度",
        "reading": "せいど",
        "meaning": "제도"
      },
      {
        "word": "制限",
        "reading": "せいげん",
        "meaning": "제한"
      },
      {
        "word": "強制",
        "reading": "きょうせい",
        "meaning": "강제"
      }
    ],
    "examples": [
      {
        "japanese": "この制度は来年から変わります。",
        "reading": "この せいどは らいねんから かわります。",
        "korean": "이 제도는 내년부터 바뀝니다."
      },
      {
        "japanese": "会場への入場には年齢制限が設けられている。",
        "reading": "かいじょうへの にゅうじょうには ねんれいせいげんが もうけられて いる。",
        "korean": "행사장 입장에는 연령 제한이 마련되어 있다."
      }
    ]
  },
  {
    "id": "government-sei",
    "kanji": "政",
    "level": "N3",
    "koreanMeaning": "정사 정",
    "onyomi": [
      "セイ",
      "ショウ"
    ],
    "kunyomi": [
      "まつりごと"
    ],
    "words": [
      {
        "word": "政治",
        "reading": "せいじ",
        "meaning": "정치"
      },
      {
        "word": "政府",
        "reading": "せいふ",
        "meaning": "정부"
      },
      {
        "word": "行政",
        "reading": "ぎょうせい",
        "meaning": "행정"
      }
    ],
    "examples": [
      {
        "japanese": "兄は大学で政治を学んでいます。",
        "reading": "あには だいがくで せいじを まなんで います。",
        "korean": "형은 대학에서 정치를 공부하고 있습니다."
      },
      {
        "japanese": "政府は新しい経済対策を発表した。",
        "reading": "せいふは あたらしい けいざいたいさくを はっぴょうした。",
        "korean": "정부는 새로운 경제 대책을 발표했다."
      }
    ]
  },
  {
    "id": "theory-ron",
    "kanji": "論",
    "level": "N3",
    "koreanMeaning": "논할 론",
    "onyomi": [
      "ロン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "議論",
        "reading": "ぎろん",
        "meaning": "의논, 토론"
      },
      {
        "word": "結論",
        "reading": "けつろん",
        "meaning": "결론"
      },
      {
        "word": "理論",
        "reading": "りろん",
        "meaning": "이론"
      }
    ],
    "examples": [
      {
        "japanese": "話し合って結論を出しましょう。",
        "reading": "はなしあって けつろんを だしましょう。",
        "korean": "서로 이야기해서 결론을 냅시다."
      },
      {
        "japanese": "この理論を実際の問題に応用するのは難しい。",
        "reading": "この りろんを じっさいの もんだいに おうようするのは むずかしい。",
        "korean": "이 이론을 실제 문제에 응용하는 것은 어렵다."
      }
    ]
  },
  {
    "id": "n4-i-medicine",
    "kanji": "医",
    "level": "N4",
    "koreanMeaning": "의원 의",
    "onyomi": [
      "イ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "医者",
        "reading": "いしゃ",
        "meaning": "의사"
      },
      {
        "word": "医学",
        "reading": "いがく",
        "meaning": "의학"
      },
      {
        "word": "医療",
        "reading": "いりょう",
        "meaning": "의료"
      }
    ],
    "examples": [
      {
        "japanese": "兄は医者です。",
        "reading": "あには いしゃです。",
        "korean": "형은 의사입니다."
      },
      {
        "japanese": "この地域では医療サービスが不足しています。",
        "reading": "この ちいきでは いりょうサービスが ふそくして います。",
        "korean": "이 지역에서는 의료 서비스가 부족합니다."
      }
    ]
  },
  {
    "id": "n4-sha-copy",
    "kanji": "写",
    "level": "N4",
    "koreanMeaning": "베낄 사",
    "onyomi": [
      "シャ"
    ],
    "kunyomi": [
      "うつす",
      "うつる"
    ],
    "words": [
      {
        "word": "写真",
        "reading": "しゃしん",
        "meaning": "사진"
      },
      {
        "word": "写す",
        "reading": "うつす",
        "meaning": "베끼다, 촬영하다"
      },
      {
        "word": "写る",
        "reading": "うつる",
        "meaning": "사진에 찍히다"
      }
    ],
    "examples": [
      {
        "japanese": "ここで写真を写しましょう。",
        "reading": "ここで しゃしんを うつしましょう。",
        "korean": "여기서 사진을 찍읍시다."
      },
      {
        "japanese": "暗くて、顔がきれいに写りませんでした。",
        "reading": "くらくて、かおが きれいに うつりませんでした。",
        "korean": "어두워서 얼굴이 선명하게 찍히지 않았습니다."
      }
    ]
  },
  {
    "id": "n4-shin-true",
    "kanji": "真",
    "level": "N4",
    "koreanMeaning": "참 진",
    "onyomi": [
      "シン"
    ],
    "kunyomi": [
      "ま"
    ],
    "words": [
      {
        "word": "写真",
        "reading": "しゃしん",
        "meaning": "사진"
      },
      {
        "word": "真面目",
        "reading": "まじめ",
        "meaning": "성실함, 진지함"
      },
      {
        "word": "真っ白",
        "reading": "まっしろ",
        "meaning": "새하얌"
      }
    ],
    "examples": [
      {
        "japanese": "妹は真面目な学生です。",
        "reading": "いもうとは まじめな がくせいです。",
        "korean": "여동생은 성실한 학생입니다."
      },
      {
        "japanese": "朝になると、町は雪で真っ白になっていました。",
        "reading": "あさに なると、まちは ゆきで まっしろに なって いました。",
        "korean": "아침이 되자 마을은 눈으로 새하얗게 변해 있었습니다."
      }
    ]
  },
  {
    "id": "n4-ko-public",
    "kanji": "公",
    "level": "N4",
    "koreanMeaning": "공평할 공",
    "onyomi": [
      "コウ"
    ],
    "kunyomi": [
      "おおやけ"
    ],
    "words": [
      {
        "word": "公園",
        "reading": "こうえん",
        "meaning": "공원"
      },
      {
        "word": "公共",
        "reading": "こうきょう",
        "meaning": "공공"
      },
      {
        "word": "公開",
        "reading": "こうかい",
        "meaning": "공개"
      }
    ],
    "examples": [
      {
        "japanese": "子どもたちが公園で遊んでいます。",
        "reading": "こどもたちが こうえんで あそんで います。",
        "korean": "아이들이 공원에서 놀고 있습니다."
      },
      {
        "japanese": "その映画は来月、全国で公開されます。",
        "reading": "その えいがは らいげつ、ぜんこくで こうかいされます。",
        "korean": "그 영화는 다음 달 전국에서 공개됩니다."
      }
    ]
  },
  {
    "id": "n4-min-people",
    "kanji": "民",
    "level": "N4",
    "koreanMeaning": "백성 민",
    "onyomi": [
      "ミン"
    ],
    "kunyomi": [
      "たみ"
    ],
    "words": [
      {
        "word": "国民",
        "reading": "こくみん",
        "meaning": "국민"
      },
      {
        "word": "市民",
        "reading": "しみん",
        "meaning": "시민"
      },
      {
        "word": "民間",
        "reading": "みんかん",
        "meaning": "민간"
      }
    ],
    "examples": [
      {
        "japanese": "多くの市民が祭りに参加しました。",
        "reading": "おおくの しみんが まつりに さんかしました。",
        "korean": "많은 시민이 축제에 참가했습니다."
      },
      {
        "japanese": "この計画は民間の会社と協力して進められています。",
        "reading": "この けいかくは みんかんの かいしゃと きょうりょくして すすめられて います。",
        "korean": "이 계획은 민간 회사와 협력하여 추진되고 있습니다."
      }
    ]
  },
  {
    "id": "n3-gi-skill",
    "kanji": "技",
    "level": "N3",
    "koreanMeaning": "재주 기",
    "onyomi": [
      "ギ"
    ],
    "kunyomi": [
      "わざ"
    ],
    "words": [
      {
        "word": "技術",
        "reading": "ぎじゅつ",
        "meaning": "기술"
      },
      {
        "word": "演技",
        "reading": "えんぎ",
        "meaning": "연기"
      },
      {
        "word": "特技",
        "reading": "とくぎ",
        "meaning": "특기"
      }
    ],
    "examples": [
      {
        "japanese": "私の特技は料理です。",
        "reading": "わたしの とくぎは りょうりです。",
        "korean": "제 특기는 요리입니다."
      },
      {
        "japanese": "新しい技術を学ぶには、時間と経験が必要です。",
        "reading": "あたらしい ぎじゅつを まなぶには、じかんと けいけんが ひつようです。",
        "korean": "새로운 기술을 배우려면 시간과 경험이 필요합니다."
      }
    ]
  },
  {
    "id": "n3-jutsu-art",
    "kanji": "術",
    "level": "N3",
    "koreanMeaning": "재주 술",
    "onyomi": [
      "ジュツ"
    ],
    "kunyomi": [
      "すべ"
    ],
    "words": [
      {
        "word": "技術",
        "reading": "ぎじゅつ",
        "meaning": "기술"
      },
      {
        "word": "手術",
        "reading": "しゅじゅつ",
        "meaning": "수술"
      },
      {
        "word": "美術",
        "reading": "びじゅつ",
        "meaning": "미술"
      }
    ],
    "examples": [
      {
        "japanese": "姉は大学で美術を学んでいます。",
        "reading": "あねは だいがくで びじゅつを まなんで います。",
        "korean": "누나는 대학에서 미술을 배우고 있습니다."
      },
      {
        "japanese": "手術が無事に終わったと聞いて、安心しました。",
        "reading": "しゅじゅつが ぶじに おわったと きいて、あんしんしました。",
        "korean": "수술이 무사히 끝났다고 들어서 안심했습니다."
      }
    ]
  },
  {
    "id": "n3-kan-pipe",
    "kanji": "管",
    "level": "N3",
    "koreanMeaning": "대롱 관",
    "onyomi": [
      "カン"
    ],
    "kunyomi": [
      "くだ"
    ],
    "words": [
      {
        "word": "管理",
        "reading": "かんり",
        "meaning": "관리"
      },
      {
        "word": "水道管",
        "reading": "すいどうかん",
        "meaning": "수도관"
      },
      {
        "word": "保管",
        "reading": "ほかん",
        "meaning": "보관"
      }
    ],
    "examples": [
      {
        "japanese": "大切な書類はここで保管します。",
        "reading": "たいせつな しょるいは ここで ほかんします。",
        "korean": "중요한 서류는 이곳에 보관합니다."
      },
      {
        "japanese": "古い水道管を交換する工事が行われています。",
        "reading": "ふるい すいどうかんを こうかんする こうじが おこなわれて います。",
        "korean": "낡은 수도관을 교체하는 공사가 진행되고 있습니다."
      }
    ]
  },
  {
    "id": "n3-setsu-connect",
    "kanji": "接",
    "level": "N3",
    "koreanMeaning": "이을 접",
    "onyomi": [
      "セツ"
    ],
    "kunyomi": [
      "つぐ"
    ],
    "words": [
      {
        "word": "接続",
        "reading": "せつぞく",
        "meaning": "접속, 연결"
      },
      {
        "word": "接客",
        "reading": "せっきゃく",
        "meaning": "접객, 손님 응대"
      },
      {
        "word": "直接",
        "reading": "ちょくせつ",
        "meaning": "직접"
      }
    ],
    "examples": [
      {
        "japanese": "駅で友達に直接会いました。",
        "reading": "えきで ともだちに ちょくせつ あいました。",
        "korean": "역에서 친구를 직접 만났습니다."
      },
      {
        "japanese": "インターネットに接続できない場合は、設定を確認してください。",
        "reading": "インターネットに せつぞくできない ばあいは、せっていを かくにんして ください。",
        "korean": "인터넷에 연결할 수 없는 경우에는 설정을 확인해 주세요."
      }
    ]
  },
  {
    "id": "n3-yu-reason",
    "kanji": "由",
    "level": "N3",
    "koreanMeaning": "말미암을 유",
    "onyomi": [
      "ユ",
      "ユウ"
    ],
    "kunyomi": [
      "よし"
    ],
    "words": [
      {
        "word": "理由",
        "reading": "りゆう",
        "meaning": "이유"
      },
      {
        "word": "自由",
        "reading": "じゆう",
        "meaning": "자유"
      },
      {
        "word": "経由",
        "reading": "けいゆ",
        "meaning": "경유"
      }
    ],
    "examples": [
      {
        "japanese": "遅れた理由を教えてください。",
        "reading": "おくれた りゆうを おしえて ください。",
        "korean": "늦은 이유를 알려 주세요."
      },
      {
        "japanese": "大阪を経由して、福岡まで行く予定です。",
        "reading": "おおさかを けいゆして、ふくおかまで いく よていです。",
        "korean": "오사카를 경유해서 후쿠오카까지 갈 예정입니다."
      }
    ]
  },
  {
    "id": "kiru-setsu",
    "kanji": "切",
    "level": "N4",
    "koreanMeaning": "끊을 절",
    "onyomi": [
      "セツ",
      "サイ"
    ],
    "kunyomi": [
      "きる",
      "きれる"
    ],
    "words": [
      {
        "word": "切る",
        "reading": "きる",
        "meaning": "자르다, 끊다"
      },
      {
        "word": "大切",
        "reading": "たいせつ",
        "meaning": "소중함, 중요함"
      },
      {
        "word": "親切",
        "reading": "しんせつ",
        "meaning": "친절함"
      }
    ],
    "examples": [
      {
        "japanese": "紙を半分に切りました。",
        "reading": "かみ を はんぶん に きりました。",
        "korean": "종이를 반으로 잘랐습니다."
      },
      {
        "japanese": "健康の大切さに気づきました。",
        "reading": "けんこう の たいせつさ に きづきました。",
        "korean": "건강의 소중함을 깨달았습니다."
      }
    ]
  },
  {
    "id": "aji-mi",
    "kanji": "味",
    "level": "N4",
    "koreanMeaning": "맛 미",
    "onyomi": [
      "ミ"
    ],
    "kunyomi": [
      "あじ",
      "あじわう"
    ],
    "words": [
      {
        "word": "味",
        "reading": "あじ",
        "meaning": "맛"
      },
      {
        "word": "意味",
        "reading": "いみ",
        "meaning": "의미"
      },
      {
        "word": "趣味",
        "reading": "しゅみ",
        "meaning": "취미"
      }
    ],
    "examples": [
      {
        "japanese": "このスープは味が少し薄いです。",
        "reading": "この スープ は あじ が すこし うすい です。",
        "korean": "이 수프는 맛이 조금 싱겁습니다."
      },
      {
        "japanese": "言葉の意味を辞書で調べました。",
        "reading": "ことば の いみ を じしょ で しらべました。",
        "korean": "단어의 의미를 사전에서 찾아보았습니다."
      }
    ]
  },
  {
    "id": "kazoku-zoku",
    "kanji": "族",
    "level": "N4",
    "koreanMeaning": "겨레 족",
    "onyomi": [
      "ゾク"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "家族",
        "reading": "かぞく",
        "meaning": "가족"
      },
      {
        "word": "民族",
        "reading": "みんぞく",
        "meaning": "민족"
      },
      {
        "word": "水族館",
        "reading": "すいぞくかん",
        "meaning": "수족관"
      }
    ],
    "examples": [
      {
        "japanese": "家族と一緒に夕食を食べます。",
        "reading": "かぞく と いっしょ に ゆうしょく を たべます。",
        "korean": "가족과 함께 저녁을 먹습니다."
      },
      {
        "japanese": "地域によって民族の文化は異なります。",
        "reading": "ちいき に よって みんぞく の ぶんか は ことなります。",
        "korean": "지역에 따라 민족의 문화는 다릅니다."
      }
    ]
  },
  {
    "id": "yakata-kan",
    "kanji": "館",
    "level": "N4",
    "koreanMeaning": "집 관",
    "onyomi": [
      "カン"
    ],
    "kunyomi": [
      "やかた"
    ],
    "words": [
      {
        "word": "図書館",
        "reading": "としょかん",
        "meaning": "도서관"
      },
      {
        "word": "映画館",
        "reading": "えいがかん",
        "meaning": "영화관"
      },
      {
        "word": "旅館",
        "reading": "りょかん",
        "meaning": "일본식 여관"
      }
    ],
    "examples": [
      {
        "japanese": "午後、図書館で本を読みます。",
        "reading": "ごご、としょかん で ほん を よみます。",
        "korean": "오후에 도서관에서 책을 읽습니다."
      },
      {
        "japanese": "駅の近くに新しい映画館ができました。",
        "reading": "えき の ちかく に あたらしい えいがかん が できました。",
        "korean": "역 근처에 새 영화관이 생겼습니다."
      }
    ]
  },
  {
    "id": "eigo-ei",
    "kanji": "英",
    "level": "N4",
    "koreanMeaning": "꽃부리 영",
    "onyomi": [
      "エイ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "英語",
        "reading": "えいご",
        "meaning": "영어"
      },
      {
        "word": "英国",
        "reading": "えいこく",
        "meaning": "영국"
      },
      {
        "word": "英文",
        "reading": "えいぶん",
        "meaning": "영문, 영어 문장"
      }
    ],
    "examples": [
      {
        "japanese": "妹は毎日英語を勉強しています。",
        "reading": "いもうと は まいにち えいご を べんきょう して います。",
        "korean": "여동생은 매일 영어를 공부하고 있습니다."
      },
      {
        "japanese": "この英文を自然な日本語に訳してください。",
        "reading": "この えいぶん を しぜんな にほんご に やくして ください。",
        "korean": "이 영문을 자연스러운 일본어로 번역해 주세요."
      }
    ]
  },
  {
    "id": "akinau-sho",
    "kanji": "商",
    "level": "N3",
    "koreanMeaning": "장사 상",
    "onyomi": [
      "ショウ"
    ],
    "kunyomi": [
      "あきなう"
    ],
    "words": [
      {
        "word": "商品",
        "reading": "しょうひん",
        "meaning": "상품"
      },
      {
        "word": "商店",
        "reading": "しょうてん",
        "meaning": "상점"
      },
      {
        "word": "商売",
        "reading": "しょうばい",
        "meaning": "장사, 사업"
      }
    ],
    "examples": [
      {
        "japanese": "この店は外国の商品も売っています。",
        "reading": "この みせ は がいこく の しょうひん も うって います。",
        "korean": "이 가게는 외국 상품도 판매합니다."
      },
      {
        "japanese": "祖父は長年この町で商売をしてきました。",
        "reading": "そふ は ながねん この まち で しょうばい を して きました。",
        "korean": "할아버지는 오랫동안 이 동네에서 장사를 해 오셨습니다."
      }
    ]
  },
  {
    "id": "toru-shu",
    "kanji": "取",
    "level": "N3",
    "koreanMeaning": "가질 취",
    "onyomi": [
      "シュ"
    ],
    "kunyomi": [
      "とる"
    ],
    "words": [
      {
        "word": "取る",
        "reading": "とる",
        "meaning": "잡다, 취하다"
      },
      {
        "word": "受け取る",
        "reading": "うけとる",
        "meaning": "받다, 수령하다"
      },
      {
        "word": "取り消す",
        "reading": "とりけす",
        "meaning": "취소하다, 철회하다"
      }
    ],
    "examples": [
      {
        "japanese": "机の上から本を取ってください。",
        "reading": "つくえ の うえ から ほん を とって ください。",
        "korean": "책상 위에서 책을 집어 주세요."
      },
      {
        "japanese": "都合が悪くなったので、予約を取り消しました。",
        "reading": "つごう が わるく なった ので、よやく を とりけしました。",
        "korean": "사정이 여의치 않게 되어 예약을 취소했습니다."
      }
    ]
  },
  {
    "id": "kieru-sho",
    "kanji": "消",
    "level": "N3",
    "koreanMeaning": "사라질 소",
    "onyomi": [
      "ショウ"
    ],
    "kunyomi": [
      "けす",
      "きえる"
    ],
    "words": [
      {
        "word": "消す",
        "reading": "けす",
        "meaning": "끄다, 지우다"
      },
      {
        "word": "消える",
        "reading": "きえる",
        "meaning": "꺼지다, 사라지다"
      },
      {
        "word": "消費",
        "reading": "しょうひ",
        "meaning": "소비"
      }
    ],
    "examples": [
      {
        "japanese": "部屋を出る前に電気を消してください。",
        "reading": "へや を でる まえ に でんき を けして ください。",
        "korean": "방을 나가기 전에 불을 꺼 주세요."
      },
      {
        "japanese": "電気の消費を減らす方法を考えています。",
        "reading": "でんき の しょうひ を へらす ほうほう を かんがえて います。",
        "korean": "전기 소비를 줄이는 방법을 생각하고 있습니다."
      }
    ]
  },
  {
    "id": "tsutaeru-den",
    "kanji": "伝",
    "level": "N3",
    "koreanMeaning": "전할 전",
    "onyomi": [
      "デン"
    ],
    "kunyomi": [
      "つたえる",
      "つたわる"
    ],
    "words": [
      {
        "word": "伝える",
        "reading": "つたえる",
        "meaning": "전하다"
      },
      {
        "word": "伝わる",
        "reading": "つたわる",
        "meaning": "전해지다"
      },
      {
        "word": "伝統",
        "reading": "でんとう",
        "meaning": "전통"
      }
    ],
    "examples": [
      {
        "japanese": "先生にこの知らせを伝えてください。",
        "reading": "せんせい に この しらせ を つたえて ください。",
        "korean": "선생님께 이 소식을 전해 주세요."
      },
      {
        "japanese": "この地域には古い伝統が今も残っています。",
        "reading": "この ちいき には ふるい でんとう が いま も のこって います。",
        "korean": "이 지역에는 오랜 전통이 지금도 남아 있습니다."
      }
    ]
  },
  {
    "id": "naru-sei",
    "kanji": "成",
    "level": "N3",
    "koreanMeaning": "이룰 성",
    "onyomi": [
      "セイ"
    ],
    "kunyomi": [
      "なる",
      "なす"
    ],
    "words": [
      {
        "word": "成功",
        "reading": "せいこう",
        "meaning": "성공"
      },
      {
        "word": "成長",
        "reading": "せいちょう",
        "meaning": "성장"
      },
      {
        "word": "完成",
        "reading": "かんせい",
        "meaning": "완성"
      }
    ],
    "examples": [
      {
        "japanese": "弟は一年でずいぶん成長しました。",
        "reading": "おとうと は いちねん で ずいぶん せいちょう しました。",
        "korean": "남동생은 일 년 사이에 많이 성장했습니다."
      },
      {
        "japanese": "多くの人の協力によって、計画が無事に完成しました。",
        "reading": "おおく の ひと の きょうりょく に よって、けいかく が ぶじ に かんせい しました。",
        "korean": "많은 사람의 협력으로 계획이 무사히 완성되었습니다."
      }
    ]
  },
  {
    "id": "n4-shi-serve",
    "kanji": "仕",
    "level": "N4",
    "koreanMeaning": "섬길 사",
    "onyomi": [
      "シ",
      "ジ"
    ],
    "kunyomi": [
      "つかえる"
    ],
    "words": [
      {
        "word": "仕事",
        "reading": "しごと",
        "meaning": "일, 업무"
      },
      {
        "word": "仕方",
        "reading": "しかた",
        "meaning": "방법, 방식"
      },
      {
        "word": "奉仕",
        "reading": "ほうし",
        "meaning": "봉사"
      }
    ],
    "examples": [
      {
        "japanese": "私は毎日、会社で仕事をします。",
        "reading": "わたしは まいにち、かいしゃで しごとを します。",
        "korean": "저는 매일 회사에서 일합니다."
      },
      {
        "japanese": "うまくいかない時は、別の仕方を考えましょう。",
        "reading": "うまく いかない ときは、べつの しかたを かんがえましょう。",
        "korean": "잘되지 않을 때는 다른 방법을 생각해 봅시다."
      }
    ]
  },
  {
    "id": "n4-ken-polish",
    "kanji": "研",
    "level": "N4",
    "koreanMeaning": "갈 연",
    "onyomi": [
      "ケン"
    ],
    "kunyomi": [
      "とぐ"
    ],
    "words": [
      {
        "word": "研究",
        "reading": "けんきゅう",
        "meaning": "연구"
      },
      {
        "word": "研修",
        "reading": "けんしゅう",
        "meaning": "연수, 교육 훈련"
      },
      {
        "word": "研ぐ",
        "reading": "とぐ",
        "meaning": "갈다, 연마하다"
      }
    ],
    "examples": [
      {
        "japanese": "大学で日本の歴史を研究しています。",
        "reading": "だいがくで にほんの れきしを けんきゅうして います。",
        "korean": "대학에서 일본 역사를 연구하고 있습니다."
      },
      {
        "japanese": "包丁を使う前に、よく研いでください。",
        "reading": "ほうちょうを つかう まえに、よく といで ください。",
        "korean": "식칼을 사용하기 전에 잘 갈아 주세요."
      }
    ]
  },
  {
    "id": "n4-kyu-investigate",
    "kanji": "究",
    "level": "N4",
    "koreanMeaning": "다할 구",
    "onyomi": [
      "キュウ"
    ],
    "kunyomi": [
      "きわめる"
    ],
    "words": [
      {
        "word": "研究",
        "reading": "けんきゅう",
        "meaning": "연구"
      },
      {
        "word": "究明",
        "reading": "きゅうめい",
        "meaning": "규명"
      },
      {
        "word": "追究",
        "reading": "ついきゅう",
        "meaning": "추구하여 밝혀냄"
      }
    ],
    "examples": [
      {
        "japanese": "この研究では、事故の原因を究明します。",
        "reading": "この けんきゅうでは、じこの げんいんを きゅうめいします。",
        "korean": "이 연구에서는 사고의 원인을 규명합니다."
      },
      {
        "japanese": "専門家たちは問題の本質を追究している。",
        "reading": "せんもんかたちは もんだいの ほんしつを ついきゅうして いる。",
        "korean": "전문가들은 문제의 본질을 파고들어 밝히고 있다."
      }
    ]
  },
  {
    "id": "n4-ben-endeavor",
    "kanji": "勉",
    "level": "N4",
    "koreanMeaning": "힘쓸 면",
    "onyomi": [
      "ベン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "勉強",
        "reading": "べんきょう",
        "meaning": "공부"
      },
      {
        "word": "勤勉",
        "reading": "きんべん",
        "meaning": "근면함, 부지런함"
      },
      {
        "word": "勉学",
        "reading": "べんがく",
        "meaning": "면학, 학업"
      }
    ],
    "examples": [
      {
        "japanese": "毎晩、日本語を勉強します。",
        "reading": "まいばん、にほんごを べんきょうします。",
        "korean": "매일 밤 일본어를 공부합니다."
      },
      {
        "japanese": "彼は勤勉な態度で仕事に取り組んでいる。",
        "reading": "かれは きんべんな たいどで しごとに とりくんで いる。",
        "korean": "그는 근면한 태도로 업무에 임하고 있다."
      }
    ]
  },
  {
    "id": "n4-gyo-business",
    "kanji": "業",
    "level": "N4",
    "koreanMeaning": "업 업",
    "onyomi": [
      "ギョウ",
      "ゴウ"
    ],
    "kunyomi": [
      "わざ"
    ],
    "words": [
      {
        "word": "授業",
        "reading": "じゅぎょう",
        "meaning": "수업"
      },
      {
        "word": "産業",
        "reading": "さんぎょう",
        "meaning": "산업"
      },
      {
        "word": "営業",
        "reading": "えいぎょう",
        "meaning": "영업"
      }
    ],
    "examples": [
      {
        "japanese": "今日の授業は三時に終わります。",
        "reading": "きょうの じゅぎょうは さんじに おわります。",
        "korean": "오늘 수업은 세 시에 끝납니다."
      },
      {
        "japanese": "この地域では観光産業が大きく発展した。",
        "reading": "この ちいきでは かんこうさんぎょうが おおきく はってんした。",
        "korean": "이 지역에서는 관광 산업이 크게 발전했다."
      }
    ]
  },
  {
    "id": "n3-ki-foundation",
    "kanji": "基",
    "level": "N3",
    "koreanMeaning": "기틀 기",
    "onyomi": [
      "キ"
    ],
    "kunyomi": [
      "もと",
      "もとづく"
    ],
    "words": [
      {
        "word": "基本",
        "reading": "きほん",
        "meaning": "기본"
      },
      {
        "word": "基準",
        "reading": "きじゅん",
        "meaning": "기준"
      },
      {
        "word": "基づく",
        "reading": "もとづく",
        "meaning": "기초로 하다, 근거하다"
      }
    ],
    "examples": [
      {
        "japanese": "基本をしっかり覚えましょう。",
        "reading": "きほんを しっかり おぼえましょう。",
        "korean": "기본을 확실히 익힙시다."
      },
      {
        "japanese": "その判断は正確な情報に基づいている。",
        "reading": "その はんだんは せいかくな じょうほうに もとづいて いる。",
        "korean": "그 판단은 정확한 정보에 근거하고 있다."
      }
    ]
  },
  {
    "id": "n3-kyu-supply",
    "kanji": "給",
    "level": "N3",
    "koreanMeaning": "줄 급",
    "onyomi": [
      "キュウ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "給料",
        "reading": "きゅうりょう",
        "meaning": "급료, 월급"
      },
      {
        "word": "支給",
        "reading": "しきゅう",
        "meaning": "지급"
      },
      {
        "word": "給水",
        "reading": "きゅうすい",
        "meaning": "급수, 물 공급"
      }
    ],
    "examples": [
      {
        "japanese": "毎月二十五日に給料をもらいます。",
        "reading": "まいつき にじゅうごにちに きゅうりょうを もらいます。",
        "korean": "매달 25일에 월급을 받습니다."
      },
      {
        "japanese": "条件を満たした学生には奨学金が支給される。",
        "reading": "じょうけんを みたした がくせいには しょうがくきんが しきゅうされる。",
        "korean": "조건을 충족한 학생에게는 장학금이 지급된다."
      }
    ]
  },
  {
    "id": "n3-shi-show",
    "kanji": "示",
    "level": "N3",
    "koreanMeaning": "보일 시",
    "onyomi": [
      "シ",
      "ジ"
    ],
    "kunyomi": [
      "しめす"
    ],
    "words": [
      {
        "word": "表示",
        "reading": "ひょうじ",
        "meaning": "표시"
      },
      {
        "word": "指示",
        "reading": "しじ",
        "meaning": "지시"
      },
      {
        "word": "示す",
        "reading": "しめす",
        "meaning": "보이다, 나타내다"
      }
    ],
    "examples": [
      {
        "japanese": "先生が地図で場所を示しました。",
        "reading": "せんせいが ちずで ばしょを しめしました。",
        "korean": "선생님이 지도에서 장소를 가리켜 보였습니다."
      },
      {
        "japanese": "画面に表示された指示に従ってください。",
        "reading": "がめんに ひょうじされた しじに したがって ください。",
        "korean": "화면에 표시된 지시에 따라 주세요."
      }
    ]
  },
  {
    "id": "n3-gan-contain",
    "kanji": "含",
    "level": "N3",
    "koreanMeaning": "머금을 함",
    "onyomi": [
      "ガン"
    ],
    "kunyomi": [
      "ふくむ",
      "ふくめる"
    ],
    "words": [
      {
        "word": "含む",
        "reading": "ふくむ",
        "meaning": "포함하다, 함유하다"
      },
      {
        "word": "含める",
        "reading": "ふくめる",
        "meaning": "포함시키다"
      },
      {
        "word": "含有",
        "reading": "がんゆう",
        "meaning": "함유"
      }
    ],
    "examples": [
      {
        "japanese": "この飲み物には砂糖が含まれています。",
        "reading": "この のみものには さとうが ふくまれて います。",
        "korean": "이 음료에는 설탕이 들어 있습니다."
      },
      {
        "japanese": "交通費を含めると、旅行の費用は十万円を超える。",
        "reading": "こうつうひを ふくめると、りょこうの ひようは じゅうまんえんを こえる。",
        "korean": "교통비를 포함하면 여행 비용은 10만 엔을 넘는다."
      }
    ]
  },
  {
    "id": "n3-sei-manufacture",
    "kanji": "製",
    "level": "N3",
    "koreanMeaning": "지을 제",
    "onyomi": [
      "セイ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "製品",
        "reading": "せいひん",
        "meaning": "제품"
      },
      {
        "word": "製造",
        "reading": "せいぞう",
        "meaning": "제조"
      },
      {
        "word": "日本製",
        "reading": "にほんせい",
        "meaning": "일본제, 일본산"
      }
    ],
    "examples": [
      {
        "japanese": "これは日本製のカメラです。",
        "reading": "これは にほんせいの カメラです。",
        "korean": "이것은 일본제 카메라입니다."
      },
      {
        "japanese": "新しい製品は環境に配慮して製造されている。",
        "reading": "あたらしい せいひんは かんきょうに はいりょして せいぞうされて いる。",
        "korean": "새 제품은 환경을 배려하여 제조되고 있다."
      }
    ]
  },
  {
    "id": "n4-heavy-ju",
    "kanji": "重",
    "level": "N4",
    "koreanMeaning": "무거울 중",
    "onyomi": [
      "ジュウ",
      "チョウ"
    ],
    "kunyomi": [
      "おもい",
      "かさなる",
      "かさねる"
    ],
    "words": [
      {
        "word": "重い",
        "reading": "おもい",
        "meaning": "무겁다"
      },
      {
        "word": "重要",
        "reading": "じゅうよう",
        "meaning": "중요함"
      },
      {
        "word": "体重",
        "reading": "たいじゅう",
        "meaning": "체중"
      }
    ],
    "examples": [
      {
        "japanese": "この荷物はとても重いです。",
        "reading": "この にもつは とても おもいです。",
        "korean": "이 짐은 매우 무겁습니다."
      },
      {
        "japanese": "健康のために、毎朝体重を測っています。",
        "reading": "けんこうの ために、まいあさ たいじゅうを はかっています。",
        "korean": "건강을 위해 매일 아침 체중을 재고 있습니다."
      }
    ]
  },
  {
    "id": "n4-wide-ko",
    "kanji": "広",
    "level": "N4",
    "koreanMeaning": "넓을 광",
    "onyomi": [
      "コウ"
    ],
    "kunyomi": [
      "ひろい",
      "ひろがる",
      "ひろげる"
    ],
    "words": [
      {
        "word": "広い",
        "reading": "ひろい",
        "meaning": "넓다"
      },
      {
        "word": "広場",
        "reading": "ひろば",
        "meaning": "광장"
      },
      {
        "word": "広告",
        "reading": "こうこく",
        "meaning": "광고"
      }
    ],
    "examples": [
      {
        "japanese": "駅の前に広い広場があります。",
        "reading": "えきの まえに ひろい ひろばが あります。",
        "korean": "역 앞에 넓은 광장이 있습니다."
      },
      {
        "japanese": "新しい商品の広告をインターネットで見ました。",
        "reading": "あたらしい しょうひんの こうこくを インターネットで みました。",
        "korean": "새 상품의 광고를 인터넷에서 보았습니다."
      }
    ]
  },
  {
    "id": "n4-turn-ten",
    "kanji": "転",
    "level": "N4",
    "koreanMeaning": "구를 전",
    "onyomi": [
      "テン"
    ],
    "kunyomi": [
      "ころぶ",
      "ころがる",
      "ころげる"
    ],
    "words": [
      {
        "word": "転ぶ",
        "reading": "ころぶ",
        "meaning": "넘어지다"
      },
      {
        "word": "運転",
        "reading": "うんてん",
        "meaning": "운전"
      },
      {
        "word": "転勤",
        "reading": "てんきん",
        "meaning": "전근"
      }
    ],
    "examples": [
      {
        "japanese": "雪の道で転びました。",
        "reading": "ゆきの みちで ころびました。",
        "korean": "눈길에서 넘어졌습니다."
      },
      {
        "japanese": "父は来月、大阪へ転勤することになりました。",
        "reading": "ちちは らいげつ、おおさかへ てんきんする ことに なりました。",
        "korean": "아버지는 다음 달에 오사카로 전근하게 되었습니다."
      }
    ]
  },
  {
    "id": "n4-paper-shi",
    "kanji": "紙",
    "level": "N4",
    "koreanMeaning": "종이 지",
    "onyomi": [
      "シ"
    ],
    "kunyomi": [
      "かみ"
    ],
    "words": [
      {
        "word": "紙",
        "reading": "かみ",
        "meaning": "종이"
      },
      {
        "word": "手紙",
        "reading": "てがみ",
        "meaning": "편지"
      },
      {
        "word": "用紙",
        "reading": "ようし",
        "meaning": "용지"
      }
    ],
    "examples": [
      {
        "japanese": "紙に名前を書いてください。",
        "reading": "かみに なまえを かいて ください。",
        "korean": "종이에 이름을 써 주세요."
      },
      {
        "japanese": "申込用紙は受付で受け取ることができます。",
        "reading": "もうしこみ ようしは うけつけで うけとる ことが できます。",
        "korean": "신청 용지는 접수처에서 받을 수 있습니다."
      }
    ]
  },
  {
    "id": "n4-black-koku",
    "kanji": "黒",
    "level": "N4",
    "koreanMeaning": "검을 흑",
    "onyomi": [
      "コク"
    ],
    "kunyomi": [
      "くろ",
      "くろい"
    ],
    "words": [
      {
        "word": "黒い",
        "reading": "くろい",
        "meaning": "검다"
      },
      {
        "word": "黒板",
        "reading": "こくばん",
        "meaning": "칠판"
      },
      {
        "word": "黒字",
        "reading": "くろじ",
        "meaning": "흑자"
      }
    ],
    "examples": [
      {
        "japanese": "黒い靴を買いました。",
        "reading": "くろい くつを かいました。",
        "korean": "검은 구두를 샀습니다."
      },
      {
        "japanese": "会社の売り上げが伸び、今年は黒字になりました。",
        "reading": "かいしゃの うりあげが のび、ことしは くろじに なりました。",
        "korean": "회사의 매출이 늘어 올해는 흑자가 되었습니다."
      }
    ]
  },
  {
    "id": "n3-permit-kyo",
    "kanji": "許",
    "level": "N3",
    "koreanMeaning": "허락할 허",
    "onyomi": [
      "キョ"
    ],
    "kunyomi": [
      "ゆるす"
    ],
    "words": [
      {
        "word": "許す",
        "reading": "ゆるす",
        "meaning": "허락하다, 용서하다"
      },
      {
        "word": "許可",
        "reading": "きょか",
        "meaning": "허가"
      },
      {
        "word": "免許",
        "reading": "めんきょ",
        "meaning": "면허"
      }
    ],
    "examples": [
      {
        "japanese": "母は旅行に行くことを許してくれました。",
        "reading": "ははは りょこうに いく ことを ゆるして くれました。",
        "korean": "어머니는 여행 가는 것을 허락해 주셨습니다."
      },
      {
        "japanese": "この部屋に入るには、係員の許可が必要です。",
        "reading": "この へやに はいるには、かかりいんの きょかが ひつようです。",
        "korean": "이 방에 들어가려면 담당자의 허가가 필요합니다."
      }
    ]
  },
  {
    "id": "n3-prohibit-kin",
    "kanji": "禁",
    "level": "N3",
    "koreanMeaning": "금할 금",
    "onyomi": [
      "キン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "禁止",
        "reading": "きんし",
        "meaning": "금지"
      },
      {
        "word": "禁煙",
        "reading": "きんえん",
        "meaning": "금연"
      },
      {
        "word": "立入禁止",
        "reading": "たちいりきんし",
        "meaning": "출입 금지"
      }
    ],
    "examples": [
      {
        "japanese": "ここでは写真を撮ることが禁止されています。",
        "reading": "ここでは しゃしんを とる ことが きんしされて います。",
        "korean": "여기에서는 사진 촬영이 금지되어 있습니다."
      },
      {
        "japanese": "健康のため、来月から禁煙するつもりです。",
        "reading": "けんこうの ため、らいげつから きんえんする つもりです。",
        "korean": "건강을 위해 다음 달부터 금연할 생각입니다."
      }
    ]
  },
  {
    "id": "n3-danger-ki",
    "kanji": "危",
    "level": "N3",
    "koreanMeaning": "위태할 위",
    "onyomi": [
      "キ"
    ],
    "kunyomi": [
      "あぶない",
      "あやうい"
    ],
    "words": [
      {
        "word": "危ない",
        "reading": "あぶない",
        "meaning": "위험하다"
      },
      {
        "word": "危険",
        "reading": "きけん",
        "meaning": "위험"
      },
      {
        "word": "危機",
        "reading": "きき",
        "meaning": "위기"
      }
    ],
    "examples": [
      {
        "japanese": "夜に一人で歩くのは危ないです。",
        "reading": "よるに ひとりで あるくのは あぶないです。",
        "korean": "밤에 혼자 걷는 것은 위험합니다."
      },
      {
        "japanese": "早い対応によって、会社は危機を乗り越えました。",
        "reading": "はやい たいおうに よって、かいしゃは ききを のりこえました。",
        "korean": "신속한 대응으로 회사는 위기를 극복했습니다."
      }
    ]
  },
  {
    "id": "n3-trouble-kon",
    "kanji": "困",
    "level": "N3",
    "koreanMeaning": "곤할 곤",
    "onyomi": [
      "コン"
    ],
    "kunyomi": [
      "こまる"
    ],
    "words": [
      {
        "word": "困る",
        "reading": "こまる",
        "meaning": "곤란하다"
      },
      {
        "word": "困難",
        "reading": "こんなん",
        "meaning": "곤란, 어려움"
      },
      {
        "word": "貧困",
        "reading": "ひんこん",
        "meaning": "빈곤"
      }
    ],
    "examples": [
      {
        "japanese": "財布をなくして困っています。",
        "reading": "さいふを なくして こまって います。",
        "korean": "지갑을 잃어버려 곤란합니다."
      },
      {
        "japanese": "多くの困難がありましたが、最後まで諦めませんでした。",
        "reading": "おおくの こんなんが ありましたが、さいごまで あきらめませんでした。",
        "korean": "많은 어려움이 있었지만 끝까지 포기하지 않았습니다."
      }
    ]
  },
  {
    "id": "n3-differ-i",
    "kanji": "違",
    "level": "N3",
    "koreanMeaning": "어긋날 위",
    "onyomi": [
      "イ"
    ],
    "kunyomi": [
      "ちがう",
      "ちがえる"
    ],
    "words": [
      {
        "word": "違う",
        "reading": "ちがう",
        "meaning": "다르다"
      },
      {
        "word": "間違い",
        "reading": "まちがい",
        "meaning": "실수, 잘못"
      },
      {
        "word": "違反",
        "reading": "いはん",
        "meaning": "위반"
      }
    ],
    "examples": [
      {
        "japanese": "この二つの色は少し違います。",
        "reading": "この ふたつの いろは すこし ちがいます。",
        "korean": "이 두 색은 조금 다릅니다."
      },
      {
        "japanese": "規則に違反すると、利用できなくなる場合があります。",
        "reading": "きそくに いはんすると、りようできなく なる ばあいが あります。",
        "korean": "규칙을 위반하면 이용할 수 없게 되는 경우가 있습니다."
      }
    ]
  },
  {
    "id": "n4-dark",
    "kanji": "暗",
    "level": "N4",
    "koreanMeaning": "어두울 암",
    "onyomi": [
      "アン"
    ],
    "kunyomi": [
      "くらい"
    ],
    "words": [
      {
        "word": "暗い",
        "reading": "くらい",
        "meaning": "어둡다"
      },
      {
        "word": "暗記",
        "reading": "あんき",
        "meaning": "암기"
      },
      {
        "word": "暗闇",
        "reading": "くらやみ",
        "meaning": "어둠"
      }
    ],
    "examples": [
      {
        "japanese": "この部屋は少し暗いです。",
        "reading": "この へやは すこし くらいです。",
        "korean": "이 방은 조금 어둡습니다."
      },
      {
        "japanese": "単語を暗記するために、毎日声に出して読みます。",
        "reading": "たんごを あんきする ために、まいにち こえに だして よみます。",
        "korean": "단어를 암기하기 위해 매일 소리 내어 읽습니다."
      }
    ]
  },
  {
    "id": "n4-silver",
    "kanji": "銀",
    "level": "N4",
    "koreanMeaning": "은 은",
    "onyomi": [
      "ギン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "銀行",
        "reading": "ぎんこう",
        "meaning": "은행"
      },
      {
        "word": "銀色",
        "reading": "ぎんいろ",
        "meaning": "은색"
      },
      {
        "word": "銀貨",
        "reading": "ぎんか",
        "meaning": "은화"
      }
    ],
    "examples": [
      {
        "japanese": "駅の前に銀行があります。",
        "reading": "えきの まえに ぎんこうが あります。",
        "korean": "역 앞에 은행이 있습니다."
      },
      {
        "japanese": "祖父から古い銀貨を一枚もらいました。",
        "reading": "そふから ふるい ぎんかを いちまい もらいました。",
        "korean": "할아버지께 오래된 은화 한 닢을 받았습니다."
      }
    ]
  },
  {
    "id": "n4-leave",
    "kanji": "去",
    "level": "N4",
    "koreanMeaning": "갈 거",
    "onyomi": [
      "キョ",
      "コ"
    ],
    "kunyomi": [
      "さる"
    ],
    "words": [
      {
        "word": "去年",
        "reading": "きょねん",
        "meaning": "작년"
      },
      {
        "word": "過去",
        "reading": "かこ",
        "meaning": "과거"
      },
      {
        "word": "去る",
        "reading": "さる",
        "meaning": "떠나다"
      }
    ],
    "examples": [
      {
        "japanese": "去年、日本へ旅行しました。",
        "reading": "きょねん、にほんへ りょこうしました。",
        "korean": "작년에 일본으로 여행했습니다."
      },
      {
        "japanese": "過去の失敗から学ぶことが大切です。",
        "reading": "かこの しっぱいから まなぶ ことが たいせつです。",
        "korean": "과거의 실패에서 배우는 것이 중요합니다."
      }
    ]
  },
  {
    "id": "n4-ground",
    "kanji": "地",
    "level": "N4",
    "koreanMeaning": "땅 지",
    "onyomi": [
      "チ",
      "ジ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "地図",
        "reading": "ちず",
        "meaning": "지도"
      },
      {
        "word": "地下",
        "reading": "ちか",
        "meaning": "지하"
      },
      {
        "word": "地震",
        "reading": "じしん",
        "meaning": "지진"
      }
    ],
    "examples": [
      {
        "japanese": "地図を見ながら歩きました。",
        "reading": "ちずを みながら あるきました。",
        "korean": "지도를 보면서 걸었습니다."
      },
      {
        "japanese": "地震が起きたら、まず安全な場所へ移動してください。",
        "reading": "じしんが おきたら、まず あんぜんな ばしょへ いどうして ください。",
        "korean": "지진이 일어나면 우선 안전한 곳으로 이동해 주세요."
      }
    ]
  },
  {
    "id": "n4-death",
    "kanji": "死",
    "level": "N4",
    "koreanMeaning": "죽을 사",
    "onyomi": [
      "シ"
    ],
    "kunyomi": [
      "しぬ"
    ],
    "words": [
      {
        "word": "死ぬ",
        "reading": "しぬ",
        "meaning": "죽다"
      },
      {
        "word": "死亡",
        "reading": "しぼう",
        "meaning": "사망"
      },
      {
        "word": "必死",
        "reading": "ひっし",
        "meaning": "필사적임"
      }
    ],
    "examples": [
      {
        "japanese": "この魚は水がないと死んでしまいます。",
        "reading": "この さかなは みずが ないと しんで しまいます。",
        "korean": "이 물고기는 물이 없으면 죽고 맙니다."
      },
      {
        "japanese": "彼は遅れないように必死で走りました。",
        "reading": "かれは おくれない ように ひっしで はしりました。",
        "korean": "그는 늦지 않으려고 필사적으로 달렸습니다."
      }
    ]
  },
  {
    "id": "n3-respond",
    "kanji": "応",
    "level": "N3",
    "koreanMeaning": "응할 응",
    "onyomi": [
      "オウ"
    ],
    "kunyomi": [
      "こたえる"
    ],
    "words": [
      {
        "word": "応募",
        "reading": "おうぼ",
        "meaning": "응모"
      },
      {
        "word": "対応",
        "reading": "たいおう",
        "meaning": "대응"
      },
      {
        "word": "応援",
        "reading": "おうえん",
        "meaning": "응원"
      }
    ],
    "examples": [
      {
        "japanese": "友達の試合を応援します。",
        "reading": "ともだちの しあいを おうえんします。",
        "korean": "친구의 경기를 응원합니다."
      },
      {
        "japanese": "店員が丁寧に対応してくれました。",
        "reading": "てんいんが ていねいに たいおうして くれました。",
        "korean": "점원이 친절하게 응대해 주었습니다."
      }
    ]
  },
  {
    "id": "n3-tool",
    "kanji": "具",
    "level": "N3",
    "koreanMeaning": "갖출 구",
    "onyomi": [
      "グ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "道具",
        "reading": "どうぐ",
        "meaning": "도구"
      },
      {
        "word": "家具",
        "reading": "かぐ",
        "meaning": "가구"
      },
      {
        "word": "具体的",
        "reading": "ぐたいてき",
        "meaning": "구체적"
      }
    ],
    "examples": [
      {
        "japanese": "この道具は料理に使います。",
        "reading": "この どうぐは りょうりに つかいます。",
        "korean": "이 도구는 요리에 사용합니다."
      },
      {
        "japanese": "計画の内容をもっと具体的に説明してください。",
        "reading": "けいかくの ないようを もっと ぐたいてきに せつめいして ください。",
        "korean": "계획의 내용을 좀 더 구체적으로 설명해 주세요."
      }
    ]
  },
  {
    "id": "n3-direction",
    "kanji": "向",
    "level": "N3",
    "koreanMeaning": "향할 향",
    "onyomi": [
      "コウ"
    ],
    "kunyomi": [
      "むく",
      "むける",
      "むかう"
    ],
    "words": [
      {
        "word": "方向",
        "reading": "ほうこう",
        "meaning": "방향"
      },
      {
        "word": "向上",
        "reading": "こうじょう",
        "meaning": "향상"
      },
      {
        "word": "向かう",
        "reading": "むかう",
        "meaning": "향하다"
      }
    ],
    "examples": [
      {
        "japanese": "今、駅に向かっています。",
        "reading": "いま、えきに むかって います。",
        "korean": "지금 역으로 가고 있습니다."
      },
      {
        "japanese": "日本語の能力を向上させるために、毎日勉強しています。",
        "reading": "にほんごの のうりょくを こうじょうさせる ために、まいにち べんきょうして います。",
        "korean": "일본어 능력을 향상하기 위해 매일 공부하고 있습니다."
      }
    ]
  },
  {
    "id": "n3-decide",
    "kanji": "定",
    "level": "N3",
    "koreanMeaning": "정할 정",
    "onyomi": [
      "テイ",
      "ジョウ"
    ],
    "kunyomi": [
      "さだめる",
      "さだまる"
    ],
    "words": [
      {
        "word": "予定",
        "reading": "よてい",
        "meaning": "예정"
      },
      {
        "word": "安定",
        "reading": "あんてい",
        "meaning": "안정"
      },
      {
        "word": "定員",
        "reading": "ていいん",
        "meaning": "정원"
      }
    ],
    "examples": [
      {
        "japanese": "明日の予定を教えてください。",
        "reading": "あしたの よていを おしえて ください。",
        "korean": "내일 일정을 알려 주세요."
      },
      {
        "japanese": "参加者が定員に達したため、受付を締め切りました。",
        "reading": "さんかしゃが ていいんに たっした ため、うけつけを しめきりました。",
        "korean": "참가자가 정원에 도달하여 접수를 마감했습니다."
      }
    ]
  },
  {
    "id": "n3-surface",
    "kanji": "表",
    "level": "N3",
    "koreanMeaning": "겉 표",
    "onyomi": [
      "ヒョウ"
    ],
    "kunyomi": [
      "おもて",
      "あらわす"
    ],
    "words": [
      {
        "word": "発表",
        "reading": "はっぴょう",
        "meaning": "발표"
      },
      {
        "word": "表現",
        "reading": "ひょうげん",
        "meaning": "표현"
      },
      {
        "word": "表面",
        "reading": "ひょうめん",
        "meaning": "표면"
      }
    ],
    "examples": [
      {
        "japanese": "明日、学校で発表します。",
        "reading": "あした、がっこうで はっぴょうします。",
        "korean": "내일 학교에서 발표합니다."
      },
      {
        "japanese": "自分の気持ちを言葉で表現するのは難しいです。",
        "reading": "じぶんの きもちを ことばで ひょうげんする のは むずかしいです。",
        "korean": "자신의 감정을 말로 표현하는 것은 어렵습니다."
      }
    ]
  },
  {
    "id": "motsu-ji",
    "kanji": "持",
    "level": "N4",
    "koreanMeaning": "가질 지",
    "onyomi": [
      "ジ"
    ],
    "kunyomi": [
      "もつ"
    ],
    "words": [
      {
        "word": "持つ",
        "reading": "もつ",
        "meaning": "가지다, 들다"
      },
      {
        "word": "気持ち",
        "reading": "きもち",
        "meaning": "기분, 마음"
      },
      {
        "word": "持参",
        "reading": "じさん",
        "meaning": "지참"
      }
    ],
    "examples": [
      {
        "japanese": "今日は傘を持っています。",
        "reading": "きょう は かさ を もって います。",
        "korean": "오늘은 우산을 가지고 있습니다."
      },
      {
        "japanese": "会議には自分の資料を持参してください。",
        "reading": "かいぎ には じぶん の しりょう を じさん して ください。",
        "korean": "회의에는 자신의 자료를 지참해 주세요."
      }
    ]
  },
  {
    "id": "matsu-tai",
    "kanji": "待",
    "level": "N4",
    "koreanMeaning": "기다릴 대",
    "onyomi": [
      "タイ"
    ],
    "kunyomi": [
      "まつ"
    ],
    "words": [
      {
        "word": "待つ",
        "reading": "まつ",
        "meaning": "기다리다"
      },
      {
        "word": "期待",
        "reading": "きたい",
        "meaning": "기대"
      },
      {
        "word": "招待",
        "reading": "しょうたい",
        "meaning": "초대"
      }
    ],
    "examples": [
      {
        "japanese": "駅で友達を待ちます。",
        "reading": "えき で ともだち を まちます。",
        "korean": "역에서 친구를 기다립니다."
      },
      {
        "japanese": "結果が出るまで、もう少しお待ちください。",
        "reading": "けっか が でる まで、もう すこし おまち ください。",
        "korean": "결과가 나올 때까지 조금만 더 기다려 주세요."
      }
    ]
  },
  {
    "id": "kariru-shaku",
    "kanji": "借",
    "level": "N4",
    "koreanMeaning": "빌릴 차",
    "onyomi": [
      "シャク"
    ],
    "kunyomi": [
      "かりる"
    ],
    "words": [
      {
        "word": "借りる",
        "reading": "かりる",
        "meaning": "빌리다"
      },
      {
        "word": "借金",
        "reading": "しゃっきん",
        "meaning": "빚, 차금"
      },
      {
        "word": "貸し借り",
        "reading": "かしかり",
        "meaning": "빌려주고 빌림"
      }
    ],
    "examples": [
      {
        "japanese": "図書館で本を借りました。",
        "reading": "としょかん で ほん を かりました。",
        "korean": "도서관에서 책을 빌렸습니다."
      },
      {
        "japanese": "急にお金が必要になり、兄から借りることにした。",
        "reading": "きゅう に おかね が ひつよう に なり、あに から かりる こと に した。",
        "korean": "갑자기 돈이 필요해져서 형에게 빌리기로 했다."
      }
    ]
  },
  {
    "id": "yo-western",
    "kanji": "洋",
    "level": "N4",
    "koreanMeaning": "큰바다 양",
    "onyomi": [
      "ヨウ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "洋服",
        "reading": "ようふく",
        "meaning": "양복, 서양식 옷"
      },
      {
        "word": "西洋",
        "reading": "せいよう",
        "meaning": "서양"
      },
      {
        "word": "洋食",
        "reading": "ようしょく",
        "meaning": "서양식 음식"
      }
    ],
    "examples": [
      {
        "japanese": "父は洋食が好きです。",
        "reading": "ちち は ようしょく が すき です。",
        "korean": "아버지는 서양식을 좋아합니다."
      },
      {
        "japanese": "この町には西洋風の建物が多く残っている。",
        "reading": "この まち には せいようふう の たてもの が おおく のこって いる。",
        "korean": "이 마을에는 서양식 건물이 많이 남아 있다."
      }
    ]
  },
  {
    "id": "do-hall",
    "kanji": "堂",
    "level": "N4",
    "koreanMeaning": "집 당",
    "onyomi": [
      "ドウ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "食堂",
        "reading": "しょくどう",
        "meaning": "식당"
      },
      {
        "word": "講堂",
        "reading": "こうどう",
        "meaning": "강당"
      },
      {
        "word": "堂々",
        "reading": "どうどう",
        "meaning": "당당함, 당당히"
      }
    ],
    "examples": [
      {
        "japanese": "昼は食堂で食べます。",
        "reading": "ひる は しょくどう で たべます。",
        "korean": "점심은 식당에서 먹습니다."
      },
      {
        "japanese": "彼は大勢の前でも堂々と意見を述べた。",
        "reading": "かれ は おおぜい の まえ でも どうどう と いけん を のべた。",
        "korean": "그는 많은 사람 앞에서도 당당하게 의견을 말했다."
      }
    ]
  },
  {
    "id": "kare-hi",
    "kanji": "彼",
    "level": "N3",
    "koreanMeaning": "저 피",
    "onyomi": [
      "ヒ"
    ],
    "kunyomi": [
      "かれ",
      "かの"
    ],
    "words": [
      {
        "word": "彼",
        "reading": "かれ",
        "meaning": "그, 남자 친구"
      },
      {
        "word": "彼女",
        "reading": "かのじょ",
        "meaning": "그녀, 여자 친구"
      },
      {
        "word": "彼氏",
        "reading": "かれし",
        "meaning": "남자 친구"
      }
    ],
    "examples": [
      {
        "japanese": "彼は私の友達です。",
        "reading": "かれ は わたし の ともだち です。",
        "korean": "그는 제 친구입니다."
      },
      {
        "japanese": "彼女は経験が豊富なので、この仕事を任された。",
        "reading": "かのじょ は けいけん が ほうふ なので、この しごと を まかされた。",
        "korean": "그녀는 경험이 풍부해서 이 일을 맡게 되었다."
      }
    ]
  },
  {
    "id": "kon-marriage",
    "kanji": "婚",
    "level": "N3",
    "koreanMeaning": "혼인할 혼",
    "onyomi": [
      "コン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "結婚",
        "reading": "けっこん",
        "meaning": "결혼"
      },
      {
        "word": "離婚",
        "reading": "りこん",
        "meaning": "이혼"
      },
      {
        "word": "婚約",
        "reading": "こんやく",
        "meaning": "약혼"
      }
    ],
    "examples": [
      {
        "japanese": "姉は来月結婚します。",
        "reading": "あね は らいげつ けっこん します。",
        "korean": "언니는 다음 달에 결혼합니다."
      },
      {
        "japanese": "二人は長く付き合った後、結婚を決めた。",
        "reading": "ふたり は ながく つきあった あと、けっこん を きめた。",
        "korean": "두 사람은 오랫동안 교제한 뒤 결혼을 결심했다."
      }
    ]
  },
  {
    "id": "dan-step",
    "kanji": "段",
    "level": "N3",
    "koreanMeaning": "층계 단",
    "onyomi": [
      "ダン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "階段",
        "reading": "かいだん",
        "meaning": "계단"
      },
      {
        "word": "段階",
        "reading": "だんかい",
        "meaning": "단계"
      },
      {
        "word": "一段",
        "reading": "いちだん",
        "meaning": "한 단, 한 단계"
      }
    ],
    "examples": [
      {
        "japanese": "階段をゆっくり上ります。",
        "reading": "かいだん を ゆっくり のぼります。",
        "korean": "계단을 천천히 올라갑니다."
      },
      {
        "japanese": "問題を一度に解決せず、段階的に進めましょう。",
        "reading": "もんだい を いちど に かいけつ せず、だんかいてき に すすめましょう。",
        "korean": "문제를 한꺼번에 해결하지 말고 단계적으로 진행합시다."
      }
    ]
  },
  {
    "id": "tai-opposition",
    "kanji": "対",
    "level": "N3",
    "koreanMeaning": "대할 대",
    "onyomi": [
      "タイ",
      "ツイ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "反対",
        "reading": "はんたい",
        "meaning": "반대"
      },
      {
        "word": "対策",
        "reading": "たいさく",
        "meaning": "대책"
      },
      {
        "word": "対象",
        "reading": "たいしょう",
        "meaning": "대상"
      }
    ],
    "examples": [
      {
        "japanese": "私はその案に反対です。",
        "reading": "わたし は その あん に はんたい です。",
        "korean": "저는 그 안에 반대합니다."
      },
      {
        "japanese": "事故を防ぐため、十分な対策を取る必要がある。",
        "reading": "じこ を ふせぐ ため、じゅうぶん な たいさく を とる ひつよう が ある。",
        "korean": "사고를 막기 위해 충분한 대책을 마련할 필요가 있다."
      }
    ]
  },
  {
    "id": "kaku-status",
    "kanji": "格",
    "level": "N3",
    "koreanMeaning": "격식 격",
    "onyomi": [
      "カク"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "性格",
        "reading": "せいかく",
        "meaning": "성격"
      },
      {
        "word": "合格",
        "reading": "ごうかく",
        "meaning": "합격"
      },
      {
        "word": "資格",
        "reading": "しかく",
        "meaning": "자격"
      }
    ],
    "examples": [
      {
        "japanese": "弟は試験に合格しました。",
        "reading": "おとうと は しけん に ごうかく しました。",
        "korean": "남동생은 시험에 합격했습니다."
      },
      {
        "japanese": "この資格があれば、海外でも働く機会が増える。",
        "reading": "この しかく が あれば、かいがい でも はたらく きかい が ふえる。",
        "korean": "이 자격이 있으면 해외에서도 일할 기회가 늘어난다."
      }
    ]
  },
  {
    "id": "n4-shu-main",
    "kanji": "主",
    "level": "N4",
    "koreanMeaning": "주인 주",
    "onyomi": [
      "シュ",
      "ス"
    ],
    "kunyomi": [
      "ぬし",
      "おも"
    ],
    "words": [
      {
        "word": "主人",
        "reading": "しゅじん",
        "meaning": "남편, 주인"
      },
      {
        "word": "主に",
        "reading": "おもに",
        "meaning": "주로"
      },
      {
        "word": "主役",
        "reading": "しゅやく",
        "meaning": "주역"
      }
    ],
    "examples": [
      {
        "japanese": "この店の主人は親切です。",
        "reading": "この みせの しゅじんは しんせつです。",
        "korean": "이 가게의 주인은 친절합니다."
      },
      {
        "japanese": "彼女は映画で主役を演じました。",
        "reading": "かのじょは えいがで しゅやくを えんじました。",
        "korean": "그녀는 영화에서 주연을 맡았습니다."
      }
    ]
  },
  {
    "id": "n4-yo-use",
    "kanji": "用",
    "level": "N4",
    "koreanMeaning": "쓸 용",
    "onyomi": [
      "ヨウ"
    ],
    "kunyomi": [
      "もちいる"
    ],
    "words": [
      {
        "word": "用事",
        "reading": "ようじ",
        "meaning": "볼일"
      },
      {
        "word": "利用",
        "reading": "りよう",
        "meaning": "이용"
      },
      {
        "word": "用意",
        "reading": "ようい",
        "meaning": "준비"
      }
    ],
    "examples": [
      {
        "japanese": "午後は用事があります。",
        "reading": "ごごは ようじが あります。",
        "korean": "오후에는 볼일이 있습니다."
      },
      {
        "japanese": "会議の資料を用意しておきました。",
        "reading": "かいぎの しりょうを よういして おきました。",
        "korean": "회의 자료를 미리 준비해 두었습니다."
      }
    ]
  },
  {
    "id": "n4-se-world",
    "kanji": "世",
    "level": "N4",
    "koreanMeaning": "인간 세",
    "onyomi": [
      "セイ",
      "セ"
    ],
    "kunyomi": [
      "よ"
    ],
    "words": [
      {
        "word": "世界",
        "reading": "せかい",
        "meaning": "세계"
      },
      {
        "word": "世話",
        "reading": "せわ",
        "meaning": "돌봄, 신세"
      },
      {
        "word": "世代",
        "reading": "せだい",
        "meaning": "세대"
      }
    ],
    "examples": [
      {
        "japanese": "世界には多くの国があります。",
        "reading": "せかいには おおくの くにが あります。",
        "korean": "세계에는 많은 나라가 있습니다."
      },
      {
        "japanese": "若い世代の意見も聞くべきです。",
        "reading": "わかい せだいの いけんも きくべきです。",
        "korean": "젊은 세대의 의견도 들어야 합니다."
      }
    ]
  },
  {
    "id": "n4-in-institute",
    "kanji": "院",
    "level": "N4",
    "koreanMeaning": "집 원",
    "onyomi": [
      "イン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "病院",
        "reading": "びょういん",
        "meaning": "병원"
      },
      {
        "word": "入院",
        "reading": "にゅういん",
        "meaning": "입원"
      },
      {
        "word": "大学院",
        "reading": "だいがくいん",
        "meaning": "대학원"
      }
    ],
    "examples": [
      {
        "japanese": "母は病院で働いています。",
        "reading": "ははは びょういんで はたらいています。",
        "korean": "어머니는 병원에서 일하고 계십니다."
      },
      {
        "japanese": "彼は大学院で経済を研究しています。",
        "reading": "かれは だいがくいんで けいざいを けんきゅうして います。",
        "korean": "그는 대학원에서 경제를 연구하고 있습니다."
      }
    ]
  },
  {
    "id": "n4-kyaku-guest",
    "kanji": "客",
    "level": "N4",
    "koreanMeaning": "손 객",
    "onyomi": [
      "キャク",
      "カク"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "客室",
        "reading": "きゃくしつ",
        "meaning": "객실"
      },
      {
        "word": "観客",
        "reading": "かんきゃく",
        "meaning": "관객"
      },
      {
        "word": "接客",
        "reading": "せっきゃく",
        "meaning": "손님 응대"
      }
    ],
    "examples": [
      {
        "japanese": "客室は二階にあります。",
        "reading": "きゃくしつは にかいに あります。",
        "korean": "객실은 2층에 있습니다."
      },
      {
        "japanese": "試合の後、観客から大きな拍手が起こりました。",
        "reading": "しあいの あと、かんきゃくから おおきな はくしゅが おこりました。",
        "korean": "경기 후 관객들로부터 큰 박수가 터져 나왔습니다."
      }
    ]
  },
  {
    "id": "n3-gen-origin",
    "kanji": "原",
    "level": "N3",
    "koreanMeaning": "근원 원",
    "onyomi": [
      "ゲン"
    ],
    "kunyomi": [
      "はら"
    ],
    "words": [
      {
        "word": "原因",
        "reading": "げんいん",
        "meaning": "원인"
      },
      {
        "word": "原則",
        "reading": "げんそく",
        "meaning": "원칙"
      },
      {
        "word": "原料",
        "reading": "げんりょう",
        "meaning": "원료"
      }
    ],
    "examples": [
      {
        "japanese": "事故の原因を調べています。",
        "reading": "じこの げんいんを しらべて います。",
        "korean": "사고의 원인을 조사하고 있습니다."
      },
      {
        "japanese": "この製品は自然の原料から作られています。",
        "reading": "この せいひんは しぜんの げんりょうから つくられて います。",
        "korean": "이 제품은 천연 원료로 만들어집니다."
      }
    ]
  },
  {
    "id": "n3-han-oppose",
    "kanji": "反",
    "level": "N3",
    "koreanMeaning": "돌이킬 반",
    "onyomi": [
      "ハン"
    ],
    "kunyomi": [
      "そる",
      "そらす"
    ],
    "words": [
      {
        "word": "反対",
        "reading": "はんたい",
        "meaning": "반대"
      },
      {
        "word": "反応",
        "reading": "はんのう",
        "meaning": "반응"
      },
      {
        "word": "違反",
        "reading": "いはん",
        "meaning": "위반"
      }
    ],
    "examples": [
      {
        "japanese": "私はその考えに反対です。",
        "reading": "わたしは その かんがえに はんたいです。",
        "korean": "저는 그 생각에 반대합니다."
      },
      {
        "japanese": "規則に違反すると、罰金を払うことになります。",
        "reading": "きそくに いはんすると、ばっきんを はらう ことに なります。",
        "korean": "규칙을 위반하면 벌금을 내게 됩니다."
      }
    ]
  },
  {
    "id": "n3-sei-nature",
    "kanji": "性",
    "level": "N3",
    "koreanMeaning": "성품 성",
    "onyomi": [
      "セイ",
      "ショウ"
    ],
    "kunyomi": [
      "さが"
    ],
    "words": [
      {
        "word": "性格",
        "reading": "せいかく",
        "meaning": "성격"
      },
      {
        "word": "女性",
        "reading": "じょせい",
        "meaning": "여성"
      },
      {
        "word": "可能性",
        "reading": "かのうせい",
        "meaning": "가능성"
      }
    ],
    "examples": [
      {
        "japanese": "姉は明るい性格です。",
        "reading": "あねは あかるい せいかくです。",
        "korean": "언니는 밝은 성격입니다."
      },
      {
        "japanese": "計画が変更される可能性があります。",
        "reading": "けいかくが へんこうされる かのうせいが あります。",
        "korean": "계획이 변경될 가능성이 있습니다."
      }
    ]
  },
  {
    "id": "n3-teki-target",
    "kanji": "的",
    "level": "N3",
    "koreanMeaning": "과녁 적",
    "onyomi": [
      "テキ"
    ],
    "kunyomi": [
      "まと"
    ],
    "words": [
      {
        "word": "目的",
        "reading": "もくてき",
        "meaning": "목적"
      },
      {
        "word": "具体的",
        "reading": "ぐたいてき",
        "meaning": "구체적"
      },
      {
        "word": "積極的",
        "reading": "せっきょくてき",
        "meaning": "적극적"
      }
    ],
    "examples": [
      {
        "japanese": "旅行の目的は何ですか。",
        "reading": "りょこうの もくてきは なんですか。",
        "korean": "여행의 목적은 무엇입니까?"
      },
      {
        "japanese": "問題を解決するために、具体的な案を出してください。",
        "reading": "もんだいを かいけつする ために、ぐたいてきな あんを だして ください。",
        "korean": "문제를 해결하기 위해 구체적인 방안을 제시해 주세요."
      }
    ]
  },
  {
    "id": "n3-ka-change",
    "kanji": "化",
    "level": "N3",
    "koreanMeaning": "될 화",
    "onyomi": [
      "カ",
      "ケ"
    ],
    "kunyomi": [
      "ばける",
      "ばかす"
    ],
    "words": [
      {
        "word": "文化",
        "reading": "ぶんか",
        "meaning": "문화"
      },
      {
        "word": "変化",
        "reading": "へんか",
        "meaning": "변화"
      },
      {
        "word": "国際化",
        "reading": "こくさいか",
        "meaning": "국제화"
      }
    ],
    "examples": [
      {
        "japanese": "日本の文化に興味があります。",
        "reading": "にほんの ぶんかに きょうみが あります。",
        "korean": "일본 문화에 관심이 있습니다."
      },
      {
        "japanese": "社会の変化に合わせて制度を見直す必要があります。",
        "reading": "しゃかいの へんかに あわせて せいどを みなおす ひつようが あります。",
        "korean": "사회의 변화에 맞추어 제도를 재검토할 필요가 있습니다."
      }
    ]
  },
  {
    "id": "tei-low",
    "kanji": "低",
    "level": "N4",
    "koreanMeaning": "낮을 저",
    "onyomi": [
      "テイ"
    ],
    "kunyomi": [
      "ひくい"
    ],
    "words": [
      {
        "word": "低い",
        "reading": "ひくい",
        "meaning": "낮다"
      },
      {
        "word": "最低",
        "reading": "さいてい",
        "meaning": "최저, 최악"
      },
      {
        "word": "低下",
        "reading": "ていか",
        "meaning": "저하"
      }
    ],
    "examples": [
      {
        "japanese": "この机は少し低いです。",
        "reading": "この つくえは すこし ひくいです。",
        "korean": "이 책상은 조금 낮습니다."
      },
      {
        "japanese": "気温が急に低下した。",
        "reading": "きおんが きゅうに ていかした。",
        "korean": "기온이 갑자기 낮아졌다."
      }
    ]
  },
  {
    "id": "tan-short",
    "kanji": "短",
    "level": "N4",
    "koreanMeaning": "짧을 단",
    "onyomi": [
      "タン"
    ],
    "kunyomi": [
      "みじかい"
    ],
    "words": [
      {
        "word": "短い",
        "reading": "みじかい",
        "meaning": "짧다"
      },
      {
        "word": "短期",
        "reading": "たんき",
        "meaning": "단기"
      },
      {
        "word": "短所",
        "reading": "たんしょ",
        "meaning": "단점"
      }
    ],
    "examples": [
      {
        "japanese": "夏の夜は短いです。",
        "reading": "なつの よるは みじかいです。",
        "korean": "여름밤은 짧습니다."
      },
      {
        "japanese": "自分の短所を理解することも大切だ。",
        "reading": "じぶんの たんしょを りかいする ことも たいせつだ。",
        "korean": "자신의 단점을 이해하는 것도 중요하다."
      }
    ]
  },
  {
    "id": "kei-light",
    "kanji": "軽",
    "level": "N4",
    "koreanMeaning": "가벼울 경",
    "onyomi": [
      "ケイ"
    ],
    "kunyomi": [
      "かるい"
    ],
    "words": [
      {
        "word": "軽い",
        "reading": "かるい",
        "meaning": "가볍다"
      },
      {
        "word": "軽食",
        "reading": "けいしょく",
        "meaning": "가벼운 식사"
      },
      {
        "word": "手軽",
        "reading": "てがる",
        "meaning": "간편함"
      }
    ],
    "examples": [
      {
        "japanese": "この荷物は軽いです。",
        "reading": "この にもつは かるいです。",
        "korean": "이 짐은 가볍습니다."
      },
      {
        "japanese": "昼は駅の近くで軽食を取った。",
        "reading": "ひるは えきの ちかくで けいしょくを とった。",
        "korean": "점심에는 역 근처에서 간단히 식사했다."
      }
    ]
  },
  {
    "id": "sho-hot",
    "kanji": "暑",
    "level": "N4",
    "koreanMeaning": "더울 서",
    "onyomi": [
      "ショ"
    ],
    "kunyomi": [
      "あつい"
    ],
    "words": [
      {
        "word": "暑い",
        "reading": "あつい",
        "meaning": "덥다"
      },
      {
        "word": "暑さ",
        "reading": "あつさ",
        "meaning": "더위"
      },
      {
        "word": "猛暑",
        "reading": "もうしょ",
        "meaning": "폭염"
      }
    ],
    "examples": [
      {
        "japanese": "今日はとても暑いです。",
        "reading": "きょうは とても あついです。",
        "korean": "오늘은 매우 덥습니다."
      },
      {
        "japanese": "今年は猛暑が長く続いている。",
        "reading": "ことしは もうしょが ながく つづいている。",
        "korean": "올해는 폭염이 오래 이어지고 있다."
      }
    ]
  },
  {
    "id": "kan-cold",
    "kanji": "寒",
    "level": "N4",
    "koreanMeaning": "찰 한",
    "onyomi": [
      "カン"
    ],
    "kunyomi": [
      "さむい"
    ],
    "words": [
      {
        "word": "寒い",
        "reading": "さむい",
        "meaning": "춥다"
      },
      {
        "word": "寒さ",
        "reading": "さむさ",
        "meaning": "추위"
      },
      {
        "word": "防寒",
        "reading": "ぼうかん",
        "meaning": "방한"
      }
    ],
    "examples": [
      {
        "japanese": "朝は寒いです。",
        "reading": "あさは さむいです。",
        "korean": "아침에는 춥습니다."
      },
      {
        "japanese": "寒さに備えて厚い上着を買った。",
        "reading": "さむさに そなえて あつい うわぎを かった。",
        "korean": "추위에 대비해 두꺼운 겉옷을 샀다."
      }
    ]
  },
  {
    "id": "ka-pass",
    "kanji": "過",
    "level": "N3",
    "koreanMeaning": "지날 과",
    "onyomi": [
      "カ"
    ],
    "kunyomi": [
      "すぎる",
      "すごす",
      "あやまつ",
      "あやまち"
    ],
    "words": [
      {
        "word": "過ぎる",
        "reading": "すぎる",
        "meaning": "지나다, 지나치다"
      },
      {
        "word": "過去",
        "reading": "かこ",
        "meaning": "과거"
      },
      {
        "word": "過程",
        "reading": "かてい",
        "meaning": "과정"
      }
    ],
    "examples": [
      {
        "japanese": "約束の時間を過ぎました。",
        "reading": "やくそくの じかんを すぎました。",
        "korean": "약속 시간을 넘겼습니다."
      },
      {
        "japanese": "結果だけでなく、そこに至る過程も重要だ。",
        "reading": "けっかだけでなく、そこに いたる かていも じゅうようだ。",
        "korean": "결과뿐만 아니라 거기에 이르는 과정도 중요하다."
      }
    ]
  },
  {
    "id": "han-judge",
    "kanji": "判",
    "level": "N3",
    "koreanMeaning": "판단할 판",
    "onyomi": [
      "ハン",
      "バン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "判断",
        "reading": "はんだん",
        "meaning": "판단"
      },
      {
        "word": "評判",
        "reading": "ひょうばん",
        "meaning": "평판"
      },
      {
        "word": "判明",
        "reading": "はんめい",
        "meaning": "판명"
      }
    ],
    "examples": [
      {
        "japanese": "自分で判断してください。",
        "reading": "じぶんで はんだんして ください。",
        "korean": "스스로 판단해 주세요."
      },
      {
        "japanese": "検査の結果、原因が判明した。",
        "reading": "けんさの けっか、げんいんが はんめいした。",
        "korean": "검사 결과 원인이 밝혀졌다."
      }
    ]
  },
  {
    "id": "dan-refuse",
    "kanji": "断",
    "level": "N3",
    "koreanMeaning": "끊을 단",
    "onyomi": [
      "ダン"
    ],
    "kunyomi": [
      "ことわる",
      "たつ"
    ],
    "words": [
      {
        "word": "断る",
        "reading": "ことわる",
        "meaning": "거절하다"
      },
      {
        "word": "判断",
        "reading": "はんだん",
        "meaning": "판단"
      },
      {
        "word": "断定",
        "reading": "だんてい",
        "meaning": "단정"
      }
    ],
    "examples": [
      {
        "japanese": "その誘いを断りました。",
        "reading": "その さそいを ことわりました。",
        "korean": "그 권유를 거절했습니다."
      },
      {
        "japanese": "十分な証拠がないため、原因を断定できない。",
        "reading": "じゅうぶんな しょうこが ない ため、げんいんを だんていできない。",
        "korean": "충분한 증거가 없어서 원인을 단정할 수 없다."
      }
    ]
  },
  {
    "id": "ou-push",
    "kanji": "押",
    "level": "N3",
    "koreanMeaning": "누를 압",
    "onyomi": [
      "オウ"
    ],
    "kunyomi": [
      "おす",
      "おさえる"
    ],
    "words": [
      {
        "word": "押す",
        "reading": "おす",
        "meaning": "누르다, 밀다"
      },
      {
        "word": "押さえる",
        "reading": "おさえる",
        "meaning": "누르다, 억누르다"
      },
      {
        "word": "押しボタン",
        "reading": "おしボタン",
        "meaning": "누름 버튼"
      }
    ],
    "examples": [
      {
        "japanese": "このボタンを押してください。",
        "reading": "この ボタンを おして ください。",
        "korean": "이 버튼을 눌러 주세요."
      },
      {
        "japanese": "要点を押さえて説明する必要がある。",
        "reading": "ようてんを おさえて せつめいする ひつようが ある。",
        "korean": "요점을 짚어서 설명할 필요가 있다."
      }
    ]
  },
  {
    "id": "futsu-pay",
    "kanji": "払",
    "level": "N3",
    "koreanMeaning": "떨칠 불",
    "onyomi": [
      "フツ"
    ],
    "kunyomi": [
      "はらう"
    ],
    "words": [
      {
        "word": "払う",
        "reading": "はらう",
        "meaning": "지불하다"
      },
      {
        "word": "支払い",
        "reading": "しはらい",
        "meaning": "지불, 결제"
      },
      {
        "word": "払い戻し",
        "reading": "はらいもどし",
        "meaning": "환불"
      }
    ],
    "examples": [
      {
        "japanese": "現金で払います。",
        "reading": "げんきんで はらいます。",
        "korean": "현금으로 지불하겠습니다."
      },
      {
        "japanese": "中止になった公演の料金は払い戻される。",
        "reading": "ちゅうしに なった こうえんの りょうきんは はらいもどされる。",
        "korean": "취소된 공연의 요금은 환불된다."
      }
    ]
  },
  {
    "id": "kanji-kan",
    "kanji": "漢",
    "level": "N4",
    "koreanMeaning": "한나라 한",
    "onyomi": [
      "カン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "漢字",
        "reading": "かんじ",
        "meaning": "한자"
      },
      {
        "word": "漢語",
        "reading": "かんご",
        "meaning": "한자어"
      },
      {
        "word": "漢方",
        "reading": "かんぽう",
        "meaning": "한방, 한의학"
      }
    ],
    "examples": [
      {
        "japanese": "この漢字はどう読みますか。",
        "reading": "この かんじは どう よみますか。",
        "korean": "이 한자는 어떻게 읽습니까?"
      },
      {
        "japanese": "漢方薬を使う前に、医師に相談しました。",
        "reading": "かんぽうやくを つかう まえに、いしに そうだんしました。",
        "korean": "한방약을 사용하기 전에 의사와 상담했습니다."
      }
    ]
  },
  {
    "id": "kanji-oya",
    "kanji": "親",
    "level": "N4",
    "koreanMeaning": "친할 친",
    "onyomi": [
      "シン"
    ],
    "kunyomi": [
      "おや",
      "したしい"
    ],
    "words": [
      {
        "word": "親",
        "reading": "おや",
        "meaning": "부모"
      },
      {
        "word": "両親",
        "reading": "りょうしん",
        "meaning": "부모님, 양친"
      },
      {
        "word": "親切",
        "reading": "しんせつ",
        "meaning": "친절함"
      }
    ],
    "examples": [
      {
        "japanese": "その店員はとても親切です。",
        "reading": "その てんいんは とても しんせつです。",
        "korean": "그 점원은 매우 친절합니다."
      },
      {
        "japanese": "両親に留学したいと相談しました。",
        "reading": "りょうしんに りゅうがくしたいと そうだんしました。",
        "korean": "유학하고 싶다고 부모님께 상의했습니다."
      }
    ]
  },
  {
    "id": "kanji-mono",
    "kanji": "物",
    "level": "N4",
    "koreanMeaning": "물건 물",
    "onyomi": [
      "ブツ",
      "モツ"
    ],
    "kunyomi": [
      "もの"
    ],
    "words": [
      {
        "word": "物",
        "reading": "もの",
        "meaning": "물건, 것"
      },
      {
        "word": "動物",
        "reading": "どうぶつ",
        "meaning": "동물"
      },
      {
        "word": "荷物",
        "reading": "にもつ",
        "meaning": "짐"
      }
    ],
    "examples": [
      {
        "japanese": "この荷物は重いです。",
        "reading": "この にもつは おもいです。",
        "korean": "이 짐은 무겁습니다."
      },
      {
        "japanese": "忘れ物がないか、出発前に確認してください。",
        "reading": "わすれものが ないか、しゅっぱつまえに かくにんして ください。",
        "korean": "두고 온 물건이 없는지 출발 전에 확인해 주세요."
      }
    ]
  },
  {
    "id": "kanji-raku",
    "kanji": "楽",
    "level": "N4",
    "koreanMeaning": "즐거울 락",
    "onyomi": [
      "ガク",
      "ラク"
    ],
    "kunyomi": [
      "たのしい",
      "たのしむ"
    ],
    "words": [
      {
        "word": "楽しい",
        "reading": "たのしい",
        "meaning": "즐겁다"
      },
      {
        "word": "音楽",
        "reading": "おんがく",
        "meaning": "음악"
      },
      {
        "word": "楽しむ",
        "reading": "たのしむ",
        "meaning": "즐기다"
      }
    ],
    "examples": [
      {
        "japanese": "音楽を聞くのが好きです。",
        "reading": "おんがくを きくのが すきです。",
        "korean": "음악 듣는 것을 좋아합니다."
      },
      {
        "japanese": "旅行の計画を立てるのも楽しみの一つです。",
        "reading": "りょこうの けいかくを たてるのも たのしみの ひとつです。",
        "korean": "여행 계획을 세우는 것도 즐거움 중 하나입니다."
      }
    ]
  },
  {
    "id": "kanji-zu",
    "kanji": "図",
    "level": "N4",
    "koreanMeaning": "그림 도",
    "onyomi": [
      "ズ",
      "ト"
    ],
    "kunyomi": [
      "はかる"
    ],
    "words": [
      {
        "word": "地図",
        "reading": "ちず",
        "meaning": "지도"
      },
      {
        "word": "図書館",
        "reading": "としょかん",
        "meaning": "도서관"
      },
      {
        "word": "図る",
        "reading": "はかる",
        "meaning": "꾀하다, 도모하다"
      }
    ],
    "examples": [
      {
        "japanese": "地図を見てください。",
        "reading": "ちずを みて ください。",
        "korean": "지도를 봐 주세요."
      },
      {
        "japanese": "この資料は図を使って仕組みを分かりやすく説明しています。",
        "reading": "この しりょうは ずを つかって しくみを わかりやすく せつめいして います。",
        "korean": "이 자료는 그림을 사용해 구조를 알기 쉽게 설명하고 있습니다."
      }
    ]
  },
  {
    "id": "kanji-shoku",
    "kanji": "職",
    "level": "N3",
    "koreanMeaning": "직분 직",
    "onyomi": [
      "ショク"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "職場",
        "reading": "しょくば",
        "meaning": "직장"
      },
      {
        "word": "就職",
        "reading": "しゅうしょく",
        "meaning": "취직, 취업"
      },
      {
        "word": "職員",
        "reading": "しょくいん",
        "meaning": "직원"
      }
    ],
    "examples": [
      {
        "japanese": "姉は病院で職員として働いています。",
        "reading": "あねは びょういんで しょくいんとして はたらいて います。",
        "korean": "누나는 병원에서 직원으로 일하고 있습니다."
      },
      {
        "japanese": "自分に合う職場を見つけることが大切です。",
        "reading": "じぶんに あう しょくばを みつける ことが たいせつです。",
        "korean": "자신에게 맞는 직장을 찾는 것이 중요합니다."
      }
    ]
  },
  {
    "id": "kanji-shin",
    "kanji": "信",
    "level": "N3",
    "koreanMeaning": "믿을 신",
    "onyomi": [
      "シン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "信号",
        "reading": "しんごう",
        "meaning": "신호, 신호등"
      },
      {
        "word": "自信",
        "reading": "じしん",
        "meaning": "자신감"
      },
      {
        "word": "信じる",
        "reading": "しんじる",
        "meaning": "믿다"
      }
    ],
    "examples": [
      {
        "japanese": "信号が青になりました。",
        "reading": "しんごうが あおに なりました。",
        "korean": "신호가 파란불로 바뀌었습니다."
      },
      {
        "japanese": "相手の話を信じるには、時間が必要です。",
        "reading": "あいての はなしを しんじるには、じかんが ひつようです。",
        "korean": "상대방의 말을 믿으려면 시간이 필요합니다."
      }
    ]
  },
  {
    "id": "kanji-rai",
    "kanji": "頼",
    "level": "N3",
    "koreanMeaning": "의뢰할 뢰",
    "onyomi": [
      "ライ"
    ],
    "kunyomi": [
      "たのむ",
      "たよる"
    ],
    "words": [
      {
        "word": "頼む",
        "reading": "たのむ",
        "meaning": "부탁하다"
      },
      {
        "word": "頼る",
        "reading": "たよる",
        "meaning": "의지하다"
      },
      {
        "word": "信頼",
        "reading": "しんらい",
        "meaning": "신뢰"
      }
    ],
    "examples": [
      {
        "japanese": "困ったときは、先生に頼んでください。",
        "reading": "こまった ときは、せんせいに たのんで ください。",
        "korean": "곤란할 때는 선생님께 부탁하세요."
      },
      {
        "japanese": "信頼できる人に相談したほうがいいです。",
        "reading": "しんらいできる ひとに そうだんした ほうが いいです。",
        "korean": "믿을 수 있는 사람과 상담하는 편이 좋습니다."
      }
    ]
  },
  {
    "id": "kanji-chi",
    "kanji": "置",
    "level": "N3",
    "koreanMeaning": "둘 치",
    "onyomi": [
      "チ"
    ],
    "kunyomi": [
      "おく"
    ],
    "words": [
      {
        "word": "置く",
        "reading": "おく",
        "meaning": "두다, 놓다"
      },
      {
        "word": "位置",
        "reading": "いち",
        "meaning": "위치"
      },
      {
        "word": "放置",
        "reading": "ほうち",
        "meaning": "방치"
      }
    ],
    "examples": [
      {
        "japanese": "ここに荷物を置いてください。",
        "reading": "ここに にもつを おいて ください。",
        "korean": "여기에 짐을 놓아 주세요."
      },
      {
        "japanese": "問題を放置すると、さらに大きくなる可能性があります。",
        "reading": "もんだいを ほうちすると、さらに おおきく なる かのうせいが あります。",
        "korean": "문제를 방치하면 더욱 커질 가능성이 있습니다."
      }
    ]
  },
  {
    "id": "kanji-tsui",
    "kanji": "追",
    "level": "N3",
    "koreanMeaning": "쫓을 추",
    "onyomi": [
      "ツイ"
    ],
    "kunyomi": [
      "おう"
    ],
    "words": [
      {
        "word": "追う",
        "reading": "おう",
        "meaning": "쫓다"
      },
      {
        "word": "追加",
        "reading": "ついか",
        "meaning": "추가"
      },
      {
        "word": "追求",
        "reading": "ついきゅう",
        "meaning": "추구, 추궁"
      }
    ],
    "examples": [
      {
        "japanese": "犬がボールを追っています。",
        "reading": "いぬが ボールを おって います。",
        "korean": "개가 공을 쫓고 있습니다."
      },
      {
        "japanese": "必要な情報があれば、後で追加してください。",
        "reading": "ひつような じょうほうが あれば、あとで ついかして ください。",
        "korean": "필요한 정보가 있으면 나중에 추가해 주세요."
      }
    ]
  },
  {
    "id": "n4-asa-chou",
    "kanji": "朝",
    "level": "N4",
    "koreanMeaning": "아침 조",
    "onyomi": [
      "チョウ"
    ],
    "kunyomi": [
      "あさ"
    ],
    "words": [
      {
        "word": "朝食",
        "reading": "ちょうしょく",
        "meaning": "아침 식사"
      },
      {
        "word": "今朝",
        "reading": "けさ",
        "meaning": "오늘 아침"
      },
      {
        "word": "毎朝",
        "reading": "まいあさ",
        "meaning": "매일 아침"
      }
    ],
    "examples": [
      {
        "japanese": "毎朝、六時に起きます。",
        "reading": "まいあさ、ろくじに おきます。",
        "korean": "매일 아침 6시에 일어납니다."
      },
      {
        "japanese": "今朝は時間がなくて、朝食を食べませんでした。",
        "reading": "けさは じかんが なくて、ちょうしょくを たべませんでした。",
        "korean": "오늘 아침에는 시간이 없어서 아침을 먹지 못했습니다."
      }
    ]
  },
  {
    "id": "n4-hiru-chuu",
    "kanji": "昼",
    "level": "N4",
    "koreanMeaning": "낮 주",
    "onyomi": [
      "チュウ"
    ],
    "kunyomi": [
      "ひる"
    ],
    "words": [
      {
        "word": "昼食",
        "reading": "ちゅうしょく",
        "meaning": "점심 식사"
      },
      {
        "word": "昼休み",
        "reading": "ひるやすみ",
        "meaning": "점심시간"
      },
      {
        "word": "昼間",
        "reading": "ひるま",
        "meaning": "낮 동안"
      }
    ],
    "examples": [
      {
        "japanese": "昼に友達と会います。",
        "reading": "ひるに ともだちと あいます。",
        "korean": "낮에 친구를 만납니다."
      },
      {
        "japanese": "昼休みに銀行へ行く予定です。",
        "reading": "ひるやすみに ぎんこうへ いく よていです。",
        "korean": "점심시간에 은행에 갈 예정입니다."
      }
    ]
  },
  {
    "id": "n4-yoru-ya",
    "kanji": "夜",
    "level": "N4",
    "koreanMeaning": "밤 야",
    "onyomi": [
      "ヤ"
    ],
    "kunyomi": [
      "よる",
      "よ"
    ],
    "words": [
      {
        "word": "今夜",
        "reading": "こんや",
        "meaning": "오늘 밤"
      },
      {
        "word": "夜中",
        "reading": "よなか",
        "meaning": "한밤중"
      },
      {
        "word": "夜空",
        "reading": "よぞら",
        "meaning": "밤하늘"
      }
    ],
    "examples": [
      {
        "japanese": "夜は家で本を読みます。",
        "reading": "よるは いえで ほんを よみます。",
        "korean": "밤에는 집에서 책을 읽습니다."
      },
      {
        "japanese": "今夜は雨が降るかもしれません。",
        "reading": "こんやは あめが ふるかも しれません。",
        "korean": "오늘 밤에는 비가 올지도 모릅니다."
      }
    ]
  },
  {
    "id": "n4-meshi-han",
    "kanji": "飯",
    "level": "N4",
    "koreanMeaning": "밥 반",
    "onyomi": [
      "ハン"
    ],
    "kunyomi": [
      "めし"
    ],
    "words": [
      {
        "word": "御飯",
        "reading": "ごはん",
        "meaning": "밥, 식사"
      },
      {
        "word": "夕飯",
        "reading": "ゆうはん",
        "meaning": "저녁밥"
      },
      {
        "word": "炊飯器",
        "reading": "すいはんき",
        "meaning": "전기밥솥"
      }
    ],
    "examples": [
      {
        "japanese": "一緒に御飯を食べましょう。",
        "reading": "いっしょに ごはんを たべましょう。",
        "korean": "함께 밥을 먹읍시다."
      },
      {
        "japanese": "夕飯の前に、炊飯器のスイッチを入れました。",
        "reading": "ゆうはんの まえに、すいはんきの スイッチを いれました。",
        "korean": "저녁 식사 전에 밥솥의 스위치를 켰습니다."
      }
    ]
  },
  {
    "id": "n4-mise-ten",
    "kanji": "店",
    "level": "N4",
    "koreanMeaning": "가게 점",
    "onyomi": [
      "テン"
    ],
    "kunyomi": [
      "みせ"
    ],
    "words": [
      {
        "word": "店員",
        "reading": "てんいん",
        "meaning": "점원"
      },
      {
        "word": "書店",
        "reading": "しょてん",
        "meaning": "서점"
      },
      {
        "word": "売店",
        "reading": "ばいてん",
        "meaning": "매점"
      }
    ],
    "examples": [
      {
        "japanese": "あの店は安いです。",
        "reading": "あの みせは やすいです。",
        "korean": "저 가게는 쌉니다."
      },
      {
        "japanese": "店員に商品の場所を聞きました。",
        "reading": "てんいんに しょうひんの ばしょを ききました。",
        "korean": "점원에게 상품이 있는 곳을 물었습니다."
      }
    ]
  },
  {
    "id": "n3-ai-sou",
    "kanji": "相",
    "level": "N3",
    "koreanMeaning": "서로 상",
    "onyomi": [
      "ソウ",
      "ショウ"
    ],
    "kunyomi": [
      "あい"
    ],
    "words": [
      {
        "word": "相手",
        "reading": "あいて",
        "meaning": "상대"
      },
      {
        "word": "相談",
        "reading": "そうだん",
        "meaning": "상담, 상의"
      },
      {
        "word": "相当",
        "reading": "そうとう",
        "meaning": "상당함, 그에 해당함"
      }
    ],
    "examples": [
      {
        "japanese": "相手の話をよく聞いてください。",
        "reading": "あいての はなしを よく きいて ください。",
        "korean": "상대방의 이야기를 잘 들어 주세요."
      },
      {
        "japanese": "困ったときは、一人で悩まずに先生に相談しましょう。",
        "reading": "こまった ときは、ひとりで なやまずに せんせいに そうだんしましょう。",
        "korean": "곤란할 때는 혼자 고민하지 말고 선생님과 상담합시다."
      }
    ]
  },
  {
    "id": "n3-nagare-ryuu",
    "kanji": "流",
    "level": "N3",
    "koreanMeaning": "흐를 류",
    "onyomi": [
      "リュウ"
    ],
    "kunyomi": [
      "ながれる",
      "ながす"
    ],
    "words": [
      {
        "word": "流行",
        "reading": "りゅうこう",
        "meaning": "유행"
      },
      {
        "word": "交流",
        "reading": "こうりゅう",
        "meaning": "교류"
      },
      {
        "word": "一流",
        "reading": "いちりゅう",
        "meaning": "일류"
      }
    ],
    "examples": [
      {
        "japanese": "川の水がゆっくり流れています。",
        "reading": "かわの みずが ゆっくり ながれています。",
        "korean": "강물이 천천히 흐르고 있습니다."
      },
      {
        "japanese": "海外との交流を通して、多くのことを学びました。",
        "reading": "かいがいとの こうりゅうを とおして、おおくの ことを まなびました。",
        "korean": "해외와의 교류를 통해 많은 것을 배웠습니다."
      }
    ]
  },
  {
    "id": "n3-kumu-so",
    "kanji": "組",
    "level": "N3",
    "koreanMeaning": "짤 조",
    "onyomi": [
      "ソ"
    ],
    "kunyomi": [
      "くむ",
      "くみ"
    ],
    "words": [
      {
        "word": "番組",
        "reading": "ばんぐみ",
        "meaning": "방송 프로그램"
      },
      {
        "word": "組合",
        "reading": "くみあい",
        "meaning": "조합"
      },
      {
        "word": "組み立てる",
        "reading": "くみたてる",
        "meaning": "조립하다"
      }
    ],
    "examples": [
      {
        "japanese": "この番組はとても面白いです。",
        "reading": "この ばんぐみは とても おもしろいです。",
        "korean": "이 프로그램은 매우 재미있습니다."
      },
      {
        "japanese": "説明書を見ながら、机を組み立てました。",
        "reading": "せつめいしょを みながら、つくえを くみたてました。",
        "korean": "설명서를 보면서 책상을 조립했습니다."
      }
    ]
  },
  {
    "id": "n3-mi-not-yet",
    "kanji": "未",
    "level": "N3",
    "koreanMeaning": "아닐 미",
    "onyomi": [
      "ミ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "未来",
        "reading": "みらい",
        "meaning": "미래"
      },
      {
        "word": "未定",
        "reading": "みてい",
        "meaning": "미정"
      },
      {
        "word": "未満",
        "reading": "みまん",
        "meaning": "미만"
      }
    ],
    "examples": [
      {
        "japanese": "未来のことを考えています。",
        "reading": "みらいの ことを かんがえています。",
        "korean": "미래에 관해 생각하고 있습니다."
      },
      {
        "japanese": "詳しい日程はまだ未定です。",
        "reading": "くわしい にっていは まだ みていです。",
        "korean": "자세한 일정은 아직 미정입니다."
      }
    ]
  },
  {
    "id": "n3-ki-machine",
    "kanji": "機",
    "level": "N3",
    "koreanMeaning": "틀 기",
    "onyomi": [
      "キ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "機会",
        "reading": "きかい",
        "meaning": "기회"
      },
      {
        "word": "飛行機",
        "reading": "ひこうき",
        "meaning": "비행기"
      },
      {
        "word": "機械",
        "reading": "きかい",
        "meaning": "기계"
      }
    ],
    "examples": [
      {
        "japanese": "飛行機で大阪へ行きます。",
        "reading": "ひこうきで おおさかへ いきます。",
        "korean": "비행기로 오사카에 갑니다."
      },
      {
        "japanese": "機会があれば、その仕事に挑戦したいです。",
        "reading": "きかいが あれば、その しごとに ちょうせんしたいです。",
        "korean": "기회가 있다면 그 일에 도전하고 싶습니다."
      }
    ]
  },
  {
    "id": "eki-station",
    "kanji": "駅",
    "level": "N4",
    "koreanMeaning": "역 역",
    "onyomi": [
      "エキ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "駅前",
        "reading": "えきまえ",
        "meaning": "역 앞"
      },
      {
        "word": "駅員",
        "reading": "えきいん",
        "meaning": "역무원"
      },
      {
        "word": "各駅",
        "reading": "かくえき",
        "meaning": "각 역"
      }
    ],
    "examples": [
      {
        "japanese": "駅で友達を待ちます。",
        "reading": "えき で ともだち を まちます。",
        "korean": "역에서 친구를 기다립니다."
      },
      {
        "japanese": "この電車は次の駅には止まりません。",
        "reading": "この でんしゃ は つぎ の えき には とまりません。",
        "korean": "이 전철은 다음 역에는 서지 않습니다."
      }
    ]
  },
  {
    "id": "to-capital",
    "kanji": "都",
    "level": "N4",
    "koreanMeaning": "도읍 도",
    "onyomi": [
      "ト",
      "ツ"
    ],
    "kunyomi": [
      "みやこ"
    ],
    "words": [
      {
        "word": "都会",
        "reading": "とかい",
        "meaning": "도시, 도회지"
      },
      {
        "word": "都合",
        "reading": "つごう",
        "meaning": "형편, 사정"
      },
      {
        "word": "東京都",
        "reading": "とうきょうと",
        "meaning": "도쿄도"
      }
    ],
    "examples": [
      {
        "japanese": "兄は都会で働いています。",
        "reading": "あに は とかい で はたらいて います。",
        "korean": "형은 도시에서 일하고 있습니다."
      },
      {
        "japanese": "都合が悪ければ、別の日に変更できます。",
        "reading": "つごう が わるければ、べつ の ひ に へんこう できます。",
        "korean": "사정이 좋지 않으면 다른 날로 변경할 수 있습니다."
      }
    ]
  },
  {
    "id": "bu-section",
    "kanji": "部",
    "level": "N4",
    "koreanMeaning": "떼 부",
    "onyomi": [
      "ブ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "部屋",
        "reading": "へや",
        "meaning": "방"
      },
      {
        "word": "全部",
        "reading": "ぜんぶ",
        "meaning": "전부"
      },
      {
        "word": "部分",
        "reading": "ぶぶん",
        "meaning": "부분"
      }
    ],
    "examples": [
      {
        "japanese": "部屋をきれいにしました。",
        "reading": "へや を きれい に しました。",
        "korean": "방을 깨끗하게 했습니다."
      },
      {
        "japanese": "説明の一部分がよく分かりませんでした。",
        "reading": "せつめい の いちぶぶん が よく わかりません でした。",
        "korean": "설명의 한 부분을 잘 이해하지 못했습니다."
      }
    ]
  },
  {
    "id": "hou-direction",
    "kanji": "方",
    "level": "N4",
    "koreanMeaning": "모 방",
    "onyomi": [
      "ホウ"
    ],
    "kunyomi": [
      "かた"
    ],
    "words": [
      {
        "word": "方法",
        "reading": "ほうほう",
        "meaning": "방법"
      },
      {
        "word": "方角",
        "reading": "ほうがく",
        "meaning": "방향, 방위"
      },
      {
        "word": "夕方",
        "reading": "ゆうがた",
        "meaning": "저녁때"
      }
    ],
    "examples": [
      {
        "japanese": "夕方に買い物へ行きます。",
        "reading": "ゆうがた に かいもの へ いきます。",
        "korean": "저녁때 장을 보러 갑니다."
      },
      {
        "japanese": "もっと簡単な方法がないか考えてみましょう。",
        "reading": "もっと かんたん な ほうほう が ないか かんがえて みましょう。",
        "korean": "더 간단한 방법이 없는지 생각해 봅시다."
      }
    ]
  },
  {
    "id": "zen-whole",
    "kanji": "全",
    "level": "N4",
    "koreanMeaning": "온전할 전",
    "onyomi": [
      "ゼン"
    ],
    "kunyomi": [
      "すべて"
    ],
    "words": [
      {
        "word": "全部",
        "reading": "ぜんぶ",
        "meaning": "전부"
      },
      {
        "word": "安全",
        "reading": "あんぜん",
        "meaning": "안전"
      },
      {
        "word": "全国",
        "reading": "ぜんこく",
        "meaning": "전국"
      }
    ],
    "examples": [
      {
        "japanese": "宿題は全部終わりました。",
        "reading": "しゅくだい は ぜんぶ おわりました。",
        "korean": "숙제는 전부 끝냈습니다."
      },
      {
        "japanese": "全国から多くの人がこの大会に参加しました。",
        "reading": "ぜんこく から おおく の ひと が この たいかい に さんか しました。",
        "korean": "전국에서 많은 사람이 이 대회에 참가했습니다."
      }
    ]
  },
  {
    "id": "teki-suitable",
    "kanji": "適",
    "level": "N3",
    "koreanMeaning": "맞을 적",
    "onyomi": [
      "テキ"
    ],
    "kunyomi": [
      "かなう"
    ],
    "words": [
      {
        "word": "適切",
        "reading": "てきせつ",
        "meaning": "적절함"
      },
      {
        "word": "適当",
        "reading": "てきとう",
        "meaning": "적당함"
      },
      {
        "word": "快適",
        "reading": "かいてき",
        "meaning": "쾌적함"
      }
    ],
    "examples": [
      {
        "japanese": "この服は旅行に適しています。",
        "reading": "この ふく は りょこう に てきして います。",
        "korean": "이 옷은 여행에 적합합니다."
      },
      {
        "japanese": "状況に応じて適切な方法を選ぶ必要があります。",
        "reading": "じょうきょう に おうじて てきせつ な ほうほう を えらぶ ひつよう が あります。",
        "korean": "상황에 따라 적절한 방법을 선택할 필요가 있습니다."
      }
    ]
  },
  {
    "id": "bi-prepare",
    "kanji": "備",
    "level": "N3",
    "koreanMeaning": "갖출 비",
    "onyomi": [
      "ビ"
    ],
    "kunyomi": [
      "そなえる",
      "そなわる"
    ],
    "words": [
      {
        "word": "準備",
        "reading": "じゅんび",
        "meaning": "준비"
      },
      {
        "word": "設備",
        "reading": "せつび",
        "meaning": "설비, 시설"
      },
      {
        "word": "備える",
        "reading": "そなえる",
        "meaning": "갖추다, 대비하다"
      }
    ],
    "examples": [
      {
        "japanese": "旅行の準備を始めました。",
        "reading": "りょこう の じゅんび を はじめました。",
        "korean": "여행 준비를 시작했습니다."
      },
      {
        "japanese": "地震に備えて、水や食料を用意しておきましょう。",
        "reading": "じしん に そなえて、みず や しょくりょう を ようい して おきましょう。",
        "korean": "지진에 대비해 물과 식량을 준비해 둡시다."
      }
    ]
  },
  {
    "id": "tan-search",
    "kanji": "探",
    "level": "N3",
    "koreanMeaning": "찾을 탐",
    "onyomi": [
      "タン"
    ],
    "kunyomi": [
      "さがす",
      "さぐる"
    ],
    "words": [
      {
        "word": "探す",
        "reading": "さがす",
        "meaning": "찾다"
      },
      {
        "word": "探検",
        "reading": "たんけん",
        "meaning": "탐험"
      },
      {
        "word": "探偵",
        "reading": "たんてい",
        "meaning": "탐정"
      }
    ],
    "examples": [
      {
        "japanese": "駅の近くで店を探しています。",
        "reading": "えき の ちかく で みせ を さがして います。",
        "korean": "역 근처에서 가게를 찾고 있습니다."
      },
      {
        "japanese": "自分に合う仕事を探すのは簡単ではありません。",
        "reading": "じぶん に あう しごと を さがす のは かんたん では ありません。",
        "korean": "자신에게 맞는 일을 찾는 것은 쉽지 않습니다."
      }
    ]
  },
  {
    "id": "chi-value",
    "kanji": "値",
    "level": "N3",
    "koreanMeaning": "값 치",
    "onyomi": [
      "チ"
    ],
    "kunyomi": [
      "ね",
      "あたい"
    ],
    "words": [
      {
        "word": "値段",
        "reading": "ねだん",
        "meaning": "가격"
      },
      {
        "word": "価値",
        "reading": "かち",
        "meaning": "가치"
      },
      {
        "word": "値上げ",
        "reading": "ねあげ",
        "meaning": "가격 인상"
      }
    ],
    "examples": [
      {
        "japanese": "この店は野菜の値段が安いです。",
        "reading": "この みせ は やさい の ねだん が やすい です。",
        "korean": "이 가게는 채소 가격이 쌉니다."
      },
      {
        "japanese": "古くても、歴史的な価値が高い物があります。",
        "reading": "ふるくても、れきしてき な かち が たかい もの が あります。",
        "korean": "오래되었어도 역사적 가치가 높은 물건이 있습니다."
      }
    ]
  },
  {
    "id": "jun-order",
    "kanji": "順",
    "level": "N3",
    "koreanMeaning": "순할 순",
    "onyomi": [
      "ジュン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "順番",
        "reading": "じゅんばん",
        "meaning": "순서, 차례"
      },
      {
        "word": "手順",
        "reading": "てじゅん",
        "meaning": "절차, 순서"
      },
      {
        "word": "順調",
        "reading": "じゅんちょう",
        "meaning": "순조로움"
      }
    ],
    "examples": [
      {
        "japanese": "順番に名前を呼びます。",
        "reading": "じゅんばん に なまえ を よびます。",
        "korean": "차례대로 이름을 부릅니다."
      },
      {
        "japanese": "計画は今のところ順調に進んでいます。",
        "reading": "けいかく は いま の ところ じゅんちょう に すすんで います。",
        "korean": "계획은 현재까지 순조롭게 진행되고 있습니다."
      }
    ]
  },
  {
    "id": "n4-saku-create",
    "kanji": "作",
    "level": "N4",
    "koreanMeaning": "지을 작",
    "onyomi": [
      "サク",
      "サ"
    ],
    "kunyomi": [
      "つくる"
    ],
    "words": [
      {
        "word": "作る",
        "reading": "つくる",
        "meaning": "만들다"
      },
      {
        "word": "作品",
        "reading": "さくひん",
        "meaning": "작품"
      },
      {
        "word": "作文",
        "reading": "さくぶん",
        "meaning": "작문"
      }
    ],
    "examples": [
      {
        "japanese": "作品を作りました。",
        "reading": "さくひんを つくりました。",
        "korean": "작품을 만들었습니다."
      },
      {
        "japanese": "この作業は二人で行う必要があります。",
        "reading": "この さぎょうは ふたりで おこなう ひつようが あります。",
        "korean": "이 작업은 두 사람이 할 필요가 있습니다."
      }
    ]
  },
  {
    "id": "n4-mon-question",
    "kanji": "問",
    "level": "N4",
    "koreanMeaning": "물을 문",
    "onyomi": [
      "モン"
    ],
    "kunyomi": [
      "とう",
      "とい"
    ],
    "words": [
      {
        "word": "問題",
        "reading": "もんだい",
        "meaning": "문제"
      },
      {
        "word": "質問",
        "reading": "しつもん",
        "meaning": "질문"
      },
      {
        "word": "問い合わせ",
        "reading": "といあわせ",
        "meaning": "문의"
      }
    ],
    "examples": [
      {
        "japanese": "この問題は簡単です。",
        "reading": "この もんだいは かんたんです。",
        "korean": "이 문제는 간단합니다."
      },
      {
        "japanese": "分からない点は先生に問い合わせてください。",
        "reading": "わからない てんは せんせいに といあわせて ください。",
        "korean": "모르는 점은 선생님께 문의해 주세요."
      }
    ]
  },
  {
    "id": "n4-ji-self",
    "kanji": "自",
    "level": "N4",
    "koreanMeaning": "스스로 자",
    "onyomi": [
      "ジ",
      "シ"
    ],
    "kunyomi": [
      "みずから"
    ],
    "words": [
      {
        "word": "自分",
        "reading": "じぶん",
        "meaning": "자기, 자신"
      },
      {
        "word": "自転車",
        "reading": "じてんしゃ",
        "meaning": "자전거"
      },
      {
        "word": "自由",
        "reading": "じゆう",
        "meaning": "자유"
      }
    ],
    "examples": [
      {
        "japanese": "自分の名前を書いてください。",
        "reading": "じぶんの なまえを かいて ください。",
        "korean": "자기 이름을 써 주세요."
      },
      {
        "japanese": "彼は自ら責任を取ると申し出ました。",
        "reading": "かれは みずから せきにんを とると もうしでました。",
        "korean": "그는 스스로 책임지겠다고 나섰습니다."
      }
    ]
  },
  {
    "id": "n4-tai-body",
    "kanji": "体",
    "level": "N4",
    "koreanMeaning": "몸 체",
    "onyomi": [
      "タイ"
    ],
    "kunyomi": [
      "からだ"
    ],
    "words": [
      {
        "word": "体",
        "reading": "からだ",
        "meaning": "몸"
      },
      {
        "word": "体育",
        "reading": "たいいく",
        "meaning": "체육"
      },
      {
        "word": "体調",
        "reading": "たいちょう",
        "meaning": "몸 상태"
      }
    ],
    "examples": [
      {
        "japanese": "毎朝、体を動かします。",
        "reading": "まいあさ、からだを うごかします。",
        "korean": "매일 아침 몸을 움직입니다."
      },
      {
        "japanese": "体調が悪ければ、無理をしないでください。",
        "reading": "たいちょうが わるければ、むりを しないで ください。",
        "korean": "몸 상태가 좋지 않으면 무리하지 마세요."
      }
    ]
  },
  {
    "id": "n4-in-pull",
    "kanji": "引",
    "level": "N4",
    "koreanMeaning": "끌 인",
    "onyomi": [
      "イン"
    ],
    "kunyomi": [
      "ひく"
    ],
    "words": [
      {
        "word": "引く",
        "reading": "ひく",
        "meaning": "당기다, 끌다"
      },
      {
        "word": "引っ越す",
        "reading": "ひっこす",
        "meaning": "이사하다"
      },
      {
        "word": "引用",
        "reading": "いんよう",
        "meaning": "인용"
      }
    ],
    "examples": [
      {
        "japanese": "ドアを引いてください。",
        "reading": "ドアを ひいて ください。",
        "korean": "문을 당겨 주세요."
      },
      {
        "japanese": "レポートでは資料を正しく引用する必要があります。",
        "reading": "レポートでは しりょうを ただしく いんようする ひつようが あります。",
        "korean": "보고서에서는 자료를 올바르게 인용할 필요가 있습니다."
      }
    ]
  },
  {
    "id": "n3-ho-protect",
    "kanji": "保",
    "level": "N3",
    "koreanMeaning": "지킬 보",
    "onyomi": [
      "ホ"
    ],
    "kunyomi": [
      "たもつ"
    ],
    "words": [
      {
        "word": "保険",
        "reading": "ほけん",
        "meaning": "보험"
      },
      {
        "word": "保存",
        "reading": "ほぞん",
        "meaning": "보존, 저장"
      },
      {
        "word": "保育園",
        "reading": "ほいくえん",
        "meaning": "어린이집"
      }
    ],
    "examples": [
      {
        "japanese": "この料理は冷蔵庫で保存してください。",
        "reading": "この りょうりは れいぞうこで ほぞんして ください。",
        "korean": "이 요리는 냉장고에 보관해 주세요."
      },
      {
        "japanese": "子どもの安全を保つために、定期的に点検します。",
        "reading": "こどもの あんぜんを たもつ ために、ていきてきに てんけんします。",
        "korean": "아이의 안전을 지키기 위해 정기적으로 점검합니다."
      }
    ]
  },
  {
    "id": "n3-ka-add",
    "kanji": "加",
    "level": "N3",
    "koreanMeaning": "더할 가",
    "onyomi": [
      "カ"
    ],
    "kunyomi": [
      "くわえる",
      "くわわる"
    ],
    "words": [
      {
        "word": "加える",
        "reading": "くわえる",
        "meaning": "더하다, 보태다"
      },
      {
        "word": "参加",
        "reading": "さんか",
        "meaning": "참가"
      },
      {
        "word": "増加",
        "reading": "ぞうか",
        "meaning": "증가"
      }
    ],
    "examples": [
      {
        "japanese": "砂糖を少し加えます。",
        "reading": "さとうを すこし くわえます。",
        "korean": "설탕을 조금 넣습니다."
      },
      {
        "japanese": "会議には全員が参加する予定です。",
        "reading": "かいぎには ぜんいんが さんかする よていです。",
        "korean": "회의에는 전원이 참가할 예정입니다."
      }
    ]
  },
  {
    "id": "n3-san-participate",
    "kanji": "参",
    "level": "N3",
    "koreanMeaning": "참여할 참",
    "onyomi": [
      "サン"
    ],
    "kunyomi": [
      "まいる"
    ],
    "words": [
      {
        "word": "参加",
        "reading": "さんか",
        "meaning": "참가"
      },
      {
        "word": "参考",
        "reading": "さんこう",
        "meaning": "참고"
      },
      {
        "word": "参る",
        "reading": "まいる",
        "meaning": "가다, 오다의 겸양어"
      }
    ],
    "examples": [
      {
        "japanese": "明日の会議に参加します。",
        "reading": "あしたの かいぎに さんかします。",
        "korean": "내일 회의에 참가합니다."
      },
      {
        "japanese": "この資料を参考にして、計画を立ててください。",
        "reading": "この しりょうを さんこうに して、けいかくを たてて ください。",
        "korean": "이 자료를 참고해서 계획을 세워 주세요."
      }
    ]
  },
  {
    "id": "n3-shi-resources",
    "kanji": "資",
    "level": "N3",
    "koreanMeaning": "재물 자",
    "onyomi": [
      "シ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "資料",
        "reading": "しりょう",
        "meaning": "자료"
      },
      {
        "word": "資格",
        "reading": "しかく",
        "meaning": "자격"
      },
      {
        "word": "資源",
        "reading": "しげん",
        "meaning": "자원"
      }
    ],
    "examples": [
      {
        "japanese": "必要な資料を集めました。",
        "reading": "ひつような しりょうを あつめました。",
        "korean": "필요한 자료를 모았습니다."
      },
      {
        "japanese": "応募するには特別な資格が必要です。",
        "reading": "おうぼするには とくべつな しかくが ひつようです。",
        "korean": "지원하려면 특별한 자격이 필요합니다."
      }
    ]
  },
  {
    "id": "n3-sai-finish",
    "kanji": "済",
    "level": "N3",
    "koreanMeaning": "건널 제",
    "onyomi": [
      "サイ"
    ],
    "kunyomi": [
      "すむ",
      "すます"
    ],
    "words": [
      {
        "word": "済む",
        "reading": "すむ",
        "meaning": "끝나다, 해결되다"
      },
      {
        "word": "経済",
        "reading": "けいざい",
        "meaning": "경제"
      },
      {
        "word": "返済",
        "reading": "へんさい",
        "meaning": "상환"
      }
    ],
    "examples": [
      {
        "japanese": "宿題はもう済みました。",
        "reading": "しゅくだいは もう すみました。",
        "korean": "숙제는 이미 끝냈습니다."
      },
      {
        "japanese": "借金を三年で返済する計画です。",
        "reading": "しゃっきんを さんねんで へんさいする けいかくです。",
        "korean": "빚을 3년에 걸쳐 갚을 계획입니다."
      }
    ]
  },
  {
    "id": "n4-dou-ugoku",
    "kanji": "動",
    "level": "N4",
    "koreanMeaning": "움직일 동",
    "onyomi": [
      "ドウ"
    ],
    "kunyomi": [
      "うごく",
      "うごかす"
    ],
    "words": [
      {
        "word": "動物",
        "reading": "どうぶつ",
        "meaning": "동물"
      },
      {
        "word": "動く",
        "reading": "うごく",
        "meaning": "움직이다"
      },
      {
        "word": "運動",
        "reading": "うんどう",
        "meaning": "운동"
      }
    ],
    "examples": [
      {
        "japanese": "動物が好きです。",
        "reading": "どうぶつ が すき です。",
        "korean": "동물을 좋아합니다."
      },
      {
        "japanese": "毎朝、三十分運動しています。",
        "reading": "まいあさ、さんじゅっぷん うんどう して います。",
        "korean": "매일 아침 30분 동안 운동하고 있습니다."
      }
    ]
  },
  {
    "id": "n4-bai-uru",
    "kanji": "売",
    "level": "N4",
    "koreanMeaning": "팔 매",
    "onyomi": [
      "バイ"
    ],
    "kunyomi": [
      "うる",
      "うれる"
    ],
    "words": [
      {
        "word": "売る",
        "reading": "うる",
        "meaning": "팔다"
      },
      {
        "word": "売店",
        "reading": "ばいてん",
        "meaning": "매점"
      },
      {
        "word": "発売",
        "reading": "はつばい",
        "meaning": "발매"
      }
    ],
    "examples": [
      {
        "japanese": "この店ではパンを売っています。",
        "reading": "この みせ では パン を うって います。",
        "korean": "이 가게에서는 빵을 팔고 있습니다."
      },
      {
        "japanese": "新しいゲームは来月発売されます。",
        "reading": "あたらしい ゲーム は らいげつ はつばい されます。",
        "korean": "새 게임은 다음 달에 발매됩니다."
      }
    ]
  },
  {
    "id": "n4-sho-tokoro",
    "kanji": "所",
    "level": "N4",
    "koreanMeaning": "바 소",
    "onyomi": [
      "ショ"
    ],
    "kunyomi": [
      "ところ"
    ],
    "words": [
      {
        "word": "場所",
        "reading": "ばしょ",
        "meaning": "장소"
      },
      {
        "word": "住所",
        "reading": "じゅうしょ",
        "meaning": "주소"
      },
      {
        "word": "台所",
        "reading": "だいどころ",
        "meaning": "부엌"
      }
    ],
    "examples": [
      {
        "japanese": "ここは静かな場所です。",
        "reading": "ここ は しずかな ばしょ です。",
        "korean": "여기는 조용한 장소입니다."
      },
      {
        "japanese": "住所が変わったら、すぐに知らせてください。",
        "reading": "じゅうしょ が かわったら、すぐ に しらせて ください。",
        "korean": "주소가 바뀌면 바로 알려 주세요."
      }
    ]
  },
  {
    "id": "n4-ga-kaku",
    "kanji": "画",
    "level": "N4",
    "koreanMeaning": "그림 화",
    "onyomi": [
      "ガ",
      "カク"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "映画",
        "reading": "えいが",
        "meaning": "영화"
      },
      {
        "word": "計画",
        "reading": "けいかく",
        "meaning": "계획"
      },
      {
        "word": "漫画",
        "reading": "まんが",
        "meaning": "만화"
      }
    ],
    "examples": [
      {
        "japanese": "昨日、友達と映画を見ました。",
        "reading": "きのう、ともだち と えいが を みました。",
        "korean": "어제 친구와 영화를 봤습니다."
      },
      {
        "japanese": "旅行の計画を立ててから、ホテルを予約しました。",
        "reading": "りょこう の けいかく を たてて から、ホテル を よやく しました。",
        "korean": "여행 계획을 세운 뒤 호텔을 예약했습니다."
      }
    ]
  },
  {
    "id": "n4-tsuu-tooru",
    "kanji": "通",
    "level": "N4",
    "koreanMeaning": "통할 통",
    "onyomi": [
      "ツウ",
      "ツ"
    ],
    "kunyomi": [
      "とおる",
      "とおす",
      "かよう"
    ],
    "words": [
      {
        "word": "通る",
        "reading": "とおる",
        "meaning": "지나가다"
      },
      {
        "word": "交通",
        "reading": "こうつう",
        "meaning": "교통"
      },
      {
        "word": "普通",
        "reading": "ふつう",
        "meaning": "보통"
      }
    ],
    "examples": [
      {
        "japanese": "毎日、電車で学校に通っています。",
        "reading": "まいにち、でんしゃ で がっこう に かよって います。",
        "korean": "매일 전철로 학교에 다니고 있습니다."
      },
      {
        "japanese": "この道は車が多いので、通るときは気をつけてください。",
        "reading": "この みち は くるま が おおい ので、とおる とき は き を つけて ください。",
        "korean": "이 길은 차가 많으니 지나갈 때 조심해 주세요."
      }
    ]
  },
  {
    "id": "n3-bou-wasureru",
    "kanji": "忘",
    "level": "N3",
    "koreanMeaning": "잊을 망",
    "onyomi": [
      "ボウ"
    ],
    "kunyomi": [
      "わすれる"
    ],
    "words": [
      {
        "word": "忘れる",
        "reading": "わすれる",
        "meaning": "잊다"
      },
      {
        "word": "忘れ物",
        "reading": "わすれもの",
        "meaning": "두고 온 물건, 분실물"
      },
      {
        "word": "忘年会",
        "reading": "ぼうねんかい",
        "meaning": "송년회"
      }
    ],
    "examples": [
      {
        "japanese": "傘を電車に忘れました。",
        "reading": "かさ を でんしゃ に わすれました。",
        "korean": "우산을 전철에 두고 내렸습니다."
      },
      {
        "japanese": "忙しくても、約束を忘れないようにしてください。",
        "reading": "いそがしくても、やくそく を わすれない よう に して ください。",
        "korean": "바쁘더라도 약속을 잊지 않도록 해 주세요."
      }
    ]
  },
  {
    "id": "n3-hi-tsukareru",
    "kanji": "疲",
    "level": "N3",
    "koreanMeaning": "지칠 피",
    "onyomi": [
      "ヒ"
    ],
    "kunyomi": [
      "つかれる"
    ],
    "words": [
      {
        "word": "疲れる",
        "reading": "つかれる",
        "meaning": "피곤해지다, 지치다"
      },
      {
        "word": "疲れ",
        "reading": "つかれ",
        "meaning": "피로"
      },
      {
        "word": "疲労",
        "reading": "ひろう",
        "meaning": "피로"
      }
    ],
    "examples": [
      {
        "japanese": "今日は少し疲れました。",
        "reading": "きょう は すこし つかれました。",
        "korean": "오늘은 조금 피곤했습니다."
      },
      {
        "japanese": "長時間働いたので、疲労がたまっています。",
        "reading": "ちょうじかん はたらいた ので、ひろう が たまって います。",
        "korean": "오랫동안 일해서 피로가 쌓여 있습니다."
      }
    ]
  },
  {
    "id": "n3-soku-iki",
    "kanji": "息",
    "level": "N3",
    "koreanMeaning": "숨쉴 식",
    "onyomi": [
      "ソク"
    ],
    "kunyomi": [
      "いき"
    ],
    "words": [
      {
        "word": "息",
        "reading": "いき",
        "meaning": "숨"
      },
      {
        "word": "休息",
        "reading": "きゅうそく",
        "meaning": "휴식"
      },
      {
        "word": "ため息",
        "reading": "ためいき",
        "meaning": "한숨"
      }
    ],
    "examples": [
      {
        "japanese": "走った後、息が切れました。",
        "reading": "はしった あと、いき が きれました。",
        "korean": "달린 뒤 숨이 찼습니다."
      },
      {
        "japanese": "少し休息を取れば、集中力が戻るでしょう。",
        "reading": "すこし きゅうそく を とれば、しゅうちゅうりょく が もどる でしょう。",
        "korean": "조금 휴식을 취하면 집중력이 돌아올 것입니다."
      }
    ]
  },
  {
    "id": "n3-kyou-osoreru",
    "kanji": "恐",
    "level": "N3",
    "koreanMeaning": "두려울 공",
    "onyomi": [
      "キョウ"
    ],
    "kunyomi": [
      "おそれる",
      "おそろしい"
    ],
    "words": [
      {
        "word": "恐れる",
        "reading": "おそれる",
        "meaning": "두려워하다"
      },
      {
        "word": "恐ろしい",
        "reading": "おそろしい",
        "meaning": "두렵다, 무섭다"
      },
      {
        "word": "恐怖",
        "reading": "きょうふ",
        "meaning": "공포"
      }
    ],
    "examples": [
      {
        "japanese": "子どもは暗い道を恐れています。",
        "reading": "こども は くらい みち を おそれて います。",
        "korean": "아이는 어두운 길을 두려워하고 있습니다."
      },
      {
        "japanese": "台風による被害が広がる恐れがあります。",
        "reading": "たいふう に よる ひがい が ひろがる おそれ が あります。",
        "korean": "태풍으로 인한 피해가 확대될 우려가 있습니다."
      }
    ]
  },
  {
    "id": "n3-nen-omoi",
    "kanji": "念",
    "level": "N3",
    "koreanMeaning": "생각 념",
    "onyomi": [
      "ネン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "残念",
        "reading": "ざんねん",
        "meaning": "유감, 아쉬움"
      },
      {
        "word": "記念",
        "reading": "きねん",
        "meaning": "기념"
      },
      {
        "word": "念のため",
        "reading": "ねんのため",
        "meaning": "혹시 모르니, 만일을 위해"
      }
    ],
    "examples": [
      {
        "japanese": "試験に合格できなくて残念でした。",
        "reading": "しけん に ごうかく できなくて ざんねん でした。",
        "korean": "시험에 합격하지 못해서 아쉬웠습니다."
      },
      {
        "japanese": "念のため、予約時間をもう一度確認してください。",
        "reading": "ねん の ため、よやく じかん を もう いちど かくにん して ください。",
        "korean": "혹시 모르니 예약 시간을 다시 한번 확인해 주세요."
      }
    ]
  },
  {
    "id": "spring-shun",
    "kanji": "春",
    "level": "N4",
    "koreanMeaning": "봄 춘",
    "onyomi": [
      "シュン"
    ],
    "kunyomi": [
      "はる"
    ],
    "words": [
      {
        "word": "春休み",
        "reading": "はるやすみ",
        "meaning": "봄방학"
      },
      {
        "word": "青春",
        "reading": "せいしゅん",
        "meaning": "청춘"
      },
      {
        "word": "春季",
        "reading": "しゅんき",
        "meaning": "춘계, 봄철"
      }
    ],
    "examples": [
      {
        "japanese": "春になると、花が咲きます。",
        "reading": "はるに なると、はなが さきます。",
        "korean": "봄이 되면 꽃이 핍니다."
      },
      {
        "japanese": "春休みには家族と旅行する予定です。",
        "reading": "はるやすみには かぞくと りょこうする よていです。",
        "korean": "봄방학에는 가족과 여행할 예정입니다."
      }
    ]
  },
  {
    "id": "summer-ka",
    "kanji": "夏",
    "level": "N4",
    "koreanMeaning": "여름 하",
    "onyomi": [
      "カ"
    ],
    "kunyomi": [
      "なつ"
    ],
    "words": [
      {
        "word": "夏休み",
        "reading": "なつやすみ",
        "meaning": "여름방학"
      },
      {
        "word": "夏季",
        "reading": "かき",
        "meaning": "하계, 여름철"
      },
      {
        "word": "初夏",
        "reading": "しょか",
        "meaning": "초여름"
      }
    ],
    "examples": [
      {
        "japanese": "今年の夏はとても暑いです。",
        "reading": "ことしの なつは とても あついです。",
        "korean": "올여름은 매우 덥습니다."
      },
      {
        "japanese": "夏休みを利用して、日本各地を訪れました。",
        "reading": "なつやすみを りようして、にほんかくちを おとずれました。",
        "korean": "여름방학을 이용해 일본 각지를 방문했습니다."
      }
    ]
  },
  {
    "id": "autumn-shu",
    "kanji": "秋",
    "level": "N4",
    "koreanMeaning": "가을 추",
    "onyomi": [
      "シュウ"
    ],
    "kunyomi": [
      "あき"
    ],
    "words": [
      {
        "word": "秋季",
        "reading": "しゅうき",
        "meaning": "추계, 가을철"
      },
      {
        "word": "秋風",
        "reading": "あきかぜ",
        "meaning": "가을바람"
      },
      {
        "word": "晩秋",
        "reading": "ばんしゅう",
        "meaning": "늦가을"
      }
    ],
    "examples": [
      {
        "japanese": "秋は果物がおいしい季節です。",
        "reading": "あきは くだものが おいしい きせつです。",
        "korean": "가을은 과일이 맛있는 계절입니다."
      },
      {
        "japanese": "冷たい秋風が吹き、木の葉が落ち始めました。",
        "reading": "つめたい あきかぜが ふき、このはが おちはじめました。",
        "korean": "차가운 가을바람이 불고 나뭇잎이 떨어지기 시작했습니다."
      }
    ]
  },
  {
    "id": "winter-to",
    "kanji": "冬",
    "level": "N4",
    "koreanMeaning": "겨울 동",
    "onyomi": [
      "トウ"
    ],
    "kunyomi": [
      "ふゆ"
    ],
    "words": [
      {
        "word": "冬休み",
        "reading": "ふゆやすみ",
        "meaning": "겨울방학"
      },
      {
        "word": "冬季",
        "reading": "とうき",
        "meaning": "동계, 겨울철"
      },
      {
        "word": "真冬",
        "reading": "まふゆ",
        "meaning": "한겨울"
      }
    ],
    "examples": [
      {
        "japanese": "冬になると雪が降ります。",
        "reading": "ふゆに なると ゆきが ふります。",
        "korean": "겨울이 되면 눈이 내립니다."
      },
      {
        "japanese": "真冬でも、この町には多くの観光客が来ます。",
        "reading": "まふゆでも、この まちには おおくの かんこうきゃくが きます。",
        "korean": "한겨울에도 이 마을에는 많은 관광객이 옵니다."
      }
    ]
  },
  {
    "id": "topic-dai",
    "kanji": "題",
    "level": "N4",
    "koreanMeaning": "제목 제",
    "onyomi": [
      "ダイ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "問題",
        "reading": "もんだい",
        "meaning": "문제"
      },
      {
        "word": "話題",
        "reading": "わだい",
        "meaning": "화제"
      },
      {
        "word": "宿題",
        "reading": "しゅくだい",
        "meaning": "숙제"
      }
    ],
    "examples": [
      {
        "japanese": "今日の宿題は難しいです。",
        "reading": "きょうの しゅくだいは むずかしいです。",
        "korean": "오늘 숙제는 어렵습니다."
      },
      {
        "japanese": "環境問題が会議の中心的な話題になりました。",
        "reading": "かんきょうもんだいが かいぎの ちゅうしんてきな わだいに なりました。",
        "korean": "환경 문제가 회의의 중심적인 화제가 되었습니다."
      }
    ]
  },
  {
    "id": "iron-tetsu",
    "kanji": "鉄",
    "level": "N3",
    "koreanMeaning": "쇠 철",
    "onyomi": [
      "テツ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "鉄道",
        "reading": "てつどう",
        "meaning": "철도"
      },
      {
        "word": "地下鉄",
        "reading": "ちかてつ",
        "meaning": "지하철"
      },
      {
        "word": "鉄板",
        "reading": "てっぱん",
        "meaning": "철판"
      }
    ],
    "examples": [
      {
        "japanese": "地下鉄で会社へ行きます。",
        "reading": "ちかてつで かいしゃへ いきます。",
        "korean": "지하철로 회사에 갑니다."
      },
      {
        "japanese": "新しい鉄道が開通し、移動が便利になりました。",
        "reading": "あたらしい てつどうが かいつうし、いどうが べんりに なりました。",
        "korean": "새 철도가 개통되어 이동이 편리해졌습니다."
      }
    ]
  },
  {
    "id": "solve-kai",
    "kanji": "解",
    "level": "N3",
    "koreanMeaning": "풀 해",
    "onyomi": [
      "カイ"
    ],
    "kunyomi": [
      "とく",
      "とける",
      "とかす"
    ],
    "words": [
      {
        "word": "理解",
        "reading": "りかい",
        "meaning": "이해"
      },
      {
        "word": "解決",
        "reading": "かいけつ",
        "meaning": "해결"
      },
      {
        "word": "誤解",
        "reading": "ごかい",
        "meaning": "오해"
      }
    ],
    "examples": [
      {
        "japanese": "この問題の解き方を教えてください。",
        "reading": "この もんだいの ときかたを おしえて ください。",
        "korean": "이 문제를 푸는 방법을 알려 주세요."
      },
      {
        "japanese": "話し合いによって、二人の誤解が解けました。",
        "reading": "はなしあいに よって、ふたりの ごかいが とけました。",
        "korean": "대화를 통해 두 사람의 오해가 풀렸습니다."
      }
    ]
  },
  {
    "id": "throw-to",
    "kanji": "投",
    "level": "N3",
    "koreanMeaning": "던질 투",
    "onyomi": [
      "トウ"
    ],
    "kunyomi": [
      "なげる"
    ],
    "words": [
      {
        "word": "投票",
        "reading": "とうひょう",
        "meaning": "투표"
      },
      {
        "word": "投資",
        "reading": "とうし",
        "meaning": "투자"
      },
      {
        "word": "投手",
        "reading": "とうしゅ",
        "meaning": "투수"
      }
    ],
    "examples": [
      {
        "japanese": "弟はボールを遠くへ投げました。",
        "reading": "おとうとは ボールを とおくへ なげました。",
        "korean": "남동생은 공을 멀리 던졌습니다."
      },
      {
        "japanese": "将来のために、少しずつ投資を始めました。",
        "reading": "しょうらいの ために、すこしずつ とうしを はじめました。",
        "korean": "미래를 위해 조금씩 투자를 시작했습니다."
      }
    ]
  },
  {
    "id": "release-ho",
    "kanji": "放",
    "level": "N3",
    "koreanMeaning": "놓을 방",
    "onyomi": [
      "ホウ"
    ],
    "kunyomi": [
      "はなす",
      "はなつ",
      "はなれる"
    ],
    "words": [
      {
        "word": "放送",
        "reading": "ほうそう",
        "meaning": "방송"
      },
      {
        "word": "解放",
        "reading": "かいほう",
        "meaning": "해방, 개방"
      },
      {
        "word": "放置",
        "reading": "ほうち",
        "meaning": "방치"
      }
    ],
    "examples": [
      {
        "japanese": "夜九時からニュースを放送します。",
        "reading": "よる くじから ニュースを ほうそうします。",
        "korean": "밤 9시부터 뉴스를 방송합니다."
      },
      {
        "japanese": "この問題を放置すると、状況がさらに悪化します。",
        "reading": "この もんだいを ほうちすると、じょうきょうが さらに あっかします。",
        "korean": "이 문제를 방치하면 상황이 더욱 악화됩니다."
      }
    ]
  },
  {
    "id": "lose-shitsu",
    "kanji": "失",
    "level": "N3",
    "koreanMeaning": "잃을 실",
    "onyomi": [
      "シツ"
    ],
    "kunyomi": [
      "うしなう"
    ],
    "words": [
      {
        "word": "失敗",
        "reading": "しっぱい",
        "meaning": "실패"
      },
      {
        "word": "失礼",
        "reading": "しつれい",
        "meaning": "실례"
      },
      {
        "word": "失業",
        "reading": "しつぎょう",
        "meaning": "실업"
      }
    ],
    "examples": [
      {
        "japanese": "失敗しても、もう一度やってみます。",
        "reading": "しっぱいしても、もう いちど やって みます。",
        "korean": "실패해도 다시 한번 해 보겠습니다."
      },
      {
        "japanese": "事故で大切な記録が失われてしまいました。",
        "reading": "じこで たいせつな きろくが うしなわれて しまいました。",
        "korean": "사고로 소중한 기록을 잃고 말았습니다."
      }
    ]
  },
  {
    "id": "n4-koto-ji",
    "kanji": "事",
    "level": "N4",
    "koreanMeaning": "일 사",
    "onyomi": [
      "ジ"
    ],
    "kunyomi": [
      "こと"
    ],
    "words": [
      {
        "word": "仕事",
        "reading": "しごと",
        "meaning": "일, 직업"
      },
      {
        "word": "食事",
        "reading": "しょくじ",
        "meaning": "식사"
      },
      {
        "word": "事故",
        "reading": "じこ",
        "meaning": "사고"
      }
    ],
    "examples": [
      {
        "japanese": "仕事は九時からです。",
        "reading": "しごとは くじからです。",
        "korean": "일은 9시부터입니다."
      },
      {
        "japanese": "事故の原因を調べています。",
        "reading": "じこの げんいんを しらべています。",
        "korean": "사고의 원인을 조사하고 있습니다."
      }
    ]
  },
  {
    "id": "n4-kawaru-dai",
    "kanji": "代",
    "level": "N4",
    "koreanMeaning": "대신할 대",
    "onyomi": [
      "ダイ",
      "タイ"
    ],
    "kunyomi": [
      "かわる",
      "かえる"
    ],
    "words": [
      {
        "word": "時代",
        "reading": "じだい",
        "meaning": "시대"
      },
      {
        "word": "代金",
        "reading": "だいきん",
        "meaning": "대금, 요금"
      },
      {
        "word": "代表",
        "reading": "だいひょう",
        "meaning": "대표"
      }
    ],
    "examples": [
      {
        "japanese": "代金は先に払ってください。",
        "reading": "だいきんは さきに はらってください。",
        "korean": "대금은 먼저 지불해 주세요."
      },
      {
        "japanese": "彼が会社を代表して会議に出ます。",
        "reading": "かれが かいしゃを だいひょうして かいぎに でます。",
        "korean": "그가 회사를 대표해서 회의에 참석합니다."
      }
    ]
  },
  {
    "id": "n4-kuiki-ku",
    "kanji": "区",
    "level": "N4",
    "koreanMeaning": "구분할 구",
    "onyomi": [
      "ク"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "区別",
        "reading": "くべつ",
        "meaning": "구별"
      },
      {
        "word": "地区",
        "reading": "ちく",
        "meaning": "지구, 지역"
      },
      {
        "word": "区役所",
        "reading": "くやくしょ",
        "meaning": "구청"
      }
    ],
    "examples": [
      {
        "japanese": "区役所は駅の近くです。",
        "reading": "くやくしょは えきの ちかくです。",
        "korean": "구청은 역 근처입니다."
      },
      {
        "japanese": "この二つの意味を区別する必要があります。",
        "reading": "この ふたつの いみを くべつする ひつようが あります。",
        "korean": "이 두 가지 의미를 구별할 필요가 있습니다."
      }
    ]
  },
  {
    "id": "n4-inin-in",
    "kanji": "員",
    "level": "N4",
    "koreanMeaning": "인원 원",
    "onyomi": [
      "イン"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "店員",
        "reading": "てんいん",
        "meaning": "점원"
      },
      {
        "word": "社員",
        "reading": "しゃいん",
        "meaning": "회사원, 사원"
      },
      {
        "word": "全員",
        "reading": "ぜんいん",
        "meaning": "전원, 모든 사람"
      }
    ],
    "examples": [
      {
        "japanese": "店員に値段を聞きました。",
        "reading": "てんいんに ねだんを ききました。",
        "korean": "점원에게 가격을 물었습니다."
      },
      {
        "japanese": "社員全員が研修に参加しました。",
        "reading": "しゃいん ぜんいんが けんしゅうに さんかしました。",
        "korean": "사원 전원이 연수에 참가했습니다."
      }
    ]
  },
  {
    "id": "n4-heya-shitsu",
    "kanji": "室",
    "level": "N4",
    "koreanMeaning": "집 실",
    "onyomi": [
      "シツ"
    ],
    "kunyomi": [
      "むろ"
    ],
    "words": [
      {
        "word": "教室",
        "reading": "きょうしつ",
        "meaning": "교실"
      },
      {
        "word": "会議室",
        "reading": "かいぎしつ",
        "meaning": "회의실"
      },
      {
        "word": "室内",
        "reading": "しつない",
        "meaning": "실내"
      }
    ],
    "examples": [
      {
        "japanese": "教室に学生が十人います。",
        "reading": "きょうしつに がくせいが じゅうにん います。",
        "korean": "교실에 학생이 열 명 있습니다."
      },
      {
        "japanese": "室内では靴を脱いでください。",
        "reading": "しつないでは くつを ぬいでください。",
        "korean": "실내에서는 신발을 벗어 주세요."
      }
    ]
  },
  {
    "id": "n3-kagiru-gen",
    "kanji": "限",
    "level": "N3",
    "koreanMeaning": "한할 한",
    "onyomi": [
      "ゲン"
    ],
    "kunyomi": [
      "かぎる"
    ],
    "words": [
      {
        "word": "限界",
        "reading": "げんかい",
        "meaning": "한계"
      },
      {
        "word": "制限",
        "reading": "せいげん",
        "meaning": "제한"
      },
      {
        "word": "期限",
        "reading": "きげん",
        "meaning": "기한"
      }
    ],
    "examples": [
      {
        "japanese": "申し込みの期限は明日です。",
        "reading": "もうしこみの きげんは あしたです。",
        "korean": "신청 기한은 내일입니다."
      },
      {
        "japanese": "人数が制限されているので、予約が必要です。",
        "reading": "にんずうが せいげんされているので、よやくが ひつようです。",
        "korean": "인원이 제한되어 있어서 예약이 필요합니다."
      }
    ]
  },
  {
    "id": "n3-kaeru-kou",
    "kanji": "更",
    "level": "N3",
    "koreanMeaning": "고칠 경",
    "onyomi": [
      "コウ"
    ],
    "kunyomi": [
      "さら",
      "ふける"
    ],
    "words": [
      {
        "word": "変更",
        "reading": "へんこう",
        "meaning": "변경"
      },
      {
        "word": "更新",
        "reading": "こうしん",
        "meaning": "갱신, 업데이트"
      },
      {
        "word": "更衣室",
        "reading": "こういしつ",
        "meaning": "탈의실"
      }
    ],
    "examples": [
      {
        "japanese": "予定が変更になりました。",
        "reading": "よていが へんこうに なりました。",
        "korean": "예정이 변경되었습니다."
      },
      {
        "japanese": "新しい情報が入り次第、内容を更新します。",
        "reading": "あたらしい じょうほうが はいりしだい、ないようを こうしんします。",
        "korean": "새로운 정보가 들어오는 대로 내용을 업데이트하겠습니다."
      }
    ]
  },
  {
    "id": "n3-koeru-etsu",
    "kanji": "越",
    "level": "N3",
    "koreanMeaning": "넘을 월",
    "onyomi": [
      "エツ"
    ],
    "kunyomi": [
      "こえる",
      "こす"
    ],
    "words": [
      {
        "word": "越える",
        "reading": "こえる",
        "meaning": "넘다, 초과하다"
      },
      {
        "word": "引っ越し",
        "reading": "ひっこし",
        "meaning": "이사"
      },
      {
        "word": "乗り越える",
        "reading": "のりこえる",
        "meaning": "극복하다"
      }
    ],
    "examples": [
      {
        "japanese": "来月、大阪へ引っ越します。",
        "reading": "らいげつ、おおさかへ ひっこします。",
        "korean": "다음 달에 오사카로 이사합니다."
      },
      {
        "japanese": "多くの困難を乗り越えて、目標を達成しました。",
        "reading": "おおくの こんなんを のりこえて、もくひょうを たっせいしました。",
        "korean": "많은 어려움을 극복하고 목표를 달성했습니다."
      }
    ]
  },
  {
    "id": "n3-sasaeru-shi",
    "kanji": "支",
    "level": "N3",
    "koreanMeaning": "지탱할 지",
    "onyomi": [
      "シ"
    ],
    "kunyomi": [
      "ささえる"
    ],
    "words": [
      {
        "word": "支払う",
        "reading": "しはらう",
        "meaning": "지불하다"
      },
      {
        "word": "支店",
        "reading": "してん",
        "meaning": "지점"
      },
      {
        "word": "支持",
        "reading": "しじ",
        "meaning": "지지"
      }
    ],
    "examples": [
      {
        "japanese": "カードで料金を支払いました。",
        "reading": "カードで りょうきんを しはらいました。",
        "korean": "카드로 요금을 지불했습니다."
      },
      {
        "japanese": "家族の支えがあったから、最後まで続けられました。",
        "reading": "かぞくの ささえが あったから、さいごまで つづけられました。",
        "korean": "가족의 지지가 있었기 때문에 끝까지 계속할 수 있었습니다."
      }
    ]
  },
  {
    "id": "n3-fusegu-bou",
    "kanji": "防",
    "level": "N3",
    "koreanMeaning": "막을 방",
    "onyomi": [
      "ボウ"
    ],
    "kunyomi": [
      "ふせぐ"
    ],
    "words": [
      {
        "word": "防ぐ",
        "reading": "ふせぐ",
        "meaning": "막다, 예방하다"
      },
      {
        "word": "予防",
        "reading": "よぼう",
        "meaning": "예방"
      },
      {
        "word": "防止",
        "reading": "ぼうし",
        "meaning": "방지"
      }
    ],
    "examples": [
      {
        "japanese": "マスクで風邪を防ぎます。",
        "reading": "マスクで かぜを ふせぎます。",
        "korean": "마스크로 감기를 예방합니다."
      },
      {
        "japanese": "事故を防止するために、規則を守ってください。",
        "reading": "じこを ぼうしするために、きそくを まもってください。",
        "korean": "사고를 방지하기 위해 규칙을 지켜 주세요."
      }
    ]
  },
  {
    "id": "sha-person",
    "kanji": "者",
    "level": "N4",
    "koreanMeaning": "놈 자",
    "onyomi": [
      "シャ"
    ],
    "kunyomi": [
      "もの"
    ],
    "words": [
      {
        "word": "医者",
        "reading": "いしゃ",
        "meaning": "의사"
      },
      {
        "word": "若者",
        "reading": "わかもの",
        "meaning": "젊은이"
      },
      {
        "word": "学者",
        "reading": "がくしゃ",
        "meaning": "학자"
      }
    ],
    "examples": [
      {
        "japanese": "あの人は医者です。",
        "reading": "あの ひとは いしゃです。",
        "korean": "저 사람은 의사입니다."
      },
      {
        "japanese": "若者の意見も聞く必要がある。",
        "reading": "わかものの いけんも きく ひつようが ある。",
        "korean": "젊은이들의 의견도 들을 필요가 있다."
      }
    ]
  },
  {
    "id": "kai-boundary",
    "kanji": "界",
    "level": "N4",
    "koreanMeaning": "지경 계",
    "onyomi": [
      "カイ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "世界",
        "reading": "せかい",
        "meaning": "세계"
      },
      {
        "word": "業界",
        "reading": "ぎょうかい",
        "meaning": "업계"
      },
      {
        "word": "限界",
        "reading": "げんかい",
        "meaning": "한계"
      }
    ],
    "examples": [
      {
        "japanese": "世界は広いです。",
        "reading": "せかいは ひろいです。",
        "korean": "세계는 넓습니다."
      },
      {
        "japanese": "業界によって、仕事の習慣は異なる。",
        "reading": "ぎょうかいに よって、しごとの しゅうかんは ことなる。",
        "korean": "업계에 따라 업무 관행은 다르다."
      }
    ]
  },
  {
    "id": "mu-none",
    "kanji": "無",
    "level": "N4",
    "koreanMeaning": "없을 무",
    "onyomi": [
      "ム",
      "ブ"
    ],
    "kunyomi": [
      "ない"
    ],
    "words": [
      {
        "word": "無理",
        "reading": "むり",
        "meaning": "무리"
      },
      {
        "word": "無料",
        "reading": "むりょう",
        "meaning": "무료"
      },
      {
        "word": "無事",
        "reading": "ぶじ",
        "meaning": "무사함"
      }
    ],
    "examples": [
      {
        "japanese": "この店は入場無料です。",
        "reading": "この みせは にゅうじょう むりょうです。",
        "korean": "이 가게는 입장이 무료입니다."
      },
      {
        "japanese": "事故がなく、全員が無事に帰った。",
        "reading": "じこが なく、ぜんいんが ぶじに かえった。",
        "korean": "사고 없이 전원이 무사히 돌아갔다."
      }
    ]
  },
  {
    "id": "kei-measure",
    "kanji": "計",
    "level": "N4",
    "koreanMeaning": "셀 계",
    "onyomi": [
      "ケイ"
    ],
    "kunyomi": [
      "はかる"
    ],
    "words": [
      {
        "word": "計画",
        "reading": "けいかく",
        "meaning": "계획"
      },
      {
        "word": "合計",
        "reading": "ごうけい",
        "meaning": "합계"
      },
      {
        "word": "時計",
        "reading": "とけい",
        "meaning": "시계"
      }
    ],
    "examples": [
      {
        "japanese": "時計を見てください。",
        "reading": "とけいを みて ください。",
        "korean": "시계를 봐 주세요."
      },
      {
        "japanese": "費用を合計すると、予算を超えてしまった。",
        "reading": "ひようを ごうけいすると、よさんを こえて しまった。",
        "korean": "비용을 합산해 보니 예산을 초과하고 말았다."
      }
    ]
  },
  {
    "id": "gen-origin",
    "kanji": "元",
    "level": "N4",
    "koreanMeaning": "으뜸 원",
    "onyomi": [
      "ゲン",
      "ガン"
    ],
    "kunyomi": [
      "もと"
    ],
    "words": [
      {
        "word": "元気",
        "reading": "げんき",
        "meaning": "건강함, 활기"
      },
      {
        "word": "地元",
        "reading": "じもと",
        "meaning": "현지, 고향 지역"
      },
      {
        "word": "元日",
        "reading": "がんじつ",
        "meaning": "1월 1일"
      }
    ],
    "examples": [
      {
        "japanese": "みんな元気です。",
        "reading": "みんな げんきです。",
        "korean": "모두 건강합니다."
      },
      {
        "japanese": "地元の人におすすめの店を教えてもらった。",
        "reading": "じもとの ひとに おすすめの みせを おしえて もらった。",
        "korean": "현지 사람에게 추천하는 가게를 알려 달라고 해서 들었다."
      }
    ]
  },
  {
    "id": "ryu-stay",
    "kanji": "留",
    "level": "N3",
    "koreanMeaning": "머무를 류",
    "onyomi": [
      "リュウ",
      "ル"
    ],
    "kunyomi": [
      "とめる",
      "とまる"
    ],
    "words": [
      {
        "word": "留学",
        "reading": "りゅうがく",
        "meaning": "유학"
      },
      {
        "word": "留学生",
        "reading": "りゅうがくせい",
        "meaning": "유학생"
      },
      {
        "word": "留守",
        "reading": "るす",
        "meaning": "부재, 집을 비움"
      }
    ],
    "examples": [
      {
        "japanese": "来年、日本に留学します。",
        "reading": "らいねん、にほんに りゅうがくします。",
        "korean": "내년에 일본으로 유학을 갑니다."
      },
      {
        "japanese": "父が留守の間に、荷物が届いた。",
        "reading": "ちちが るすの あいだに、にもつが とどいた。",
        "korean": "아버지가 집을 비운 사이에 짐이 도착했다."
      }
    ]
  },
  {
    "id": "ren-practice",
    "kanji": "練",
    "level": "N3",
    "koreanMeaning": "익힐 련",
    "onyomi": [
      "レン"
    ],
    "kunyomi": [
      "ねる"
    ],
    "words": [
      {
        "word": "練習",
        "reading": "れんしゅう",
        "meaning": "연습"
      },
      {
        "word": "訓練",
        "reading": "くんれん",
        "meaning": "훈련"
      },
      {
        "word": "練る",
        "reading": "ねる",
        "meaning": "반죽하다, 충분히 다듬다"
      }
    ],
    "examples": [
      {
        "japanese": "毎日、日本語を練習しています。",
        "reading": "まいにち、にほんごを れんしゅうしています。",
        "korean": "매일 일본어를 연습하고 있습니다."
      },
      {
        "japanese": "避難訓練に参加して、非常口の場所を確認した。",
        "reading": "ひなんくんれんに さんかして、ひじょうぐちの ばしょを かくにんした。",
        "korean": "대피 훈련에 참가해 비상구 위치를 확인했다."
      }
    ]
  },
  {
    "id": "setsu-explain",
    "kanji": "説",
    "level": "N3",
    "koreanMeaning": "말씀 설",
    "onyomi": [
      "セツ"
    ],
    "kunyomi": [
      "とく"
    ],
    "words": [
      {
        "word": "説明",
        "reading": "せつめい",
        "meaning": "설명"
      },
      {
        "word": "小説",
        "reading": "しょうせつ",
        "meaning": "소설"
      },
      {
        "word": "説得",
        "reading": "せっとく",
        "meaning": "설득"
      }
    ],
    "examples": [
      {
        "japanese": "先生が文法を説明しました。",
        "reading": "せんせいが ぶんぽうを せつめいしました。",
        "korean": "선생님이 문법을 설명했습니다."
      },
      {
        "japanese": "彼の説得で、計画に参加することにした。",
        "reading": "かれの せっとくで、けいかくに さんかする ことに した。",
        "korean": "그의 설득으로 계획에 참여하기로 했다."
      }
    ]
  },
  {
    "id": "san-produce",
    "kanji": "産",
    "level": "N3",
    "koreanMeaning": "낳을 산",
    "onyomi": [
      "サン"
    ],
    "kunyomi": [
      "うむ",
      "うまれる"
    ],
    "words": [
      {
        "word": "生産",
        "reading": "せいさん",
        "meaning": "생산"
      },
      {
        "word": "産業",
        "reading": "さんぎょう",
        "meaning": "산업"
      },
      {
        "word": "お土産",
        "reading": "おみやげ",
        "meaning": "여행지에서 사 온 선물"
      }
    ],
    "examples": [
      {
        "japanese": "この町では米を生産しています。",
        "reading": "この まちでは こめを せいさんしています。",
        "korean": "이 마을에서는 쌀을 생산하고 있습니다."
      },
      {
        "japanese": "少子化は将来の産業にも影響を与える。",
        "reading": "しょうしかは しょうらいの さんぎょうにも えいきょうを あたえる。",
        "korean": "저출산은 미래의 산업에도 영향을 미친다."
      }
    ]
  },
  {
    "id": "kyo-bridge",
    "kanji": "橋",
    "level": "N3",
    "koreanMeaning": "다리 교",
    "onyomi": [
      "キョウ"
    ],
    "kunyomi": [
      "はし"
    ],
    "words": [
      {
        "word": "橋",
        "reading": "はし",
        "meaning": "다리"
      },
      {
        "word": "歩道橋",
        "reading": "ほどうきょう",
        "meaning": "육교"
      },
      {
        "word": "鉄橋",
        "reading": "てっきょう",
        "meaning": "철교"
      }
    ],
    "examples": [
      {
        "japanese": "川に大きな橋があります。",
        "reading": "かわに おおきな はしが あります。",
        "korean": "강에 큰 다리가 있습니다."
      },
      {
        "japanese": "安全のため、古い歩道橋が修理された。",
        "reading": "あんぜんの ため、ふるい ほどうきょうが しゅうりされた。",
        "korean": "안전을 위해 오래된 육교가 수리되었다."
      }
    ]
  },
  {
    "id": "n4-fu-not",
    "kanji": "不",
    "level": "N4",
    "koreanMeaning": "아닐 불",
    "onyomi": [
      "フ",
      "ブ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "不便",
        "reading": "ふべん",
        "meaning": "불편함"
      },
      {
        "word": "不安",
        "reading": "ふあん",
        "meaning": "불안"
      },
      {
        "word": "不足",
        "reading": "ふそく",
        "meaning": "부족"
      }
    ],
    "examples": [
      {
        "japanese": "この部屋は少し不便です。",
        "reading": "この へや は すこし ふべん です。",
        "korean": "이 방은 조금 불편합니다."
      },
      {
        "japanese": "情報が不足しているため、判断できません。",
        "reading": "じょうほう が ふそく して いる ため、はんだん できません。",
        "korean": "정보가 부족해서 판단할 수 없습니다."
      }
    ]
  },
  {
    "id": "n4-sei-correct",
    "kanji": "正",
    "level": "N4",
    "koreanMeaning": "바를 정",
    "onyomi": [
      "セイ",
      "ショウ"
    ],
    "kunyomi": [
      "ただしい",
      "ただす",
      "まさ"
    ],
    "words": [
      {
        "word": "正しい",
        "reading": "ただしい",
        "meaning": "올바르다, 맞다"
      },
      {
        "word": "正解",
        "reading": "せいかい",
        "meaning": "정답"
      },
      {
        "word": "正月",
        "reading": "しょうがつ",
        "meaning": "정월, 설"
      }
    ],
    "examples": [
      {
        "japanese": "この答えは正しいです。",
        "reading": "この こたえ は ただしい です。",
        "korean": "이 답은 맞습니다."
      },
      {
        "japanese": "間違いを正してから、書類を提出してください。",
        "reading": "まちがい を ただして から、しょるい を ていしゅつ して ください。",
        "korean": "잘못을 바로잡은 뒤 서류를 제출해 주세요."
      }
    ]
  },
  {
    "id": "n4-an-safe",
    "kanji": "安",
    "level": "N4",
    "koreanMeaning": "편안할 안",
    "onyomi": [
      "アン"
    ],
    "kunyomi": [
      "やすい"
    ],
    "words": [
      {
        "word": "安い",
        "reading": "やすい",
        "meaning": "싸다"
      },
      {
        "word": "安全",
        "reading": "あんぜん",
        "meaning": "안전"
      },
      {
        "word": "安心",
        "reading": "あんしん",
        "meaning": "안심"
      }
    ],
    "examples": [
      {
        "japanese": "この店の野菜は安いです。",
        "reading": "この みせ の やさい は やすい です。",
        "korean": "이 가게의 채소는 쌉니다."
      },
      {
        "japanese": "安全を確認してから、道を渡りましょう。",
        "reading": "あんぜん を かくにん して から、みち を わたりましょう。",
        "korean": "안전을 확인한 뒤 길을 건넙시다."
      }
    ]
  },
  {
    "id": "n4-kou-like",
    "kanji": "好",
    "level": "N4",
    "koreanMeaning": "좋을 호",
    "onyomi": [
      "コウ"
    ],
    "kunyomi": [
      "このむ",
      "すく",
      "すき"
    ],
    "words": [
      {
        "word": "好き",
        "reading": "すき",
        "meaning": "좋아함, 좋아하는"
      },
      {
        "word": "好物",
        "reading": "こうぶつ",
        "meaning": "좋아하는 음식"
      },
      {
        "word": "好意",
        "reading": "こうい",
        "meaning": "호의"
      }
    ],
    "examples": [
      {
        "japanese": "私は音楽が好きです。",
        "reading": "わたし は おんがく が すき です。",
        "korean": "저는 음악을 좋아합니다."
      },
      {
        "japanese": "好みは人によって違うので、お互いを尊重しましょう。",
        "reading": "このみ は ひと に よって ちがう ので、おたがい を そんちょう しましょう。",
        "korean": "취향은 사람마다 다르므로 서로를 존중합시다."
      }
    ]
  },
  {
    "id": "n4-seki-old-times",
    "kanji": "昔",
    "level": "N4",
    "koreanMeaning": "옛 석",
    "onyomi": [
      "セキ",
      "シャク"
    ],
    "kunyomi": [
      "むかし"
    ],
    "words": [
      {
        "word": "昔",
        "reading": "むかし",
        "meaning": "옛날"
      },
      {
        "word": "昔話",
        "reading": "むかしばなし",
        "meaning": "옛날이야기"
      },
      {
        "word": "大昔",
        "reading": "おおむかし",
        "meaning": "아주 먼 옛날"
      }
    ],
    "examples": [
      {
        "japanese": "昔、ここに大きな木がありました。",
        "reading": "むかし、ここ に おおきな き が ありました。",
        "korean": "옛날에 이곳에 큰 나무가 있었습니다."
      },
      {
        "japanese": "この昔話には、昔の人の知恵が表れています。",
        "reading": "この むかしばなし には、むかし の ひと の ちえ が あらわれて います。",
        "korean": "이 옛날이야기에는 옛사람들의 지혜가 나타나 있습니다."
      }
    ]
  },
  {
    "id": "n3-ei-manage",
    "kanji": "営",
    "level": "N3",
    "koreanMeaning": "경영할 영",
    "onyomi": [
      "エイ"
    ],
    "kunyomi": [
      "いとなむ"
    ],
    "words": [
      {
        "word": "営業",
        "reading": "えいぎょう",
        "meaning": "영업"
      },
      {
        "word": "経営",
        "reading": "けいえい",
        "meaning": "경영"
      },
      {
        "word": "営む",
        "reading": "いとなむ",
        "meaning": "경영하다, 영위하다"
      }
    ],
    "examples": [
      {
        "japanese": "父は小さな店を営んでいます。",
        "reading": "ちち は ちいさな みせ を いとなんで います。",
        "korean": "아버지는 작은 가게를 운영하고 계십니다."
      },
      {
        "japanese": "その会社は地域に根ざした事業を営んでいます。",
        "reading": "その かいしゃ は ちいき に ねざした じぎょう を いとなんで います。",
        "korean": "그 회사는 지역에 기반을 둔 사업을 운영하고 있습니다."
      }
    ]
  },
  {
    "id": "n3-ken-healthy",
    "kanji": "健",
    "level": "N3",
    "koreanMeaning": "굳셀 건",
    "onyomi": [
      "ケン"
    ],
    "kunyomi": [
      "すこやか"
    ],
    "words": [
      {
        "word": "健康",
        "reading": "けんこう",
        "meaning": "건강"
      },
      {
        "word": "健全",
        "reading": "けんぜん",
        "meaning": "건전함"
      },
      {
        "word": "健康診断",
        "reading": "けんこうしんだん",
        "meaning": "건강 검진"
      }
    ],
    "examples": [
      {
        "japanese": "健康のために、毎日歩いています。",
        "reading": "けんこう の ため に、まいにち あるいて います。",
        "korean": "건강을 위해 매일 걷고 있습니다."
      },
      {
        "japanese": "健全な議論には、相手の意見を聞く姿勢が必要です。",
        "reading": "けんぜん な ぎろん には、あいて の いけん を きく しせい が ひつよう です。",
        "korean": "건전한 토론에는 상대방의 의견을 듣는 자세가 필요합니다."
      }
    ]
  },
  {
    "id": "n3-jou-feeling",
    "kanji": "情",
    "level": "N3",
    "koreanMeaning": "뜻 정",
    "onyomi": [
      "ジョウ"
    ],
    "kunyomi": [
      "なさけ"
    ],
    "words": [
      {
        "word": "情報",
        "reading": "じょうほう",
        "meaning": "정보"
      },
      {
        "word": "感情",
        "reading": "かんじょう",
        "meaning": "감정"
      },
      {
        "word": "事情",
        "reading": "じじょう",
        "meaning": "사정, 형편"
      }
    ],
    "examples": [
      {
        "japanese": "その情報は正しいですか。",
        "reading": "その じょうほう は ただしい です か。",
        "korean": "그 정보는 정확합니까?"
      },
      {
        "japanese": "感情に流されず、事実をもとに判断するべきです。",
        "reading": "かんじょう に ながされず、じじつ を もと に はんだん する べき です。",
        "korean": "감정에 휩쓸리지 말고 사실을 바탕으로 판단해야 합니다."
      }
    ]
  },
  {
    "id": "n3-ka-possible",
    "kanji": "可",
    "level": "N3",
    "koreanMeaning": "옳을 가",
    "onyomi": [
      "カ"
    ],
    "kunyomi": [],
    "words": [
      {
        "word": "可能",
        "reading": "かのう",
        "meaning": "가능함"
      },
      {
        "word": "許可",
        "reading": "きょか",
        "meaning": "허가"
      },
      {
        "word": "可決",
        "reading": "かけつ",
        "meaning": "가결"
      }
    ],
    "examples": [
      {
        "japanese": "この部屋では飲食が可能です。",
        "reading": "この へや では いんしょく が かのう です。",
        "korean": "이 방에서는 음식물 섭취가 가능합니다."
      },
      {
        "japanese": "新しい予算案が議会で可決されました。",
        "reading": "あたらしい よさんあん が ぎかい で かけつ されました。",
        "korean": "새 예산안이 의회에서 가결되었습니다."
      }
    ]
  },
  {
    "id": "n3-tei-present",
    "kanji": "提",
    "level": "N3",
    "koreanMeaning": "끌 제",
    "onyomi": [
      "テイ"
    ],
    "kunyomi": [
      "さげる"
    ],
    "words": [
      {
        "word": "提案",
        "reading": "ていあん",
        "meaning": "제안"
      },
      {
        "word": "提出",
        "reading": "ていしゅつ",
        "meaning": "제출"
      },
      {
        "word": "提供",
        "reading": "ていきょう",
        "meaning": "제공"
      }
    ],
    "examples": [
      {
        "japanese": "明日、宿題を提出します。",
        "reading": "あした、しゅくだい を ていしゅつ します。",
        "korean": "내일 숙제를 제출합니다."
      },
      {
        "japanese": "会議で新しい計画を提案しました。",
        "reading": "かいぎ で あたらしい けいかく を ていあん しました。",
        "korean": "회의에서 새로운 계획을 제안했습니다."
      }
    ]
  }
];
