/* Tidy Fit v2.1.0 Grand Museum Edition — 16-Language Worldwide Auto-Switcher (incl. Arabic RTL) */
(function () {
  const T = {
    ja: {
      dir: "ltr",
      title: "Tidy Fit v2.1 グランド・ミュージアム — 全8展示館・72展示・576標本の分解図鑑＆片付けパズル",
      brandSub: "全8展示館・手のひらの総合博物館",
      navWings: "8展示館", navSpotlight: "展示体験", navShelf: "かざりだな", navIpad: "iPad対応",
      navEncyclopedia: "576図鑑", navPricing: "フル版", navSupport: "サポート",
      eyebrow: "v2.1 グランド・ミュージアム・エディション — iPhone & iPad・世界16言語対応",
      h1a: "これ本当に博物館！？",
      h1gold: "触って学ぶ、手のひらの",
      h1b: "総合博物館パズル。",
      lead: "宇宙ロケット・F1・恐竜骨格・猫のひみつ・世界の宝石カット・王妃のティアラ・フルーツ断面・五重塔まで——<strong>全8常設展示館・72展示・576標本パーツ</strong>を、やわらかな水彩図面へノーガイドでピタッと収める知的癒やし体験。<br>クリアすると<strong>56種の組み上がり完成品</strong>があなただけの木製<strong>「かざりだな」</strong>に並びます。",
      ctaPrimary: "App Store で無料体験（4展示）",
      ctaSecondary: "全8展示館を探検する ↓",
      m1l: "常設展示館", m2l: "厳選展示", m3l: "実在標本図鑑", m4l: "完成品モデル", m5v: "広告0", m5l: "iPhone & iPad",
      wingsH2: "あらゆる趣向と全世代が夢中になる<br><span class=\"text-blueprint\">8つの常設展示館</span>フロアガイド",
      spotH2: "やわらかな水彩図面 × 大きく読める豆知識<br>「ピタッ！」と収める<span class=\"text-blueprint\">極上の知的好奇心体験</span>",
      s1h: "触れると大きく広がる「正式名称×豆知識」",
      s2h: "水彩図面ボード＆ノーガイド精密フィット",
      s3h: "クリアで立体完成＆「かざりだな」へ展示",
      shelfH2: "組み上がった56種の名品が並ぶ<br>ご褒美の木製<span class=\"text-gold-ink\">「かざりだな」</span>",
      ipadH2: "iPadの大画面でひろがる<br><span class=\"text-blueprint\">ワイド博物館フロア＆4列かざりだな</span>",
      encH2: "遊ぶたびに埋まる<span class=\"text-terracotta\">全576標本「モノ図鑑」</span>と<br>全8展示館・72展示の完全目録",
      asmrH2: "聴くだけで、肩の力が抜ける。<br>8素材の物理ASMR＆フェルトピアノ",
      priceH2: "広告ゼロ・サブスクなし。<br>4つの代表展示を無料で体験してから選べる買い切り設計",
      freeBadge: "まずは無料体験", freeTitle: "無料体験（4展示）",
      fullBadge: "おすすめ・1回買い切り", fullTitle: "Tidy Fit フルエディション",
      dlBtn: "App Store でダウンロード", supH2: "サポート・よくある質問"
    },
    en: {
      dir: "ltr",
      title: "Tidy Fit v2.1 Grand Museum — 8 Wings · 72 Exhibits · 576-Specimen Tactile Puzzle",
      brandSub: "8 Museum Wings · Pocket Encyclopedia",
      navWings: "8 Wings", navSpotlight: "Exhibits", navShelf: "Display Shelf", navIpad: "iPad Edition",
      navEncyclopedia: "576 Index", navPricing: "Full Edition", navSupport: "Support",
      eyebrow: "v2.1 Grand Museum Edition — iPhone & iPad · 16 World Languages",
      h1a: "Is this really a museum?",
      h1gold: "Touch, learn & fit",
      h1b: "your pocket museum.",
      lead: "From space rockets, F1 racers, T-Rex skeletons & cat secrets to gemstone cuts, royal tiaras, fruit cross-sections & pagodas — fit <strong>576 real-world specimens across 8 Permanent Wings & 72 Exhibits</strong> on sunlit watercolor plates. Clear exhibits to assemble <strong>56 3D display models</strong> on your wooden <strong>Display Shelf</strong>.",
      ctaPrimary: "Try 4 Flagship Exhibits Free on App Store",
      ctaSecondary: "Explore All 8 Museum Wings ↓",
      m1l: "Museum Wings", m2l: "Exhibits", m3l: "Specimens", m4l: "3D Models", m5v: "0 Ads", m5l: "iPhone & iPad",
      wingsH2: "Explore Every Curiosity Across<br><span class=\"text-blueprint\">8 Permanent Museum Wings</span>",
      spotH2: "Sunlit Watercolor Plates × Crisp Trivia<br><span class=\"text-blueprint\">Zero-Guide Tactile Precision Fit</span>",
      s1h: "Large Touch-to-Learn Names & Trivia",
      s2h: "Soft Watercolor Plates & 90° Tap",
      s3h: "Assemble 56 Models for Your Display Shelf",
      shelfH2: "Collect 56 Assembled Models on Your<br>Interactive <span class=\"text-gold-ink\">Wooden Display Shelf</span>",
      ipadH2: "Expansive Wide Museum Floor &<br><span class=\"text-blueprint\">4-Column Display Cabinet on iPad</span>",
      encH2: "Collect All <span class=\"text-terracotta\">576 Real-World Specimens</span><br>Across 8 Wings & 72 Exhibits",
      asmrH2: "Unwind with 8-Material Physical<br>ASMR & Felt Piano Audio",
      priceH2: "Zero Ads. No Subscriptions.<br>Try 4 Flagship Exhibits Free, Unlock Once Forever.",
      freeBadge: "Start Free", freeTitle: "Free Trial (4 Exhibits)",
      fullBadge: "One-Time Purchase", fullTitle: "Tidy Fit Full Edition",
      dlBtn: "Download on the App Store", supH2: "Support & FAQ"
    },
    ar: {
      dir: "rtl",
      title: "Tidy Fit v2.1 المتحف الشامل — 8 أجنحة · 72 معروضًا · موسوعة 576 عيّنة",
      brandSub: "8 أجنحة دائمة · متحفك المصغّر",
      navWings: "8 أجنحة", navSpotlight: "المعروضات", navShelf: "رفّ العرض", navIpad: "iPad",
      navEncyclopedia: "576 عيّنة", navPricing: "النسخة الكاملة", navSupport: "الدعم",
      eyebrow: "الإصدار 2.1 المتحف الشامل — iPhone و iPad · بـ 16 لغة عالمية",
      h1a: "هل هذا متحف حقيقي؟",
      h1gold: "المس وتعلّم ورتّب",
      h1b: "في متحفك الشامل المصغّر.",
      lead: "من صواريخ الفضاء وسيارات F1 وهيكل الديناصور وأسرار القطط إلى الجواهر والتيجان والفواكه والمعالم المعمارية — رتّب <strong>576 عيّنة حقيقية عبر 8 أجنحة دائمة و72 معروضًا</strong> على لوحات ألوان مائية دافئة، واجمع <strong>56 مجسّمًا مكتملاً</strong> على <strong>رفّ العرض الخشبي</strong>.",
      ctaPrimary: "جرّب 4 معروضات مجانًا على App Store",
      ctaSecondary: "استكشف الأجنحة الثمانية ↓",
      m1l: "أجنحة دائمة", m2l: "معروضًا", m3l: "عيّنة علمية", m4l: "مجسّم مكتمل", m5v: "بلا إعلانات", m5l: "iPhone و iPad",
      wingsH2: "جولة في أروقة المعرفة عبر<br><span class=\"text-blueprint\">8 أجنحة متحفية دائمة</span>",
      spotH2: "لوحات مائية دافئة × معلومات واضحة<br><span class=\"text-blueprint\">ترتيب دقيق بلا إرشادات</span>",
      s1h: "أسماء علمية ومعلومات واضحة باللمس",
      s2h: "لوحات ألوان مائية وتدوير 90° بنقرة",
      s3h: "56 مجسّمًا مكتملاً على رفّ العرض الخشبي",
      shelfH2: "اعرض 56 تحفة مكتملة على<br><span class=\"text-gold-ink\">رفّ العرض الخشبي التفاعلي</span>",
      ipadH2: "تجربة متحف واسعة ومريحة<br><span class=\"text-blueprint\">بشاشة iPad الكبيرة</span>",
      encH2: "اجمع <span class=\"text-terracotta\">576 عيّنة حقيقية</span><br>في موسوعة القطع عبر 72 معروضًا",
      asmrH2: "استرخِ مع أصوات ASMR لـ 8 خامات<br>وموسيقى البيانو الدافئ",
      priceH2: "بلا إعلانات. بلا اشتراكات.<br>جرّب 4 معروضات مجانًا واشترِ لمرة واحدة.",
      freeBadge: "ابدأ مجانًا", freeTitle: "تجربة مجانية (4 معروضات)",
      fullBadge: "شراء لمرة واحدة", fullTitle: "Tidy Fit النسخة الكاملة",
      dlBtn: "التحميل من App Store", supH2: "الدعم والأسئلة الشائعة"
    },
    "zh-Hans": {
      dir: "ltr",
      title: "Tidy Fit v2.1 综合博物馆版 — 8大展馆 · 72组珍藏 · 576种标本图鉴",
      brandSub: "8大常设展馆 · 掌中综合博物馆",
      navWings: "8大展馆", navSpotlight: "展品体验", navShelf: "木质陈列架", navIpad: "iPad大屏",
      navEncyclopedia: "576图鉴", navPricing: "完整版", navSupport: "支持",
      eyebrow: "v2.1 综合博物馆超大型更新 — 支持 iPhone & iPad · 全球16语",
      h1a: "这真的是座博物馆！？",
      h1gold: "一触即学的掌中",
      h1b: "综合博物馆收纳益智。",
      lead: "航天火箭、F1赛车、霸王龙骨架、猫咪秘密、宝石切工、皇室冠冕、水果切面、五重塔——<strong>8大常设展馆・72组展品・576种真实标本</strong>，柔和暖色水彩图板无提示精准契合，通关解锁<strong>56款立体成品</strong>陈列于专属<strong>木质陈列架</strong>。",
      ctaPrimary: "前往 App Store 免费试玩4大精选",
      ctaSecondary: "探索全部8大常设展馆 ↓",
      m1l: "常设展馆", m2l: "精选展品", m3l: "真实标本", m4l: "成品模型", m5v: "零广告", m5l: "iPhone & iPad",
      wingsH2: "全年龄皆能沉醉其中的<br><span class=\"text-blueprint\">8大常设展馆</span>导览图",
      spotH2: "柔和暖色水彩图板 × 清晰大字科普<br><span class=\"text-blueprint\">无提示精准契合体验</span>",
      s1h: "轻触浮现清晰大字名称与科普",
      s2h: "水彩图板与轻点90°旋转",
      s3h: "通关拼合56款成品入驻陈列架",
      shelfH2: "陈列56款精美立体成品的<br>专属木质<span class=\"text-gold-ink\">「陈列架」</span>",
      ipadH2: "在 iPad 大屏上尽情舒展<br><span class=\"text-blueprint\">4列全景展馆与宽屏陈列柜</span>",
      encH2: "点亮全部 <span class=\"text-terracotta\">576种真实标本图鉴</span><br>横跨8大展馆72组珍藏",
      asmrH2: "听觉与指尖双重放松<br>8种材质物理ASMR与柔音钢琴",
      priceH2: "零广告、无订阅<br>先免费畅玩4大展品，满意再一次买断",
      freeBadge: "免费试玩", freeTitle: "免费体验（4大展品）",
      fullBadge: "一次买断 · 永久畅玩", fullTitle: "Tidy Fit 完整版",
      dlBtn: "在 App Store 下载", supH2: "支持与常见问题"
    },
    "zh-Hant": {
      dir: "ltr",
      title: "Tidy Fit v2.1 綜合博物館版 — 8大展館 · 72組典藏 · 576種標本圖鑑",
      brandSub: "8大常設展館 · 掌中綜合博物館",
      navWings: "8大展館", navSpotlight: "展品體驗", navShelf: "展示架", navIpad: "iPad大螢幕",
      navEncyclopedia: "576圖鑑", navPricing: "完整版", navSupport: "支援",
      eyebrow: "v2.1 綜合博物館超大型更新 — 支援 iPhone & iPad · 全球16語",
      h1a: "這真的是博物館！？",
      h1gold: "一觸即學的掌中",
      h1b: "綜合博物館收納益智。",
      lead: "宇宙火箭、F1賽車、暴龍骨架、貓咪秘密、寶石切工、王妃皇冠、水果剖面、五重塔——<strong>8大常設展館・72組展品・576種真實標本</strong>，柔和暖色水彩圖板無提示精準歸位，過關解鎖<strong>56款立體成品</strong>陳列於專屬<strong>木質展示架</strong>。",
      ctaPrimary: "前往 App Store 免費試玩4大精選",
      ctaSecondary: "探索全部8大常設展館 ↓",
      m1l: "常設展館", m2l: "精選展品", m3l: "真實標本", m4l: "成品模型", m5v: "零廣告", m5l: "iPhone & iPad",
      wingsH2: "全世代都能沉醉其中的<br><span class=\"text-blueprint\">8大常設展館</span>導覽圖",
      spotH2: "柔和暖色水彩圖板 × 清晰大字豆知識<br><span class=\"text-blueprint\">無提示精準契合體驗</span>",
      s1h: "輕觸浮現清晰大字名稱與豆知識",
      s2h: "水彩圖板與輕點90°旋轉",
      s3h: "過關組裝56款成品登上展示架",
      shelfH2: "陳列56款精美立體成品的<br>專屬木質<span class=\"text-gold-ink\">「展示架」</span>",
      ipadH2: "在 iPad 大螢幕盡情展開<br><span class=\"text-blueprint\">4欄全景展館與寬幅展示櫃</span>",
      encH2: "點亮全部 <span class=\"text-terracotta\">576種真實標本圖鑑</span><br>橫跨8大展館72組典藏",
      asmrH2: "聽覺與指尖雙重紓壓<br>8種材質物理ASMR與柔音鋼琴",
      priceH2: "零廣告、無訂閱<br>先免費暢玩4大展品，滿意再一次買斷",
      freeBadge: "免費試玩", freeTitle: "免費體驗（4大展品）",
      fullBadge: "一次買斷 · 永久暢玩", fullTitle: "Tidy Fit 完整版",
      dlBtn: "在 App Store 下載", supH2: "支援與常見問題"
    },
    ko: {
      dir: "ltr",
      title: "Tidy Fit v2.1 그랜드 뮤지엄 — 8개 전시관 · 72개 전시 · 576 표본 도감 퍼즐",
      brandSub: "8개 전시관 · 손안의 종합 박물관",
      navWings: "8개 전시관", navSpotlight: "전시 체험", navShelf: "진열장", navIpad: "iPad 지원",
      navEncyclopedia: "576 도감", navPricing: "풀 에디션", navSupport: "지원",
      eyebrow: "v2.1 그랜드 뮤지엄 에디션 — iPhone & iPad · 전 세계 16개 언어",
      h1a: "여기가 정말 박물관?!",
      h1gold: "만지며 배우는 손안의",
      h1b: "종합 박물관 퍼즐.",
      lead: "우주 로켓, F1 머신, 티라노사우루스 골격, 고양이의 비밀, 보석 컷, 왕비의 티아라, 과일 단면, 오층탑까지 — <strong>8개 상설 전시관 · 72개 전시 · 576개 실제 표본</strong>을 따뜻한 수채화 도면에 맞춰 넣고, <strong>56종의 완성 모델</strong>을 나만의 원목 <strong>진열장</strong>에 전시하세요.",
      ctaPrimary: "App Store에서 4개 전시 무료 체험",
      ctaSecondary: "8개 전시관 둘러보기 ↓",
      m1l: "상설 전시관", m2l: "엄선 전시", m3l: "표본 도감", m4l: "완성 모델", m5v: "광고 0", m5l: "iPhone & iPad",
      wingsH2: "모든 취향과 세대가 빠져드는<br><span class=\"text-blueprint\">8개 상설 전시관</span> 안내",
      spotH2: "따뜻한 수채화 도면 × 시원한 해설 카드<br><span class=\"text-blueprint\">노가이드 정밀 피팅 체험</span>",
      s1h: "터치하면 크게 펼쳐지는 정식 명칭 & 상식",
      s2h: "수채화 보드 & 탭으로 90° 회전",
      s3h: "클리어 시 56종 완성 모델 진열장 전시",
      shelfH2: "56종의 완성 작품을 전시하는<br>나만의 원목 <span class=\"text-gold-ink\">「진열장」</span>",
      ipadH2: "iPad 대화면으로 펼쳐지는<br><span class=\"text-blueprint\">4열 박물관 플로어 & 와이드 진열장</span>",
      encH2: "플레이할수록 채워지는 <span class=\"text-terracotta\">576개 표본 도감</span>과<br>8개 전시관 72개 전시 목록",
      asmrH2: "듣기만 해도 마음이 편안해지는<br>8가지 소재 ASMR & 펠트 피아노",
      priceH2: "광고 제로 · 구독 없음<br>4개 대표 전시 무료 체험 후 1회 결제로 평생 소장",
      freeBadge: "무료 체험", freeTitle: "무료 체험 (4개 전시)",
      fullBadge: "1회 결제 · 평생 소장", fullTitle: "Tidy Fit 풀 에디션",
      dlBtn: "App Store에서 다운로드", supH2: "고객 지원 및 FAQ"
    },
    fr: {
      dir: "ltr",
      title: "Tidy Fit v2.1 Grand Musée — 8 Ailes · 72 Expositions · 576 Spécimens",
      brandSub: "8 Ailes Permanentes · Musée de Poche",
      navWings: "8 Ailes", navSpotlight: "Expositions", navShelf: "Vitrine", navIpad: "iPad",
      navEncyclopedia: "576 Pièces", navPricing: "Édition Complète", navSupport: "Support",
      eyebrow: "v2.1 Édition Grand Musée — iPhone & iPad · 16 Langues",
      h1a: "Un vrai musée en poche ?", h1gold: "Touchez, apprenez & emboîtez", h1b: "576 spécimens fascinants.",
      lead: "Fusée spatiale, Formule 1, T-Rex, secrets du chat, pierres précieuses, diadème, fruits et monuments : assemblez <strong>72 expositions et 576 spécimens dans 8 ailes permanentes</strong>, puis exposez <strong>56 modèles assemblés</strong> sur votre <strong>vitrine en bois</strong>.",
      ctaPrimary: "Essayer 4 expositions gratuitement sur l'App Store", ctaSecondary: "Explorer les 8 ailes ↓",
      m1l: "Ailes du Musée", m2l: "Expositions", m3l: "Spécimens", m4l: "Modèles 3D", m5v: "0 Pub", m5l: "iPhone & iPad",
      wingsH2: "Parcourez toutes vos passions dans<br><span class=\"text-blueprint\">8 Ailes Permanentes</span>",
      spotH2: "Planches Aquarelle × Savoirs Clairs<br><span class=\"text-blueprint\">Ajustement Tactile Sans Guide</span>",
      s1h: "Noms exacts & anecdotes bien lisibles", s2h: "Planches aquarelle & rotation 90°", s3h: "56 modèles assemblés dans votre vitrine",
      shelfH2: "Exposez 56 Modèles Assemblés dans<br>Votre <span class=\"text-gold-ink\">Vitrine en Bois Interactive</span>",
      ipadH2: "Un Musée Grand Format sur iPad<br><span class=\"text-blueprint\">4 Colonnes & Vitrine Panoramique</span>",
      encH2: "Collectionnez <span class=\"text-terracotta\">576 Spécimens Réels</span><br>dans 8 Ailes et 72 Expositions",
      asmrH2: "Détendez-vous avec l'ASMR<br>8 matériaux & Piano Feutré",
      priceH2: "Zéro pub. Aucun abonnement.<br>4 expositions gratuites, 1 achat unique.",
      freeBadge: "Essai Gratuit", freeTitle: "Essai Gratuit (4 Expositions)", fullBadge: "Achat unique", fullTitle: "Tidy Fit Édition Complète", dlBtn: "Télécharger sur l'App Store", supH2: "Assistance & FAQ"
    },
    de: {
      dir: "ltr",
      title: "Tidy Fit v2.1 Großes Museum — 8 Flügel · 72 Exponate · 576 Teile",
      brandSub: "8 Museumsflügel · Taschen-Lexikon",
      navWings: "8 Flügel", navSpotlight: "Exponate", navShelf: "Vitrine", navIpad: "iPad",
      navEncyclopedia: "576 Teile", navPricing: "Vollversion", navSupport: "Hilfe",
      eyebrow: "v2.1 Grand Museum Edition — iPhone & iPad · 16 Sprachen",
      h1a: "Ein ganzes Museum?", h1gold: "Anfassen, verstehen &", h1b: "perfekt einpassen.",
      lead: "Von Raumfahrtrakete, Formel 1, T-Rex & Katzen-Geheimnissen bis zu Edelsteinschliffen, Tiara, Früchten & Weltarchitektur: <strong>8 Museumsflügel, 72 Exponate & 576 Originalteile</strong> mit <strong>56 fertigen Modellen</strong> für deine <strong>Holzvitrine</strong>.",
      ctaPrimary: "4 Exponate kostenlos im App Store testen", ctaSecondary: "Alle 8 Flügel entdecken ↓",
      m1l: "Museumsflügel", m2l: "Exponate", m3l: "Lexikon-Teile", m4l: "3D-Modelle", m5v: "0 Werbung", m5l: "iPhone & iPad",
      wingsH2: "Entdecke alle Themenwelten in<br><span class=\"text-blueprint\">8 Ständigen Museumsflügeln</span>",
      spotH2: "Sanfte Aquarell-Tafeln × Klare Fakten<br><span class=\"text-blueprint\">Präzisions-Fit ohne Hilfen</span>",
      s1h: "Große Fachnamen & Fakten per Tipp", s2h: "Aquarell-Tafeln & 90°-Drehung", s3h: "56 fertige Modelle für deine Vitrine",
      shelfH2: "Sammle 56 Fertige Modelle in Deiner<br>Interaktiven <span class=\"text-gold-ink\">Holzvitrine</span>",
      ipadH2: "Großformatiges Museum auf dem iPad<br><span class=\"text-blueprint\">4-Spalten-Plan & Breite Vitrine</span>",
      encH2: "Sammle alle <span class=\"text-terracotta\">576 Originalteile</span><br>aus 8 Flügeln & 72 Exponaten",
      asmrH2: "Entspannen mit 8-Material-ASMR<br>& sanftem Filzklavier",
      priceH2: "Keine Werbung. Kein Abo.<br>4 Exponate gratis, einmalig freischalten.",
      freeBadge: "Gratis-Test", freeTitle: "Kostenlos testen (4 Exponate)", fullBadge: "Einmalkauf", fullTitle: "Tidy Fit Vollversion", dlBtn: "Im App Store laden", supH2: "Support & FAQ"
    },
    es: {
      dir: "ltr",
      title: "Tidy Fit v2.1 Gran Museo — 8 Salas · 72 Exhibiciones · 576 Especímenes",
      brandSub: "8 Salas Permanentes · Museo de Bolsillo",
      navWings: "8 Salas", navSpotlight: "Exhibiciones", navShelf: "Vitrina", navIpad: "iPad",
      navEncyclopedia: "576 Piezas", navPricing: "Edición Completa", navSupport: "Soporte",
      eyebrow: "v2.1 Edición Gran Museo — iPhone y iPad · 16 Idiomas",
      h1a: "¿Un museo de verdad?", h1gold: "Toca, aprende y encaja", h1b: "tu museo de bolsillo.",
      lead: "Cohetes, Fórmula 1, T-Rex, secretos de gatos, cortes de gemas, tiaras, frutas y arquitectura mundial: <strong>8 salas permanentes, 72 exhibiciones y 576 especímenes</strong> con <strong>56 modelos armados</strong> para tu <strong>vitrina de madera</strong>.",
      ctaPrimary: "Prueba 4 exhibiciones gratis en App Store", ctaSecondary: "Explorar las 8 salas ↓",
      m1l: "Salas del Museo", m2l: "Exhibiciones", m3l: "Especímenes", m4l: "Modelos 3D", m5v: "0 Anuncios", m5l: "iPhone y iPad",
      wingsH2: "Despierta cada curiosidad en<br><span class=\"text-blueprint\">8 Salas Permanentes del Museo</span>",
      spotH2: "Láminas de Acuarela × Datos Claros<br><span class=\"text-blueprint\">Encaje de Precisión Sin Guías</span>",
      s1h: "Nombres reales y datos bien legibles", s2h: "Láminas de acuarela y giro de 90°", s3h: "56 modelos armados en tu vitrina",
      shelfH2: "Exhibe 56 Modelos Armados en Tu<br><span class=\"text-gold-ink\">Vitrina de Madera Interactiva</span>",
      ipadH2: "Museo en Pantalla Grande en iPad<br><span class=\"text-blueprint\">4 Columnas y Vitrina Panorámica</span>",
      encH2: "Colecciona <span class=\"text-terracotta\">576 Especímenes Reales</span><br>en 8 Salas y 72 Exhibiciones",
      asmrH2: "Relájate con ASMR de 8 materiales<br>y Piano de Fieltro",
      priceH2: "Sin anuncios. Sin suscripciones.<br>Prueba 4 exhibiciones gratis y desbloquea para siempre.",
      freeBadge: "Prueba Gratis", freeTitle: "Prueba Gratuita (4 Exhibiciones)", fullBadge: "Pago único", fullTitle: "Tidy Fit Edición Completa", dlBtn: "Descargar en App Store", supH2: "Soporte y Preguntas"
    },
    it: {
      dir: "ltr",
      title: "Tidy Fit v2.1 Grande Museo — 8 Sale · 72 Esposizioni · 576 Esemplari",
      brandSub: "8 Sale Permanenti · Museo Tascabile",
      navWings: "8 Sale", navSpotlight: "Esposizioni", navShelf: "Vetrina", navIpad: "iPad",
      navEncyclopedia: "576 Pezzi", navPricing: "Edizione Completa", navSupport: "Supporto",
      eyebrow: "v2.1 Grande Museo — iPhone e iPad · 16 Lingue",
      h1a: "Un vero museo tascabile?", h1gold: "Tocca, scopri e incastra", h1b: "576 tesori del sapere.",
      lead: "Razzi spaziali, F1, T-Rex, segreti dei gatti, tagli di gemme, tiare, frutti e grandi architetture: <strong>8 sale permanenti, 72 esposizioni e 576 esemplari</strong> con <strong>56 modelli assemblati</strong> nella tua <strong>vetrina in legno</strong>.",
      ctaPrimary: "Prova 4 esposizioni gratis su App Store", ctaSecondary: "Esplora le 8 sale ↓",
      m1l: "Sale Museo", m2l: "Esposizioni", m3l: "Esemplari", m4l: "Modelli 3D", m5v: "0 Pubblicità", m5l: "iPhone e iPad",
      wingsH2: "Esplora ogni passione attraverso<br><span class=\"text-blueprint\">8 Sale Permanenti del Museo</span>",
      spotH2: "Tavole ad Acquerello × Schede Chiare<br><span class=\"text-blueprint\">Incastro di Precisione Senza Guide</span>",
      s1h: "Nomi reali e curiosità ben leggibili", s2h: "Tavole ad acquerello e rotazione 90°", s3h: "56 modelli assemblati nella vetrina",
      shelfH2: "Esponi 56 Modelli Assemblati nella<br>Tua <span class=\"text-gold-ink\">Vetrina in Legno Interattiva</span>",
      ipadH2: "Il Museo su Grande Schermo iPad<br><span class=\"text-blueprint\">4 Colonne e Vetrina Panoramica</span>",
      encH2: "Colleziona <span class=\"text-terracotta\">576 Esemplari Reali</span><br>in 8 Sale e 72 Esposizioni",
      asmrH2: "Rilassati con ASMR di 8 materiali<br>e Pianoforte in Feltro",
      priceH2: "Zero pubblicità. Nessun abbonamento.<br>Prova 4 esposizioni gratis, acquista una sola volta.",
      freeBadge: "Prova Gratis", freeTitle: "Prova Gratuita (4 Esposizioni)", fullBadge: "Acquisto unico", fullTitle: "Tidy Fit Edizione Completa", dlBtn: "Scarica su App Store", supH2: "Supporto e FAQ"
    },
    "pt-BR": {
      dir: "ltr",
      title: "Tidy Fit v2.1 Grande Museu — 8 Alas · 72 Exposições · 576 Espécimes",
      brandSub: "8 Alas Permanentes · Museu de Bolso",
      navWings: "8 Alas", navSpotlight: "Exposições", navShelf: "Estante", navIpad: "iPad",
      navEncyclopedia: "576 Peças", navPricing: "Edição Completa", navSupport: "Suporte",
      eyebrow: "v2.1 Edição Grande Museu — iPhone e iPad · 16 Idiomas",
      h1a: "Um museu de verdade?", h1gold: "Toque, aprenda e encaixe", h1b: "seu museu de bolso.",
      lead: "Foguetes, Fórmula 1, T-Rex, segredos dos gatos, lapidações de gemas, tiaras, frutas e arquitetura mundial: <strong>8 alas permanentes, 72 exposições e 576 espécimes</strong> com <strong>56 modelos montados</strong> na sua <strong>estante de madeira</strong>.",
      ctaPrimary: "Teste 4 exposições grátis na App Store", ctaSecondary: "Explorar as 8 alas ↓",
      m1l: "Alas do Museu", m2l: "Exposições", m3l: "Espécimes", m4l: "Modelos 3D", m5v: "0 Anúncios", m5l: "iPhone e iPad",
      wingsH2: "Explore todas as curiosidades em<br><span class=\"text-blueprint\">8 Alas Permanentes do Museu</span>",
      spotH2: "Pranchas em Aquarela × Curiosidades Claras<br><span class=\"text-blueprint\">Encaixe Preciso Sem Guias</span>",
      s1h: "Nomes reais e fatos legíveis ao tocar", s2h: "Pranchas aquarela e giro de 90°", s3h: "56 modelos montados na estante",
      shelfH2: "Exiba 56 Modelos Montados na Sua<br><span class=\"text-gold-ink\">Estante de Madeira Interativa</span>",
      ipadH2: "Museu em Tela Ampla no iPad<br><span class=\"text-blueprint\">4 Colunas e Estante Panorâmica</span>",
      encH2: "Colecione <span class=\"text-terracotta\">576 Espécimes Reais</span><br>em 8 Alas e 72 Exposições",
      asmrH2: "Relaxe com ASMR de 8 materiais<br>e Piano Aveludado",
      priceH2: "Zero anúncios. Sem assinaturas.<br>Teste 4 exposições grátis e desbloqueie para sempre.",
      freeBadge: "Comece Grátis", freeTitle: "Teste Grátis (4 Exposições)", fullBadge: "Compra única", fullTitle: "Tidy Fit Edição Completa", dlBtn: "Baixar na App Store", supH2: "Suporte e Perguntas"
    },
    ru: {
      dir: "ltr",
      title: "Tidy Fit v2.1 Большой Музей — 8 Залов · 72 Экспоната · 576 Деталей",
      brandSub: "8 Постоянных Залов · Карманный Музей",
      navWings: "8 Залов", navSpotlight: "Экспонаты", navShelf: "Витрина", navIpad: "iPad",
      navEncyclopedia: "576 Деталей", navPricing: "Полная версия", navSupport: "Поддержка",
      eyebrow: "v2.1 Большой Музей — iPhone и iPad · 16 Языков",
      h1a: "Это правда музей?!", h1gold: "Трогай, узнавай и собирай", h1b: "свой карманный музей.",
      lead: "Космические ракеты, Формула-1, скелет Ти-Рекса, секреты кошек, огранка камней, тиара, фрукты и мировая архитектура — <strong>8 залов, 72 экспоната и 576 деталей</strong>, а также <strong>56 собранных моделей</strong> на вашей <strong>деревянной витрине</strong>.",
      ctaPrimary: "Попробовать 4 экспоната бесплатно в App Store", ctaSecondary: "Исследовать 8 залов ↓",
      m1l: "Залов музея", m2l: "Экспонатов", m3l: "Образцов", m4l: "3D-моделей", m5v: "Без рекламы", m5l: "iPhone и iPad",
      wingsH2: "Откройте для себя мир знаний в<br><span class=\"text-blueprint\">8 Постоянных Залах Музея</span>",
      spotH2: "Акварельные планшеты × Крупные факты<br><span class=\"text-blueprint\">Точная сборка без подсказок</span>",
      s1h: "Крупные названия и факты по касанию", s2h: "Акварельные доски и поворот 90°", s3h: "56 собранных моделей для витрины",
      shelfH2: "Коллекция из 56 Моделей на Вашей<br><span class=\"text-gold-ink\">Деревянной Витрине</span>",
      ipadH2: "Широкий Музей на Большом Экране iPad<br><span class=\"text-blueprint\">4 Колонки и Панорамная Витрина</span>",
      encH2: "Соберите все <span class=\"text-terracotta\">576 реальных образцов</span><br>из 8 залов и 72 экспонатов",
      asmrH2: "Расслабьтесь под ASMR 8 материалов<br>и мягкое фортепиано",
      priceH2: "Никакой рекламы и подписок.<br>4 экспоната бесплатно и честная разовая покупка.",
      freeBadge: "Бесплатно", freeTitle: "Бесплатно (4 экспоната)", fullBadge: "Разовая покупка", fullTitle: "Tidy Fit Полная версия", dlBtn: "Скачать в App Store", supH2: "Поддержка и FAQ"
    },
    th: {
      dir: "ltr",
      title: "Tidy Fit v2.1 พิพิธภัณฑ์ครบวงจร — 8 โซน · 72 นิทรรศการ · 576 ชิ้นส่วน",
      brandSub: "8 โซนนิทรรศการ · พิพิธภัณฑ์พกพา",
      navWings: "8 โซน", navSpotlight: "นิทรรศการ", navShelf: "ชั้นวางโชว์", navIpad: "iPad",
      navEncyclopedia: "576 ชิ้นส่วน", navPricing: "เวอร์ชันเต็ม", navSupport: "ช่วยเหลือ",
      eyebrow: "v2.1 Grand Museum Edition — รองรับ iPhone & iPad · 16 ภาษา",
      h1a: "นี่พิพิธภัณฑ์จริงหรือเปล่า?!", h1gold: "แตะ เรียนรู้ และจัดวาง", h1b: "พิพิธภัณฑ์ครบวงจรในมือคุณ",
      lead: "จรวดอวกาศ รถแข่ง F1 โครงกระดูก T-Rex ความลับของแมว อัญมณี มงกุฎ ผลไม้ และสถาปัตยกรรมโลก — <strong>8 โซนถาวร 72 นิทรรศการ และ 576 ชิ้นส่วนจริง</strong> พร้อมปลดล็อก <strong>56 โมเดลประกอบเสร็จ</strong> บน<strong>ชั้นวางไม้</strong>ของคุณ",
      ctaPrimary: "ทดลองเล่นฟรี 4 นิทรรศการบน App Store", ctaSecondary: "สำรวจทั้ง 8 โซน ↓",
      m1l: "โซนถาวร", m2l: "นิทรรศการ", m3l: "ชิ้นส่วนจริง", m4l: "โมเดล 3D", m5v: "ไร้โฆษณา", m5l: "iPhone & iPad",
      wingsH2: "สนุกได้ทุกวัยกับ<br><span class=\"text-blueprint\">8 โซนนิทรรศการถาวร</span>",
      spotH2: "กระดานสีน้ำละมุนตา × เกร็ดความรู้อ่านง่าย<br><span class=\"text-blueprint\">จัดวางแม่นยำไร้ไกด์</span>",
      s1h: "แตะดูชื่อจริงและเกร็ดความรู้อ่านชัด", s2h: "กระดานสีน้ำและแตะหมุน 90°", s3h: "ประกอบครบ 56 โมเดลขึ้นชั้นวางไม้",
      shelfH2: "สะสม 56 โมเดลประกอบเสร็จบน<br><span class=\"text-gold-ink\">ชั้นวางไม้แบบอินเทอร์แอกทีฟ</span>",
      ipadH2: "เปิดโลกพิพิธภัณฑ์เต็มตาบน iPad<br><span class=\"text-blueprint\">ผัง 4 คอลัมน์และตู้โชว์จอกว้าง</span>",
      encH2: "สะสม <span class=\"text-terracotta\">576 ชิ้นส่วนจริง</span><br>ครบทั้ง 8 โซน 72 นิทรรศการ",
      asmrH2: "ผ่อนคลายกับเสียง ASMR 8 วัสดุ<br>และเปียโนนุ่มนวล",
      priceH2: "ไม่มีโฆษณา ไม่มีรายเดือน<br>ทดลองเล่นฟรี 4 นิทรรศการ ซื้อครั้งเดียวเล่นตลอดไป",
      freeBadge: "เริ่มเล่นฟรี", freeTitle: "ทดลองเล่นฟรี (4 นิทรรศการ)", fullBadge: "ซื้อครั้งเดียว", fullTitle: "Tidy Fit เวอร์ชันเต็ม", dlBtn: "ดาวน์โหลดบน App Store", supH2: "ช่วยเหลือและคำถามที่พบบ่อย"
    },
    id: {
      dir: "ltr",
      title: "Tidy Fit v2.1 Museum Agung — 8 Sayap · 72 Pameran · 576 Spesimen",
      brandSub: "8 Sayap Museum · Ensiklopedia Saku",
      navWings: "8 Sayap", navSpotlight: "Pameran", navShelf: "Rak Pajang", navIpad: "iPad",
      navEncyclopedia: "576 Spesimen", navPricing: "Edisi Penuh", navSupport: "Bantuan",
      eyebrow: "v2.1 Edisi Museum Agung — iPhone & iPad · 16 Bahasa Dunia",
      h1a: "Ini benar-benar museum?!", h1gold: "Sentuh, pelajari & susun", h1b: "museum saku lengkapmu.",
      lead: "Roket antariksa, F1, kerangka T-Rex, rahasia kucing, potongan permata, tiara, buah & arsitektur dunia — <strong>8 sayap permanen, 72 pameran & 576 spesimen</strong> dengan <strong>56 model rakitan</strong> di <strong>Rak Pajang kayu</strong>.",
      ctaPrimary: "Coba 4 Pameran Gratis di App Store", ctaSecondary: "Jelajahi 8 Sayap Museum ↓",
      m1l: "Sayap Museum", m2l: "Pameran", m3l: "Spesimen", m4l: "Model 3D", m5v: "0 Iklan", m5l: "iPhone & iPad",
      wingsH2: "Jelajahi Setiap Minat di<br><span class=\"text-blueprint\">8 Sayap Museum Permanen</span>",
      spotH2: "Papan Cat Air Lembut × Trivia Jelas<br><span class=\"text-blueprint\">Susun Presisi Tanpa Panduan</span>",
      s1h: "Nama resmi & trivia besar saat disentuh", s2h: "Papan cat air & putar 90°", s3h: "56 model rakitan untuk Rak Pajangmu",
      shelfH2: "Pajang 56 Model Rakitan di<br><span class=\"text-gold-ink\">Rak Kayu Interaktif</span>",
      ipadH2: "Pengalaman Museum Luas di iPad<br><span class=\"text-blueprint\">4 Kolom & Lemari Pajang Lebar</span>",
      encH2: "Kumpulkan <span class=\"text-terracotta\">576 Spesimen Asli</span><br>dari 8 Sayap & 72 Pameran",
      asmrH2: "Rileks dengan ASMR 8 Bahan<br>& Piano Lembut",
      priceH2: "Tanpa Iklan. Tanpa Langganan.<br>Coba 4 pameran gratis, beli sekali selamanya.",
      freeBadge: "Coba Gratis", freeTitle: "Uji Coba Gratis (4 Pameran)", fullBadge: "Beli Sekali", fullTitle: "Tidy Fit Edisi Penuh", dlBtn: "Unduh di App Store", supH2: "Bantuan & FAQ"
    },
    vi: {
      dir: "ltr",
      title: "Tidy Fit v2.1 Bảo Tàng Tổng Hợp — 8 Khu · 72 Trưng Bày · 576 Mẫu Vật",
      brandSub: "8 Khu Trưng Bày · Bảo Tàng Bỏ Túi",
      navWings: "8 Khu", navSpotlight: "Trưng Bày", navShelf: "Tủ Trưng Bày", navIpad: "iPad",
      navEncyclopedia: "576 Mẫu Vật", navPricing: "Bản Đầy Đủ", navSupport: "Hỗ Trợ",
      eyebrow: "v2.1 Phiên Bản Bảo Tàng Tổng Hợp — iPhone & iPad · 16 Ngôn Ngữ",
      h1a: "Đây thật sự là bảo tàng?!", h1gold: "Chạm, học hỏi & xếp khít", h1b: "bảo tàng thu nhỏ của bạn.",
      lead: "Tên lửa vũ trụ, xe F1, bộ xương T-Rex, bí mật loài mèo, đá quý, vương miện, lát cắt trái cây & kiến trúc thế giới — <strong>8 khu thường trực, 72 trưng bày & 576 mẫu vật</strong> cùng <strong>56 mô hình hoàn chỉnh</strong> trên <strong>Tủ Trưng Bày gỗ</strong>.",
      ctaPrimary: "Chơi thử 4 trưng bày miễn phí trên App Store", ctaSecondary: "Khám phá 8 khu bảo tàng ↓",
      m1l: "Khu Bảo Tàng", m2l: "Trưng Bày", m3l: "Mẫu Vật", m4l: "Mô Hình 3D", m5v: "0 Quảng Cáo", m5l: "iPhone & iPad",
      wingsH2: "Khám Phá Mọi Đam Mê Qua<br><span class=\"text-blueprint\">8 Khu Bảo Tàng Thường Trực</span>",
      spotH2: "Bản Vẽ Màu Nước Êm Dịu × Kiến Thức Rõ Nét<br><span class=\"text-blueprint\">Xếp Khít Không Gợi Ý</span>",
      s1h: "Tên chuẩn & kiến thức rõ lớn khi chạm", s2h: "Bảng màu nước & chạm xoay 90°", s3h: "56 mô hình lắp hoàn chỉnh lên tủ gỗ",
      shelfH2: "Trưng Bày 56 Mô Hình Hoàn Chỉnh Trên<br><span class=\"text-gold-ink\">Tủ Gỗ Tương Tác</span>",
      ipadH2: "Bảo Tàng Màn Hình Lớn Trên iPad<br><span class=\"text-blueprint\">4 Cột & Tủ Trưng Bày Rộng Rãi</span>",
      encH2: "Sưu Tầm Trọn Bộ <span class=\"text-terracotta\">576 Mẫu Vật Thật</span><br>Qua 8 Khu & 72 Trưng Bày",
      asmrH2: "Thư Giãn Với ASMR 8 Chất Liệu<br>& Tiếng Piano Êm Ái",
      priceH2: "Không Quảng Cáo. Không Đăng Ký Tháng.<br>Thử miễn phí 4 trưng bày, mua 1 lần mãi mãi.",
      freeBadge: "Miễn Phí", freeTitle: "Chơi Thử (4 Trưng Bày)", fullBadge: "Mua Một Lần", fullTitle: "Tidy Fit Bản Đầy Đủ", dlBtn: "Tải trên App Store", supH2: "Hỗ Trợ & Hỏi Đáp"
    },
    tr: {
      dir: "ltr",
      title: "Tidy Fit v2.1 Büyük Müze — 8 Galeri · 72 Sergi · 576 Parça Ansiklopedi",
      brandSub: "8 Kalıcı Galeri · Cep Müzesi",
      navWings: "8 Galeri", navSpotlight: "Sergiler", navShelf: "Vitrin", navIpad: "iPad",
      navEncyclopedia: "576 Parça", navPricing: "Tam Sürüm", navSupport: "Destek",
      eyebrow: "v2.1 Büyük Müze Sürümü — iPhone & iPad · 16 Dünya Dili",
      h1a: "Bu gerçekten bir müze mi?!", h1gold: "Dokun, öğren ve yerleştir", h1b: "cep müzeni keşfet.",
      lead: "Uzay roketi, Formula 1, T-Rex iskeleti, kedilerin sırları, mücevher kesimleri, taç, meyveler ve dünya mimarisi — <strong>8 kalıcı galeri, 72 sergi ve 576 parça</strong> ile <strong>56 tamamlanmış modeli</strong> ahşap <strong>Vitrininde</strong> sergile.",
      ctaPrimary: "App Store'da 4 Sergiyi Ücretsiz Dene", ctaSecondary: "8 Galeriyi Keşfet ↓",
      m1l: "Müze Galerisi", m2l: "Sergi", m3l: "Örnek Parça", m4l: "3D Model", m5v: "0 Reklam", m5l: "iPhone & iPad",
      wingsH2: "Her Meraka Hitap Eden<br><span class=\"text-blueprint\">8 Kalıcı Müze Galerisi</span>",
      spotH2: "Yumuşak Suluboya Levhalar × Net Bilgiler<br><span class=\"text-blueprint\">Kılavuzsuz Kusursuz Yerleşim</span>",
      s1h: "Dokundukça Açılan Geniş İsim ve Bilgiler", s2h: "Suluboya levhalar ve 90° döndürme", s3h: "Ahşap vitrinin için 56 tamamlanmış model",
      shelfH2: "56 Tamamlanmış Modeli<br><span class=\"text-gold-ink\">Etkileşimli Ahşap Vitrininde</span> Sergile",
      ipadH2: "iPad Geniş Ekranında Müze Keyfi<br><span class=\"text-blueprint\">4 Sütunlu Kat Planı ve Geniş Vitrin</span>",
      encH2: "8 Galeri ve 72 Sergideki<br><span class=\"text-terracotta\">576 Gerçek Parçayı</span> Topla",
      asmrH2: "8 Malzemeli Fiziksel ASMR<br>ve Yumuşak Piyano ile Rahatla",
      priceH2: "Reklam Yok. Abonelik Yok.<br>4 sergiyi ücretsiz dene, tek seferde aç.",
      freeBadge: "Ücretsiz Dene", freeTitle: "Ücretsiz Deneme (4 Sergi)", fullBadge: "Tek Seferlik", fullTitle: "Tidy Fit Tam Sürüm", dlBtn: "App Store'dan İndir", supH2: "Destek ve SSS"
    }
  };

  function resolveLang(raw) {
    if (!raw) return "ja";
    const l = raw.toLowerCase().replace("_", "-");
    if (l.startsWith("ja")) return "ja";
    if (l.startsWith("ar")) return "ar";
    if (l.startsWith("zh-hant") || l.startsWith("zh-tw") || l.startsWith("zh-hk") || l.startsWith("zh-mo")) return "zh-Hant";
    if (l.startsWith("zh")) return "zh-Hans";
    if (l.startsWith("ko")) return "ko";
    if (l.startsWith("fr")) return "fr";
    if (l.startsWith("de")) return "de";
    if (l.startsWith("es")) return "es";
    if (l.startsWith("it")) return "it";
    if (l.startsWith("pt")) return "pt-BR";
    if (l.startsWith("ru")) return "ru";
    if (l.startsWith("th")) return "th";
    if (l.startsWith("id") || l.startsWith("in")) return "id";
    if (l.startsWith("vi")) return "vi";
    if (l.startsWith("tr")) return "tr";
    return "en";
  }

  function applyLang(lang) {
    const dict = T[lang] || T.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = dict.dir || "ltr";
    document.title = dict.title;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (dict[k]) el.innerHTML = dict[k];
    });
    const sel = document.getElementById("lang-switcher");
    if (sel && sel.value !== lang) sel.value = lang;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    const saved = localStorage.getItem("tidyfit_site_lang");
    const initial = urlLang ? resolveLang(urlLang) : (saved && T[saved] ? saved : resolveLang(navigator.language));
    applyLang(initial);

    const sel = document.getElementById("lang-switcher");
    if (sel) {
      sel.addEventListener("change", (e) => {
        const chosen = e.target.value;
        localStorage.setItem("tidyfit_site_lang", chosen);
        applyLang(chosen);
      });
    }
  });
})();
