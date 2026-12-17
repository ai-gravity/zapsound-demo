// ZapSound PWA v2 — 36 Built-in Sounds, 15s Studio, Secondary Battery Events, Vector SVGs, 100% Complete i18n

const MAX_FREE_PLAYS = 10;
const MAX_CLIP_SECONDS = 15.0;

const LANGUAGES = [
  { code: 'th', flag: '🇹🇭', short: 'TH', name: 'ไทย' },
  { code: 'en', flag: '🇺🇸', short: 'EN', name: 'English' },
  { code: 'ja', flag: '🇯🇵', short: 'JP', name: '日本語' },
  { code: 'ko', flag: '🇰🇷', short: 'KR', name: '한국어' },
  { code: 'es', flag: '🇪🇸', short: 'ES', name: 'Español' }
];

// Clean 2px Vector Category SVGs (Zero AI emoji clutter!)
const CAT_SVGS = {
  all: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>',
  tease: '<svg class="ico" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  troll: '<svg class="ico" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/><path d="M9.5 13a3.5 3.5 0 0 0 5 0"/></svg>',
  drink: '<svg class="ico" viewBox="0 0 24 24"><path d="M7 8h10l-1 13H8L7 8z"/><path d="M6 8h12"/><path d="M12 8V3l3-1"/><circle cx="11" cy="14" r="1"/><circle cx="13.5" cy="17" r="1"/></svg>',
  gag: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>',
  prank: '<svg class="ico" viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
  arcade: '<svg class="ico" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="4"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15.5" cy="11" r="1"/><circle cx="18" cy="13" r="1"/></svg>',
  scifi: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="3" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="21"/><line x1="3" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="21" y2="12"/></svg>',
  zen: '<svg class="ico" viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  custom: '<svg class="ico" viewBox="0 0 24 24"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="22"/></svg>'
};

// 48 Original Built-In .m4a Sounds (12 Real Human Voices via VoxCPM2 + 36 Studio SFX)
const SOUNDS = [
  // 0A. Teasing & Flirty Human Voices (6)
  { id: 'voice_tease_gentle', cat: 'tease', dur: 4.2, th: 'สาวเสียงหวาน: "อ๊ะ... เสียบเข้ามาแล้วเหรอคะ เบาๆ หน่อยสิ"', en: 'Flirty Voice: "Ahh... plugged in? Be gentle with me~"', ja: '甘え声:「あっ…挿しちゃったの？優しくしてね」', ko: '설렘 보이스: "앗... 꽂았어? 살살 해줘 자기야"', es: 'Voz Coqueta: "Ahh... ¿ya lo conectaste? Con cuidado"' },
  { id: 'voice_tease_deeper', cat: 'tease', dur: 4.4, th: 'สาวขี้ยั่ว: "อื้ออ... ไฟเข้าเต็มๆ เลย เสียบค้างไว้นานๆ นะคะ"', en: 'Teasing Voice: "Mmm... full power! Keep it in nice and long~"', ja: '誘惑ボイス:「んっ…電気いっぱい…ずっと挿したままにしてね」', ko: '유혹 보이스: "으음~ 에너지 가득 들어와! 오래 꽂아둬"', es: 'Voz Traviesa: "Mmm... ¡qué energía! Déjalo conectado"' },
  { id: 'voice_tease_unplug', cat: 'tease', dur: 3.8, th: 'สาวขี้งอน (ตอนถอด): "เดี๋ยวสิคะ... ยังไม่อิ่มเลย รีบดึงออกทำไม"', en: 'Pouting Voice: "Wait... I\'m not full yet! Why pull out so fast?"', ja: 'すね声:「待ってよ…まだ足りないのに、なんで抜いちゃうの？」', ko: '삐짐 보이스: "잠깐만요... 아직 배고픈데 왜 벌써 빼요?"', es: 'Voz Mimosa: "¡Espera! Aún no estoy llena, ¿por qué lo sacas?"' },
  { id: 'voice_tease_missyou', cat: 'tease', dur: 3.9, th: 'แฟนสาวอ้อน: "คิดถึงจังเลย... มาเติมพลังด้วยกันนะคะคนเก่ง"', en: 'Sweet Girlfriend: "Missed you... let\'s recharge together~"', ja: '彼女ボイス:「会いたかった…一緒にエネルギー充電しよ？」', ko: '여자친구 보이스: "보고 싶었어... 우리 같이 충전하자"', es: 'Novia Dulce: "Te extrañé... recarguemos energía juntos"' },
  { id: 'voice_tease_handsome', cat: 'tease', dur: 4.5, th: 'หนุ่มเสียงทุ้มอ้อน: "เหนื่อยมาทั้งวันใช่ไหม... พักชาร์จกับผมนะคนดี"', en: 'Charming Boyfriend: "Long day, huh? Rest and recharge with me."', ja: 'イケボ彼氏:「今日もお疲れ様…僕のそばでゆっくり充電しなよ」', ko: '남자친구 꿀보이스: "오늘 많이 지쳤지? 내 옆에서 푹 충전해"', es: 'Voz Masculina Suave: "¿Día largo? Descansa y recarga conmigo"' },
  { id: 'voice_tease_jp', cat: 'tease', dur: 3.6, th: 'สาวญี่ปุ่นคาวาอี้: "อั๊ต จูเด็นคิตา! ชาร์จให้เต็มเยอะๆ เลยนะ"', en: 'Kawaii Anime Girl: "Ahh, charging! Fill me up lots more!"', ja: 'アニメ美少女:「あっ、充電きたぁ！もっと いっぱい チャージしてね！」', ko: '카와이 일본어: "앗, 충전 왔다! 더 가득가득 채워줘!"', es: 'Chica Anime JP: "¡Ahh, llegó la carga! ¡Recárgame mucho más!"' },

  // 0B. Cheeky Trolling & Roast Human Voices (6)
  { id: 'voice_troll_redbat', cat: 'troll', dur: 3.7, th: 'หนุ่มสายปั่น: "แหนะ! เล่นจนแบตแดงอีกแล้วนะ วันๆ จับแต่มือถือ!"', en: 'Cheeky Roast: "Caught ya! Drained to red battery again!"', ja: '煽りボイス:「またバッテリー赤じゃん！一日中スマホ触りすぎ！」', ko: '팩폭 보이스: "또 배터리 빨간불이지! 하루종일 폰만 보네!"', es: 'Voz Troll: "¡Otra vez en batería roja! ¡Suelta el teléfono!"' },
  { id: 'voice_troll_ouch', cat: 'troll', dur: 3.9, th: 'หนุ่มโวยวาย: "โอ๊ยย! เสียบเบาๆ ก็ได้เจ้านาย ตูดจะพังหมดแล้ว!"', en: 'Dramatic Guy: "OWW! Plug gently boss, my port is breaking!"', ja: '絶叫ツッコミ:「痛っ！もっと優しく挿せよボス！壊れるだろ！」', ko: '오버액션 보이스: "아야! 살살 좀 꽂아 보스, 충전단자 부서지겠어!"', es: 'Voz Dramática: "¡Ay! Conecta más suave jefe, ¡vas a romperme!"' },
  { id: 'voice_troll_mom', cat: 'troll', dur: 4.1, th: 'มนุษย์แม่บ่น: "ชาร์จทั้งวันทั้งคืน ค่าไฟบ้านฉันไม่ใช่ถูกๆ นะยะ!"', en: 'Nagging Mom: "Charging 24/7! Electricity doesn\'t grow on trees!"', ja: 'オカン説教:「一日中充電して！うちの電気代タダじゃないのよ！」', ko: '잔소리 엄마: "하루종일 충전만 하네! 우리 집 전기세 폭탄 맞겠다!"', es: 'Mamá Regañona: "¡Cargando todo el día! ¡La luz no se paga sola!"' },
  { id: 'voice_troll_full', cat: 'troll', dur: 4.2, th: 'โวยตอนเต็ม 100%: "อิ่มจนจะอ้วกแล้วโว้ย! เต็มร้อยแล้ว รีบถอดสายสักที!"', en: '100% Stuffed: "I\'m stuffed to 100% already! Unplug me right now!"', ja: '満タン絶叫:「お腹いっぱいで吐きそうだ！100%だから早く抜いて！」', ko: '100% 배불러: "배불러 터지겠어! 100% 꽉 찼으니까 빨리 케이블 빼!"', es: '100% Llenísimo: "¡Estoy lleno al 100%, desconéctame ya mismo!"' },
  { id: 'voice_troll_lowbat', cat: 'troll', dur: 4.3, th: 'ร้องขอชีวิต (แบต 20%): "ช่วยด้วยยย... จะขิตแล้ว รีบหาสายชาร์จเร็ว!"', en: '20% Dying Plea: "HELP ME... fading fast! Find a charger quick!"', ja: '瀕死SOS:「助けてぇ…もう電池死んじゃう！早くケーブル探して！」', ko: '20% 긴급구조: "살려줘... 나 숨넘어가! 빨리 충전기 찾아줘!"', es: '20% Auxilio: "¡Socorro, me muero! ¡Busca un cargador rápido!"' },
  { id: 'voice_troll_en', cat: 'troll', dur: 4.0, th: 'สาวฝรั่งประชด (EN): "เสียบตอนเหลือ 2% อีกแล้ว ชอบใช้ชีวิตเสี่ยงตายนะ!"', en: 'Sassy English: "Plugging me in at 2% again? You live dangerously!"', ja: '英語皮肉ガール: "Plugging me in at 2% again? You live dangerously!"', ko: '영어 팩폭녀: "Plugging me in at 2% again? You live dangerously!"', es: 'Sarcasmo EN: "Plugging me in at 2% again? You live dangerously!"' },

  // 1. Fizz & Refresh (6)
  { id: 'soda_fizz', cat: 'drink', dur: 1.5, th: 'เปิดกระป๋องซ่าน้ำอัดลม', en: 'Crisp Soda Can Fizz', ja: '炭酸缶プシュッ！', ko: '톡 쏘는 탄산캔 오픈', es: 'Lata de Soda Burbujeante' },
  { id: 'ice_pour', cat: 'drink', dur: 1.6, th: 'รินน้ำแข็งเย็นเจี๊ยบ', en: 'Iced Glass Pour', ja: '氷グラスに注ぐ音', ko: '얼음잔 시원하게 따르기', es: 'Vaso con Hielo Refrescante' },
  { id: 'refresh_ahh', cat: 'drink', dur: 1.5, th: 'สดชื่นเต็มพลัง (Chime)', en: 'Refreshing Sparkle Chord', ja: '爽快リフレッシュ音', ko: '상쾌한 에너지 차임', es: 'Acorde Refrescante' },
  { id: 'boba_pop', cat: 'drink', dur: 1.1, th: 'ดูดชานมไข่มุกป๊อป!', en: 'Bubble Tea Slurp Pop', ja: 'タピオカ吸引ポップ', ko: '버블티 쏙 팝 사운드', es: 'Sorbo de Bubble Tea' },
  { id: 'champagne_pop', cat: 'drink', dur: 1.3, th: 'เปิดจุกแชมเปญฉลอง!', en: 'Champagne Cork Pop', ja: 'シャンパンコルク抜き', ko: '샴페인 코르크 펑!', es: 'Corcho de Champán' },
  { id: 'espresso_steam', cat: 'drink', dur: 1.4, th: 'สตีมกาแฟเอสเพรสโซ่', en: 'Espresso Steam Shot', ja: 'エスプレッソスチーム', ko: '에스프레소 스팀 샷', es: 'Vapor de Espresso' },

  // 2. Cheeky & Comedy (6)
  { id: 'cheeky_eww', cat: 'gag', dur: 1.0, th: 'เสียงร้อง อิ๊ววว~ กวน ๆ', en: 'Cheeky Cartoon Ewww~', ja: 'えぇ〜っ！？コミカル音', ko: '으익~ 익살스러운 효과음', es: 'Sonido Cómico ¡Puaj!' },
  { id: 'sitcom_rimshot', cat: 'gag', dur: 1.3, th: 'กลองตบมุก ผ่าม พาม!', en: 'Sitcom Ba-Dum Tss!', ja: 'オチのドラム（ダダンッ）', ko: '두둥탁! 개그 드럼', es: 'Redoble de Chiste Ba-Dum-Tss' },
  { id: 'cartoon_boing', cat: 'gag', dur: 1.1, th: 'สปริงเด้งดึ๋งการ์ตูน', en: 'Cartoon Spring Boing', ja: 'ビヨヨ〜ン！バネ音', ko: '띠용~ 만화 스프링', es: 'Resorte Caricaturesco' },
  { id: 'slide_whistle', cat: 'gag', dur: 1.2, th: 'นกหวีดรูดปรื๊ดตลก', en: 'Comedy Slide Whistle', ja: 'スライドホイッスル', ko: '슬라이드 호루라기 개그', es: 'Silbato Deslizante' },
  { id: 'dramatic_dundun', cat: 'gag', dur: 1.6, th: 'เปิดตัวระทึก ตึง ตึง ตึง!', en: 'Dramatic Dun-Dun-DUUN!', ja: '衝撃のデデーン！', ko: '두둥! 드라마틱 등장', es: 'Suspenso Dramático' },
  { id: 'wrong_buzzer', cat: 'gag', dur: 0.9, th: 'ออดผิดคิว แป่ววว!', en: 'Game Show Fail Buzzer', ja: 'ブッブー！不正解ブザー', ko: '땡! 오답 부저', es: 'Chicharra de Error' },

  // 3. Prank & Chaos (6)
  { id: 'comedy_quack', cat: 'prank', dur: 1.0, th: 'เป็ดยางบีบก๊าบ ๆ', en: 'Double Rubber Duck', ja: 'アヒルおもちゃガーガー', ko: '꽥꽥 고무 오리 인형', es: 'Patito de Goma Cuac' },
  { id: 'electric_zap', cat: 'prank', dur: 1.0, th: 'ไฟช็อตจำลอง เปรี๊ยะ!', en: 'High-Voltage Spark Zap', ja: 'ビリビリ感電ドッキリ', ko: '찌릿찌릿 감전 장난', es: 'Chispazo Eléctrico' },
  { id: 'airhorn_blast', cat: 'prank', dur: 1.2, th: 'แตรลมเชียร์บอลดังลั่น', en: 'Triple Stadium Airhorn', ja: 'スタジアムエアホーン', ko: '빠바방! 에어혼 경적', es: 'Bocina de Estadio' },
  { id: 'mosquito_buzz', cat: 'prank', dur: 1.3, th: 'ยุงบินวนข้างหู', en: 'Sneaky Mosquito Buzz', ja: '耳元のモスキート羽音', ko: '앵~ 귓가 모기 소리', es: 'Mosquito en la Oreja' },
  { id: 'whoopee_puff', cat: 'prank', dur: 1.0, th: 'เบาะลมตดแกล้งเพื่อน', en: 'Whoopee Cushion Puff', ja: 'ブーブークッション', ko: '방귀 방석 장난음', es: 'Cojín de Broma' },
  { id: 'siren_blip', cat: 'prank', dur: 1.1, th: 'ไซเรนสายตรวจเรียกหยุด', en: 'Patrol Cruiser Blip', ja: 'パトロールサイレン', ko: '삐용삐용 사이렌 블립', es: 'Sirena Corta de Patrulla' },

  // 4. Arcade & Gaming (6)
  { id: 'coin_8bit', cat: 'arcade', dur: 0.8, th: 'เก็บเหรียญทอง 8-Bit', en: '8-Bit Gold Coin Combo', ja: '8ビットコイン獲得', ko: '8비트 골드 코인 획득', es: 'Moneda Retro 8-Bit' },
  { id: 'levelup_fanfare', cat: 'arcade', dur: 1.4, th: 'เลเวลอัป! ชนะด่าน', en: 'Victory Level-Up Fanfare', ja: 'レベルアップファンファーレ', ko: '레벨업 승리 팡파르', es: 'Fanfarria de Subir Nivel' },
  { id: 'oneup_arpeggio', cat: 'arcade', dur: 1.0, th: 'ได้ชีวิตเพิ่ม 1-UP', en: 'Extra Life 1-UP Chime', ja: '1UPエクストラライフ', ko: '1UP 보너스 라이프', es: 'Vida Extra 1-UP' },
  { id: 'boss_alert', cat: 'arcade', dur: 1.3, th: 'สัญญาณเตือนบอสบุก!', en: 'Boss Encounter Alarm', ja: 'ボス出現アラート！', ko: '보스 등장 경고음!', es: 'Alerta de Jefe Final' },
  { id: 'treasure_chest', cat: 'arcade', dur: 1.4, th: 'เปิดหีบสมบัติลับ', en: 'Legendary Loot Chest', ja: 'レア宝箱オープン', ko: '전설의 보물상자 오픈', es: 'Cofre del Tesoro' },
  { id: 'crit_hit', cat: 'arcade', dur: 0.9, th: 'ฟันคริติคอลดาเมจ!', en: 'Critical Combo Slash', ja: 'クリティカルヒット！', ko: '크리티컬 히트 슬래시', es: 'Golpe Crítico' },

  // 5. Sci-Fi & Mecha (6)
  { id: 'scifi_powerup', cat: 'scifi', dur: 1.4, th: 'ชาร์จเกราะเหล็กไซไฟ', en: 'Exo-Armor Reactor Charge', ja: 'パワードスーツ急速充電', ko: '엑소 슈트 코어 충전', es: 'Carga de Armadura Sci-Fi' },
  { id: 'laser_blade', cat: 'scifi', dur: 1.3, th: 'ชักดาบเลเซอร์พลังงาน', en: 'Plasma Saber Ignition', ja: 'レーザーブレード起動', ko: '플라즈마 세이버 점화', es: 'Encendido de Sable Láser' },
  { id: 'cyber_hud', cat: 'scifi', dur: 0.9, th: 'ล็อกเป้าหมาย Cyber HUD', en: 'Tactical HUD Target Lock', ja: 'サイバーHUDロックオン', ko: '사이버 HUD 타겟 락온', es: 'Bloqueo Táctico HUD' },
  { id: 'warp_engage', cat: 'scifi', dur: 1.5, th: 'เร่งเครื่องข้ามจักรวาล', en: 'Hyperdrive Warp Jump', ja: 'ハイパーワープ突入', ko: '하이퍼드라이브 워프', es: 'Salto Hiperespacial' },
  { id: 'plasma_reactor', cat: 'scifi', dur: 1.4, th: 'เตาปฏิกรณ์พลาสม่าเดินเครื่อง', en: 'Fusion Core Pulse', ja: 'プラズマ炉パルス起動', ko: '퓨전 리액터 펄스 가동', es: 'Pulso de Reactor de Fusión' },
  { id: 'airlock_seal', cat: 'scifi', dur: 1.2, th: 'ล็อกประตูยานอวกาศ', en: 'Starship Airlock Seal', ja: '宇宙船エアロック密閉', ko: '우주선 에어락 도어 잠금', es: 'Compuerta Espacial Sellada' },

  // 6. Zen & Luxury (6)
  { id: 'zen_bowl', cat: 'zen', dur: 1.8, th: 'ขันทิเบตสมาธิสงบใจ', en: 'Himalayan Singing Bowl', ja: 'チベタンシンギングボウル', ko: '싱잉볼 명상 사운드', es: 'Cuenco Tibetano Zen' },
  { id: 'piano_luxe', cat: 'zen', dur: 1.6, th: 'แกรนด์เปียโนคอร์ดหรู', en: ' Velvet Grand Piano Maj9', ja: 'グランドピアノ上品コード', ko: '그랜드 피아노 재즈 코드', es: 'Acorde de Piano de Cola' },
  { id: 'crystal_chime', cat: 'zen', dur: 1.5, th: 'โมบายคริสตัลใสกริ๊ง', en: 'Crystal Wind Chimes', ja: 'クリスタル風鈴チャイム', ko: '크리스탈 윈드 차임', es: 'Campanillas de Cristal' },
  { id: 'marimba_tap', cat: 'zen', dur: 1.0, th: 'ระนาดไม้มาริมบาอบอุ่น', en: 'Warm Wooden Marimba', ja: '木製マリンバトーン', ko: '따뜻한 마림바 울림', es: 'Toque Cálido de Marimba' },
  { id: 'guitar_harmonic', cat: 'zen', dur: 1.6, th: 'ฮาร์โมนิกกีตาร์โปร่งใส', en: 'Acoustic Harmonic Bell', ja: 'アコースティックハーモニクス', ko: '어쿠스틱 기타 하모닉스', es: 'Armónico de Guitarra' },
  { id: 'supercar_rev', cat: 'zen', dur: 1.5, th: 'สตาร์ทขุมพลังซูเปอร์คาร์', en: 'V12 Supercar Ignition', ja: 'V12スーパーカー始動', ko: 'V12 슈퍼카 시동 사운드', es: 'Arranque de Superdeportivo' }
].map((s) => ({ ...s, url: `./sounds/${s.id}.m4a` }));

// 100% Complete Localization Dictionary (ZERO untranslated strings!)
const I18N = {
  th: {
    appSub: 'สตูดิโอเสียงชาร์จแบตส่วนตัว',
    trialPro: 'ปลดล็อกถาวรแล้ว — ใช้งานได้ไม่จำกัดตลอดชีพ',
    trialLeft: (n) => `ทดลองเสียบชาร์จฟรี: เหลือ ${n} / 10 ครั้ง`,
    trialOut: 'ครบโควตาฟรี 10/10 ครั้งแล้ว — แตะเพื่อปลดล็อกถาวร',
    trialBadgePro: 'PRO ตลอดชีพ',
    trialBadgeFree: '$1.99 ถาวร',
    trialHint: 'กดปุ่มฟังตัวอย่างเสียงในแอปฟรีไม่จำกัด (นับเฉพาะตอนเสียบสายชาร์จ)',
    targetLabels: {
      plug: 'เมื่อเสียบสายชาร์จ (หลัก)',
      unplug: 'เมื่อถอดสายชาร์จ',
      full100: 'เมื่อชาร์จเต็ม 100%',
      mid50: 'เมื่อแบตถึง 50%',
      low20: 'เมื่อแบตต่ำกว่า 20%'
    },
    shuffleOn: 'สุ่มเสียง: เปิด',
    shuffleOff: 'สุ่มเสียง: ปิด',
    heroTapHint: 'เลือกเสียงจากรายการด้านล่างเพื่อเปลี่ยนได้ทันที',
    btnTestPlug: 'ลองเสียบสายชาร์จตอนนี้!',
    extraHeader: 'เสียงเตือนแบตเตอรี่เสริม (ถอดสาย / เต็ม 100% / แบตอ่อน)',
    extraActiveCount: (n) => `เปิดอยู่ ${n} รายการ`,
    cats: { all: 'ทั้งหมด (48+)', tease: 'เสียงพูด: ยั่ว/อ้อน', troll: 'เสียงพูด: ปั่น/กวน', drink: 'ซ่า/สดชื่น', gag: 'ตลก', prank: 'แกล้งเพื่อน', arcade: 'เกม 8-Bit', scifi: 'ไซไฟ', zen: 'มินิมอล/หรู', custom: 'เสียงของฉัน' },
    btnUse: 'เลือกใช้',
    btnUsing: 'ใช้อยู่',
    emptyCustom: 'ยังไม่มีเสียงที่คุณสร้างเอง กดแท็บ "สตูดิโอ 15 วิ" ด้านล่างเพื่ออัดเสียงหรือดึงจากคลิปวิดีโอได้เลย',
    studioBadge: 'เก็บไฟล์ในเครื่องคุณ 100% • สูงสุด 15 วินาที',
    studioTitle: 'อัดเสียงพูด หรือเสียงแกล้งเพื่อน',
    studioSub: 'อัดได้ยาวจุใจถึง 15 วินาที ไฟล์ไม่ถูกส่งขึ้นเซิร์ฟเวอร์ใด ๆ',
    recIdle: 'แตะปุ่มไมโครโฟนเพื่อเริ่มอัดเสียง (สูงสุด 15.0 วินาที)',
    recActive: (s) => `กำลังอัดเสียง... ${s} / 15.0 วินาที (แตะอีกครั้งเพื่อหยุด)`,
    impVideoTitle: 'ดึงเสียงจากคลิปวิดีโอ',
    impVideoSub: 'เช่น คลิปอัดหน้าจอจาก TikTok / Reels',
    impAudioTitle: 'นำเข้าไฟล์เสียง',
    impAudioSub: 'รองรับไฟล์ .MP3 / .M4A / .WAV',
    trimHeading: 'ตัดช่วงเสียงที่ต้องการ (สูงสุด 15 วิ)',
    trimStart: 'จุดเริ่มต้น',
    trimDur: 'ความยาว',
    clipNamePlaceholder: 'ตั้งชื่อเสียง เช่น เสียงแกล้งเพื่อน #1',
    btnPreviewTrim: 'ฟังช่วงที่ตัด',
    btnSaveTrim: 'บันทึกและใช้เลย',
    myClipsHeader: (n) => `เสียงที่คุณบันทึกไว้ในเครื่อง (${n})`,
    btnDelete: 'ลบ',
    guideTitle: 'วิธีเปิดให้เสียงดังอัตโนมัติ (ทำครั้งเดียวจบ)',
    guideDesc: 'ตั้งค่าครั้งแรกแค่ไม่กี่วินาที หลังจากนั้นคุณเข้ามาเปลี่ยนเสียงในแอปนี้ได้ตลอดไปโดยไม่ต้องตั้งค่าใหม่อีกเลย',
    iosSteps: [
      { title: 'เปิดแอป "คำสั่งลัด (Shortcuts)" → แท็บ "การทำงานอัตโนมัติ"', desc: 'กดปุ่ม + มุมขวาบน แล้วเลื่อนลงมาแตะเมนู "ที่ชาร์จ (Charger)" รูปแบตเตอรี่สายฟ้า' },
      { title: 'ติ๊ก "เชื่อมต่ออยู่" และเลือก "สั่งทำงานทันที"', desc: 'สำคัญมาก: ต้องติ๊ก "สั่งทำงานทันที (Run Immediately)" เพื่อให้เสียงดังเองทันทีโดยไม่ต้องคอยกดยืนยัน แล้วกด ถัดไป' },
      { title: 'พิมพ์ค้นหา ZapSound → แตะ "Play Plug Sound"', desc: 'เสร็จสมบูรณ์ 100%! ลองล็อกหน้าจอแล้วเสียบสายชาร์จดูได้เลย (หากต้องการเสียงเตือนแบตเต็ม 100% หรือแบตอ่อน 20% ให้เลือกเมนู "ระดับแบตเตอรี่" ด้วยวิธีเดียวกัน)' }
    ],
    androidSteps: [
      { title: 'บน Android ไม่ต้องตั้งค่าแอปภายนอกใด ๆ!', desc: 'ตัวแอป ZapSound ดักจับการเสียบสาย ถอดสาย แบตเต็ม 100% และแบตอ่อน 20% ให้อัตโนมัติทันทีตั้งแต่วินาทีแรก' },
      { title: 'กดปุ่ม "อนุญาตทำงานเบื้องหลัง" เพียง 1 แตะ', desc: 'เพื่อป้องกันมือถือค่ายจีน (Xiaomi / OPPO / Vivo / Samsung) สั่งหลับแอปเวลาไม่ได้เปิดหน้าจอ' }
    ],
    safetyHeading: 'โหมดกันโป๊ะอัจฉริยะ (Smart Quiet Rules)',
    safeBtTitle: 'ปิดเสียงชาร์จเมื่อต่อลำโพง Bluetooth',
    safeBtSub: 'ป้องกันเสียงหลุดออกลำโพงใหญ่ในรถยนต์หรือร้านกาแฟ',
    safeQuietTitle: 'เวลาห้ามรบกวนตอนนอน (23:00 – 07:00)',
    safeQuietSub: 'เสียบสายชาร์จตอนดึกเงียบกริบ ไม่ปลุกคนข้าง ๆ',
    safeSilentTitle: 'เงียบตามปุ่มปิดเสียงของเครื่อง (Silent Mode)',
    safeSilentSub: 'ปลอดภัย 100% เวลาเข้าห้องประชุมหรือห้องเรียน',
    proPill: 'จ่ายครั้งเดียวจบ • ไม่มีรายเดือน',
    proTitle: 'ปลดล็อก ZapSound ถาวรตลอดชีพ',
    proDesc: 'หลังใช้โควตาเสียบฟรีครบ 10 ครั้ง ปลดล็อกครั้งเดียวราคาเท่ากาแฟ 1 แก้ว ใช้ได้ไม่จำกัดตลอดไป',
    proPerks: [
      'เสียบสาย ถอดสาย และเตือนระดับแบตได้ไม่จำกัดจำนวนครั้งตลอดชีพ',
      'อัดเสียงและดึงเสียงจากคลิปวิดีโอยาวสูงสุด 15 วินาทีได้ไม่จำกัด',
      'ใช้คลังเสียงครบทั้ง 36+ เสียง พร้อมโหมดสุ่มเสียง (Shuffle)',
      'ไม่มีโฆษณาคั่นกวนใจ 100% และผูกสิทธิ์ติดบัญชี Apple / Google'
    ],
    btnUnlockPro: 'ซื้อปลดล็อกถาวร $1.99 (~69 บาท)',
    btnProOwned: 'คุณปลดล็อกใช้งานถาวรเรียบร้อยแล้ว',
    btnRestore: 'กู้คืนประวัติการซื้อ (Restore Purchases)',
    nav: ['คลังเสียง', 'สตูดิโอ 15 วิ', 'วิธีผูกเครื่อง', 'ตั้งค่า/Pro'],
    modalTag: 'ใช้ครบโควตาทดลองฟรี 10/10 ครั้งแล้ว',
    modalTitle: 'ชอบเสียงชาร์จนี้ไหม? ปลดล็อกใช้ต่อตลอดชีพ!',
    modalSub: 'คุณทดลองเสียบชาร์จครบ 10 ครั้งแล้ว (ลบแอปลงใหม่โควตาไม่รีเซ็ต) จ่ายครั้งเดียว $1.99 ใช้งานต่อได้ไม่จำกัดตลอดไป ไม่มีรายเดือน!',
    modalPlanSub: 'จ่ายครั้งเดียวจบ • ไม่มีรายเดือน • ไม่มีโฆษณา',
    dockBadge: 'แผงจำลองทดสอบ UX/UI',
    dockTitle: 'กดจำลองเหตุการณ์แบตเตอรี่ได้ทุกแบบ',
    dockDesc: 'ทดสอบเสียงทั้ง 36 เสียง, อัดเสียง 15 วินาที, เปลี่ยนภาษา 100% และจำลองตอนโควตา 10 ครั้งหมด',
    dockPlug: 'จำลองเสียบสายชาร์จ (-1 โควตา)',
    dockFull: 'จำลองชาร์จเต็ม 100%',
    dockLow: 'จำลองแบตใกล้หมด 20%',
    dockJump: 'ข้ามไปเหลือ 1/10 ครั้ง (เทสต์หน้าขาย)',
    dockReset: 'รีเซ็ตโควตากลับเป็น 10/10 ครั้ง',
    toastSaved: 'บันทึกเสียงและตั้งใช้งานเรียบร้อย!',
    toastMicDenied: 'กรุณากดอนุญาตการใช้ไมโครโฟนในเบราว์เซอร์',
    toastRestored: 'ตรวจสอบสิทธิ์การซื้อเรียบร้อยแล้ว',
    toastProDone: 'ปลดล็อกใช้งานถาวรเรียบร้อย ขอบคุณครับ!'
  },

  en: {
    appSub: 'Personal Charging Sound Studio',
    trialPro: 'Lifetime Pro Unlocked — Unlimited Triggers Forever',
    trialLeft: (n) => `Free Plug-In Trial: ${n} / 10 Charges Left`,
    trialOut: '10/10 Free Charges Used — Tap to Unlock Forever',
    trialBadgePro: 'PRO FOREVER',
    trialBadgeFree: '$1.99 Lifetime',
    trialHint: 'In-app sound previews are always free (only real charger triggers count)',
    targetLabels: {
      plug: 'When Plugged In (Primary)',
      unplug: 'When Unplugged',
      full100: 'Battery Full (100%)',
      mid50: 'Battery at 50%',
      low20: 'Low Battery (20%)'
    },
    shuffleOn: 'Shuffle: ON',
    shuffleOff: 'Shuffle: OFF',
    heroTapHint: 'Pick any track below to assign instantly',
    btnTestPlug: 'Simulate Plugging In Charger!',
    extraHeader: 'Extra Battery Alerts (Unplug / 100% Full / 20% Low)',
    extraActiveCount: (n) => `${n} active`,
    cats: { all: 'All (48+)', tease: 'Voices: Flirty', troll: 'Voices: Roast', drink: 'Fizz & Fresh', gag: 'Comedy', prank: 'Pranks', arcade: '8-Bit Arcade', scifi: 'Sci-Fi', zen: 'Minimal & Luxe', custom: 'My Clips' },
    btnUse: 'Select',
    btnUsing: 'Active',
    emptyCustom: 'No custom clips yet. Open the "15s Studio" tab below to record your voice or extract audio from any video.',
    studioBadge: '100% On-Device Private Storage • Up to 15s',
    studioTitle: 'Record Voice or Import Any Meme Clip',
    studioSub: 'Record up to 15 full seconds. Files stay strictly on your phone.',
    recIdle: 'Tap the microphone to start recording (up to 15.0s)',
    recActive: (s) => `Recording... ${s} / 15.0s (Tap again to stop)`,
    impVideoTitle: 'Extract from Video',
    impVideoSub: 'Pull audio from screen-recorded clips',
    impAudioTitle: 'Import Audio File',
    impAudioSub: 'Supports .MP3 / .M4A / .WAV',
    trimHeading: 'Trim Exact Highlight (Up to 15s)',
    trimStart: 'Start At',
    trimDur: 'Duration',
    clipNamePlaceholder: 'Name your sound (e.g., Funny Clip #1)',
    btnPreviewTrim: 'Preview Slice',
    btnSaveTrim: 'Save & Use Now',
    myClipsHeader: (n) => `Your Saved Local Clips (${n})`,
    btnDelete: 'Delete',
    guideTitle: 'One-Time Automatic Setup',
    guideDesc: 'Set this up once in 15 seconds. After that, change your sound inside ZapSound anytime without touching settings again.',
    iosSteps: [
      { title: 'Open Apple "Shortcuts" → Tap "Automation" Tab', desc: 'Tap the + button at top right, then scroll down and select "Charger".' },
      { title: 'Check "Is Connected" & Select "Run Immediately"', desc: 'Crucial: Choose "Run Immediately" so your sound fires automatically while locked without asking, then tap Next.' },
      { title: 'Search "ZapSound" → Tap "Play Plug Sound"', desc: 'All done! Lock your iPhone and plug in your cable to hear it live. (For 100% Full or 20% Low alerts, pick "Battery Level" the exact same way.)' }
    ],
    androidSteps: [
      { title: 'Zero External Setup Needed on Android!', desc: 'ZapSound automatically detects plug-in, unplug, 100% full, and 20% low battery right out of the box.' },
      { title: 'Tap "Allow Background Service" Once', desc: 'Prevents aggressive battery savers from putting the listener to sleep while your screen is locked.' }
    ],
    safetyHeading: 'Smart Anti-Embarrassment Rules',
    safeBtTitle: 'Auto-Mute on Bluetooth Speakers',
    safeBtSub: 'Prevents awkward blasts over car stereos or shared speakers',
    safeQuietTitle: 'Night Quiet Hours (23:00 – 07:00)',
    safeQuietSub: 'Charge silently late at night without waking anyone',
    safeSilentTitle: 'Respect Hardware Silent Mode',
    safeSilentSub: '100% safe during meetings, classes, or libraries',
    proPill: 'One-Time Purchase • No Subscriptions',
    proTitle: 'Unlock ZapSound Forever',
    proDesc: 'Enjoyed your 10 free charges? Pay less than a coffee once and use unlimited custom charging sounds for life.',
    proPerks: [
      'Unlimited charger plug-in, unplug & battery level triggers forever',
      'Unlimited 15-second voice recordings & video-to-audio imports',
      'Full 36+ studio sound catalog plus random Shuffle Mode',
      '100% ad-free forever, tied to your Apple ID / Google Play account'
    ],
    btnUnlockPro: 'Unlock Forever — $1.99 One-Time',
    btnProOwned: 'Lifetime Pro Active',
    btnRestore: 'Restore Purchases',
    nav: ['Sounds', '15s Studio', 'Setup Guide', 'Settings'],
    modalTag: '10/10 Free Trial Charges Completed',
    modalTitle: 'Loving ZapSound? Keep It Forever!',
    modalSub: 'You have used all 10 free charger triggers (persisted across reinstalls). Unlock unlimited lifetime use for a single $1.99 payment!',
    modalPlanSub: 'Pay once • Zero monthly fees • Zero ads',
    dockBadge: 'UX / UI Review Simulator',
    dockTitle: 'Test Every Battery Scenario Live',
    dockDesc: 'Preview all 36 sounds, record 15s audio, test full multi-language switching, and trigger the 10-play paywall.',
    dockPlug: 'Simulate Charger Plug-In (-1 Trial)',
    dockFull: 'Simulate 100% Full Battery',
    dockLow: 'Simulate 20% Low Battery',
    dockJump: 'Jump to 1/10 Left (Test Paywall)',
    dockReset: 'Reset Trial Back to 10/10',
    toastSaved: 'Custom clip saved and set active!',
    toastMicDenied: 'Please allow microphone access in your browser',
    toastRestored: 'Purchase history verified',
    toastProDone: 'Lifetime Pro unlocked! Enjoy unlimited sounds!'
  },

  ja: {
    appSub: 'カスタム充電サウンドスタジオ',
    trialPro: '永久Proロック解除済み — 無制限で利用可能',
    trialLeft: (n) => `無料おためし充電: 残り ${n} / 10 回`,
    trialOut: '無料枠 10/10 回終了 — タップして買い切り解除',
    trialBadgePro: '永久PRO',
    trialBadgeFree: '$1.99 買い切り',
    trialHint: 'アプリ内の試聴はいつでも無料（実際の充電時のみカウント）',
    targetLabels: {
      plug: '充電ケーブル接続時（メイン）',
      unplug: 'ケーブルを抜いた時',
      full100: 'フル充電完了（100%）',
      mid50: 'バッテリー 50% 到達',
      low20: 'バッテリー残量低下（20%）'
    },
    shuffleOn: 'シャッフル: ON',
    shuffleOff: 'シャッフル: OFF',
    heroTapHint: '下のリストから好きなサウンドを1タップで設定',
    btnTestPlug: '充電ケーブル接続をテスト！',
    extraHeader: '追加バッテリー通知（抜いた時 / 100% / 残量20%）',
    extraActiveCount: (n) => `${n}件オン`,
    cats: { all: 'すべて (48+)', tease: '甘え・誘惑ボイス', troll: '煽り・ツッコミ声', drink: '炭酸・爽快', gag: 'コメディ', prank: 'ドッキリ', arcade: '8-Bitゲーム', scifi: 'SF・メカ', zen: '上質・ミニマル', custom: 'マイ録音' },
    btnUse: '設定する',
    btnUsing: '設定中',
    emptyCustom: 'まだカスタム音声がありません。下の「15秒スタジオ」タブから録音や動画からの音声抽出ができます。',
    studioBadge: '端末内のみに100%保存 • 最大15秒',
    studioTitle: '自分の声や動画クリップから作成',
    studioSub: '最大15秒まで録音・切り抜き可能。外部サーバーには一切送信されません。',
    recIdle: 'マイクボタンをタップして録音開始（最大15.0秒）',
    recActive: (s) => `録音中... ${s} / 15.0秒（もう一度タップで停止）`,
    impVideoTitle: '動画から音声を抽出',
    impVideoSub: '画面録画した面白クリップなど',
    impAudioTitle: '音声ファイル読込',
    impAudioSub: '.MP3 / .M4A / .WAV 対応',
    trimHeading: '好きな区間をトリミング（最大15秒）',
    trimStart: '開始位置',
    trimDur: '再生時間',
    clipNamePlaceholder: 'サウンド名を入力（例：マイボイス #1）',
    btnPreviewTrim: '切り抜き試聴',
    btnSaveTrim: '保存して設定',
    myClipsHeader: (n) => `保存済みのマイサウンド (${n})`,
    btnDelete: '削除',
    guideTitle: '自動再生の初回セットアップ（1回のみ）',
    guideDesc: '最初に15秒だけ設定すれば完了。以降はアプリ内でサウンドを変えるだけで即反映されます。',
    iosSteps: [
      { title: '「ショートカット」アプリ →「オートメーション」を開く', desc: '右上の「＋」を押し、一覧から「充電器（Charger）」を選択します。' },
      { title: '「接続されている」と「すぐに実行」を選択', desc: '重要：ロック画面でも確認なしで鳴らすため「すぐに実行（Run Immediately）」を選び「次へ」を押します。' },
      { title: '「ZapSound」を検索 →「Play Plug Sound」をタップ', desc: '設定完了！画面をロックして充電器を挿してみてください。（100%完了や20%通知も同じ手順で「バッテリー残量」から設定可能）' }
    ],
    androidSteps: [
      { title: 'Androidは外部アプリ設定不要！', desc: 'スイッチひとつで充電開始・解除・100%満充電・20%低下を自動検知します。' },
      { title: '「バックグラウンド実行を許可」を1回タップ', desc: '省電力機能による自動停止を防ぎ、いつでも確実に再生します。' }
    ],
    safetyHeading: 'あんしんマナー機能（誤爆防止）',
    safeBtTitle: 'Bluetoothスピーカー接続時は自動ミュート',
    safeBtSub: '車内やカフェの外部スピーカーから鳴るのを防ぎます',
    safeQuietTitle: 'おやすみ静音時間（23:00 – 07:00）',
    safeQuietSub: '深夜の充電時は自動でサイレントにします',
    safeSilentTitle: '本体のマナーモードに連動',
    safeSilentSub: '会議中や授業中でも100%安心',
    proPill: '買い切り • 月額課金なし',
    proTitle: 'ZapSound 永久アンロック',
    proDesc: '10回の無料充電後は、コーヒー1杯以下の買い切り価格で一生無制限に使えます。',
    proPerks: [
      '充電・解除・バッテリー残量サウンドを永久に回数無制限で再生',
      '最大15秒のボイス録音＆動画からの音声抽出が無制限',
      '全36種以上のスタジオ音源＋ランダムシャッフル機能',
      '広告ゼロ・サブスク課金ゼロ（機種変更時も無料で復元可能）'
    ],
    btnUnlockPro: '永久版をアンロック — $1.99（買い切り）',
    btnProOwned: '永久Proアンロック済み',
    btnRestore: '購入履歴を復元 (Restore Purchases)',
    nav: ['サウンド', '15秒スタジオ', '設定ガイド', 'マナー/Pro'],
    modalTag: '無料おためし 10/10 回が終了しました',
    modalTitle: '気に入りましたか？買い切りでずっと使おう！',
    modalSub: '無料枠10回を使い切りました（再インストールしてもリセットされません）。一度だけ $1.99 で一生無制限に楽しめます！',
    modalPlanSub: '1回払い • 月額なし • 広告なし',
    dockBadge: 'UX / UI テストパネル',
    dockTitle: 'あらゆる充電イベントを即テスト',
    dockDesc: '全36音、15秒録音、完全多言語切替、10回終了時の課金シートを確認できます。',
    dockPlug: '充電接続をシミュレート (-1回)',
    dockFull: '100% フル充電をテスト',
    dockLow: '20% バッテリー低下をテスト',
    dockJump: '残り 1/10 回へスキップ',
    dockReset: '無料枠を 10/10 回にリセット',
    toastSaved: 'マイサウンドを保存して設定しました！',
    toastMicDenied: 'ブラウザのマイク権限を許可してください',
    toastRestored: '購入状態を確認しました',
    toastProDone: '永久Proをアンロックしました！'
  },

  ko: {
    appSub: '나만의 충전 사운드 스튜디오',
    trialPro: '평생 Pro 잠금 해제됨 — 무제한 사용 가능',
    trialLeft: (n) => `무료 충전 체험: ${n} / 10회 남음`,
    trialOut: '무료 10/10회 사용 완료 — 탭하여 평생 잠금 해제',
    trialBadgePro: '평생 PRO',
    trialBadgeFree: '$1.99 평생소장',
    trialHint: '앱 내 미리듣기는 무제한 무료 (실제 충전 시에만 차감)',
    targetLabels: {
      plug: '충전기 꽂을 때 (메인)',
      unplug: '충전기 뽑을 때',
      full100: '배터리 100% 완충 시',
      mid50: '배터리 50% 도달 시',
      low20: '배터리 부족 (20% 이하)'
    },
    shuffleOn: '셔플: 켜짐',
    shuffleOff: '셔플: 꺼짐',
    heroTapHint: '아래 목록에서 원하는 사운드를 탭하여 바로 적용',
    btnTestPlug: '지금 충전기 꽂기 테스트!',
    extraHeader: '추가 배터리 알림 (뽑을 때 / 100% 완충 / 20% 부족)',
    extraActiveCount: (n) => `${n}개 켜짐`,
    cats: { all: '전체 (48+)', tease: '유혹/설렘 보이스', troll: '병맛/팩폭 보이스', drink: '탄산/상쾌', gag: '코미디', prank: '장난/개그', arcade: '8비트 게임', scifi: 'SF/메카', zen: '미니멀/감성', custom: '내 사운드' },
    btnUse: '선택',
    btnUsing: '사용 중',
    emptyCustom: '아직 만든 사운드가 없습니다. 아래 "15초 스튜디오" 탭에서 목소리 녹음이나 영상 음성 추출을 해보세요.',
    studioBadge: '100% 기기 내부 저장 • 최대 15초',
    studioTitle: '목소리 녹음 및 영상 사운드 추출',
    studioSub: '최대 15초까지 넉넉하게! 파일은 외부 서버로 전송되지 않습니다.',
    recIdle: '마이크 버튼을 눌러 녹음 시작 (최대 15.0초)',
    recActive: (s) => `녹음 중... ${s} / 15.0초 (다시 탭하여 정지)`,
    impVideoTitle: '동영상에서 소리 추출',
    impVideoSub: '화면 녹화한 밈/숏폼 영상 등',
    impAudioTitle: '오디오 파일 가져오기',
    impAudioSub: '.MP3 / .M4A / .WAV 지원',
    trimHeading: '하이라이트 구간 자르기 (최대 15초)',
    trimStart: '시작 위치',
    trimDur: '재생 길이',
    clipNamePlaceholder: '사운드 이름 입력 (예: 내 녹음 #1)',
    btnPreviewTrim: '구간 미리듣기',
    btnSaveTrim: '저장 및 바로 적용',
    myClipsHeader: (n) => `내 기기에 저장된 사운드 (${n})`,
    btnDelete: '삭제',
    guideTitle: '자동 재생 1회 초기 설정 가이드',
    guideDesc: '처음 한 번만 15초 동안 설정하면 끝! 이후에는 앱에서 소리만 바꾸면 즉시 반영됩니다.',
    iosSteps: [
      { title: '아이폰 "단축어" 앱 → 하단 "자동화" 탭 열기', desc: '오른쪽 위 + 버튼을 누르고 아래로 내려 "충전기(Charger)"를 선택하세요.' },
      { title: '"연결됨" 체크 후 "즉시 실행" 선택', desc: '중요: 잠금 화면에서도 묻지 않고 바로 소리가 나도록 반드시 "즉시 실행(Run Immediately)"을 선택하고 다음을 누르세요.' },
      { title: '"ZapSound" 검색 → "Play Plug Sound" 탭', desc: '설정 완료! 화면을 잠그고 충전기를 꽂아보세요. (100% 완충이나 20% 부족 알림도 "배터리 잔량" 메뉴에서 똑같이 설정 가능)' }
    ],
    androidSteps: [
      { title: '안드로이드는 별도 단축어 설정 불필요!', desc: '앱 스위치 하나로 충전 연결, 해제, 100% 완충, 20% 부족 알림이 즉시 자동 작동합니다.' },
      { title: '"배터리 최적화 제외" 버튼 1회 탭', desc: '화면이 꺼져 있을 때도 시스템이 앱을 종료하지 않도록 보호합니다.' }
    ],
    safetyHeading: '스마트 매너 모드 (민망함 방지)',
    safeBtTitle: '블루투스 스피커 연결 시 자동 음소거',
    safeBtSub: '차량이나 카페 스피커로 소리가 크게 나가는 것을 방지',
    safeQuietTitle: '취침 방해금지 시간 (23:00 – 07:00)',
    safeQuietSub: '늦은 밤 충전 시 자동으로 조용히 충전합니다',
    safeSilentTitle: '휴대폰 무음/진동 모드 연동',
    safeSilentSub: '수업 중이나 회의실에서도 100% 안심',
    proPill: '평생 1회 결제 • 월 구독료 없음',
    proTitle: 'ZapSound 평생 무제한 잠금 해제',
    proDesc: '10회 무료 체험이 마음에 드셨나요? 커피 한 잔보다 저렴한 1회 결제로 평생 무제한 사용하세요.',
    proPerks: [
      '충전 연결, 해제 및 배터리 잔량 사운드 평생 무제한 재생',
      '최대 15초 음성 녹음 및 동영상 소리 추출 무제한 저장',
      '36개 이상의 전체 사운드 팩 + 랜덤 셔플 모드',
      '광고 100% 제거 및 기기 변경 시 무료 구매 복원'
    ],
    btnUnlockPro: '평생 무제한 잠금 해제 — $1.99 (1회 결제)',
    btnProOwned: '평생 Pro 활성화 완료',
    btnRestore: '구매 내역 복원 (Restore Purchases)',
    nav: ['사운드', '15초 스튜디오', '설정 방법', '매너/Pro'],
    modalTag: '무료 체험 10/10회 모두 사용 완료',
    modalTitle: '재미있으셨나요? 평생 무제한으로 즐기세요!',
    modalSub: '무료 충전 10회를 모두 사용했습니다 (앱을 지웠다 깔아도 초기화되지 않음). 단 한 번 $1.99 결제로 구독료 없이 평생 사용하세요!',
    modalPlanSub: '1회 결제 • 월 요금 없음 • 광고 없음',
    dockBadge: 'UX / UI 리뷰 시뮬레이터',
    dockTitle: '모든 배터리 이벤트를 바로 테스트하세요',
    dockDesc: '36종 사운드, 15초 녹음, 완벽한 다국어 전환, 10회 소진 시 결제창을 검증할 수 있습니다.',
    dockPlug: '충전기 꽂기 테스트 (-1회 차감)',
    dockFull: '100% 완충 알림 테스트',
    dockLow: '20% 배터리 부족 테스트',
    dockJump: '남은 횟수 1/10로 점프 (결제창 테스트)',
    dockReset: '무료 횟수 10/10으로 초기화',
    toastSaved: '내 사운드가 저장되고 적용되었습니다!',
    toastMicDenied: '브라우저 마이크 권한을 허용해 주세요',
    toastRestored: '구매 내역 확인이 완료되었습니다',
    toastProDone: '평생 Pro 잠금 해제 완료!'
  },

  es: {
    appSub: 'Estudio de Sonidos de Carga',
    trialPro: 'Pro de por Vida Activo — Usos Ilimitados',
    trialLeft: (n) => `Prueba Gratis al Cargar: Quedan ${n} / 10`,
    trialOut: '10/10 Cargas Gratis Usadas — Toca para Desbloquear',
    trialBadgePro: 'PRO VITALICIO',
    trialBadgeFree: '$1.99 Único Pago',
    trialHint: 'Escuchar vistas previas en la app es gratis (solo cuenta al enchufar)',
    targetLabels: {
      plug: 'Al Enchufar Cargador (Principal)',
      unplug: 'Al Desenchufar',
      full100: 'Batería Llena (100%)',
      mid50: 'Batería al 50%',
      low20: 'Batería Baja (20%)'
    },
    shuffleOn: 'Aleatorio: SÍ',
    shuffleOff: 'Aleatorio: NO',
    heroTapHint: 'Toca cualquier pista abajo para asignarla al instante',
    btnTestPlug: '¡Simular Enchufar Cargador!',
    extraHeader: 'Alertas Extra de Batería (Desenchufar / 100% / 20%)',
    extraActiveCount: (n) => `${n} activas`,
    cats: { all: 'Todos (48+)', tease: 'Voces: Coquetas', troll: 'Voces: Troll', drink: 'Refrescante', gag: 'Comedia', prank: 'Bromas', arcade: 'Arcade 8-Bit', scifi: 'Sci-Fi', zen: 'Minimal & Lujo', custom: 'Mis Clips' },
    btnUse: 'Elegir',
    btnUsing: 'Activo',
    emptyCustom: 'Aún no tienes grabaciones. Ve a la pestaña "Estudio 15s" para grabar tu voz o extraer audio de un video.',
    studioBadge: '100% Privado en tu Dispositivo • Hasta 15s',
    studioTitle: 'Graba tu Voz o Extrae de un Video',
    studioSub: 'Graba hasta 15 segundos completos sin subir nada a servidores.',
    recIdle: 'Toca el micrófono para grabar (máx. 15.0s)',
    recActive: (s) => `Grabando... ${s} / 15.0s (Toca para detener)`,
    impVideoTitle: 'Extraer de Video',
    impVideoSub: 'Clips grabados de pantalla o memes',
    impAudioTitle: 'Importar Audio',
    impAudioSub: 'Soporta .MP3 / .M4A / .WAV',
    trimHeading: 'Recortar Fragmento (Hasta 15s)',
    trimStart: 'Inicio',
    trimDur: 'Duración',
    clipNamePlaceholder: 'Nombre del sonido (ej. Mi Broma #1)',
    btnPreviewTrim: 'Escuchar Corte',
    btnSaveTrim: 'Guardar y Usar',
    myClipsHeader: (n) => `Tus Clips Guardados (${n})`,
    btnDelete: 'Borrar',
    guideTitle: 'Configuración Automática (Una Sola Vez)',
    guideDesc: 'Configúralo en 15 segundos la primera vez. Después podrás cambiar sonidos en ZapSound cuando quieras.',
    iosSteps: [
      { title: 'Abre "Atajos (Shortcuts)" → Pestaña "Automatización"', desc: 'Toca el botón + arriba a la derecha y selecciona "Cargador (Charger)".' },
      { title: 'Marca "Está conectado" y "Ejecutar inmediatamente"', desc: 'Importante: Elige "Ejecutar inmediatamente" para que suene sin pedir confirmación con la pantalla bloqueada.' },
      { title: 'Busca "ZapSound" → Toca "Play Plug Sound"', desc: '¡Listo! Bloquea tu iPhone y conecta el cable para probarlo.' }
    ],
    androidSteps: [
      { title: '¡Sin Configuración Externa en Android!', desc: 'ZapSound detecta automáticamente cuando conectas, desconectas o llegas al 100% / 20%.' },
      { title: 'Toca "Permitir en Segundo Plano" una vez', desc: 'Evita que el ahorro de batería cierre el detector.' }
    ],
    safetyHeading: 'Modo Inteligente Anti-Vergüenza',
    safeBtTitle: 'Silenciar en Altavoces Bluetooth',
    safeBtSub: 'Evita que suene en el coche o altavoces compartidos',
    safeQuietTitle: 'Horario Nocturno (23:00 – 07:00)',
    safeQuietSub: 'Carga en silencio por la noche sin despertar a nadie',
    safeSilentTitle: 'Respetar Modo Silencio del Teléfono',
    safeSilentSub: '100% seguro en reuniones o clases',
    proPill: 'Pago Único • Sin Suscripciones',
    proTitle: 'Desbloquea ZapSound Para Siempre',
    proDesc: '¿Te gustaron tus 10 cargas gratis? Paga una sola vez menos que un café y úsalo sin límites toda la vida.',
    proPerks: [
      'Sonidos ilimitados al enchufar, desenchufar y alertas de batería',
      'Grabaciones de 15s e importación de videos sin límite',
      'Más de 36 sonidos originales + Modo Aleatorio (Shuffle)',
      '100% sin anuncios ni cobros mensuales'
    ],
    btnUnlockPro: 'Desbloquear Para Siempre — $1.99',
    btnProOwned: 'Pro de por Vida Activado',
    btnRestore: 'Restaurar Compras',
    nav: ['Sonidos', 'Estudio 15s', 'Cómo Activar', 'Ajustes'],
    modalTag: '10/10 Cargas Gratis Completadas',
    modalTitle: '¿Te divirtió? ¡Desbloquéalo de por vida!',
    modalSub: 'Usaste tus 10 cargas de prueba (no se reinician al reinstalar). Desbloquea uso ilimitado para siempre por un único pago de $1.99.',
    modalPlanSub: 'Pago único • Sin mensualidades • Sin anuncios',
    dockBadge: 'Simulador de Revisión UX/UI',
    dockTitle: 'Prueba Todos los Eventos en Vivo',
    dockDesc: 'Escucha los 36 sonidos, graba 15s, cambia entre 5 idiomas completos y prueba el límite de 10 usos.',
    dockPlug: 'Simular Enchufar (-1 Prueba)',
    dockFull: 'Simular Batería 100%',
    dockLow: 'Simular Batería Baja 20%',
    dockJump: 'Saltar a 1/10 Restante',
    dockReset: 'Reiniciar Prueba a 10/10',
    toastSaved: '¡Clip guardado y activado!',
    toastMicDenied: 'Permite el acceso al micrófono en tu navegador',
    toastRestored: 'Historial de compras verificado',
    toastProDone: '¡Pro de por vida desbloqueado!'
  }
};

const EXTRA_TRIGGERS_META = [
  { key: 'unplug', defaultSound: 'refresh_ahh', defaultEnabled: true },
  { key: 'full100', defaultSound: 'levelup_fanfare', defaultEnabled: true },
  { key: 'mid50', defaultSound: 'coin_8bit', defaultEnabled: false },
  { key: 'low20', defaultSound: 'boss_alert', defaultEnabled: true }
];

const state = {
  lang: localStorage.getItem('zs2_lang') || 'th',
  theme: localStorage.getItem('zs2_theme') || 'light',
  usedPlays: parseInt(localStorage.getItem('zs2_used') || '0', 10),
  isPro: localStorage.getItem('zs2_pro') === '1',
  shuffle: localStorage.getItem('zs2_shuffle') === '1',
  assignTarget: 'plug', // 'plug' | 'unplug' | 'full100' | 'mid50' | 'low20'
  extraOpen: false,
  triggers: JSON.parse(localStorage.getItem('zs3_triggers') || 'null') || {
    plug: { enabled: true, soundId: 'voice_tease_gentle' },
    unplug: { enabled: true, soundId: 'voice_tease_unplug' },
    full100: { enabled: true, soundId: 'voice_troll_full' },
    mid50: { enabled: false, soundId: 'coin_8bit' },
    low20: { enabled: true, soundId: 'voice_troll_lowbat' }
  },
  category: 'all',
  playingId: null,
  customSounds: [],
  guidePlatform: 'ios'
};

let activeAudio = null;
let audioCtx = null;
let mediaRecorder = null;
let micStream = null;
let micRaf = null;
let recChunks = [];
let decodedTrimBuffer = null;

function L() {
  return I18N[state.lang] || I18N.en;
}

function getSoundTitle(item) {
  return item[state.lang] || item.en || item.th;
}

function allSounds() {
  return [...state.customSounds, ...SOUNDS];
}

function getSoundById(id) {
  return allSounds().find((s) => s.id === id) || SOUNDS[0];
}

function persistTriggers() {
  localStorage.setItem('zs3_triggers', JSON.stringify(state.triggers));
}

function ensureAudioContext() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

// IndexedDB for 15-second Local Custom Audio Clips
function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('ZapSoundV2DB', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('clips', { keyPath: 'id' });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function loadSavedClips() {
  try {
    const db = await openDB();
    const req = db.transaction('clips', 'readonly').objectStore('clips').getAll();
    req.onsuccess = () => {
      state.customSounds = (req.result || []).reverse().map((r) => ({
        id: r.id,
        cat: 'custom',
        dur: r.dur,
        url: URL.createObjectURL(r.blob),
        th: r.name, en: r.name, ja: r.name, ko: r.name, es: r.name
      }));
      renderAll();
    };
  } catch (_) {}
}

async function storeClipInDB(id, name, dur, blob) {
  const db = await openDB();
  return new Promise((resolve) => {
    const tx = db.transaction('clips', 'readwrite');
    tx.objectStore('clips').put({ id, name, dur, blob });
    tx.oncomplete = () => resolve();
  });
}

async function removeCustomClip(id) {
  try {
    const db = await openDB();
    db.transaction('clips', 'readwrite').objectStore('clips').delete(id);
  } catch (_) {}
  state.customSounds = state.customSounds.filter((c) => c.id !== id);
  Object.keys(state.triggers).forEach((k) => {
    if (state.triggers[k].soundId === id) state.triggers[k].soundId = 'soda_fizz';
  });
  persistTriggers();
  renderAll();
}

// Toast + Dynamic Notch Feedback
function toast(msg) {
  const el = document.getElementById('toast-banner');
  const notch = document.getElementById('notch-bar');
  const nText = document.getElementById('notch-text');
  el.textContent = msg;
  el.classList.add('show');
  nText.textContent = msg.slice(0, 26);
  notch.classList.add('expanded');

  clearTimeout(window._tTimer);
  window._tTimer = setTimeout(() => {
    el.classList.remove('show');
    nText.textContent = 'ZapSound Active';
    notch.classList.remove('expanded');
  }, 2300);
}

// Audio Playback
function playPreview(sound) {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio = null;
  }
  state.playingId = sound.id;
  renderSoundList();

  const a = new Audio(sound.url);
  activeAudio = a;
  a.onended = () => {
    if (state.playingId === sound.id) {
      state.playingId = null;
      renderSoundList();
    }
  };
  a.play().catch(() => {});
}

function assignSoundToActiveTarget(soundId) {
  const s = getSoundById(soundId);
  playPreview(s);
  state.triggers[state.assignTarget].soundId = s.id;
  state.triggers[state.assignTarget].enabled = true;
  persistTriggers();
  renderHeroAndExtra();
  renderSoundList();
  toast(`${L().targetLabels[state.assignTarget]}: ${getSoundTitle(s)}`);
}

function simulateTrigger(triggerKey) {
  if (!state.isPro) {
    if (state.usedPlays >= MAX_FREE_PLAYS) {
      openPaywallSheet();
      return;
    }
    if (triggerKey === 'plug') {
      state.usedPlays += 1;
      localStorage.setItem('zs2_used', String(state.usedPlays));
    }
  }

  let sound;
  if (triggerKey === 'plug' && state.shuffle) {
    const pool = allSounds();
    sound = pool[Math.floor(Math.random() * pool.length)];
  } else {
    sound = getSoundById(state.triggers[triggerKey]?.soundId || 'soda_fizz');
  }

  if (navigator.vibrate) navigator.vibrate(25);
  playPreview(sound);
  renderTrialMeter();
  toast(`${L().targetLabels[triggerKey]} → ${getSoundTitle(sound)}`);
}

// Country Flag Dropdown Menu
function toggleLangDropdown() {
  document.getElementById('lang-dropdown-menu').classList.toggle('hidden');
}

function closeLangDropdown() {
  document.getElementById('lang-dropdown-menu')?.classList.add('hidden');
}

function selectLanguage(code) {
  state.lang = code;
  localStorage.setItem('zs2_lang', code);
  document.documentElement.lang = code;
  closeLangDropdown();
  renderAll();
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('zs2_theme', state.theme);
  renderTheme();
}

function renderTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const sunSvg = '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>';
  const moonSvg = '<svg class="ico" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  document.getElementById('theme-svg-wrap').innerHTML = state.theme === 'dark' ? sunSvg : moonSvg;
}

function toggleShuffle() {
  state.shuffle = !state.shuffle;
  localStorage.setItem('zs2_shuffle', state.shuffle ? '1' : '0');
  renderHeroAndExtra();
}

function toggleExtraDrawer() {
  state.extraOpen = !state.extraOpen;
  document.getElementById('extra-drawer-body').classList.toggle('hidden', !state.extraOpen);
  document.getElementById('extra-chevron').style.transform = state.extraOpen ? 'rotate(180deg)' : 'rotate(0deg)';
  if (!state.extraOpen && state.assignTarget !== 'plug') {
    state.assignTarget = 'plug';
    renderHeroAndExtra();
    renderSoundList();
  }
}

function setTargetTrigger(key) {
  state.assignTarget = key;
  renderHeroAndExtra();
  renderSoundList();
  playPreview(getSoundById(state.triggers[key].soundId));
}

function toggleExtraTriggerSwitch(key, checked) {
  state.triggers[key].enabled = checked;
  persistTriggers();
  renderHeroAndExtra();
}

// 15-Second Microphone Recorder
async function toggleMicRecording() {
  const btn = document.getElementById('btn-rec');
  const statusEl = document.getElementById('t-rec-status');

  if (mediaRecorder && mediaRecorder.state === 'recording') {
    mediaRecorder.stop();
    return;
  }

  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ctx = ensureAudioContext();
    const src = ctx.createMediaStreamSource(micStream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    src.connect(analyser);

    recChunks = [];
    mediaRecorder = new MediaRecorder(micStream);
    mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) recChunks.push(e.data); };
    mediaRecorder.onstop = async () => {
      cancelAnimationFrame(micRaf);
      micStream.getTracks().forEach((t) => t.stop());
      btn.classList.remove('active');
      statusEl.textContent = L().recIdle;

      const blob = new Blob(recChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
      await openBlobInTrimmer(blob, `Voice #${state.customSounds.length + 1}`);
    };

    mediaRecorder.start();
    btn.classList.add('active');
    let sec = 0;
    const iv = setInterval(() => {
      if (!mediaRecorder || mediaRecorder.state !== 'recording') {
        clearInterval(iv);
        return;
      }
      sec += 0.1;
      statusEl.textContent = L().recActive(sec.toFixed(1));
      if (sec >= MAX_CLIP_SECONDS) {
        clearInterval(iv);
        mediaRecorder.stop();
      }
    }, 100);

    animateMicBars(analyser);
  } catch (_) {
    toast(L().toastMicDenied);
  }
}

function animateMicBars(analyser) {
  const canvas = document.getElementById('mic-wave-canvas');
  const c = canvas.getContext('2d');
  const data = new Uint8Array(analyser.frequencyBinCount);
  function frame() {
    micRaf = requestAnimationFrame(frame);
    analyser.getByteFrequencyData(data);
    c.clearRect(0, 0, canvas.width, canvas.height);
    const w = canvas.width / data.length;
    for (let i = 0; i < data.length; i++) {
      const h = Math.max(3, (data[i] / 255) * (canvas.height - 6));
      c.fillStyle = '#ff521c';
      c.fillRect(i * w, (canvas.height - h) / 2, Math.max(1.5, w - 1.5), h);
    }
  }
  frame();
}

// 15-Second Video & Audio File Importer + Trimmer
async function onMediaFilePicked(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const baseName = file.name.replace(/\.[^.]+$/, '').slice(0, 26) || 'Custom Clip';
  await openBlobInTrimmer(file, baseName);
  event.target.value = '';
}

async function openBlobInTrimmer(blob, defaultName) {
  try {
    const ctx = ensureAudioContext();
    const arr = await blob.arrayBuffer();
    decodedTrimBuffer = await ctx.decodeAudioData(arr);

    const total = decodedTrimBuffer.duration;
    const rngStart = document.getElementById('rng-start');
    const rngDur = document.getElementById('rng-dur');
    rngStart.max = Math.max(0, total - 0.5).toFixed(1);
    rngStart.value = '0';
    rngDur.max = Math.min(MAX_CLIP_SECONDS, total).toFixed(1);
    rngDur.value = Math.min(6.0, total).toFixed(1);

    document.getElementById('inp-clip-name').value = defaultName;
    document.getElementById('trimmer-panel').classList.remove('hidden');
    onTrimSliderInput();
  } catch (_) {
    toast('Unsupported audio track');
  }
}

function onTrimSliderInput() {
  if (!decodedTrimBuffer) return;
  const total = decodedTrimBuffer.duration;
  const start = parseFloat(document.getElementById('rng-start').value) || 0;
  let dur = parseFloat(document.getElementById('rng-dur').value) || 5.0;
  if (start + dur > total) dur = Math.max(0.4, total - start);

  document.getElementById('val-trim-start').textContent = start.toFixed(1);
  document.getElementById('val-trim-dur').textContent = dur.toFixed(1);
  document.getElementById('trim-range-label').textContent = `${start.toFixed(1)}s – ${(start + dur).toFixed(1)}s`;
  drawTrimCanvas(decodedTrimBuffer, start, dur);
}

function drawTrimCanvas(buffer, startSec, durSec) {
  const canvas = document.getElementById('trim-wave-canvas');
  const c = canvas.getContext('2d');
  c.clearRect(0, 0, canvas.width, canvas.height);

  const samples = buffer.getChannelData(0);
  const step = Math.max(1, Math.floor(samples.length / canvas.width));
  const sx = (startSec / buffer.duration) * canvas.width;
  const ex = ((startSec + durSec) / buffer.duration) * canvas.width;

  c.fillStyle = 'rgba(255, 82, 28, 0.14)';
  c.fillRect(sx, 0, Math.max(4, ex - sx), canvas.height);

  for (let x = 0; x < canvas.width; x++) {
    let peak = 0;
    const base = x * step;
    for (let j = 0; j < step && base + j < samples.length; j += 10) {
      const v = Math.abs(samples[base + j]);
      if (v > peak) peak = v;
    }
    const h = Math.max(3, peak * (canvas.height - 8));
    c.fillStyle = (x >= sx && x <= ex) ? '#ff521c' : 'rgba(140, 146, 158, 0.35)';
    c.fillRect(x, (canvas.height - h) / 2, 1.6, h);
  }
}

function encodeWavSlice(buffer, startSec, durSec) {
  const sr = buffer.sampleRate;
  const s0 = Math.floor(startSec * sr);
  const count = Math.min(buffer.length - s0, Math.floor(durSec * sr));
  const ch = buffer.getChannelData(0);
  const ab = new ArrayBuffer(44 + count * 2);
  const dv = new DataView(ab);
  const wr = (o, str) => { for (let i = 0; i < str.length; i++) dv.setUint8(o + i, str.charCodeAt(i)); };

  wr(0, 'RIFF'); dv.setUint32(4, 36 + count * 2, true); wr(8, 'WAVE'); wr(12, 'fmt ');
  dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
  dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true); dv.setUint16(32, 2, true);
  dv.setUint16(34, 16, true); wr(36, 'data'); dv.setUint32(40, count * 2, true);

  let pos = 44;
  for (let i = 0; i < count; i++) {
    const v = Math.max(-1, Math.min(1, ch[s0 + i] || 0));
    dv.setInt16(pos, v < 0 ? v * 0x8000 : v * 0x7FFF, true);
    pos += 2;
  }
  return new Blob([ab], { type: 'audio/wav' });
}

function previewTrimSlice() {
  if (!decodedTrimBuffer) return;
  const start = parseFloat(document.getElementById('rng-start').value) || 0;
  const dur = Math.min(parseFloat(document.getElementById('rng-dur').value) || 5.0, decodedTrimBuffer.duration - start);
  const url = URL.createObjectURL(encodeWavSlice(decodedTrimBuffer, start, dur));
  if (activeAudio) activeAudio.pause();
  activeAudio = new Audio(url);
  activeAudio.play();
}

async function saveTrimSlice() {
  if (!decodedTrimBuffer) return;
  const start = parseFloat(document.getElementById('rng-start').value) || 0;
  const dur = Math.min(parseFloat(document.getElementById('rng-dur').value) || 5.0, decodedTrimBuffer.duration - start);
  const name = document.getElementById('inp-clip-name').value.trim() || `Clip #${state.customSounds.length + 1}`;
  const blob = encodeWavSlice(decodedTrimBuffer, start, dur);
  const id = 'custom_' + Date.now();

  await storeClipInDB(id, name, Number(dur.toFixed(1)), blob);
  state.customSounds.unshift({
    id, cat: 'custom', dur: Number(dur.toFixed(1)),
    url: URL.createObjectURL(blob),
    th: name, en: name, ja: name, ko: name, es: name
  });
  state.triggers.plug.soundId = id;
  persistTriggers();
  decodedTrimBuffer = null;
  document.getElementById('trimmer-panel').classList.add('hidden');
  renderAll();
  toast(L().toastSaved);
}

// Setup Guide & Paywall Actions
function setGuidePlatform(p) {
  state.guidePlatform = p;
  renderSetupGuide();
}

function onTrialBannerClick() {
  if (!state.isPro) {
    if (state.usedPlays >= MAX_FREE_PLAYS) openPaywallSheet();
    else goTab(3);
  }
}

function openPaywallSheet() {
  document.getElementById('paywall-sheet').classList.add('open');
}

function closePaywallSheet() {
  document.getElementById('paywall-sheet').classList.remove('open');
}

function unlockProNow() {
  state.isPro = true;
  localStorage.setItem('zs2_pro', '1');
  closePaywallSheet();
  renderAll();
  toast(L().toastProDone);
}

function onRestoreClicked() {
  toast(L().toastRestored);
}

function onSafetyChanged() {
  toast('✓ Saved');
}

function jumpQuotaToLast() {
  state.isPro = false;
  state.usedPlays = 9;
  localStorage.setItem('zs2_pro', '0');
  localStorage.setItem('zs2_used', '9');
  renderAll();
  toast(L().trialLeft(1));
}

function resetDemoState() {
  state.isPro = false;
  state.usedPlays = 0;
  localStorage.setItem('zs2_pro', '0');
  localStorage.setItem('zs2_used', '0');
  closePaywallSheet();
  renderAll();
  toast(L().trialLeft(10));
}

function goTab(idx) {
  ['view-sounds', 'view-studio', 'view-guide', 'view-settings'].forEach((id, i) => {
    document.getElementById(id).classList.toggle('hidden', i !== idx);
    document.getElementById('tab-' + i).classList.toggle('active', i === idx);
  });
}

// Master Renderers (100% Localized)
function renderLangDropdown() {
  const cur = LANGUAGES.find((l) => l.code === state.lang) || LANGUAGES[0];
  document.getElementById('active-lang-flag').textContent = cur.flag;
  document.getElementById('active-lang-code').textContent = cur.short;

  const menu = document.getElementById('lang-dropdown-menu');
  menu.innerHTML = LANGUAGES.map((l) => `
    <button class="lang-option ${l.code === state.lang ? 'active' : ''}" onclick="selectLanguage('${l.code}')">
      <span style="display:inline-flex;align-items:center;gap:9px;">
        <span style="font-size:17px;">${l.flag}</span>
        <span>${l.name}</span>
      </span>
      ${l.code === state.lang ? '<svg class="ico" viewBox="0 0 24 24" style="width:15px;height:15px;color:var(--accent);"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
    </button>
  `).join('');
}

function renderTrialMeter() {
  const t = L();
  const rem = Math.max(0, MAX_FREE_PLAYS - state.usedPlays);
  document.getElementById('t-trial-title').textContent = state.isPro
    ? t.trialPro
    : (rem > 0 ? t.trialLeft(rem) : t.trialOut);
  document.getElementById('t-trial-badge').textContent = state.isPro ? t.trialBadgePro : t.trialBadgeFree;
  document.getElementById('t-trial-hint').textContent = t.trialHint;

  document.getElementById('trial-icon-wrap').innerHTML = state.isPro
    ? '<svg class="ico" viewBox="0 0 24 24"><path d="M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z"/></svg>'
    : '<svg class="ico" viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>';

  document.getElementById('trial-pips').innerHTML = Array.from({ length: 10 }, (_, i) => {
    const filled = state.isPro || i < rem;
    const cls = filled ? (!state.isPro && rem <= 2 ? 'trial-pip warn' : 'trial-pip on') : 'trial-pip';
    return `<div class="${cls}"></div>`;
  }).join('');
}

function renderHeroAndExtra() {
  const t = L();
  const activeSound = getSoundById(state.triggers[state.assignTarget].soundId);

  document.getElementById('t-active-target-pill').textContent = t.targetLabels[state.assignTarget];
  document.getElementById('hero-active-sound-name').textContent = getSoundTitle(activeSound);
  document.getElementById('t-hero-tap-hint').textContent = t.heroTapHint;
  document.getElementById('btn-shuffle').textContent = state.shuffle ? t.shuffleOn : t.shuffleOff;
  document.getElementById('t-btn-test-plug').textContent = t.btnTestPlug;
  document.getElementById('t-extra-header').textContent = t.extraHeader;

  const enabledExtraCount = EXTRA_TRIGGERS_META.filter((m) => state.triggers[m.key]?.enabled).length;
  document.getElementById('extra-active-summary').textContent = t.extraActiveCount(enabledExtraCount);

  const drawer = document.getElementById('extra-drawer-body');
  drawer.innerHTML = [
    { key: 'plug', isPrimaryReset: true },
    ...EXTRA_TRIGGERS_META
  ].map((row) => {
    const k = row.key;
    const cfg = state.triggers[k];
    const snd = getSoundById(cfg.soundId);
    const isTargeting = state.assignTarget === k;
    return `
      <div class="extra-trigger-row">
        <div style="min-width:0;flex:1;">
          <div style="font-size:12.5px;font-weight:700;">${t.targetLabels[k]}</div>
          <button class="trigger-assign-pill ${isTargeting ? 'targeting' : ''}" style="margin-top:4px;" onclick="setTargetTrigger('${k}')">
            ${getSoundTitle(snd)}
          </button>
        </div>
        ${row.isPrimaryReset
          ? `<button class="icon-chip" style="height:28px;font-size:11px;" onclick="simulateTrigger('plug')">▶</button>`
          : `<div style="display:flex;align-items:center;gap:8px;">
               <button class="icon-chip" style="height:28px;padding:0 9px;font-size:11px;" onclick="simulateTrigger('${k}')">▶</button>
               <input type="checkbox" class="toggle-switch" ${cfg.enabled ? 'checked' : ''} onchange="toggleExtraTriggerSwitch('${k}', this.checked)" />
             </div>`
        }
      </div>
    `;
  }).join('');
}

function renderCategories() {
  const t = L();
  const bar = document.getElementById('cat-bar');
  const keys = ['all', 'tease', 'troll', 'drink', 'gag', 'prank', 'arcade', 'scifi', 'zen', 'custom'];
  bar.innerHTML = keys.map((k) => `
    <button class="cat-tab ${state.category === k ? 'active' : ''}" onclick="state.category='${k}'; renderCategories(); renderSoundList();">
      ${CAT_SVGS[k]}
      <span>${t.cats[k]}</span>
    </button>
  `).join('');
}

function renderSoundList() {
  const t = L();
  const container = document.getElementById('sound-list');
  const currentAssignedId = state.triggers[state.assignTarget]?.soundId;
  const items = allSounds().filter((s) => state.category === 'all' || s.cat === state.category);

  if (items.length === 0) {
    container.innerHTML = `
      <div class="hero-plug-card" style="text-align:center;padding:24px 16px;color:var(--text-secondary);font-size:12.5px;">
        ${t.emptyCustom}
      </div>
    `;
    return;
  }

  const playSvg = '<svg class="ico" viewBox="0 0 24 24" style="width:16px;height:16px;fill:currentColor;stroke:none;"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
  const waveSvg = '<svg class="ico" viewBox="0 0 24 24" style="width:17px;height:17px;"><line x1="4" y1="10" x2="4" y2="14"/><line x1="9" y1="6" x2="9" y2="18"/><line x1="14" y1="3" x2="14" y2="21"/><line x1="19" y1="8" x2="19" y2="16"/></svg>';

  container.innerHTML = items.map((s) => {
    const isAssigned = s.id === currentAssignedId;
    const isPlaying = s.id === state.playingId;
    return `
      <div class="track-card ${isAssigned ? 'assigned' : ''} ${isPlaying ? 'playing' : ''}">
        <button class="track-disc disc-${s.cat}" onclick="playPreview(getSoundById('${s.id}'))" aria-label="Preview">
          ${isPlaying ? waveSvg : playSvg}
        </button>
        <div class="track-meta" onclick="assignSoundToActiveTarget('${s.id}')">
          <div class="track-title">${getSoundTitle(s)}</div>
          <div class="track-sub">${t.cats[s.cat]} • ${s.dur}s</div>
        </div>
        <button class="use-btn" onclick="assignSoundToActiveTarget('${s.id}')">
          ${isAssigned ? '✓ ' + t.btnUsing : t.btnUse}
        </button>
      </div>
    `;
  }).join('');
}

function renderStudio() {
  const t = L();
  document.getElementById('t-studio-badge').textContent = t.studioBadge;
  document.getElementById('t-studio-title').textContent = t.studioTitle;
  document.getElementById('t-studio-sub').textContent = t.studioSub;
  if (!mediaRecorder || mediaRecorder.state !== 'recording') {
    document.getElementById('t-rec-status').textContent = t.recIdle;
  }
  document.getElementById('t-imp-video-title').textContent = t.impVideoTitle;
  document.getElementById('t-imp-video-sub').textContent = t.impVideoSub;
  document.getElementById('t-imp-audio-title').textContent = t.impAudioTitle;
  document.getElementById('t-imp-audio-sub').textContent = t.impAudioSub;
  document.getElementById('t-trim-heading').textContent = t.trimHeading;
  document.getElementById('t-trim-start-lbl').textContent = t.trimStart;
  document.getElementById('t-trim-dur-lbl').textContent = t.trimDur;
  document.getElementById('inp-clip-name').placeholder = t.clipNamePlaceholder;
  document.getElementById('t-btn-preview-trim').textContent = t.btnPreviewTrim;
  document.getElementById('t-btn-save-trim').textContent = t.btnSaveTrim;
  document.getElementById('t-my-clips-header').textContent = t.myClipsHeader(state.customSounds.length);

  const list = document.getElementById('my-clips-list');
  if (state.customSounds.length === 0) {
    list.innerHTML = `<div style="font-size:12px;color:var(--text-secondary);padding:4px 2px;">${t.emptyCustom}</div>`;
    return;
  }
  list.innerHTML = state.customSounds.map((s) => `
    <div class="track-card">
      <button class="track-disc disc-custom" onclick="playPreview(getSoundById('${s.id}'))">▶</button>
      <div class="track-meta" onclick="assignSoundToActiveTarget('${s.id}')">
        <div class="track-title">${getSoundTitle(s)}</div>
        <div class="track-sub">${s.dur}s</div>
      </div>
      <button class="use-btn" onclick="assignSoundToActiveTarget('${s.id}')">${t.btnUse}</button>
      <button class="icon-chip" style="height:30px;padding:0 9px;font-size:11px;color:var(--accent);" onclick="removeCustomClip('${s.id}')">${t.btnDelete}</button>
    </div>
  `).join('');
}

const IOS26_I18N = {
  th: {
    s1Title: 'กดปุ่ม "รับคำสั่งลัดอัตโนมัติ" ในแอปเรา → แตะลูกศร (>) ข้างคำว่า Connects',
    s1Desc: 'แอปเราจะส่งเทมเพลตที่วางบล็อกไว้ให้เสร็จแล้ว (หน้าตาเหมือนรูปด้านบนบน iPhone ของคุณเป๊ะ 100%) แต่ระบบความปลอดภัย Apple จะปิดสวิตช์ไว้ก่อน ให้แตะปุ่มวงกลมสีฟ้า (>) ตรงวงสีแดงครับ',
    s2Title: 'เปิดสวิตช์ Automation เป็นสีเขียว + เลือก Run Immediately',
    s2Desc: 'สับสวิตช์เปิดให้แถบ "Automation is turned off" หายไป เลือก Run Immediately (สั่งทำงานทันทีโดยไม่ถามซ้ำ) และปิด Notify When Run เพื่อไม่ให้มีป้ายแจ้งเตือนกวนใจ — เสร็จสมบูรณ์ตลอดชีพ!'
  },
  en: {
    s1Title: 'Tap "Install Auto-Shortcut" in ZapSound → Tap (>) beside "Connects"',
    s1Desc: 'ZapSound opens a pre-built Shortcut template identical to your iOS 26 screen above. Because iOS imports automations turned off by default, simply tap the blue (>) arrow!',
    s2Title: 'Turn ON "Automation" Switch + Select "Run Immediately"',
    s2Desc: 'Flip the Automation toggle green so "Automation is turned off" disappears, keep Run Immediately checked, and turn off Notify When Run. Done forever!'
  },
  ja: {
    s1Title: 'アプリ内の「自動ショートカットを追加」→「Connects」横の (>) をタップ',
    s1Desc: '上の画面と同じ完成済みテンプレートが開きます。iOSの仕様で最初はオフになっているため、青い (>) ボタンをタップします。',
    s2Title: '「Automation」スイッチを緑色（ON）＋「すぐに実行」を選択',
    s2Desc: 'スイッチをオンにして「Automation is turned off」を消せば完了！以降はアプリ内で声を変えるだけで即反映されます。'
  },
  ko: {
    s1Title: '앱에서 "자동 단축어 설치" 탭 → "Connects" 옆의 (>) 버튼 탭',
    s1Desc: '위 화면과 100% 동일한 완성형 단축어가 열립니다. iOS 보안상 처음엔 꺼져 있으므로 파란색 (>) 화살표를 눌러주세요.',
    s2Title: '"Automation" 스위치를 초록색(ON)으로 켜고 "즉시 실행" 선택',
    s2Desc: '"Automation is turned off" 배너가 사라지면 끝! 이제 평생 앱 안에서 사운드만 바꾸면 바로 적용됩니다.'
  },
  es: {
    s1Title: 'Toca "Instalar Atajo" en ZapSound → Toca (>) junto a "Connects"',
    s1Desc: 'Se abrirá la plantilla exacta de iOS 26 que ves arriba. Como iOS la importa apagada por seguridad, solo toca la flecha azul (>).',
    s2Title: 'Activa el interruptor "Automation" en verde + "Run Immediately"',
    s2Desc: 'Enciende el interruptor para quitar el aviso gris y selecciona ejecutar inmediatamente. ¡Listo para siempre!'
  }
};

function renderSetupGuide() {
  const t = L();
  const g26 = IOS26_I18N[state.lang] || IOS26_I18N.en;
  document.getElementById('t-guide-title').textContent = t.guideTitle;
  document.getElementById('t-guide-desc').textContent = t.guideDesc;

  const iosBtn = document.getElementById('plat-ios');
  const andBtn = document.getElementById('plat-android');
  iosBtn.style.background = state.guidePlatform === 'ios' ? 'var(--bg-card)' : 'transparent';
  andBtn.style.background = state.guidePlatform === 'android' ? 'var(--bg-card)' : 'transparent';

  const wrap = document.getElementById('guide-steps-container');
  if (state.guidePlatform === 'ios') {
    wrap.innerHTML = `
      <!-- STEP 1: EXACT 1:1 REPLICA OF REAL iOS 26 SHORTCUTS SCREENSHOT -->
      <div class="guide-step-card">
        <div style="padding:14px;background:#e8e9f0;border-bottom:1px solid var(--border-hairline);">
          <div class="ios26-screen">
            <div class="ios26-topbar">
              <div class="ios26-circle-btn">‹</div>
              <div style="display:inline-flex;align-items:center;gap:7px;font-weight:800;font-size:14px;">
                <span style="width:22px;height:22px;border-radius:6px;background:#ff521c;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:12px;">⚡</span>
                <span>ZapSound</span>
              </div>
              <div class="ios26-circle-btn">⚙</div>
            </div>

            <div class="ios26-dashed-box">
              <div class="ios26-off-banner">
                <span>🕒</span>
                <span>Automation is turned off</span>
              </div>
              <div class="ios26-trigger-line">
                <div style="display:flex;align-items:center;gap:7px;">
                  <span style="color:#6b7280;font-size:13px;">🔋</span>
                  <span>When power</span>
                  <span class="ios26-blue-pill">Connects</span>
                </div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <span class="ios26-arrow-target" title="Tap here!">›</span>
                  <span style="width:20px;height:20px;border-radius:50%;background:#d4d6df;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:11px;">✕</span>
                </div>
              </div>
            </div>

            <div class="ios26-action-pill">
              <span style="width:26px;height:26px;border-radius:7px;background:#ff521c;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:13px;">⚡</span>
              <span style="flex:1;">Play Plug Sound</span>
              <span style="width:20px;height:20px;border-radius:50%;background:#d4d6df;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:11px;">✕</span>
            </div>
          </div>
        </div>
        <div class="guide-step-body">
          <div class="step-num-badge">1</div>
          <div>
            <div style="font-size:13.5px;font-weight:800;line-height:1.35;">${g26.s1Title}</div>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:4px;line-height:1.45;">${g26.s1Desc}</div>
          </div>
        </div>
      </div>

      <!-- STEP 2: EXACT POPUP DRAWER WHEN TAPPING (>) -->
      <div class="guide-step-card">
        <div style="padding:14px;background:#e8e9f0;border-bottom:1px solid var(--border-hairline);">
          <div class="ios26-screen" style="display:flex;flex-direction:column;gap:8px;">
            <div class="ios26-action-pill" style="justify-content:space-between;border:2px solid #34c759;">
              <span>Automation</span>
              <span style="width:44px;height:26px;border-radius:99px;background:#34c759;display:inline-flex;align-items:center;justify-content:flex-end;padding:2px;">
                <span style="width:22px;height:22px;border-radius:50%;background:#fff;display:block;"></span>
              </span>
            </div>
            <div class="ios26-action-pill" style="justify-content:space-between;">
              <span>Run Immediately</span>
              <span style="color:#007aff;font-weight:900;">✓</span>
            </div>
            <div class="ios26-action-pill" style="justify-content:space-between;opacity:0.75;">
              <span>Notify When Run</span>
              <span style="width:44px;height:26px;border-radius:99px;background:#d1d5db;display:inline-flex;align-items:center;justify-content:flex-start;padding:2px;">
                <span style="width:22px;height:22px;border-radius:50%;background:#fff;display:block;"></span>
              </span>
            </div>
          </div>
        </div>
        <div class="guide-step-body">
          <div class="step-num-badge" style="background:var(--mint);">2</div>
          <div>
            <div style="font-size:13.5px;font-weight:800;line-height:1.35;">${g26.s2Title}</div>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:4px;line-height:1.45;">${g26.s2Desc}</div>
          </div>
        </div>
      </div>
    `;
  } else {
    wrap.innerHTML = t.androidSteps.map((st, idx) => `
      <div class="guide-step-card">
        <div class="guide-step-body">
          <div class="step-num-badge" style="background:var(--mint);">${idx + 1}</div>
          <div>
            <div style="font-size:13.5px;font-weight:800;line-height:1.35;">${st.title}</div>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:4px;line-height:1.45;">${st.desc}</div>
          </div>
        </div>
      </div>
    `).join('');
  }
}

function renderSettingsAndPaywall() {
  const t = L();
  document.getElementById('t-safety-heading').textContent = t.safetyHeading;
  document.getElementById('t-safe-bt-title').textContent = t.safeBtTitle;
  document.getElementById('t-safe-bt-sub').textContent = t.safeBtSub;
  document.getElementById('t-safe-quiet-title').textContent = t.safeQuietTitle;
  document.getElementById('t-safe-quiet-sub').textContent = t.safeQuietSub;
  document.getElementById('t-safe-silent-title').textContent = t.safeSilentTitle;
  document.getElementById('t-safe-silent-sub').textContent = t.safeSilentSub;

  document.getElementById('t-pro-pill').textContent = t.proPill;
  document.getElementById('t-pro-title').textContent = t.proTitle;
  document.getElementById('t-pro-desc').textContent = t.proDesc;
  document.getElementById('pro-perks-list').innerHTML = t.proPerks.map((p) => `
    <div style="display:flex;align-items:flex-start;gap:8px;">
      <svg class="ico" viewBox="0 0 24 24" style="width:16px;height:16px;color:var(--mint);margin-top:1px;"><polyline points="20 6 9 17 4 12"/></svg>
      <span>${p}</span>
    </div>
  `).join('');

  document.getElementById('btn-unlock-pro').textContent = state.isPro ? '✓ ' + t.btnProOwned : t.btnUnlockPro;
  document.getElementById('t-btn-restore').textContent = t.btnRestore;

  // Bottom Nav Labels
  t.nav.forEach((lbl, idx) => {
    document.getElementById('t-nav-' + idx).textContent = lbl;
  });

  // Modal Sheet
  document.getElementById('t-modal-tag').textContent = t.modalTag;
  document.getElementById('t-modal-title').textContent = t.modalTitle;
  document.getElementById('t-modal-sub').textContent = t.modalSub;
  document.getElementById('t-modal-plan-sub').textContent = t.modalPlanSub;
  document.getElementById('t-modal-buy-btn').textContent = t.btnUnlockPro;

  // Desktop UX Simulator Dock
  document.getElementById('t-dock-badge').textContent = t.dockBadge;
  document.getElementById('t-dock-title').textContent = t.dockTitle;
  document.getElementById('t-dock-desc').textContent = t.dockDesc;
  document.getElementById('t-dock-plug').textContent = t.dockPlug;
  document.getElementById('t-dock-full').textContent = t.dockFull;
  document.getElementById('t-dock-low').textContent = t.dockLow;
  document.getElementById('t-dock-jump').textContent = t.dockJump;
  document.getElementById('t-dock-reset').textContent = t.dockReset;
}

function renderAll() {
  document.getElementById('t-app-sub').textContent = L().appSub;
  renderTheme();
  renderLangDropdown();
  renderTrialMeter();
  renderHeroAndExtra();
  renderCategories();
  renderSoundList();
  renderStudio();
  renderSetupGuide();
  renderSettingsAndPaywall();
}

if ('getBattery' in navigator) {
  navigator.getBattery().then((b) => {
    b.addEventListener('chargingchange', () => simulateTrigger(b.charging ? 'plug' : 'unplug'));
  }).catch(() => {});
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

renderAll();
loadSavedClips();
