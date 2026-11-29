/*
 * Khoá học Tiếng Nhật sơ cấp, giao diện tiếng Việt.
 *
 * Trình tự ngữ pháp bám theo giáo trình Minna no Nihongo (Sơ cấp I – II, 50 bài): mỗi "Bài"
 * là một chặng gồm 2 bài học. Hội thoại, câu ví dụ và nhân vật là nội dung tự biên soạn.
 *
 * Câu tiếng Nhật được viết cách theo cụm từ (文節) như sách sơ cấp: 私は 学生です。
 * Cấu trúc một mục: { ja, kana, romaji, vi } – ja là chữ viết (có kanji), kana là cách đọc.
 * Mỗi bài có thêm quiz (câu hỏi cho bài kiểm tra ngữ pháp, xem js/core/exercises.js):
 *   mcq:   { q: 'câu có ___', options, answer, vi } hoặc { pick: true, options, answer, vi }
 *   write: { type: 'form', prompt, before, after, answer, reading?, hint, vi }
 *          { type: 'correct', wrong, answer, kana, vi }
 */
LEA.registerLanguage({
  code: 'ja',
  name: 'Tiếng Nhật',
  nativeName: '日本語',
  flag: '🇯🇵',
  speechLang: 'ja-JP',
  script: 'ja',
  level: 'N5 → N4',
  tagline: 'Theo trình tự ngữ pháp Minna no Nihongo · Sơ cấp',
  description:
    'Lộ trình 50 bài theo trình tự ngữ pháp của giáo trình Minna no Nihongo (N5 → N4). Bắt đầu với bảng chữ kana, mỗi bài luyện đủ 4 kỹ năng Nghe – Nói – Đọc – Viết. Hiện đã có Bài 1 – 15.',
  inputHint: 'Gõ kana, romaji (vd: watashi wa) hoặc kanji…',
  sampleSentence: 'こんにちは。いっしょに 日本語を 勉強しましょう。',

  tips: {
    speaking: [
      'Tiếng Nhật đọc <b>đều từng nhịp</b> (mora), không nhấn mạnh như tiếng Anh: ちょっと = cho-t-to, giữ đủ 3 nhịp.',
      'Chú ý <b>âm dài</b> (おばさん "cô" ≠ おばあさん "bà") và <b>âm ngắt っ</b> (きて ≠ きって) – đổi độ dài là đổi nghĩa.',
      '<b>です・ます</b> cuối câu thường đọc lướt chữ u: "des", "mas".',
      'Bấm 🎤 để máy chấm thử. Nói chậm và rõ từng âm.',
    ],
    writing: [
      'Trật tự câu: <b>Chủ đề は … Động từ</b> – động từ luôn đứng <b>cuối câu</b>.',
      'Trợ từ đứng <b>sau</b> danh từ: 私<b>は</b>, 京都<b>へ</b>, 電車<b>で</b>.',
      'Kết thúc câu bằng dấu <b>。</b>; câu hỏi chỉ cần thêm <b>か</b> ở cuối.',
      'Có thể gõ bằng <b>romaji</b> (watashi wa gakusei desu) hoặc <b>kana</b>; máy chấp nhận cả hai, nhưng không bỏ qua lỗi chính tả.',
    ],
  },

  // Bảng chữ kana (romaji; '' = ô trống). Chữ kana được sinh từ romaji.
  kana: {
    groups: [
      { title: 'Âm cơ bản (gojūon)', rows: [
        ['a', 'i', 'u', 'e', 'o'], ['ka', 'ki', 'ku', 'ke', 'ko'], ['sa', 'shi', 'su', 'se', 'so'], ['ta', 'chi', 'tsu', 'te', 'to'],
        ['na', 'ni', 'nu', 'ne', 'no'], ['ha', 'hi', 'fu', 'he', 'ho'], ['ma', 'mi', 'mu', 'me', 'mo'], ['ya', '', 'yu', '', 'yo'],
        ['ra', 'ri', 'ru', 're', 'ro'], ['wa', '', '', '', 'wo'], ['n', '', '', '', ''],
      ] },
      { title: 'Âm đục và bán đục (dakuon, handakuon)', rows: [
        ['ga', 'gi', 'gu', 'ge', 'go'], ['za', 'ji', 'zu', 'ze', 'zo'], ['da', '', '', 'de', 'do'], ['ba', 'bi', 'bu', 'be', 'bo'], ['pa', 'pi', 'pu', 'pe', 'po'],
      ] },
      { title: 'Âm ghép (yōon)', rows: [
        ['kya', 'kyu', 'kyo'], ['sha', 'shu', 'sho'], ['cha', 'chu', 'cho'], ['nya', 'nyu', 'nyo'], ['hya', 'hyu', 'hyo'], ['mya', 'myu', 'myo'],
        ['rya', 'ryu', 'ryo'], ['gya', 'gyu', 'gyo'], ['ja', 'ju', 'jo'], ['bya', 'byu', 'byo'], ['pya', 'pyu', 'pyo'],
      ] },
    ],
    tips: {
      hira: [
        'Học theo hàng: あ – か – さ … mỗi ngày 1–2 hàng, vừa đọc to vừa viết ra giấy.',
        'Âm đục thêm dấu <b>゛</b> (か → が), âm bán đục thêm dấu <b>゜</b> (は → ぱ).',
        'Âm ghép = chữ hàng い + ゃ/ゅ/ょ viết nhỏ: き + ゃ = <b>きゃ</b> (kya).',
        'Chữ <b>っ</b> viết nhỏ là âm ngắt (gấp đôi phụ âm sau): きって = kitte.',
      ],
      kata: [
        'Katakana dùng cho <b>từ mượn</b> và tên nước ngoài: コーヒー, ベトナム, ラン.',
        'Dấu <b>ー</b> kéo dài nguyên âm phía trước: コーヒー = kōhī.',
        'Cặp dễ nhầm: <b>シ</b> (shi) – <b>ツ</b> (tsu), <b>ソ</b> (so) – <b>ン</b> (n).',
        'Mỗi chữ katakana đọc giống hệt chữ hiragana tương ứng: か = カ (ka).',
      ],
    },
  },

  syllabus: [
    {
      id: 'N5', name: 'Cấp 1 · Sơ cấp I', cefr: 'Bài 1 – 25 · N5', status: 'available', icon: '🌸',
      outcome: 'Giới thiệu bản thân, hỏi đường, mua sắm, nói về giờ giấc, đi lại, sở thích; dùng thể ます, て, ない, từ điển, た và thể thông thường.',
      units: [
        { unit: 'b1', grammar: 'N1 は N2 です; じゃ ありません; câu hỏi か; も; N1 の N2; さん' },
        { unit: 'b2', grammar: 'これ / それ / あれ; この / その / あの N; そうです; N1 ですか、N2 ですか; だれの' },
        { unit: 'b3', grammar: 'ここ / そこ / あそこ / こちら; N は (nơi chốn) です; どこ / どちら; いくら; どこの N' },
        { unit: 'b4', grammar: 'Giờ: 〜時〜分; 〜から〜まで; động từ ます / ません / ました / ませんでした; (thời gian) に' },
        { unit: 'b5', grammar: '行きます / 来ます / 帰ります; (nơi) へ; (phương tiện) で; (người) と; いつ; どこも + phủ định' },
        { unit: 'b6', grammar: 'N を V (tân ngữ); (nơi) で V; 何を しますか; V ませんか; V ましょう' },
        { unit: 'b7', grammar: 'N で (công cụ, ngôn ngữ); もう V ました / まだです; あげます / もらいます; 貸します / 借ります' },
        { unit: 'b8', grammar: 'Tính từ đuôi い / đuôi な; くないです / じゃ ありません; とても / あまり; どんな N; どうですか' },
        { unit: 'b9', grammar: 'N が 好きです / 上手です / わかります; N が あります; どうして; 〜から (vì)' },
        { unit: 'b10', grammar: 'あります / います; (nơi) に N が あります; N は (nơi) に あります; 上 / 下 / 中 / 隣…; や … など' },
        { unit: 'b11', grammar: 'Đếm つ / 枚 / 台 / 人; (số lượng) ください; (khoảng thời gian) に 〜回; どのくらい; かかります' },
        { unit: 'b12', grammar: 'Quá khứ của danh từ và tính từ (でした / かったです); N1 は N2 より; どちらが; 〜の ほうが; いちばん' },
        { unit: 'b13', grammar: 'N が ほしいです; V たいです; 何も / 何か; (nơi) へ V に 行きます (mục đích)' },
        { unit: 'b14', grammar: 'Thể て; V て ください; V て います (đang làm); V ましょうか' },
        { unit: 'b15', grammar: 'V ても いいですか; V ては いけません; V て います (trạng thái, nghề nghiệp); 知りません' },
        { title: 'Bài 16 · Nối hành động', grammar: 'Nối câu bằng thể て; Adj くて / で; V て から' },
        { title: 'Bài 17 · Không được, phải', grammar: 'Thể ない; V ないで ください; V なければ なりません; V なくても いいです' },
        { title: 'Bài 18 · Khả năng', grammar: 'Thể từ điển; V ことが できます; 趣味は V ことです; V る 前に' },
        { title: 'Bài 19 · Trải nghiệm', grammar: 'Thể た; V た ことが あります; V たり V たり します; 〜く / に なります' },
        { title: 'Bài 20 · Nói chuyện thân mật', grammar: 'Thể thông thường (普通形) và cách nói với bạn bè' },
        { title: 'Bài 21 · Ý kiến', grammar: '〜と 思います; 〜と 言いました; 〜でしょう?' },
        { title: 'Bài 22 · Bổ nghĩa danh từ', grammar: 'Mệnh đề bổ nghĩa cho danh từ' },
        { title: 'Bài 23 · Khi…', grammar: '〜とき; V る と (hệ quả tất yếu)' },
        { title: 'Bài 24 · Cho và nhận', grammar: 'くれます; V て あげます / もらいます / くれます' },
        { title: 'Bài 25 · Nếu…', grammar: 'V たら; V ても (dù…)' },
      ],
    },
    {
      id: 'N4', name: 'Cấp 2 · Sơ cấp II', cefr: 'Bài 26 – 50 · N4', status: 'planned', icon: '🗻',
      outcome: 'Giải thích, xin lời khuyên, bày tỏ ý định và dự đoán; câu bị động, sai khiến; kính ngữ cơ bản.',
      units: [
        { title: 'Bài 26 · Giải thích', grammar: '〜んです; V て いただけませんか' },
        { title: 'Bài 27 · Có thể', grammar: 'Thể khả năng; 見えます / 聞こえます; しか' },
        { title: 'Bài 28 · Vừa… vừa…', grammar: 'V ながら; V て います (thói quen); 〜し、〜し' },
        { title: 'Bài 29 · Trạng thái', grammar: 'V て います (kết quả); V て しまいます' },
        { title: 'Bài 30 · Chuẩn bị', grammar: 'V て あります; V て おきます' },
        { title: 'Bài 31 · Dự định', grammar: 'Thể ý chí; V ようと 思って います; つもりです' },
        { title: 'Bài 32 · Lời khuyên', grammar: 'V た ほうが いいです; でしょう; かもしれません' },
        { title: 'Bài 33 · Biển báo', grammar: 'Thể mệnh lệnh, cấm đoán; 〜と 読みます; 〜という 意味です' },
        { title: 'Bài 34 · Làm theo', grammar: 'V た / N の とおりに; V た あとで; V て / V ないで (cách thức)' },
        { title: 'Bài 35 · Điều kiện', grammar: 'Thể điều kiện ば; 〜なら' },
        { title: 'Bài 36 · Để…', grammar: 'V ように; V ように なります; V ように します' },
        { title: 'Bài 37 · Bị động', grammar: 'Câu bị động (受身)' },
        { title: 'Bài 38 · Danh từ hoá', grammar: 'V の は / の が / の を' },
        { title: 'Bài 39 · Nguyên nhân', grammar: 'V て / Adj くて (nguyên nhân); 〜ので' },
        { title: 'Bài 40 · Liệu…', grammar: 'Từ để hỏi + か; 〜かどうか; V て みます' },
        { title: 'Bài 41 · Cho nhận lịch sự', grammar: 'いただきます / くださいます / やります' },
        { title: 'Bài 42 · Mục đích', grammar: 'V ために; 〜のに (dùng để)' },
        { title: 'Bài 43 · Có vẻ', grammar: 'V そうです (trông có vẻ); V て きます' },
        { title: 'Bài 44 · Quá…', grammar: 'V すぎます; V やすい / にくい; 〜に します' },
        { title: 'Bài 45 · Trường hợp', grammar: '〜場合は; 〜のに (trái với mong đợi)' },
        { title: 'Bài 46 · Vừa mới', grammar: 'V る / V て いる / V た ところです; V た ばかりです' },
        { title: 'Bài 47 · Nghe nói', grammar: '〜そうです (truyền đạt); 〜ようです' },
        { title: 'Bài 48 · Sai khiến', grammar: 'Thể sai khiến (使役)' },
        { title: 'Bài 49 · Tôn kính ngữ', grammar: 'Tôn kính ngữ (尊敬語)' },
        { title: 'Bài 50 · Khiêm nhường ngữ', grammar: 'Khiêm nhường ngữ (謙譲語)' },
      ],
    },
  ],

  units: [
    // ───────────────────────── BÀI 1 ─────────────────────────
    {
      id: 'b1', title: 'Rất hân hạnh', titleEn: 'はじめまして', icon: '🙇',
      goal: 'Tự giới thiệu tên, nghề nghiệp, quốc tịch; hỏi ai đó là ai.',
      lessons: [
        {
          id: 'b1l1', title: 'Tôi là…', titleEn: 'わたしは 〜です', icon: '🙋',
          goal: 'Giới thiệu bản thân với N1 は N2 です.',
          vocab: [
            { ja: '私', kana: 'わたし', romaji: 'watashi', vi: 'tôi', emoji: '🙋' },
            { ja: 'あなた', romaji: 'anata', vi: 'bạn, anh, chị (ngôi thứ hai)', emoji: '🫵' },
            { ja: 'あの人', kana: 'あのひと', romaji: 'ano hito', vi: 'người kia', emoji: '🧍' },
            { ja: '学生', kana: 'がくせい', romaji: 'gakusei', vi: 'học sinh, sinh viên', emoji: '🧑‍🎓' },
            { ja: '先生', kana: 'せんせい', romaji: 'sensei', vi: 'thầy, cô giáo', emoji: '👩‍🏫' },
            { ja: '会社員', kana: 'かいしゃいん', romaji: 'kaishain', vi: 'nhân viên công ty', emoji: '🧑‍💼' },
            { ja: '医者', kana: 'いしゃ', romaji: 'isha', vi: 'bác sĩ', emoji: '🩺' },
            { ja: 'エンジニア', romaji: 'enjinia', vi: 'kỹ sư', emoji: '👷' },
            { ja: 'ベトナム人', kana: 'ベトナムじん', romaji: 'Betonamujin', vi: 'người Việt Nam', emoji: '🇻🇳' },
            { ja: '日本人', kana: 'にほんじん', romaji: 'Nihonjin', vi: 'người Nhật', emoji: '🇯🇵' },
            { ja: 'はじめまして', romaji: 'hajimemashite', vi: 'rất hân hạnh (lần đầu gặp)', emoji: '🙇' },
            { ja: 'どうぞ よろしく', romaji: 'dōzo yoroshiku', vi: 'rất mong được giúp đỡ', emoji: '🤝' },
          ],
          grammar: {
            title: 'N1 は N2 です',
            points: [
              '<b>N1 は N2 です</b> = N1 là N2. Trợ từ <b>は</b> đánh dấu chủ đề và đọc là <b>wa</b> (không đọc "ha").',
              '<b>です</b> đứng cuối câu, làm câu lịch sự; thường đọc lướt là "des".',
              '<b>〜さん</b> gắn sau tên người khác để tỏ lịch sự (anh, chị, ông, bà). Không dùng さん cho chính mình.',
              'Tự giới thiệu lần đầu: <b>はじめまして。〇〇です。どうぞ よろしく。</b>',
            ],
            examples: [
              { ja: '私は エンジニアです。', kana: 'わたしは エンジニアです。', romaji: 'watashi wa enjinia desu.', vi: 'Tôi là kỹ sư.' },
              { ja: 'はじめまして。どうぞ よろしく。', romaji: 'hajimemashite. dōzo yoroshiku.', vi: 'Rất hân hạnh. Rất mong được giúp đỡ.' },
            ],
          },
          sentences: [
            { ja: '私は 学生です。', kana: 'わたしは がくせいです。', romaji: 'watashi wa gakusei desu.', vi: 'Tôi là sinh viên.' },
            { ja: 'はじめまして。ランです。', romaji: 'hajimemashite. Ran desu.', vi: 'Rất hân hạnh. Tôi là Lan.' },
            { ja: '田中さんは 先生です。', kana: 'たなかさんは せんせいです。', romaji: 'Tanaka-san wa sensei desu.', vi: 'Anh Tanaka là giáo viên.' },
            { ja: 'あの人は 医者です。', kana: 'あのひとは いしゃです。', romaji: 'ano hito wa isha desu.', vi: 'Người kia là bác sĩ.' },
            { ja: '私は ベトナム人です。', kana: 'わたしは ベトナムじんです。', romaji: 'watashi wa Betonamujin desu.', vi: 'Tôi là người Việt Nam.' },
            { ja: '鈴木さんは 会社員です。', kana: 'すずきさんは かいしゃいんです。', romaji: 'Suzuki-san wa kaishain desu.', vi: 'Chị Suzuki là nhân viên công ty.' },
          ],
          reading: {
            title: 'Ngày đầu ở lớp tiếng Nhật',
            text: '田中：はじめまして。田中です。\nラン：はじめまして。ランです。ベトナム人です。\n田中：私は 先生です。どうぞ よろしく。\nラン：私は 学生です。どうぞ よろしく。',
            kana: 'たなか：はじめまして。たなかです。\nラン：はじめまして。ランです。ベトナムじんです。\nたなか：わたしは せんせいです。どうぞ よろしく。\nラン：わたしは がくせいです。どうぞ よろしく。',
            vi: 'Tanaka: Rất hân hạnh. Tôi là Tanaka.\nLan: Rất hân hạnh. Tôi là Lan. Tôi là người Việt Nam.\nTanaka: Tôi là giáo viên. Rất mong được giúp đỡ.\nLan: Tôi là sinh viên. Rất mong được giúp đỡ.',
            questions: [
              { q: 'Tanaka làm nghề gì?', options: ['Giáo viên', 'Bác sĩ', 'Sinh viên', 'Kỹ sư'], answer: 0 },
              { q: 'Lan là người nước nào?', options: ['Việt Nam', 'Nhật Bản', 'Hàn Quốc', 'Trung Quốc'], answer: 0 },
              { q: '"はじめまして" dùng khi nào?', options: ['Khi gặp ai đó lần đầu', 'Khi chia tay', 'Khi cảm ơn', 'Khi xin lỗi'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '私___ 学生です。', options: ['は', 'を', 'に'], answer: 0, vi: 'Tôi là sinh viên.' },
              { q: '田中___は 先生です。', options: ['さん', 'です', 'の'], answer: 0, vi: 'Anh Tanaka là giáo viên.' },
              { pick: true, options: ['私は 医者です。', '私を 医者です。', '私は 医者を です。'], answer: 0, vi: 'Tôi là bác sĩ.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền trợ từ thích hợp', before: '私', after: ' ベトナム人です。', answer: 'は', hint: '(trợ từ chủ đề)', vi: 'Tôi là người Việt Nam.' },
              { type: 'correct', wrong: '私を 学生です。', answer: '私は 学生です。', kana: 'わたしは がくせいです。', vi: 'Tôi là sinh viên.' },
            ],
          },
        },
        {
          id: 'b1l2', title: 'Bạn có phải là…?', titleEn: '〜ですか', icon: '❓',
          goal: 'Hỏi và trả lời có / không; nói "cũng", "của", hỏi tuổi.',
          vocab: [
            { ja: 'はい', romaji: 'hai', vi: 'vâng, đúng', emoji: '⭕' },
            { ja: 'いいえ', romaji: 'iie', vi: 'không, không phải', emoji: '❌' },
            { ja: 'だれ', romaji: 'dare', vi: 'ai', emoji: '🤔' },
            { ja: '何歳', kana: 'なんさい', romaji: 'nansai', vi: 'mấy tuổi', emoji: '🎂' },
            { ja: 'おいくつ', romaji: 'oikutsu', vi: 'bao nhiêu tuổi (lịch sự)', emoji: '🎈' },
            { ja: '大学', kana: 'だいがく', romaji: 'daigaku', vi: 'trường đại học', emoji: '🏫' },
            { ja: '会社', kana: 'かいしゃ', romaji: 'kaisha', vi: 'công ty', emoji: '🏢' },
            { ja: '銀行員', kana: 'ぎんこういん', romaji: 'ginkōin', vi: 'nhân viên ngân hàng', emoji: '🏦' },
            { ja: '研究者', kana: 'けんきゅうしゃ', romaji: 'kenkyūsha', vi: 'nhà nghiên cứu', emoji: '🔬' },
            { ja: '韓国', kana: 'かんこく', romaji: 'Kankoku', vi: 'Hàn Quốc', emoji: '🇰🇷' },
            { ja: '中国', kana: 'ちゅうごく', romaji: 'Chūgoku', vi: 'Trung Quốc', emoji: '🇨🇳' },
            { ja: '友達', kana: 'ともだち', romaji: 'tomodachi', vi: 'bạn bè', emoji: '🧑‍🤝‍🧑' },
          ],
          grammar: {
            title: 'じゃ ありません / 〜か / も / の',
            points: [
              'Phủ định: <b>N1 は N2 じゃ ありません</b> (trang trọng hơn: では ありません).',
              'Câu hỏi: thêm <b>か</b> vào cuối câu và lên giọng. Trả lời <b>はい</b> (vâng) hoặc <b>いいえ</b> (không).',
              '<b>も</b> = cũng, dùng thay cho は: 田中さん<b>も</b> 会社員です.',
              '<b>N1 の N2</b>: N2 thuộc về N1 – ハノイ大学<b>の</b> 学生 (sinh viên của Đại học Hà Nội).',
              'Hỏi tuổi: <b>何歳ですか</b>; lịch sự hơn: <b>おいくつですか</b>.',
            ],
            examples: [
              { ja: 'あの人は だれですか。', kana: 'あのひとは だれですか。', romaji: 'ano hito wa dare desu ka.', vi: 'Người kia là ai?' },
              { ja: 'いいえ、医者じゃ ありません。', kana: 'いいえ、いしゃじゃ ありません。', romaji: 'iie, isha ja arimasen.', vi: 'Không, tôi không phải bác sĩ.' },
            ],
          },
          sentences: [
            { ja: 'ランさんは 学生ですか。', kana: 'ランさんは がくせいですか。', romaji: 'Ran-san wa gakusei desu ka.', vi: 'Lan có phải là sinh viên không?' },
            { ja: 'はい、学生です。', kana: 'はい、がくせいです。', romaji: 'hai, gakusei desu.', vi: 'Vâng, tôi là sinh viên.' },
            { ja: 'いいえ、先生じゃ ありません。', kana: 'いいえ、せんせいじゃ ありません。', romaji: 'iie, sensei ja arimasen.', vi: 'Không, tôi không phải là giáo viên.' },
            { ja: '田中さんも 会社員です。', kana: 'たなかさんも かいしゃいんです。', romaji: 'Tanaka-san mo kaishain desu.', vi: 'Anh Tanaka cũng là nhân viên công ty.' },
            { ja: '鈴木さんは 何歳ですか。', kana: 'すずきさんは なんさいですか。', romaji: 'Suzuki-san wa nansai desu ka.', vi: 'Chị Suzuki bao nhiêu tuổi?' },
            { ja: '私は ハノイ大学の 学生です。', kana: 'わたしは ハノイだいがくの がくせいです。', romaji: 'watashi wa Hanoi daigaku no gakusei desu.', vi: 'Tôi là sinh viên Đại học Hà Nội.' },
          ],
          reading: {
            title: 'Người kia là ai?',
            text: '鈴木：ランさん、あの人は だれですか。\nラン：高橋さんです。私の 友達です。\n鈴木：高橋さんも 学生ですか。\nラン：いいえ、学生じゃ ありません。銀行員です。',
            kana: 'すずき：ランさん、あのひとは だれですか。\nラン：たかはしさんです。わたしの ともだちです。\nすずき：たかはしさんも がくせいですか。\nラン：いいえ、がくせいじゃ ありません。ぎんこういんです。',
            vi: 'Suzuki: Lan ơi, người kia là ai vậy?\nLan: Là anh Takahashi. Bạn của tôi.\nSuzuki: Anh Takahashi cũng là sinh viên à?\nLan: Không, không phải sinh viên. Anh ấy là nhân viên ngân hàng.',
            questions: [
              { q: 'Takahashi là ai đối với Lan?', options: ['Bạn của Lan', 'Giáo viên của Lan', 'Anh trai của Lan', 'Bác sĩ của Lan'], answer: 0 },
              { q: 'Takahashi làm nghề gì?', options: ['Nhân viên ngân hàng', 'Sinh viên', 'Bác sĩ', 'Giáo viên'], answer: 0 },
              { q: '"も" trong "高橋さんも" nghĩa là gì?', options: ['cũng', 'không', 'và', 'của'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '田中さんは 学生です___。', options: ['か', 'も', 'の'], answer: 0, vi: 'Anh Tanaka có phải là sinh viên không?' },
              { q: 'ランさんは 学生です。鈴木さん___ 学生です。', options: ['も', 'か', 'を'], answer: 0, vi: 'Lan là sinh viên. Suzuki cũng là sinh viên.' },
              { pick: true, options: ['いいえ、先生じゃ ありません。', 'いいえ、先生です ありません。', 'いいえ、先生じゃ です。'], answer: 0, vi: 'Không, tôi không phải là giáo viên.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền trợ từ thích hợp', before: 'ハノイ大学', after: ' 学生です。', answer: 'の', hint: '(trợ từ: "của")', vi: 'Tôi là sinh viên Đại học Hà Nội.' },
              { type: 'correct', wrong: 'あの人は 何ですか。', answer: 'あの人は だれですか。', kana: 'あのひとは だれですか。', vi: 'Người kia là ai?' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 2 ─────────────────────────
    {
      id: 'b2', title: 'Đây là gì?', titleEn: 'これは 何ですか', icon: '📘',
      goal: 'Hỏi tên đồ vật, nói đồ vật là của ai, về cái gì.',
      lessons: [
        {
          id: 'b2l1', title: 'Cái này, cái đó, cái kia', titleEn: 'これ・それ・あれ', icon: '👉',
          goal: 'Dùng これ / それ / あれ để hỏi và nói về đồ vật.',
          vocab: [
            { ja: 'これ', romaji: 'kore', vi: 'cái này', emoji: '👇' },
            { ja: 'それ', romaji: 'sore', vi: 'cái đó', emoji: '👉' },
            { ja: 'あれ', romaji: 'are', vi: 'cái kia', emoji: '👆' },
            { ja: '何', kana: 'なん', romaji: 'nan', vi: 'cái gì', emoji: '❓' },
            { ja: '本', kana: 'ほん', romaji: 'hon', vi: 'quyển sách', emoji: '📕' },
            { ja: '辞書', kana: 'じしょ', romaji: 'jisho', vi: 'từ điển', emoji: '📖' },
            { ja: '雑誌', kana: 'ざっし', romaji: 'zasshi', vi: 'tạp chí', emoji: '📰' },
            { ja: '新聞', kana: 'しんぶん', romaji: 'shinbun', vi: 'tờ báo', emoji: '🗞️' },
            { ja: '鉛筆', kana: 'えんぴつ', romaji: 'enpitsu', vi: 'bút chì', emoji: '✏️' },
            { ja: 'かばん', romaji: 'kaban', vi: 'cặp, túi xách', emoji: '👜' },
            { ja: '時計', kana: 'とけい', romaji: 'tokei', vi: 'đồng hồ', emoji: '⌚' },
            { ja: '傘', kana: 'かさ', romaji: 'kasa', vi: 'cái ô, cái dù', emoji: '☂️' },
          ],
          grammar: {
            title: 'これ / それ / あれ は N です',
            points: [
              '<b>これ</b>: vật gần người nói; <b>それ</b>: vật gần người nghe; <b>あれ</b>: vật xa cả hai.',
              'Hỏi đồ vật: <b>これは 何ですか</b> (Đây là cái gì?). 何 ở đây đọc là <b>なん</b>.',
              'Xác nhận: <b>はい、そうです</b> (Vâng, đúng vậy) / <b>いいえ、そうじゃ ありません</b> (Không, không phải).',
              'Hỏi lựa chọn: <b>N1 ですか、N2 ですか</b> (là N1 hay N2?) – trả lời bằng chính danh từ, không dùng はい/いいえ.',
            ],
            examples: [
              { ja: 'これは 鉛筆です。', kana: 'これは えんぴつです。', romaji: 'kore wa enpitsu desu.', vi: 'Đây là bút chì.' },
              { ja: 'それは かばんですか。', romaji: 'sore wa kaban desu ka.', vi: 'Đó có phải là cái cặp không?' },
            ],
          },
          sentences: [
            { ja: 'これは 本です。', kana: 'これは ほんです。', romaji: 'kore wa hon desu.', vi: 'Đây là quyển sách.' },
            { ja: 'それは 辞書ですか。', kana: 'それは じしょですか。', romaji: 'sore wa jisho desu ka.', vi: 'Đó có phải là từ điển không?' },
            { ja: 'あれは 何ですか。', kana: 'あれは なんですか。', romaji: 'are wa nan desu ka.', vi: 'Kia là cái gì?' },
            { ja: 'これは 時計じゃ ありません。', kana: 'これは とけいじゃ ありません。', romaji: 'kore wa tokei ja arimasen.', vi: 'Đây không phải là đồng hồ.' },
            { ja: 'それは 新聞ですか、雑誌ですか。', kana: 'それは しんぶんですか、ざっしですか。', romaji: 'sore wa shinbun desu ka, zasshi desu ka.', vi: 'Đó là báo hay tạp chí?' },
            { ja: 'あれは 傘です。', kana: 'あれは かさです。', romaji: 'are wa kasa desu.', vi: 'Kia là cái ô.' },
          ],
          reading: {
            title: 'Trong lớp học',
            text: 'ラン：田中先生、これは 何ですか。\n田中：それは 辞書です。\nラン：日本語の 辞書ですか。\n田中：はい、そうです。\nラン：あれも 辞書ですか。\n田中：いいえ、あれは 雑誌です。',
            kana: 'ラン：たなかせんせい、これは なんですか。\nたなか：それは じしょです。\nラン：にほんごの じしょですか。\nたなか：はい、そうです。\nラン：あれも じしょですか。\nたなか：いいえ、あれは ざっしです。',
            vi: 'Lan: Thầy Tanaka ơi, cái này là gì ạ?\nTanaka: Đó là từ điển.\nLan: Từ điển tiếng Nhật ạ?\nTanaka: Ừ, đúng vậy.\nLan: Cái kia cũng là từ điển ạ?\nTanaka: Không, cái kia là tạp chí.',
            questions: [
              { q: 'Thứ Lan cầm trên tay là gì?', options: ['Từ điển', 'Tạp chí', 'Sách', 'Báo'], answer: 0 },
              { q: 'Thứ ở đằng xa là gì?', options: ['Tạp chí', 'Từ điển', 'Đồng hồ', 'Cái ô'], answer: 0 },
              { q: '"はい、そうです" nghĩa là gì?', options: ['Vâng, đúng vậy', 'Không phải', 'Cái gì vậy?', 'Cảm ơn'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '___は 何ですか。—それは 傘です。', options: ['これ', 'あれ', 'それ'], answer: 0, vi: 'Cái này là gì? — Đó là cái ô.' },
              { q: 'それは 新聞ですか、雑誌___。', options: ['ですか', 'です', 'じゃ'], answer: 0, vi: 'Đó là báo hay tạp chí?' },
              { pick: true, options: ['いいえ、そうじゃ ありません。', 'いいえ、そうです ありません。', 'いいえ、そう ありません。'], answer: 0, vi: 'Không, không phải vậy.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền từ để hỏi', before: 'あれは ', after: 'ですか。', answer: '何', reading: 'なん', hint: '(cái gì)', vi: 'Kia là cái gì?' },
              { type: 'correct', wrong: 'これは 時計じゃ です。', answer: 'これは 時計じゃ ありません。', kana: 'これは とけいじゃ ありません。', vi: 'Đây không phải là đồng hồ.' },
            ],
          },
        },
        {
          id: 'b2l2', title: 'Của ai? Về cái gì?', titleEn: 'この 本は だれのですか', icon: '🔑',
          goal: 'Dùng この / その / あの N và N1 の N2 để nói về đồ vật.',
          vocab: [
            { ja: 'この', romaji: 'kono', vi: '… này', emoji: '👇' },
            { ja: 'その', romaji: 'sono', vi: '… đó', emoji: '👉' },
            { ja: 'あの', romaji: 'ano', vi: '… kia', emoji: '👆' },
            { ja: '日本語', kana: 'にほんご', romaji: 'nihongo', vi: 'tiếng Nhật', emoji: '🇯🇵' },
            { ja: '英語', kana: 'えいご', romaji: 'eigo', vi: 'tiếng Anh', emoji: '🇬🇧' },
            { ja: 'だれの', romaji: 'dare no', vi: 'của ai', emoji: '❔' },
            { ja: '車', kana: 'くるま', romaji: 'kuruma', vi: 'ô tô', emoji: '🚗' },
            { ja: '鍵', kana: 'かぎ', romaji: 'kagi', vi: 'chìa khoá', emoji: '🔑' },
            { ja: '名刺', kana: 'めいし', romaji: 'meishi', vi: 'danh thiếp', emoji: '📇' },
            { ja: '手帳', kana: 'てちょう', romaji: 'techō', vi: 'sổ tay', emoji: '📒' },
            { ja: 'コーヒー', romaji: 'kōhī', vi: 'cà phê', emoji: '☕' },
            { ja: 'お土産', kana: 'おみやげ', romaji: 'omiyage', vi: 'quà lưu niệm', emoji: '🎁' },
          ],
          grammar: {
            title: 'この / その / あの N; N1 の N2',
            points: [
              '<b>この / その / あの</b> luôn đi kèm danh từ: <b>この 本</b> (quyển sách này). これ / それ / あれ thì đứng một mình.',
              '<b>N1 の N2</b> nói về nội dung (日本語の 本: sách tiếng Nhật) hoặc sở hữu (私の 本: sách của tôi).',
              'Khi đã rõ N2, có thể bỏ nó: この 本は <b>私の</b>です (là của tôi).',
              'Hỏi chủ sở hữu: <b>だれのですか</b> (của ai?). Đáp lời mới nghe được: <b>そうですか</b> (à, thế à – xuống giọng).',
            ],
            examples: [
              { ja: 'この 手帳は 私のです。', kana: 'この てちょうは わたしのです。', romaji: 'kono techō wa watashi no desu.', vi: 'Cuốn sổ tay này là của tôi.' },
              { ja: 'これは 英語の 辞書です。', kana: 'これは えいごの じしょです。', romaji: 'kore wa eigo no jisho desu.', vi: 'Đây là từ điển tiếng Anh.' },
            ],
          },
          sentences: [
            { ja: 'この 本は 私のです。', kana: 'この ほんは わたしのです。', romaji: 'kono hon wa watashi no desu.', vi: 'Quyển sách này là của tôi.' },
            { ja: 'その 車は だれのですか。', kana: 'その くるまは だれのですか。', romaji: 'sono kuruma wa dare no desu ka.', vi: 'Chiếc ô tô đó là của ai?' },
            { ja: 'これは 日本語の 本です。', kana: 'これは にほんごの ほんです。', romaji: 'kore wa nihongo no hon desu.', vi: 'Đây là sách tiếng Nhật.' },
            { ja: 'あの 鍵は 田中さんのです。', kana: 'あの かぎは たなかさんのです。', romaji: 'ano kagi wa Tanaka-san no desu.', vi: 'Chiếc chìa khoá kia là của anh Tanaka.' },
            { ja: 'これは コーヒーです。お土産です。', kana: 'これは コーヒーです。おみやげです。', romaji: 'kore wa kōhī desu. omiyage desu.', vi: 'Đây là cà phê. Quà cho bạn đấy.' },
            { ja: 'それは 英語の 雑誌ですか。', kana: 'それは えいごの ざっしですか。', romaji: 'sore wa eigo no zasshi desu ka.', vi: 'Đó có phải là tạp chí tiếng Anh không?' },
          ],
          reading: {
            title: 'Quà từ Việt Nam',
            text: 'ラン：鈴木さん、これ、どうぞ。お土産です。\n鈴木：ありがとう ございます。何ですか。\nラン：コーヒーです。ベトナムの コーヒーです。\n鈴木：そうですか。ありがとう。',
            kana: 'ラン：すずきさん、これ、どうぞ。おみやげです。\nすずき：ありがとう ございます。なんですか。\nラン：コーヒーです。ベトナムの コーヒーです。\nすずき：そうですか。ありがとう。',
            vi: 'Lan: Chị Suzuki ơi, cái này tặng chị. Là quà ạ.\nSuzuki: Cảm ơn em nhiều. Là gì vậy?\nLan: Là cà phê. Cà phê Việt Nam ạ.\nSuzuki: Thế à. Cảm ơn em.',
            questions: [
              { q: 'Lan tặng Suzuki thứ gì?', options: ['Cà phê', 'Trà', 'Sách', 'Đồng hồ'], answer: 0 },
              { q: 'Món quà đến từ đâu?', options: ['Việt Nam', 'Nhật Bản', 'Mỹ', 'Hàn Quốc'], answer: 0 },
              { q: '"お土産" nghĩa là gì?', options: ['Quà lưu niệm', 'Cà phê', 'Danh thiếp', 'Chìa khoá'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '___ 本は 私のです。', options: ['この', 'これ', 'ここ'], answer: 0, vi: 'Quyển sách này là của tôi.' },
              { q: 'その 傘は ___ですか。—鈴木さんのです。', options: ['だれの', 'だれ', '何'], answer: 0, vi: 'Cái ô đó là của ai? — Của chị Suzuki.' },
              { pick: true, options: ['これは 日本語の 本です。', 'これは 日本語 本です。', 'これの 日本語は 本です。'], answer: 0, vi: 'Đây là sách tiếng Nhật.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền từ thích hợp', before: '', after: ' 鍵は 田中さんのです。', answer: 'その', hint: '(… đó)', vi: 'Chiếc chìa khoá đó là của anh Tanaka.' },
              { type: 'correct', wrong: 'それ 車は だれのですか。', answer: 'その 車は だれのですか。', kana: 'その くるまは だれのですか。', vi: 'Chiếc ô tô đó là của ai?' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 3 ─────────────────────────
    {
      id: 'b3', title: 'Ở đâu?', titleEn: 'ここは どこですか', icon: '🏬',
      goal: 'Hỏi đường trong toà nhà, hỏi giá và nơi sản xuất.',
      lessons: [
        {
          id: 'b3l1', title: 'Chỗ này, chỗ đó, chỗ kia', titleEn: 'ここ・そこ・あそこ', icon: '📍',
          goal: 'Hỏi và chỉ vị trí với ここ / そこ / あそこ / どこ.',
          vocab: [
            { ja: 'ここ', romaji: 'koko', vi: 'chỗ này, ở đây', emoji: '📍' },
            { ja: 'そこ', romaji: 'soko', vi: 'chỗ đó, ở đó', emoji: '👉' },
            { ja: 'あそこ', romaji: 'asoko', vi: 'chỗ kia, ở đằng kia', emoji: '🏁' },
            { ja: 'どこ', romaji: 'doko', vi: 'ở đâu', emoji: '🗺️' },
            { ja: '教室', kana: 'きょうしつ', romaji: 'kyōshitsu', vi: 'phòng học', emoji: '🏫' },
            { ja: '食堂', kana: 'しょくどう', romaji: 'shokudō', vi: 'nhà ăn', emoji: '🍱' },
            { ja: 'トイレ', romaji: 'toire', vi: 'nhà vệ sinh', emoji: '🚻' },
            { ja: '受付', kana: 'うけつけ', romaji: 'uketsuke', vi: 'quầy lễ tân', emoji: '🛎️' },
            { ja: '事務所', kana: 'じむしょ', romaji: 'jimusho', vi: 'văn phòng', emoji: '🗄️' },
            { ja: 'エレベーター', romaji: 'erebētā', vi: 'thang máy', emoji: '🛗' },
            { ja: '階段', kana: 'かいだん', romaji: 'kaidan', vi: 'cầu thang', emoji: '🪜' },
            { ja: 'ロビー', romaji: 'robī', vi: 'sảnh', emoji: '🛋️' },
          ],
          grammar: {
            title: 'N は (nơi chốn) です',
            points: [
              '<b>ここ / そこ / あそこ</b> chỉ nơi chốn, tương ứng với これ / それ / あれ.',
              '<b>N は (nơi chốn) です</b> = N ở … : トイレは あそこです (Nhà vệ sinh ở đằng kia).',
              'Hỏi vị trí: <b>N は どこですか</b>.',
              'Lịch sự hơn: <b>こちら / そちら / あちら / どちら</b> thay cho ここ / そこ / あそこ / どこ.',
            ],
            examples: [
              { ja: '事務所は あそこです。', kana: 'じむしょは あそこです。', romaji: 'jimusho wa asoko desu.', vi: 'Văn phòng ở đằng kia.' },
              { ja: 'ここは 食堂ですか。', kana: 'ここは しょくどうですか。', romaji: 'koko wa shokudō desu ka.', vi: 'Đây có phải là nhà ăn không?' },
            ],
          },
          sentences: [
            { ja: 'ここは 教室です。', kana: 'ここは きょうしつです。', romaji: 'koko wa kyōshitsu desu.', vi: 'Đây là phòng học.' },
            { ja: 'トイレは どこですか。', romaji: 'toire wa doko desu ka.', vi: 'Nhà vệ sinh ở đâu?' },
            { ja: 'トイレは あそこです。', romaji: 'toire wa asoko desu.', vi: 'Nhà vệ sinh ở đằng kia.' },
            { ja: '食堂は どこですか。', kana: 'しょくどうは どこですか。', romaji: 'shokudō wa doko desu ka.', vi: 'Nhà ăn ở đâu?' },
            { ja: '受付は ロビーです。', kana: 'うけつけは ロビーです。', romaji: 'uketsuke wa robī desu.', vi: 'Quầy lễ tân ở sảnh.' },
            { ja: 'エレベーターは そこです。', romaji: 'erebētā wa soko desu.', vi: 'Thang máy ở chỗ đó.' },
          ],
          reading: {
            title: 'Ngày đầu đi làm',
            text: 'ラン：すみません。トイレは どこですか。\n受付：あそこです。\nラン：どうも。事務所は どこですか。\n受付：事務所は 三階です。エレベーターは あちらです。',
            kana: 'ラン：すみません。トイレは どこですか。\nうけつけ：あそこです。\nラン：どうも。じむしょは どこですか。\nうけつけ：じむしょは さんがいです。エレベーターは あちらです。',
            vi: 'Lan: Xin lỗi. Nhà vệ sinh ở đâu ạ?\nLễ tân: Ở đằng kia.\nLan: Cảm ơn. Văn phòng ở đâu ạ?\nLễ tân: Văn phòng ở tầng ba. Thang máy ở phía kia ạ.',
            questions: [
              { q: 'Nhà vệ sinh ở đâu?', options: ['Ở đằng kia', 'Ở tầng ba', 'Ở phòng học', 'Ở sảnh'], answer: 0 },
              { q: 'Văn phòng ở tầng mấy?', options: ['Tầng ba', 'Tầng một', 'Tầng hai', 'Tầng bốn'], answer: 0 },
              { q: '"あちら" là cách nói lịch sự của từ nào?', options: ['あそこ', 'ここ', 'どこ', 'そこ'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'トイレは ___ですか。', options: ['どこ', 'だれ', '何'], answer: 0, vi: 'Nhà vệ sinh ở đâu?' },
              { q: '食堂は どこですか。—___です。', options: ['あそこ', 'あの', 'どこ'], answer: 0, vi: 'Nhà ăn ở đâu? — Ở đằng kia.' },
              { pick: true, options: ['事務所は 二階です。', '事務所は 二階を です。', '事務所を 二階です。'], answer: 0, vi: 'Văn phòng ở tầng hai.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền từ để hỏi', before: 'エレベーターは ', after: 'ですか。', answer: 'どこ', hint: '(ở đâu)', vi: 'Thang máy ở đâu?' },
              { type: 'correct', wrong: 'ここは 教室を です。', answer: 'ここは 教室です。', kana: 'ここは きょうしつです。', vi: 'Đây là phòng học.' },
            ],
          },
        },
        {
          id: 'b3l2', title: 'Bao nhiêu tiền?', titleEn: 'いくらですか', icon: '💴',
          goal: 'Hỏi giá, hỏi nơi sản xuất, đọc số tiền.',
          vocab: [
            { ja: 'いくら', romaji: 'ikura', vi: 'bao nhiêu tiền', emoji: '💴' },
            { ja: '円', kana: 'えん', romaji: 'en', vi: 'yên (tiền Nhật)', emoji: '💰' },
            { ja: '百', kana: 'ひゃく', romaji: 'hyaku', vi: 'một trăm', emoji: '💯' },
            { ja: '千', kana: 'せん', romaji: 'sen', vi: 'một nghìn', emoji: '🔢' },
            { ja: '万', kana: 'まん', romaji: 'man', vi: 'mười nghìn', emoji: '🧮' },
            { ja: 'ワイン', romaji: 'wain', vi: 'rượu vang', emoji: '🍷' },
            { ja: '靴', kana: 'くつ', romaji: 'kutsu', vi: 'giày', emoji: '👞' },
            { ja: 'ネクタイ', romaji: 'nekutai', vi: 'cà vạt', emoji: '👔' },
            { ja: '国', kana: 'くに', romaji: 'kuni', vi: 'đất nước', emoji: '🌏' },
            { ja: 'どちら', romaji: 'dochira', vi: 'ở đâu, phía nào (lịch sự)', emoji: '🧭' },
            { ja: 'デパート', romaji: 'depāto', vi: 'cửa hàng bách hoá', emoji: '🏬' },
            { ja: '売り場', kana: 'うりば', romaji: 'uriba', vi: 'quầy bán hàng', emoji: '🛍️' },
          ],
          grammar: {
            title: 'いくらですか / どこの N',
            points: [
              'Hỏi giá: <b>N は いくらですか</b>.',
              'Hỏi nơi sản xuất: <b>どこの N ですか</b> (N của nước / công ty nào?) – trả lời: <b>(nước) の です</b>.',
              'Hỏi quê lịch sự: <b>お国は どちらですか</b>.',
              'Số: 百 (hyaku), 千 (sen), 万 (man). Chú ý biến âm: 三百 <b>sanbyaku</b>, 六百 <b>roppyaku</b>, 八百 <b>happyaku</b>, 三千 <b>sanzen</b>, 八千 <b>hassen</b>.',
            ],
            examples: [
              { ja: 'デパートは あそこです。', romaji: 'depāto wa asoko desu.', vi: 'Cửa hàng bách hoá ở đằng kia.' },
              { ja: 'この ワインは 一万円です。', kana: 'この ワインは いちまんえんです。', romaji: 'kono wain wa ichiman en desu.', vi: 'Chai rượu vang này giá 10.000 yên.' },
            ],
          },
          sentences: [
            { ja: 'この 靴は いくらですか。', kana: 'この くつは いくらですか。', romaji: 'kono kutsu wa ikura desu ka.', vi: 'Đôi giày này bao nhiêu tiền?' },
            { ja: '三千円です。', kana: 'さんぜんえんです。', romaji: 'sanzen en desu.', vi: 'Ba nghìn yên.' },
            { ja: 'これは どこの ワインですか。', romaji: 'kore wa doko no wain desu ka.', vi: 'Đây là rượu vang của nước nào?' },
            { ja: 'フランスの ワインです。', romaji: 'Furansu no wain desu.', vi: 'Là rượu vang Pháp.' },
            { ja: 'ネクタイ売り場は 二階です。', kana: 'ネクタイうりばは にかいです。', romaji: 'nekutai uriba wa nikai desu.', vi: 'Quầy cà vạt ở tầng hai.' },
            { ja: 'お国は どちらですか。', kana: 'おくには どちらですか。', romaji: 'okuni wa dochira desu ka.', vi: 'Quê bạn ở nước nào ạ?' },
          ],
          reading: {
            title: 'Ở cửa hàng bách hoá',
            text: 'ラン：すみません。ネクタイ売り場は どこですか。\n店員：二階です。\n（二階で）\nラン：この ネクタイは いくらですか。\n店員：五千円です。\nラン：どこの ネクタイですか。\n店員：イタリアのです。',
            kana: 'ラン：すみません。ネクタイうりばは どこですか。\nてんいん：にかいです。\n（にかいで）\nラン：この ネクタイは いくらですか。\nてんいん：ごせんえんです。\nラン：どこの ネクタイですか。\nてんいん：イタリアのです。',
            vi: 'Lan: Xin lỗi. Quầy cà vạt ở đâu ạ?\nNhân viên: Ở tầng hai.\n(Ở tầng hai)\nLan: Chiếc cà vạt này bao nhiêu tiền?\nNhân viên: 5.000 yên.\nLan: Cà vạt của nước nào vậy?\nNhân viên: Của Ý ạ.',
            questions: [
              { q: 'Quầy cà vạt ở tầng mấy?', options: ['Tầng hai', 'Tầng một', 'Tầng ba', 'Tầng năm'], answer: 0 },
              { q: 'Chiếc cà vạt giá bao nhiêu?', options: ['5.000 yên', '500 yên', '3.000 yên', '50.000 yên'], answer: 0 },
              { q: 'Chiếc cà vạt là hàng của nước nào?', options: ['Ý', 'Pháp', 'Nhật Bản', 'Việt Nam'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'この ワインは ___ですか。—二千円です。', options: ['いくら', 'どこ', '何'], answer: 0, vi: 'Chai rượu này bao nhiêu tiền? — 2.000 yên.' },
              { q: 'これは ___の 時計ですか。—スイスのです。', options: ['どこ', 'いくら', 'だれ'], answer: 0, vi: 'Đây là đồng hồ của nước nào? — Của Thụy Sĩ.' },
              { pick: true, options: ['三百円です。', '三百円を です。', '三百の 円です。'], answer: 0, vi: 'Ba trăm yên.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền từ để hỏi', before: 'お国は ', after: 'ですか。', answer: 'どちら', hint: '(ở đâu – lịch sự)', vi: 'Quê bạn ở nước nào ạ?' },
              { type: 'correct', wrong: 'これ 靴は いくらですか。', answer: 'この 靴は いくらですか。', kana: 'この くつは いくらですか。', vi: 'Đôi giày này bao nhiêu tiền?' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 4 ─────────────────────────
    {
      id: 'b4', title: 'Mấy giờ rồi?', titleEn: '今 何時ですか', icon: '⏰',
      goal: 'Nói giờ, giờ mở cửa; kể việc hằng ngày với động từ ます.',
      lessons: [
        {
          id: 'b4l1', title: 'Giờ giấc', titleEn: '〜時〜分', icon: '🕘',
          goal: 'Hỏi giờ, nói giờ mở và đóng cửa với 〜から〜まで.',
          vocab: [
            { ja: '今', kana: 'いま', romaji: 'ima', vi: 'bây giờ', emoji: '⏱️' },
            { ja: '何時', kana: 'なんじ', romaji: 'nanji', vi: 'mấy giờ', emoji: '🕐' },
            { ja: '何分', kana: 'なんぷん', romaji: 'nanpun', vi: 'mấy phút', emoji: '⏲️' },
            { ja: '半', kana: 'はん', romaji: 'han', vi: 'rưỡi (30 phút)', emoji: '🕧' },
            { ja: '午前', kana: 'ごぜん', romaji: 'gozen', vi: 'sáng (trước 12 giờ trưa)', emoji: '🌅' },
            { ja: '午後', kana: 'ごご', romaji: 'gogo', vi: 'chiều (sau 12 giờ trưa)', emoji: '🌇' },
            { ja: '朝', kana: 'あさ', romaji: 'asa', vi: 'buổi sáng', emoji: '☀️' },
            { ja: '晩', kana: 'ばん', romaji: 'ban', vi: 'buổi tối', emoji: '🌙' },
            { ja: '昼休み', kana: 'ひるやすみ', romaji: 'hiruyasumi', vi: 'nghỉ trưa', emoji: '🍙' },
            { ja: '銀行', kana: 'ぎんこう', romaji: 'ginkō', vi: 'ngân hàng', emoji: '🏦' },
            { ja: '郵便局', kana: 'ゆうびんきょく', romaji: 'yūbinkyoku', vi: 'bưu điện', emoji: '🏤' },
            { ja: '何曜日', kana: 'なんようび', romaji: "nan'yōbi", vi: 'thứ mấy', emoji: '📅' },
          ],
          grammar: {
            title: '今 〜時〜分です / 〜から〜まで',
            points: [
              'Nói giờ: <b>今 〜時〜分です</b>. Chú ý: 4 giờ = <b>よじ</b>, 7 giờ = <b>しちじ</b>, 9 giờ = <b>くじ</b>.',
              '<b>半</b> = rưỡi: 九時半 (9 giờ rưỡi). <b>午前 / 午後</b> đứng trước giờ: 午後 三時.',
              '<b>〜から〜まで</b> = từ … đến …: 九時から 五時まで.',
              'Hỏi thứ: <b>今日は 何曜日ですか</b> (Hôm nay thứ mấy?).',
            ],
            examples: [
              { ja: '今 午後 四時です。', kana: 'いま ごご よじです。', romaji: 'ima gogo yoji desu.', vi: 'Bây giờ là 4 giờ chiều.' },
              { ja: 'デパートは 十時から 八時までです。', kana: 'デパートは じゅうじから はちじまでです。', romaji: 'depāto wa jūji kara hachiji made desu.', vi: 'Cửa hàng bách hoá mở từ 10 giờ đến 8 giờ.' },
            ],
          },
          sentences: [
            { ja: '今 何時ですか。', kana: 'いま なんじですか。', romaji: 'ima nanji desu ka.', vi: 'Bây giờ là mấy giờ?' },
            { ja: '午前 九時半です。', kana: 'ごぜん くじはんです。', romaji: 'gozen kuji han desu.', vi: '9 giờ rưỡi sáng.' },
            { ja: '銀行は 九時から 三時までです。', kana: 'ぎんこうは くじから さんじまでです。', romaji: 'ginkō wa kuji kara sanji made desu.', vi: 'Ngân hàng mở từ 9 giờ đến 3 giờ.' },
            { ja: '昼休みは 十二時から 一時までです。', kana: 'ひるやすみは じゅうにじから いちじまでです。', romaji: 'hiruyasumi wa jūniji kara ichiji made desu.', vi: 'Nghỉ trưa từ 12 giờ đến 1 giờ.' },
            { ja: '郵便局は 何時までですか。', kana: 'ゆうびんきょくは なんじまでですか。', romaji: 'yūbinkyoku wa nanji made desu ka.', vi: 'Bưu điện mở đến mấy giờ?' },
            { ja: '今日は 何曜日ですか。', kana: 'きょうは なんようびですか。', romaji: "kyō wa nan'yōbi desu ka.", vi: 'Hôm nay là thứ mấy?' },
          ],
          reading: {
            title: 'Gọi điện hỏi giờ mở cửa',
            text: 'ラン：もしもし、みどり図書館ですか。\n係：はい、そうです。\nラン：すみません、何時から 何時までですか。\n係：九時から 六時までです。\nラン：休みは 何曜日ですか。\n係：月曜日です。',
            kana: 'ラン：もしもし、みどりとしょかんですか。\nかかり：はい、そうです。\nラン：すみません、なんじから なんじまでですか。\nかかり：くじから ろくじまでです。\nラン：やすみは なんようびですか。\nかかり：げつようびです。',
            vi: 'Lan: A lô, có phải thư viện Midori không ạ?\nNhân viên: Vâng, đúng vậy.\nLan: Xin lỗi, thư viện mở cửa từ mấy giờ đến mấy giờ ạ?\nNhân viên: Từ 9 giờ đến 6 giờ.\nLan: Ngày nghỉ là thứ mấy ạ?\nNhân viên: Thứ Hai.',
            questions: [
              { q: 'Thư viện mở cửa từ mấy giờ?', options: ['9 giờ', '6 giờ', '10 giờ', '8 giờ'], answer: 0 },
              { q: 'Thư viện đóng cửa lúc mấy giờ?', options: ['6 giờ', '9 giờ', '5 giờ', '7 giờ'], answer: 0 },
              { q: 'Thư viện nghỉ vào thứ mấy?', options: ['Thứ Hai', 'Chủ nhật', 'Thứ Bảy', 'Thứ Ba'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '銀行は 九時___ 三時までです。', options: ['から', 'まで', 'に'], answer: 0, vi: 'Ngân hàng mở từ 9 giờ đến 3 giờ.' },
              { q: '今 ___ですか。—二時です。', options: ['何時', 'いくら', 'どこ'], answer: 0, vi: 'Bây giờ là mấy giờ? — 2 giờ.' },
              { pick: true, options: ['午後 七時半です。', '七時半 午後です。', '午後の 七時を 半です。'], answer: 0, vi: '7 giờ rưỡi tối.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền trợ từ thích hợp', before: '昼休みは 十二時から 一時', after: 'です。', answer: 'まで', hint: '(đến)', vi: 'Nghỉ trưa từ 12 giờ đến 1 giờ.' },
              { type: 'correct', wrong: '銀行は 九時まで 三時からです。', answer: '銀行は 九時から 三時までです。', kana: 'ぎんこうは くじから さんじまでです。', vi: 'Ngân hàng mở từ 9 giờ đến 3 giờ.' },
            ],
          },
        },
        {
          id: 'b4l2', title: 'Tôi dậy lúc 6 giờ', titleEn: '〜ます・〜ました', icon: '🛏️',
          goal: 'Kể việc hằng ngày, hôm qua, ngày mai với động từ ます.',
          vocab: [
            { ja: '起きます', kana: 'おきます', romaji: 'okimasu', vi: 'thức dậy', emoji: '⏰' },
            { ja: '寝ます', kana: 'ねます', romaji: 'nemasu', vi: 'đi ngủ', emoji: '😴' },
            { ja: '働きます', kana: 'はたらきます', romaji: 'hatarakimasu', vi: 'làm việc', emoji: '💼' },
            { ja: '休みます', kana: 'やすみます', romaji: 'yasumimasu', vi: 'nghỉ ngơi', emoji: '🛋️' },
            { ja: '勉強します', kana: 'べんきょうします', romaji: 'benkyō shimasu', vi: 'học bài', emoji: '📚' },
            { ja: '終わります', kana: 'おわります', romaji: 'owarimasu', vi: 'kết thúc', emoji: '🏁' },
            { ja: '毎朝', kana: 'まいあさ', romaji: 'maiasa', vi: 'mỗi sáng', emoji: '🌄' },
            { ja: '毎晩', kana: 'まいばん', romaji: 'maiban', vi: 'mỗi tối', emoji: '🌃' },
            { ja: '毎日', kana: 'まいにち', romaji: 'mainichi', vi: 'mỗi ngày', emoji: '📆' },
            { ja: '昨日', kana: 'きのう', romaji: 'kinō', vi: 'hôm qua', emoji: '⏪' },
            { ja: '明日', kana: 'あした', romaji: 'ashita', vi: 'ngày mai', emoji: '⏩' },
            { ja: '試験', kana: 'しけん', romaji: 'shiken', vi: 'kỳ thi', emoji: '📝' },
          ],
          grammar: {
            title: 'V ます / ません / ました / ませんでした',
            points: [
              '<b>V ます</b>: hiện tại, thói quen hoặc tương lai (lịch sự). <b>V ません</b>: phủ định.',
              '<b>V ました</b>: quá khứ. <b>V ませんでした</b>: quá khứ phủ định.',
              'Thời điểm cụ thể + <b>に</b>: 六時<b>に</b> 起きます, 日曜日<b>に</b> 休みます.',
              'Không dùng に với 毎朝, 毎日, 今日, 明日, 昨日…: 明日 働きます (không nói 明日に).',
            ],
            examples: [
              { ja: '昨日 休みました。', kana: 'きのう やすみました。', romaji: 'kinō yasumimashita.', vi: 'Hôm qua tôi đã nghỉ.' },
              { ja: '毎日 働きます。', kana: 'まいにち はたらきます。', romaji: 'mainichi hatarakimasu.', vi: 'Tôi làm việc mỗi ngày.' },
            ],
          },
          sentences: [
            { ja: '私は 毎朝 六時に 起きます。', kana: 'わたしは まいあさ ろくじに おきます。', romaji: 'watashi wa maiasa rokuji ni okimasu.', vi: 'Mỗi sáng tôi dậy lúc 6 giờ.' },
            { ja: '毎晩 十一時に 寝ます。', kana: 'まいばん じゅういちじに ねます。', romaji: 'maiban jūichiji ni nemasu.', vi: 'Mỗi tối tôi ngủ lúc 11 giờ.' },
            { ja: '昨日 勉強しませんでした。', kana: 'きのう べんきょうしませんでした。', romaji: 'kinō benkyō shimasen deshita.', vi: 'Hôm qua tôi đã không học.' },
            { ja: '明日 働きますか。', kana: 'あした はたらきますか。', romaji: 'ashita hatarakimasu ka.', vi: 'Ngày mai bạn có làm việc không?' },
            { ja: 'いいえ、働きません。', kana: 'いいえ、はたらきません。', romaji: 'iie, hatarakimasen.', vi: 'Không, tôi không làm việc.' },
            { ja: '試験は 何時に 終わりますか。', kana: 'しけんは なんじに おわりますか。', romaji: 'shiken wa nanji ni owarimasu ka.', vi: 'Kỳ thi kết thúc lúc mấy giờ?' },
          ],
          reading: {
            title: 'Một ngày của Lan',
            text: 'ランさんは 毎朝 六時に 起きます。\n九時から 五時まで 働きます。\n毎晩 十一時に 寝ます。\n昨日 ランさんは 休みました。働きませんでした。',
            kana: 'ランさんは まいあさ ろくじに おきます。\nくじから ごじまで はたらきます。\nまいばん じゅういちじに ねます。\nきのう ランさんは やすみました。はたらきませんでした。',
            vi: 'Mỗi sáng Lan dậy lúc 6 giờ.\nCô ấy làm việc từ 9 giờ đến 5 giờ.\nMỗi tối cô ấy ngủ lúc 11 giờ.\nHôm qua Lan đã nghỉ. Cô ấy không đi làm.',
            questions: [
              { q: 'Lan dậy lúc mấy giờ?', options: ['6 giờ', '9 giờ', '5 giờ', '11 giờ'], answer: 0 },
              { q: 'Lan làm việc đến mấy giờ?', options: ['5 giờ', '6 giờ', '9 giờ', '11 giờ'], answer: 0 },
              { q: 'Hôm qua Lan đã làm gì?', options: ['Nghỉ ngơi', 'Đi làm', 'Đi học', 'Đi thi'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '毎朝 六時___ 起きます。', options: ['に', 'を', 'で'], answer: 0, vi: 'Mỗi sáng tôi dậy lúc 6 giờ.' },
              { q: '昨日 勉強___。', options: ['しませんでした', 'しません', 'します'], answer: 0, vi: 'Hôm qua tôi đã không học.' },
              { pick: true, options: ['明日 働きますか。', '明日に 働きますか。', '明日 働きましたか。'], answer: 0, vi: 'Ngày mai bạn có làm việc không?' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia động từ trong ngoặc', before: '昨日 ', after: '。', answer: '休みました', reading: 'やすみました', hint: '(休みます → quá khứ)', vi: 'Hôm qua tôi đã nghỉ.' },
              { type: 'correct', wrong: '毎晩 十一時を 寝ます。', answer: '毎晩 十一時に 寝ます。', kana: 'まいばん じゅういちじに ねます。', vi: 'Mỗi tối tôi ngủ lúc 11 giờ.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 5 ─────────────────────────
    {
      id: 'b5', title: 'Đi đâu?', titleEn: 'どこへ 行きますか', icon: '🚃',
      goal: 'Nói đi đâu, khi nào, bằng phương tiện gì, với ai.',
      lessons: [
        {
          id: 'b5l1', title: 'Đi, đến, về', titleEn: '行きます・来ます・帰ります', icon: '🧳',
          goal: 'Dùng (nơi) へ 行きます / 来ます / 帰ります và いつ.',
          vocab: [
            { ja: '行きます', kana: 'いきます', romaji: 'ikimasu', vi: 'đi', emoji: '🚶' },
            { ja: '来ます', kana: 'きます', romaji: 'kimasu', vi: 'đến', emoji: '🛬' },
            { ja: '帰ります', kana: 'かえります', romaji: 'kaerimasu', vi: 'về', emoji: '🏠' },
            { ja: '学校', kana: 'がっこう', romaji: 'gakkō', vi: 'trường học', emoji: '🏫' },
            { ja: 'スーパー', romaji: 'sūpā', vi: 'siêu thị', emoji: '🛒' },
            { ja: '駅', kana: 'えき', romaji: 'eki', vi: 'nhà ga', emoji: '🚉' },
            { ja: '京都', kana: 'きょうと', romaji: 'Kyōto', vi: 'Kyoto', emoji: '⛩️' },
            { ja: '先週', kana: 'せんしゅう', romaji: 'senshū', vi: 'tuần trước', emoji: '⬅️' },
            { ja: '来週', kana: 'らいしゅう', romaji: 'raishū', vi: 'tuần sau', emoji: '➡️' },
            { ja: '去年', kana: 'きょねん', romaji: 'kyonen', vi: 'năm ngoái', emoji: '⏮️' },
            { ja: '来年', kana: 'らいねん', romaji: 'rainen', vi: 'năm sau', emoji: '⏭️' },
            { ja: 'いつ', romaji: 'itsu', vi: 'khi nào', emoji: '🗓️' },
          ],
          grammar: {
            title: '(nơi) へ 行きます / 来ます / 帰ります',
            points: [
              '<b>(nơi) へ 行きます / 来ます / 帰ります</b>: đi / đến / về đâu. Trợ từ <b>へ</b> đọc là <b>e</b>.',
              'Không đi đâu cả: <b>どこ(へ)も 行きません</b> (dùng với động từ phủ định).',
              'Hỏi thời gian: <b>いつ</b> (khi nào) – không thêm に.',
              'Thời gian tương đối như 先週, 来年, 去年 cũng không dùng に.',
            ],
            examples: [
              { ja: 'スーパーへ 行きます。', kana: 'スーパーへ いきます。', romaji: 'sūpā e ikimasu.', vi: 'Tôi đi siêu thị.' },
              { ja: '去年 日本へ 来ました。', kana: 'きょねん にほんへ きました。', romaji: 'kyonen Nihon e kimashita.', vi: 'Năm ngoái tôi đã đến Nhật.' },
            ],
          },
          sentences: [
            { ja: '明日 京都へ 行きます。', kana: 'あした きょうとへ いきます。', romaji: 'ashita Kyōto e ikimasu.', vi: 'Ngày mai tôi đi Kyoto.' },
            { ja: '先週 日本へ 来ました。', kana: 'せんしゅう にほんへ きました。', romaji: 'senshū Nihon e kimashita.', vi: 'Tuần trước tôi đã đến Nhật.' },
            { ja: '何時に うちへ 帰りますか。', kana: 'なんじに うちへ かえりますか。', romaji: 'nanji ni uchi e kaerimasu ka.', vi: 'Mấy giờ bạn về nhà?' },
            { ja: 'いつ ベトナムへ 帰りますか。', kana: 'いつ ベトナムへ かえりますか。', romaji: 'itsu Betonamu e kaerimasu ka.', vi: 'Khi nào bạn về Việt Nam?' },
            { ja: '来年 帰ります。', kana: 'らいねん かえります。', romaji: 'rainen kaerimasu.', vi: 'Năm sau tôi về.' },
            { ja: '昨日 どこも 行きませんでした。', kana: 'きのう どこも いきませんでした。', romaji: 'kinō doko mo ikimasen deshita.', vi: 'Hôm qua tôi không đi đâu cả.' },
          ],
          reading: {
            title: 'Kế hoạch tuần sau',
            text: '田中：ランさん、来週 どこへ 行きますか。\nラン：京都へ 行きます。\n田中：いいですね。いつ 帰りますか。\nラン：日曜日に 帰ります。',
            kana: 'たなか：ランさん、らいしゅう どこへ いきますか。\nラン：きょうとへ いきます。\nたなか：いいですね。いつ かえりますか。\nラン：にちようびに かえります。',
            vi: 'Tanaka: Lan ơi, tuần sau em đi đâu?\nLan: Em đi Kyoto ạ.\nTanaka: Hay nhỉ. Khi nào em về?\nLan: Chủ nhật em về ạ.',
            questions: [
              { q: 'Tuần sau Lan đi đâu?', options: ['Kyoto', 'Tokyo', 'Osaka', 'Việt Nam'], answer: 0 },
              { q: 'Lan về vào ngày nào?', options: ['Chủ nhật', 'Thứ Bảy', 'Thứ Hai', 'Thứ Sáu'], answer: 0 },
              { q: '"いいですね" thể hiện điều gì?', options: ['Khen: hay nhỉ', 'Hỏi giờ', 'Xin lỗi', 'Từ chối'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '明日 京都___ 行きます。', options: ['へ', 'を', 'で'], answer: 0, vi: 'Ngày mai tôi đi Kyoto.' },
              { q: '___ ベトナムへ 帰りますか。—来年 帰ります。', options: ['いつ', 'どこ', 'だれ'], answer: 0, vi: 'Khi nào bạn về Việt Nam? — Năm sau tôi về.' },
              { pick: true, options: ['昨日 どこも 行きませんでした。', '昨日 どこも 行きました。', '昨日 どこへ 行きませんでした。'], answer: 0, vi: 'Hôm qua tôi không đi đâu cả.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia động từ trong ngoặc', before: '先週 日本へ ', after: '。', answer: '来ました', reading: 'きました', hint: '(来ます → quá khứ)', vi: 'Tuần trước tôi đã đến Nhật.' },
              { type: 'correct', wrong: '来年に 帰ります。', answer: '来年 帰ります。', kana: 'らいねん かえります。', vi: 'Năm sau tôi về.' },
            ],
          },
        },
        {
          id: 'b5l2', title: 'Đi bằng gì? Với ai?', titleEn: '〜で・〜と', icon: '🚌',
          goal: 'Nói phương tiện đi lại và người đi cùng.',
          vocab: [
            { ja: '電車', kana: 'でんしゃ', romaji: 'densha', vi: 'tàu điện', emoji: '🚆' },
            { ja: 'バス', romaji: 'basu', vi: 'xe buýt', emoji: '🚌' },
            { ja: '飛行機', kana: 'ひこうき', romaji: 'hikōki', vi: 'máy bay', emoji: '✈️' },
            { ja: '自転車', kana: 'じてんしゃ', romaji: 'jitensha', vi: 'xe đạp', emoji: '🚲' },
            { ja: '地下鉄', kana: 'ちかてつ', romaji: 'chikatetsu', vi: 'tàu điện ngầm', emoji: '🚇' },
            { ja: 'タクシー', romaji: 'takushī', vi: 'taxi', emoji: '🚕' },
            { ja: '歩いて', kana: 'あるいて', romaji: 'aruite', vi: 'đi bộ', emoji: '🚶' },
            { ja: '一人で', kana: 'ひとりで', romaji: 'hitori de', vi: 'một mình', emoji: '🧍' },
            { ja: '家族', kana: 'かぞく', romaji: 'kazoku', vi: 'gia đình', emoji: '👨‍👩‍👧' },
            { ja: '誕生日', kana: 'たんじょうび', romaji: 'tanjōbi', vi: 'sinh nhật', emoji: '🎂' },
            { ja: '何で', kana: 'なんで', romaji: 'nan de', vi: 'bằng gì', emoji: '❓' },
            { ja: '彼女', kana: 'かのじょ', romaji: 'kanojo', vi: 'cô ấy, bạn gái', emoji: '👩' },
          ],
          grammar: {
            title: '(phương tiện) で / (người) と',
            points: [
              'Phương tiện + <b>で</b>: 電車<b>で</b> 行きます (đi bằng tàu điện). Hỏi: <b>何で</b> 行きますか.',
              'Đi bộ: <b>歩いて</b> 行きます (không có で).',
              'Người + <b>と</b> = cùng với: 家族<b>と</b> 行きます. Hỏi: <b>だれと</b>.',
              'Một mình: <b>一人で</b> (không dùng と).',
            ],
            examples: [
              { ja: 'バスで 駅へ 行きます。', kana: 'バスで えきへ いきます。', romaji: 'basu de eki e ikimasu.', vi: 'Tôi đi đến ga bằng xe buýt.' },
              { ja: '彼女と 来ました。', kana: 'かのじょと きました。', romaji: 'kanojo to kimashita.', vi: 'Tôi đã đến cùng cô ấy.' },
            ],
          },
          sentences: [
            { ja: '電車で 会社へ 行きます。', kana: 'でんしゃで かいしゃへ いきます。', romaji: 'densha de kaisha e ikimasu.', vi: 'Tôi đi làm bằng tàu điện.' },
            { ja: '何で 学校へ 来ましたか。', kana: 'なんで がっこうへ きましたか。', romaji: 'nan de gakkō e kimashita ka.', vi: 'Bạn đã đến trường bằng gì?' },
            { ja: '歩いて 帰ります。', kana: 'あるいて かえります。', romaji: 'aruite kaerimasu.', vi: 'Tôi đi bộ về.' },
            { ja: '家族と 京都へ 行きました。', kana: 'かぞくと きょうとへ いきました。', romaji: 'kazoku to Kyōto e ikimashita.', vi: 'Tôi đã đi Kyoto cùng gia đình.' },
            { ja: '一人で 東京へ 来ました。', kana: 'ひとりで とうきょうへ きました。', romaji: 'hitori de Tōkyō e kimashita.', vi: 'Tôi đã đến Tokyo một mình.' },
            { ja: '誕生日は いつですか。', kana: 'たんじょうびは いつですか。', romaji: 'tanjōbi wa itsu desu ka.', vi: 'Sinh nhật bạn là khi nào?' },
          ],
          reading: {
            title: 'Về quê dịp Tết',
            text: '鈴木：ランさん、ベトナムへ 何で 帰りますか。\nラン：飛行機で 帰ります。\n鈴木：一人で 帰りますか。\nラン：いいえ、友達と 帰ります。\n鈴木：空港まで 何で 行きますか。\nラン：電車で 行きます。',
            kana: 'すずき：ランさん、ベトナムへ なんで かえりますか。\nラン：ひこうきで かえります。\nすずき：ひとりで かえりますか。\nラン：いいえ、ともだちと かえります。\nすずき：くうこうまで なんで いきますか。\nラン：でんしゃで いきます。',
            vi: 'Suzuki: Lan ơi, em về Việt Nam bằng gì?\nLan: Em về bằng máy bay ạ.\nSuzuki: Em về một mình à?\nLan: Không ạ, em về cùng bạn.\nSuzuki: Em đến sân bay bằng gì?\nLan: Em đi bằng tàu điện ạ.',
            questions: [
              { q: 'Lan về Việt Nam bằng gì?', options: ['Máy bay', 'Tàu điện', 'Xe buýt', 'Tàu thuỷ'], answer: 0 },
              { q: 'Lan về cùng ai?', options: ['Bạn', 'Gia đình', 'Một mình', 'Chị Suzuki'], answer: 0 },
              { q: 'Lan đến sân bay bằng gì?', options: ['Tàu điện', 'Taxi', 'Xe đạp', 'Đi bộ'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '電車___ 会社へ 行きます。', options: ['で', 'と', 'へ'], answer: 0, vi: 'Tôi đi làm bằng tàu điện.' },
              { q: '友達___ 京都へ 行きました。', options: ['と', 'を', 'へ'], answer: 0, vi: 'Tôi đã đi Kyoto cùng bạn.' },
              { pick: true, options: ['歩いて 帰ります。', '歩いてで 帰ります。', '歩くで 帰ります。'], answer: 0, vi: 'Tôi đi bộ về.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền trợ từ thích hợp', before: 'バス', after: ' 駅へ 行きます。', answer: 'で', hint: '(bằng)', vi: 'Tôi đi đến ga bằng xe buýt.' },
              { type: 'correct', wrong: '一人と 東京へ 来ました。', answer: '一人で 東京へ 来ました。', kana: 'ひとりで とうきょうへ きました。', vi: 'Tôi đã đến Tokyo một mình.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 6 ─────────────────────────
    {
      id: 'b6', title: 'Rủ nhau đi ăn', titleEn: '一緒に 行きませんか', icon: '🍜',
      goal: 'Nói mình làm gì, ở đâu; rủ người khác cùng làm.',
      lessons: [
        {
          id: 'b6l1', title: 'Ăn, uống, xem', titleEn: '〜を 〜ます', icon: '🍙',
          goal: 'Dùng を (tân ngữ) và で (nơi làm việc gì).',
          vocab: [
            { ja: '食べます', kana: 'たべます', romaji: 'tabemasu', vi: 'ăn', emoji: '🍽️' },
            { ja: '飲みます', kana: 'のみます', romaji: 'nomimasu', vi: 'uống', emoji: '🥤' },
            { ja: '見ます', kana: 'みます', romaji: 'mimasu', vi: 'xem, nhìn', emoji: '👀' },
            { ja: '聞きます', kana: 'ききます', romaji: 'kikimasu', vi: 'nghe', emoji: '🎧' },
            { ja: '読みます', kana: 'よみます', romaji: 'yomimasu', vi: 'đọc', emoji: '📖' },
            { ja: '書きます', kana: 'かきます', romaji: 'kakimasu', vi: 'viết', emoji: '✍️' },
            { ja: '買います', kana: 'かいます', romaji: 'kaimasu', vi: 'mua', emoji: '🛍️' },
            { ja: '撮ります', kana: 'とります', romaji: 'torimasu', vi: 'chụp (ảnh)', emoji: '📷' },
            { ja: 'ご飯', kana: 'ごはん', romaji: 'gohan', vi: 'cơm, bữa ăn', emoji: '🍚' },
            { ja: 'お茶', kana: 'おちゃ', romaji: 'ocha', vi: 'trà', emoji: '🍵' },
            { ja: '音楽', kana: 'おんがく', romaji: 'ongaku', vi: 'âm nhạc', emoji: '🎵' },
            { ja: '写真', kana: 'しゃしん', romaji: 'shashin', vi: 'ảnh, bức ảnh', emoji: '🖼️' },
          ],
          grammar: {
            title: 'N を V / (nơi) で V',
            points: [
              '<b>を</b> đánh dấu tân ngữ (đối tượng của hành động): ご飯<b>を</b> 食べます. を đọc là <b>o</b>.',
              '<b>(nơi) で V</b>: làm gì ở đâu – デパート<b>で</b> 靴を 買います.',
              '<b>何を しますか</b>: bạn làm gì? 何 đứng trước を đọc là <b>なに</b>.',
              '<b>します</b> nghĩa là "làm, chơi": テニスを します, 勉強を します.',
            ],
            examples: [
              { ja: 'ご飯を 食べます。', kana: 'ごはんを たべます。', romaji: 'gohan o tabemasu.', vi: 'Tôi ăn cơm.' },
              { ja: '手紙を 書きます。', kana: 'てがみを かきます。', romaji: 'tegami o kakimasu.', vi: 'Tôi viết thư.' },
            ],
          },
          sentences: [
            { ja: '毎朝 パンを 食べます。', kana: 'まいあさ パンを たべます。', romaji: 'maiasa pan o tabemasu.', vi: 'Mỗi sáng tôi ăn bánh mì.' },
            { ja: 'お茶を 飲みます。', kana: 'おちゃを のみます。', romaji: 'ocha o nomimasu.', vi: 'Tôi uống trà.' },
            { ja: '昨日 映画を 見ました。', kana: 'きのう えいがを みました。', romaji: 'kinō eiga o mimashita.', vi: 'Hôm qua tôi đã xem phim.' },
            { ja: 'デパートで 靴を 買いました。', kana: 'デパートで くつを かいました。', romaji: 'depāto de kutsu o kaimashita.', vi: 'Tôi đã mua giày ở cửa hàng bách hoá.' },
            { ja: '日曜日 何を しますか。', kana: 'にちようび なにを しますか。', romaji: 'nichiyōbi nani o shimasu ka.', vi: 'Chủ nhật bạn làm gì?' },
            { ja: '公園で 写真を 撮ります。', kana: 'こうえんで しゃしんを とります。', romaji: 'kōen de shashin o torimasu.', vi: 'Tôi chụp ảnh ở công viên.' },
          ],
          reading: {
            title: 'Chủ nhật của Lan',
            text: '日曜日、ランさんは 朝 九時に 起きました。\nご飯を 食べました。それから コーヒーを 飲みました。\n午後 デパートで 靴を 買いました。\n晩 うちで 音楽を 聞きました。',
            kana: 'にちようび、ランさんは あさ くじに おきました。\nごはんを たべました。それから コーヒーを のみました。\nごご デパートで くつを かいました。\nばん うちで おんがくを ききました。',
            vi: 'Chủ nhật, Lan dậy lúc 9 giờ sáng.\nCô ấy ăn cơm. Sau đó cô ấy uống cà phê.\nBuổi chiều, cô ấy mua giày ở cửa hàng bách hoá.\nBuổi tối, cô ấy nghe nhạc ở nhà.',
            questions: [
              { q: 'Chủ nhật Lan dậy lúc mấy giờ?', options: ['9 giờ', '6 giờ', '7 giờ', '10 giờ'], answer: 0 },
              { q: 'Lan mua gì ở cửa hàng bách hoá?', options: ['Giày', 'Trà', 'Sách', 'Ảnh'], answer: 0 },
              { q: 'Buổi tối Lan làm gì?', options: ['Nghe nhạc ở nhà', 'Xem phim', 'Viết thư', 'Chụp ảnh'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'お茶___ 飲みます。', options: ['を', 'で', 'へ'], answer: 0, vi: 'Tôi uống trà.' },
              { q: 'デパート___ 靴を 買いました。', options: ['で', 'を', 'へ'], answer: 0, vi: 'Tôi đã mua giày ở cửa hàng bách hoá.' },
              { pick: true, options: ['日曜日 何を しますか。', '日曜日 何を ですか。', '日曜日 何は しますか。'], answer: 0, vi: 'Chủ nhật bạn làm gì?' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền trợ từ thích hợp', before: '写真', after: ' 撮ります。', answer: 'を', hint: '(trợ từ tân ngữ)', vi: 'Tôi chụp ảnh.' },
              { type: 'correct', wrong: '昨日 映画を 見ます。', answer: '昨日 映画を 見ました。', kana: 'きのう えいがを みました。', vi: 'Hôm qua tôi đã xem phim.' },
            ],
          },
        },
        {
          id: 'b6l2', title: 'Rủ rê', titleEn: '〜ませんか・〜ましょう', icon: '🙌',
          goal: 'Rủ ai đó cùng làm, nhận lời và từ chối khéo.',
          vocab: [
            { ja: '一緒に', kana: 'いっしょに', romaji: 'issho ni', vi: 'cùng nhau', emoji: '🧑‍🤝‍🧑' },
            { ja: '会います', kana: 'あいます', romaji: 'aimasu', vi: 'gặp', emoji: '🤝' },
            { ja: 'します', romaji: 'shimasu', vi: 'làm, chơi', emoji: '⚙️' },
            { ja: 'テニス', romaji: 'tenisu', vi: 'quần vợt', emoji: '🎾' },
            { ja: 'サッカー', romaji: 'sakkā', vi: 'bóng đá', emoji: '⚽' },
            { ja: '映画', kana: 'えいが', romaji: 'eiga', vi: 'phim', emoji: '🎬' },
            { ja: '花見', kana: 'はなみ', romaji: 'hanami', vi: 'ngắm hoa anh đào', emoji: '🌸' },
            { ja: '公園', kana: 'こうえん', romaji: 'kōen', vi: 'công viên', emoji: '🏞️' },
            { ja: 'レストラン', romaji: 'resutoran', vi: 'nhà hàng', emoji: '🍽️' },
            { ja: 'ちょっと', romaji: 'chotto', vi: 'một chút; hơi (từ chối khéo)', emoji: '🤏' },
            { ja: 'ええ', romaji: 'ē', vi: 'ừ, vâng (thân mật)', emoji: '🙂' },
            { ja: 'いいですね', romaji: 'ii desu ne', vi: 'hay đấy nhỉ', emoji: '👍' },
          ],
          grammar: {
            title: 'V ませんか / V ましょう',
            points: [
              '<b>V ませんか</b>: rủ, mời người khác một cách lịch sự (… không?).',
              '<b>V ましょう</b>: cùng làm nào (đồng ý hoặc chủ động đề xuất). <b>V ましょうか</b>: hỏi ý kiến (… nhé?).',
              'Nhận lời: <b>ええ、いいですね</b>. Từ chối khéo: <b>(thời gian) は ちょっと…</b> – người Nhật ít khi nói thẳng "không".',
              '<b>一緒に</b> = cùng nhau: 一緒に 行きましょう.',
            ],
            examples: [
              { ja: '公園で 花見を しませんか。', kana: 'こうえんで はなみを しませんか。', romaji: 'kōen de hanami o shimasen ka.', vi: 'Đi ngắm hoa anh đào ở công viên không?' },
              { ja: 'レストランで 会いましょう。', kana: 'レストランで あいましょう。', romaji: 'resutoran de aimashō.', vi: 'Gặp nhau ở nhà hàng nhé.' },
            ],
          },
          sentences: [
            { ja: '一緒に 映画を 見ませんか。', kana: 'いっしょに えいがを みませんか。', romaji: 'issho ni eiga o mimasen ka.', vi: 'Cùng xem phim không?' },
            { ja: 'ええ、いいですね。', romaji: 'ē, ii desu ne.', vi: 'Ừ, hay đấy.' },
            { ja: 'どこで 会いましょうか。', kana: 'どこで あいましょうか。', romaji: 'doko de aimashō ka.', vi: 'Mình gặp nhau ở đâu nhé?' },
            { ja: '駅で 会いましょう。', kana: 'えきで あいましょう。', romaji: 'eki de aimashō.', vi: 'Gặp nhau ở nhà ga nhé.' },
            { ja: '土曜日 テニスを しませんか。', kana: 'どようび テニスを しませんか。', romaji: 'doyōbi tenisu o shimasen ka.', vi: 'Thứ Bảy chơi quần vợt không?' },
            { ja: '土曜日は ちょっと…。', kana: 'どようびは ちょっと…。', romaji: 'doyōbi wa chotto….', vi: 'Thứ Bảy thì hơi… (khó).' },
          ],
          reading: {
            title: 'Rủ đi ngắm hoa',
            text: '田中：ランさん、日曜日 一緒に 花見を しませんか。\nラン：いいですね。どこで しますか。\n田中：公園で しましょう。\nラン：何時に 会いましょうか。\n田中：十時に 駅で 会いましょう。\nラン：ええ、わかりました。',
            kana: 'たなか：ランさん、にちようび いっしょに はなみを しませんか。\nラン：いいですね。どこで しますか。\nたなか：こうえんで しましょう。\nラン：なんじに あいましょうか。\nたなか：じゅうじに えきで あいましょう。\nラン：ええ、わかりました。',
            vi: 'Tanaka: Lan ơi, Chủ nhật cùng đi ngắm hoa anh đào không?\nLan: Hay quá ạ. Ngắm ở đâu ạ?\nTanaka: Ở công viên nhé.\nLan: Mình gặp nhau lúc mấy giờ ạ?\nTanaka: Gặp nhau ở nhà ga lúc 10 giờ nhé.\nLan: Vâng, em hiểu rồi.',
            questions: [
              { q: 'Tanaka rủ Lan làm gì?', options: ['Ngắm hoa anh đào', 'Xem phim', 'Chơi quần vợt', 'Đi ăn nhà hàng'], answer: 0 },
              { q: 'Họ hẹn gặp nhau ở đâu?', options: ['Ở nhà ga', 'Ở công viên', 'Ở nhà hàng', 'Ở trường'], answer: 0 },
              { q: 'Họ gặp nhau lúc mấy giờ?', options: ['10 giờ', '9 giờ', '12 giờ', '2 giờ'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '一緒に 映画を 見___か。', options: ['ません', 'ました', 'でした'], answer: 0, vi: 'Cùng xem phim không?' },
              { q: '駅で 会い___。', options: ['ましょう', 'ません', 'ました'], answer: 0, vi: 'Gặp nhau ở nhà ga nhé.' },
              { pick: true, options: ['土曜日は ちょっと…。', '土曜日は ちょっとです。', '土曜日を ちょっと…。'], answer: 0, vi: 'Thứ Bảy thì hơi… (từ chối khéo).' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia động từ trong ngoặc', before: '土曜日 テニスを ', after: '。', answer: 'しませんか', hint: '(します → lời rủ)', vi: 'Thứ Bảy chơi quần vợt không?' },
              { type: 'correct', wrong: '駅を 会いましょう。', answer: '駅で 会いましょう。', kana: 'えきで あいましょう。', vi: 'Gặp nhau ở nhà ga nhé.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 7 ─────────────────────────
    {
      id: 'b7', title: 'Quà tặng', titleEn: 'プレゼント', icon: '🎁',
      goal: 'Nói làm bằng gì; cho, tặng, mượn và nhận; đã … chưa.',
      lessons: [
        {
          id: 'b7l1', title: 'Bằng cái gì?', titleEn: '〜で 〜ます・もう', icon: '🥢',
          goal: 'Dùng で (công cụ, ngôn ngữ); hỏi đã làm chưa với もう.',
          vocab: [
            { ja: 'はし', romaji: 'hashi', vi: 'đũa', emoji: '🥢' },
            { ja: 'スプーン', romaji: 'supūn', vi: 'thìa', emoji: '🥄' },
            { ja: 'ナイフ', romaji: 'naifu', vi: 'dao', emoji: '🔪' },
            { ja: '手', kana: 'て', romaji: 'te', vi: 'tay', emoji: '✋' },
            { ja: '切ります', kana: 'きります', romaji: 'kirimasu', vi: 'cắt', emoji: '✂️' },
            { ja: '送ります', kana: 'おくります', romaji: 'okurimasu', vi: 'gửi', emoji: '📤' },
            { ja: '電話します', kana: 'でんわします', romaji: 'denwa shimasu', vi: 'gọi điện thoại', emoji: '📞' },
            { ja: 'メール', romaji: 'mēru', vi: 'email, thư điện tử', emoji: '📧' },
            { ja: 'レポート', romaji: 'repōto', vi: 'báo cáo', emoji: '📑' },
            { ja: 'パソコン', romaji: 'pasokon', vi: 'máy tính cá nhân', emoji: '💻' },
            { ja: 'もう', romaji: 'mō', vi: 'đã … rồi', emoji: '✅' },
            { ja: 'まだ', romaji: 'mada', vi: 'chưa', emoji: '⏳' },
          ],
          grammar: {
            title: 'N で V / もう V ました',
            points: [
              '<b>N で</b> = bằng (công cụ, phương tiện): はし<b>で</b> 食べます, パソコン<b>で</b> 書きます.',
              'Hỏi nghĩa của từ: <b>「từ」は 〜語で 何ですか</b> (… trong tiếng … là gì?).',
              '<b>もう V ましたか</b>: đã … chưa? Trả lời: <b>はい、もう V ました</b> hoặc <b>いいえ、まだです</b>.',
            ],
            examples: [
              { ja: '手で 食べます。', kana: 'てで たべます。', romaji: 'te de tabemasu.', vi: 'Tôi ăn bằng tay.' },
              { ja: 'もう 電話しました。', kana: 'もう でんわしました。', romaji: 'mō denwa shimashita.', vi: 'Tôi đã gọi điện rồi.' },
            ],
          },
          sentences: [
            { ja: 'はしで ご飯を 食べます。', kana: 'はしで ごはんを たべます。', romaji: 'hashi de gohan o tabemasu.', vi: 'Tôi ăn cơm bằng đũa.' },
            { ja: 'ナイフで パンを 切ります。', kana: 'ナイフで パンを きります。', romaji: 'naifu de pan o kirimasu.', vi: 'Tôi cắt bánh mì bằng dao.' },
            { ja: 'パソコンで レポートを 書きます。', kana: 'パソコンで レポートを かきます。', romaji: 'pasokon de repōto o kakimasu.', vi: 'Tôi viết báo cáo bằng máy tính.' },
            { ja: '「ありがとう」は ベトナム語で 何ですか。', kana: '「ありがとう」は ベトナムごで なんですか。', romaji: '"arigatō" wa Betonamugo de nan desu ka.', vi: '"Arigatō" trong tiếng Việt là gì?' },
            { ja: 'もう メールを 送りましたか。', kana: 'もう メールを おくりましたか。', romaji: 'mō mēru o okurimashita ka.', vi: 'Bạn đã gửi email chưa?' },
            { ja: 'いいえ、まだです。', romaji: 'iie, mada desu.', vi: 'Chưa, tôi chưa gửi.' },
          ],
          reading: {
            title: 'Ăn bằng gì?',
            text: '鈴木：ランさん、ベトナムでも はしで 食べますか。\nラン：はい、はしで 食べます。スプーンも 使います。\n鈴木：もう 日本の すしを 食べましたか。\nラン：いいえ、まだです。',
            kana: 'すずき：ランさん、ベトナムでも はしで たべますか。\nラン：はい、はしで たべます。スプーンも つかいます。\nすずき：もう にほんの すしを たべましたか。\nラン：いいえ、まだです。',
            vi: 'Suzuki: Lan ơi, ở Việt Nam mọi người cũng ăn bằng đũa à?\nLan: Vâng, ăn bằng đũa ạ. Cũng dùng cả thìa nữa.\nSuzuki: Em đã ăn sushi của Nhật chưa?\nLan: Dạ chưa ạ.',
            questions: [
              { q: 'Ở Việt Nam người ta ăn bằng gì?', options: ['Đũa và thìa', 'Dao và nĩa', 'Tay', 'Chỉ dùng thìa'], answer: 0 },
              { q: 'Lan đã ăn sushi chưa?', options: ['Chưa', 'Rồi', 'Không thích ăn', 'Ăn mỗi ngày'], answer: 0 },
              { q: '"まだです" nghĩa là gì?', options: ['Chưa', 'Đã xong rồi', 'Cũng vậy', 'Không phải'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'はし___ ご飯を 食べます。', options: ['で', 'を', 'に'], answer: 0, vi: 'Tôi ăn cơm bằng đũa.' },
              { q: 'もう レポートを 書きましたか。—いいえ、___です。', options: ['まだ', 'もう', 'また'], answer: 0, vi: 'Bạn đã viết báo cáo chưa? — Chưa.' },
              { pick: true, options: ['「すし」は 英語で 何ですか。', '「すし」は 英語を 何ですか。', '「すし」は 英語に 何ですか。'], answer: 0, vi: '"Sushi" trong tiếng Anh là gì?' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền trợ từ thích hợp', before: 'パソコン', after: ' メールを 送ります。', answer: 'で', hint: '(bằng)', vi: 'Tôi gửi email bằng máy tính.' },
              { type: 'correct', wrong: 'ナイフを パンを 切ります。', answer: 'ナイフで パンを 切ります。', kana: 'ナイフで パンを きります。', vi: 'Tôi cắt bánh mì bằng dao.' },
            ],
          },
        },
        {
          id: 'b7l2', title: 'Cho và nhận', titleEn: 'あげます・もらいます', icon: '💐',
          goal: 'Nói tặng, cho mượn, dạy và nhận, mượn, học từ ai.',
          vocab: [
            { ja: 'あげます', romaji: 'agemasu', vi: 'cho, tặng', emoji: '🎁' },
            { ja: 'もらいます', romaji: 'moraimasu', vi: 'nhận', emoji: '🤲' },
            { ja: '貸します', kana: 'かします', romaji: 'kashimasu', vi: 'cho mượn', emoji: '📤' },
            { ja: '借ります', kana: 'かります', romaji: 'karimasu', vi: 'mượn', emoji: '📥' },
            { ja: '教えます', kana: 'おしえます', romaji: 'oshiemasu', vi: 'dạy, chỉ cho', emoji: '👩‍🏫' },
            { ja: '習います', kana: 'ならいます', romaji: 'naraimasu', vi: 'học (từ ai đó)', emoji: '🧑‍🎓' },
            { ja: '花', kana: 'はな', romaji: 'hana', vi: 'hoa', emoji: '💐' },
            { ja: 'シャツ', romaji: 'shatsu', vi: 'áo sơ mi', emoji: '👕' },
            { ja: 'プレゼント', romaji: 'purezento', vi: 'quà tặng', emoji: '🎀' },
            { ja: 'チョコレート', romaji: 'chokorēto', vi: 'sô-cô-la', emoji: '🍫' },
            { ja: '父', kana: 'ちち', romaji: 'chichi', vi: 'bố (của tôi)', emoji: '👨' },
            { ja: '母', kana: 'はは', romaji: 'haha', vi: 'mẹ (của tôi)', emoji: '👩' },
          ],
          grammar: {
            title: '(người) に N を あげます / もらいます',
            points: [
              '<b>(người) に N を あげます</b>: cho, tặng ai cái gì. Tương tự: 貸します (cho mượn), 教えます (dạy).',
              '<b>(người) に N を もらいます</b>: nhận cái gì từ ai. Tương tự: 借ります (mượn), 習います (học từ ai).',
              'Với あげます, <b>に</b> chỉ người nhận; với もらいます, <b>に</b> chỉ người cho.',
              'Nói về bố mẹ mình với người khác: <b>父</b> (chichi), <b>母</b> (haha). Bố mẹ người khác: お父さん, お母さん.',
            ],
            examples: [
              { ja: 'チョコレートを もらいました。', romaji: 'chokorēto o moraimashita.', vi: 'Tôi đã nhận được sô-cô-la.' },
              { ja: '友達に プレゼントを あげます。', kana: 'ともだちに プレゼントを あげます。', romaji: 'tomodachi ni purezento o agemasu.', vi: 'Tôi tặng quà cho bạn.' },
            ],
          },
          sentences: [
            { ja: '私は 母に 花を あげました。', kana: 'わたしは ははに はなを あげました。', romaji: 'watashi wa haha ni hana o agemashita.', vi: 'Tôi đã tặng hoa cho mẹ.' },
            { ja: '父に シャツを もらいました。', kana: 'ちちに シャツを もらいました。', romaji: 'chichi ni shatsu o moraimashita.', vi: 'Tôi đã nhận áo sơ mi từ bố.' },
            { ja: '田中さんに 本を 借りました。', kana: 'たなかさんに ほんを かりました。', romaji: 'Tanaka-san ni hon o karimashita.', vi: 'Tôi đã mượn sách của anh Tanaka.' },
            { ja: '鈴木さんに 傘を 貸しました。', kana: 'すずきさんに かさを かしました。', romaji: 'Suzuki-san ni kasa o kashimashita.', vi: 'Tôi đã cho chị Suzuki mượn ô.' },
            { ja: 'だれに 日本語を 習いましたか。', kana: 'だれに にほんごを ならいましたか。', romaji: 'dare ni nihongo o naraimashita ka.', vi: 'Bạn đã học tiếng Nhật với ai?' },
            { ja: 'ランさんに ベトナム語を 教えます。', kana: 'ランさんに ベトナムごを おしえます。', romaji: 'Ran-san ni Betonamugo o oshiemasu.', vi: 'Tôi dạy tiếng Việt cho Lan.' },
          ],
          reading: {
            title: 'Quà sinh nhật',
            text: 'ランさんは 先週 誕生日の プレゼントを もらいました。\nお母さんに シャツを もらいました。\n田中さんに 花を もらいました。\nランさんは 友達に チョコレートを あげました。',
            kana: 'ランさんは せんしゅう たんじょうびの プレゼントを もらいました。\nおかあさんに シャツを もらいました。\nたなかさんに はなを もらいました。\nランさんは ともだちに チョコレートを あげました。',
            vi: 'Tuần trước Lan nhận được quà sinh nhật.\nCô ấy nhận áo sơ mi từ mẹ.\nCô ấy nhận hoa từ anh Tanaka.\nLan đã tặng sô-cô-la cho bạn.',
            questions: [
              { q: 'Lan nhận gì từ mẹ?', options: ['Áo sơ mi', 'Hoa', 'Sô-cô-la', 'Sách'], answer: 0 },
              { q: 'Ai tặng hoa cho Lan?', options: ['Anh Tanaka', 'Mẹ Lan', 'Bạn của Lan', 'Chị Suzuki'], answer: 0 },
              { q: 'Lan tặng gì cho bạn?', options: ['Sô-cô-la', 'Hoa', 'Áo sơ mi', 'Cái ô'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '私は 母___ 花を あげました。', options: ['に', 'を', 'で'], answer: 0, vi: 'Tôi đã tặng hoa cho mẹ.' },
              { q: '父に シャツを ___。', options: ['もらいました', 'あげました', '貸しました'], answer: 0, vi: 'Tôi đã nhận áo sơ mi từ bố.' },
              { pick: true, options: ['田中さんに 本を 借りました。', '田中さんを 本を 借りました。', '田中さんで 本を 借りました。'], answer: 0, vi: 'Tôi đã mượn sách của anh Tanaka.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Viết động từ phù hợp', before: '鈴木さんに 傘を ', after: '。', answer: '貸しました', reading: 'かしました', hint: '(cho mượn – quá khứ)', vi: 'Tôi đã cho chị Suzuki mượn ô.' },
              { type: 'correct', wrong: '友達を プレゼントを あげます。', answer: '友達に プレゼントを あげます。', kana: 'ともだちに プレゼントを あげます。', vi: 'Tôi tặng quà cho bạn.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 8 ─────────────────────────
    {
      id: 'b8', title: 'Thành phố của tôi', titleEn: '〜は どんな 町ですか', icon: '🏙️',
      goal: 'Mô tả người, đồ vật, nơi chốn bằng tính từ.',
      lessons: [
        {
          id: 'b8l1', title: 'Tính từ đuôi い', titleEn: 'い形容詞', icon: '🌡️',
          goal: 'Dùng tính từ đuôi い ở dạng khẳng định và phủ định.',
          vocab: [
            { ja: '大きい', kana: 'おおきい', romaji: 'ōkii', vi: 'to, lớn', emoji: '🐘' },
            { ja: '小さい', kana: 'ちいさい', romaji: 'chiisai', vi: 'nhỏ, bé', emoji: '🐭' },
            { ja: '新しい', kana: 'あたらしい', romaji: 'atarashii', vi: 'mới', emoji: '✨' },
            { ja: '古い', kana: 'ふるい', romaji: 'furui', vi: 'cũ', emoji: '🏚️' },
            { ja: '高い', kana: 'たかい', romaji: 'takai', vi: 'cao; đắt', emoji: '🗼' },
            { ja: '安い', kana: 'やすい', romaji: 'yasui', vi: 'rẻ', emoji: '🏷️' },
            { ja: '暑い', kana: 'あつい', romaji: 'atsui', vi: 'nóng (thời tiết)', emoji: '🥵' },
            { ja: '寒い', kana: 'さむい', romaji: 'samui', vi: 'lạnh (thời tiết)', emoji: '🥶' },
            { ja: 'おいしい', romaji: 'oishii', vi: 'ngon', emoji: '😋' },
            { ja: '難しい', kana: 'むずかしい', romaji: 'muzukashii', vi: 'khó', emoji: '🤯' },
            { ja: 'とても', romaji: 'totemo', vi: 'rất', emoji: '💯' },
            { ja: 'あまり', romaji: 'amari', vi: 'không … lắm (đi với phủ định)', emoji: '🤏' },
          ],
          grammar: {
            title: 'Tính từ đuôi い',
            points: [
              'Tính từ đuôi <b>い</b> đứng trước danh từ: <b>大きい</b> 町 (thành phố lớn), hoặc cuối câu: 町は 大きい<b>です</b>.',
              'Phủ định: bỏ い, thêm <b>くないです</b>: 高い → 高<b>くないです</b>. Đặc biệt: いい → <b>よくないです</b>.',
              '<b>とても</b> đi với câu khẳng định (rất); <b>あまり</b> đi với câu phủ định (không … lắm).',
              '<b>高い</b> vừa là "cao" vừa là "đắt"; trái nghĩa: 低い (thấp), 安い (rẻ).',
            ],
            examples: [
              { ja: '富士山は 高いです。', kana: 'ふじさんは たかいです。', romaji: 'Fujisan wa takai desu.', vi: 'Núi Phú Sĩ cao.' },
              { ja: 'この 本は あまり 難しくないです。', kana: 'この ほんは あまり むずかしくないです。', romaji: 'kono hon wa amari muzukashikunai desu.', vi: 'Quyển sách này không khó lắm.' },
            ],
          },
          sentences: [
            { ja: 'この 時計は 高いです。', kana: 'この とけいは たかいです。', romaji: 'kono tokei wa takai desu.', vi: 'Chiếc đồng hồ này đắt.' },
            { ja: '日本語は 難しいです。', kana: 'にほんごは むずかしいです。', romaji: 'nihongo wa muzukashii desu.', vi: 'Tiếng Nhật khó.' },
            { ja: '今日は 寒いです。', kana: 'きょうは さむいです。', romaji: 'kyō wa samui desu.', vi: 'Hôm nay trời lạnh.' },
            { ja: 'これは 新しい 車です。', kana: 'これは あたらしい くるまです。', romaji: 'kore wa atarashii kuruma desu.', vi: 'Đây là chiếc ô tô mới.' },
            { ja: 'この ラーメンは とても おいしいです。', romaji: 'kono rāmen wa totemo oishii desu.', vi: 'Món ramen này rất ngon.' },
            { ja: 'あの レストランは あまり 安くないです。', kana: 'あの レストランは あまり やすくないです。', romaji: 'ano resutoran wa amari yasukunai desu.', vi: 'Nhà hàng kia không rẻ lắm.' },
          ],
          reading: {
            title: 'Kyoto có lớn không?',
            text: 'ラン：京都は 大きい 町ですか。\n田中：いいえ、あまり 大きくないです。古い 町です。\nラン：食べ物は おいしいですか。\n田中：ええ、とても おいしいです。でも ホテルは 高いです。',
            kana: 'ラン：きょうとは おおきい まちですか。\nたなか：いいえ、あまり おおきくないです。ふるい まちです。\nラン：たべものは おいしいですか。\nたなか：ええ、とても おいしいです。でも ホテルは たかいです。',
            vi: 'Lan: Kyoto có phải là thành phố lớn không ạ?\nTanaka: Không, không lớn lắm. Đó là một thành phố cổ.\nLan: Đồ ăn có ngon không ạ?\nTanaka: Có, rất ngon. Nhưng khách sạn thì đắt.',
            questions: [
              { q: 'Kyoto có lớn không?', options: ['Không lớn lắm', 'Rất lớn', 'Rất nhỏ', 'Không biết'], answer: 0 },
              { q: 'Đồ ăn ở Kyoto thế nào?', options: ['Rất ngon', 'Không ngon', 'Rẻ', 'Lạ'], answer: 0 },
              { q: 'Thứ gì ở Kyoto đắt?', options: ['Khách sạn', 'Đồ ăn', 'Tàu điện', 'Quà lưu niệm'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '今日は とても ___です。', options: ['寒い', '寒く', '寒いな'], answer: 0, vi: 'Hôm nay rất lạnh.' },
              { q: 'あの 店は あまり 安く___。', options: ['ないです', 'です', 'いです'], answer: 0, vi: 'Cửa hàng kia không rẻ lắm.' },
              { pick: true, options: ['これは 新しい 車です。', 'これは 新しいの 車です。', 'これは 新しな 車です。'], answer: 0, vi: 'Đây là chiếc ô tô mới.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia tính từ trong ngoặc', before: 'この 本は あまり ', after: '。', answer: '難しくないです', reading: 'むずかしくないです', hint: '(難しい → phủ định)', vi: 'Quyển sách này không khó lắm.' },
              { type: 'correct', wrong: '日本語は とても 難しくないです。', answer: '日本語は とても 難しいです。', kana: 'にほんごは とても むずかしいです。', vi: 'Tiếng Nhật rất khó.' },
            ],
          },
        },
        {
          id: 'b8l2', title: 'Tính từ đuôi な', titleEn: 'な形容詞・どんな', icon: '🌇',
          goal: 'Dùng tính từ đuôi な; hỏi どんな, どうですか.',
          vocab: [
            { ja: 'きれい', romaji: 'kirei', vi: 'đẹp; sạch', emoji: '🌷' },
            { ja: '静か', kana: 'しずか', romaji: 'shizuka', vi: 'yên tĩnh', emoji: '🤫' },
            { ja: 'にぎやか', romaji: 'nigiyaka', vi: 'náo nhiệt', emoji: '🎉' },
            { ja: '有名', kana: 'ゆうめい', romaji: 'yūmei', vi: 'nổi tiếng', emoji: '⭐' },
            { ja: '親切', kana: 'しんせつ', romaji: 'shinsetsu', vi: 'tốt bụng, tử tế', emoji: '🤗' },
            { ja: '元気', kana: 'げんき', romaji: 'genki', vi: 'khoẻ, khoẻ khoắn', emoji: '💪' },
            { ja: '便利', kana: 'べんり', romaji: 'benri', vi: 'tiện lợi', emoji: '🧰' },
            { ja: '暇', kana: 'ひま', romaji: 'hima', vi: 'rảnh rỗi', emoji: '🛋️' },
            { ja: '町', kana: 'まち', romaji: 'machi', vi: 'thành phố, thị trấn', emoji: '🏘️' },
            { ja: '山', kana: 'やま', romaji: 'yama', vi: 'núi', emoji: '⛰️' },
            { ja: 'どんな', romaji: 'donna', vi: 'như thế nào (loại gì)', emoji: '🤔' },
            { ja: 'どう', romaji: 'dō', vi: 'thế nào', emoji: '❔' },
          ],
          grammar: {
            title: 'Tính từ đuôi な / どんな',
            points: [
              'Tính từ đuôi <b>な</b>: thêm <b>な</b> khi đứng trước danh từ – 静か<b>な</b> 町; cuối câu chỉ cần です – 町は 静かです.',
              'Phủ định: <b>〜じゃ ありません</b> – 静かじゃ ありません. Chú ý: <b>きれい</b> là tính từ đuôi な dù kết thúc bằng い.',
              '<b>どんな N</b>: N như thế nào? – ハノイは どんな 町ですか.',
              '<b>N は どうですか</b>: hỏi cảm nhận, ý kiến về N.',
            ],
            examples: [
              { ja: '私は 元気です。', kana: 'わたしは げんきです。', romaji: 'watashi wa genki desu.', vi: 'Tôi khoẻ.' },
              { ja: '明日 暇ですか。', kana: 'あした ひまですか。', romaji: 'ashita hima desu ka.', vi: 'Ngày mai bạn có rảnh không?' },
            ],
          },
          sentences: [
            { ja: 'ハノイは にぎやかな 町です。', kana: 'ハノイは にぎやかな まちです。', romaji: 'Hanoi wa nigiyaka na machi desu.', vi: 'Hà Nội là thành phố náo nhiệt.' },
            { ja: 'この 公園は 静かです。', kana: 'この こうえんは しずかです。', romaji: 'kono kōen wa shizuka desu.', vi: 'Công viên này yên tĩnh.' },
            { ja: '鈴木さんは 親切な 人です。', kana: 'すずきさんは しんせつな ひとです。', romaji: 'Suzuki-san wa shinsetsu na hito desu.', vi: 'Chị Suzuki là người tốt bụng.' },
            { ja: '富士山は 有名な 山です。', kana: 'ふじさんは ゆうめいな やまです。', romaji: 'Fujisan wa yūmei na yama desu.', vi: 'Núi Phú Sĩ là ngọn núi nổi tiếng.' },
            { ja: '日本の 生活は どうですか。', kana: 'にほんの せいかつは どうですか。', romaji: 'Nihon no seikatsu wa dō desu ka.', vi: 'Cuộc sống ở Nhật thế nào?' },
            { ja: '地下鉄は 便利です。でも あまり 静かじゃ ありません。', kana: 'ちかてつは べんりです。でも あまり しずかじゃ ありません。', romaji: 'chikatetsu wa benri desu. demo amari shizuka ja arimasen.', vi: 'Tàu điện ngầm tiện lợi, nhưng không yên tĩnh lắm.' },
          ],
          reading: {
            title: 'Hà Nội như thế nào?',
            text: '鈴木：ランさん、ハノイは どんな 町ですか。\nラン：にぎやかな 町です。でも 湖の 公園は 静かです。\n鈴木：食べ物は どうですか。\nラン：とても おいしいです。フォーは 有名です。\n鈴木：ハノイの 人は 親切ですか。\nラン：はい、とても 親切です。',
            kana: 'すずき：ランさん、ハノイは どんな まちですか。\nラン：にぎやかな まちです。でも みずうみの こうえんは しずかです。\nすずき：たべものは どうですか。\nラン：とても おいしいです。フォーは ゆうめいです。\nすずき：ハノイの ひとは しんせつですか。\nラン：はい、とても しんせつです。',
            vi: 'Suzuki: Lan ơi, Hà Nội là thành phố như thế nào?\nLan: Là một thành phố náo nhiệt. Nhưng công viên bên hồ thì yên tĩnh ạ.\nSuzuki: Đồ ăn thế nào?\nLan: Rất ngon ạ. Phở thì nổi tiếng.\nSuzuki: Người Hà Nội có tốt bụng không?\nLan: Có, rất tốt bụng ạ.',
            questions: [
              { q: 'Hà Nội là thành phố như thế nào?', options: ['Náo nhiệt', 'Yên tĩnh', 'Nhỏ bé', 'Mới xây'], answer: 0 },
              { q: 'Công viên bên hồ thế nào?', options: ['Yên tĩnh', 'Náo nhiệt', 'Đắt đỏ', 'Mới'], answer: 0 },
              { q: 'Theo Lan, người Hà Nội thế nào?', options: ['Rất tốt bụng', 'Không thân thiện', 'Rất bận', 'Nổi tiếng'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'ハノイは にぎやか___ 町です。', options: ['な', 'の', 'い'], answer: 0, vi: 'Hà Nội là thành phố náo nhiệt.' },
              { q: 'この 公園は あまり 静か___。', options: ['じゃ ありません', 'くないです', 'です'], answer: 0, vi: 'Công viên này không yên tĩnh lắm.' },
              { pick: true, options: ['富士山は 有名な 山です。', '富士山は 有名 山です。', '富士山は 有名い 山です。'], answer: 0, vi: 'Núi Phú Sĩ là ngọn núi nổi tiếng.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền từ để hỏi', before: '京都は ', after: ' 町ですか。', answer: 'どんな', hint: '(như thế nào)', vi: 'Kyoto là thành phố như thế nào?' },
              { type: 'correct', wrong: '鈴木さんは 親切 人です。', answer: '鈴木さんは 親切な 人です。', kana: 'すずきさんは しんせつな ひとです。', vi: 'Chị Suzuki là người tốt bụng.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 9 ─────────────────────────
    {
      id: 'b9', title: 'Sở thích', titleEn: '〜が 好きです', icon: '🎨',
      goal: 'Nói mình thích, giỏi, hiểu gì; hỏi và nói lý do.',
      lessons: [
        {
          id: 'b9l1', title: 'Thích, giỏi, hiểu', titleEn: '〜が 好きです・〜が わかります', icon: '❤️',
          goal: 'Dùng が với 好き, 上手, わかります.',
          vocab: [
            { ja: '好き', kana: 'すき', romaji: 'suki', vi: 'thích', emoji: '❤️' },
            { ja: '嫌い', kana: 'きらい', romaji: 'kirai', vi: 'ghét, không thích', emoji: '💔' },
            { ja: '上手', kana: 'じょうず', romaji: 'jōzu', vi: 'giỏi', emoji: '🏅' },
            { ja: '下手', kana: 'へた', romaji: 'heta', vi: 'kém, dở', emoji: '😅' },
            { ja: 'わかります', romaji: 'wakarimasu', vi: 'hiểu, biết', emoji: '💡' },
            { ja: '料理', kana: 'りょうり', romaji: 'ryōri', vi: 'món ăn; nấu ăn', emoji: '🍳' },
            { ja: 'スポーツ', romaji: 'supōtsu', vi: 'thể thao', emoji: '🏃' },
            { ja: '歌', kana: 'うた', romaji: 'uta', vi: 'bài hát', emoji: '🎤' },
            { ja: '絵', kana: 'え', romaji: 'e', vi: 'tranh, bức vẽ', emoji: '🎨' },
            { ja: '漢字', kana: 'かんじ', romaji: 'kanji', vi: 'chữ Hán', emoji: '🈷️' },
            { ja: 'ひらがな', romaji: 'hiragana', vi: 'chữ hiragana', emoji: 'あ' },
            { ja: '少し', kana: 'すこし', romaji: 'sukoshi', vi: 'một chút', emoji: '🤏' },
          ],
          grammar: {
            title: 'N が 好きです / 上手です / わかります',
            points: [
              'Với <b>好き</b> (thích), <b>嫌い</b> (ghét), <b>上手</b> (giỏi), <b>下手</b> (dở), <b>わかります</b> (hiểu): đối tượng đi với <b>が</b>, không dùng を.',
              '上手 dùng để <b>khen người khác</b>; nói về mình thì khiêm tốn: 少し…, あまり 上手じゃ ありません.',
              'Mức độ hiểu: よく わかります (hiểu rõ), 少し わかります (hiểu một chút), 全然 わかりません (hoàn toàn không hiểu).',
              '<b>どんな N が 好きですか</b>: bạn thích loại N nào?',
            ],
            examples: [
              { ja: '私は 絵が 好きです。', kana: 'わたしは えが すきです。', romaji: 'watashi wa e ga suki desu.', vi: 'Tôi thích tranh.' },
              { ja: 'ひらがなが わかります。', romaji: 'hiragana ga wakarimasu.', vi: 'Tôi biết chữ hiragana.' },
            ],
          },
          sentences: [
            { ja: '私は 音楽が 好きです。', kana: 'わたしは おんがくが すきです。', romaji: 'watashi wa ongaku ga suki desu.', vi: 'Tôi thích âm nhạc.' },
            { ja: '田中さんは 料理が 上手です。', kana: 'たなかさんは りょうりが じょうずです。', romaji: 'Tanaka-san wa ryōri ga jōzu desu.', vi: 'Anh Tanaka nấu ăn giỏi.' },
            { ja: '私は 歌が 下手です。', kana: 'わたしは うたが へたです。', romaji: 'watashi wa uta ga heta desu.', vi: 'Tôi hát dở.' },
            { ja: '漢字が わかりますか。', kana: 'かんじが わかりますか。', romaji: 'kanji ga wakarimasu ka.', vi: 'Bạn có hiểu chữ Hán không?' },
            { ja: '少し わかります。', kana: 'すこし わかります。', romaji: 'sukoshi wakarimasu.', vi: 'Tôi hiểu một chút.' },
            { ja: 'どんな スポーツが 好きですか。', kana: 'どんな スポーツが すきですか。', romaji: 'donna supōtsu ga suki desu ka.', vi: 'Bạn thích môn thể thao nào?' },
          ],
          reading: {
            title: 'Sở thích của Lan',
            text: '田中：ランさんは どんな スポーツが 好きですか。\nラン：テニスが 好きです。でも あまり 上手じゃ ありません。\n田中：日本の 歌が わかりますか。\nラン：少し わかります。日本の 歌が 大好きです。',
            kana: 'たなか：ランさんは どんな スポーツが すきですか。\nラン：テニスが すきです。でも あまり じょうずじゃ ありません。\nたなか：にほんの うたが わかりますか。\nラン：すこし わかります。にほんの うたが だいすきです。',
            vi: 'Tanaka: Lan thích môn thể thao nào?\nLan: Em thích quần vợt. Nhưng em chơi không giỏi lắm.\nTanaka: Em có hiểu bài hát tiếng Nhật không?\nLan: Em hiểu một chút. Em rất thích bài hát Nhật.',
            questions: [
              { q: 'Lan thích môn thể thao nào?', options: ['Quần vợt', 'Bóng đá', 'Bơi lội', 'Bóng chày'], answer: 0 },
              { q: 'Lan chơi quần vợt thế nào?', options: ['Không giỏi lắm', 'Rất giỏi', 'Chưa chơi bao giờ', 'Giỏi nhất lớp'], answer: 0 },
              { q: 'Lan hiểu bài hát tiếng Nhật đến mức nào?', options: ['Hiểu một chút', 'Hiểu hết', 'Hoàn toàn không hiểu', 'Không thích nghe'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '私は 音楽___ 好きです。', options: ['が', 'を', 'で'], answer: 0, vi: 'Tôi thích âm nhạc.' },
              { q: '漢字が ___か。—少し わかります。', options: ['わかります', '好きです', '上手です'], answer: 0, vi: 'Bạn có hiểu chữ Hán không? — Tôi hiểu một chút.' },
              { pick: true, options: ['田中さんは 料理が 上手です。', '田中さんは 料理を 上手です。', '田中さんは 料理に 上手です。'], answer: 0, vi: 'Anh Tanaka nấu ăn giỏi.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền trợ từ thích hợp', before: '私は 歌', after: ' 下手です。', answer: 'が', hint: '(trợ từ đi với 上手 / 下手)', vi: 'Tôi hát dở.' },
              { type: 'correct', wrong: 'ひらがなを わかります。', answer: 'ひらがなが わかります。', kana: 'ひらがなが わかります。', vi: 'Tôi biết chữ hiragana.' },
            ],
          },
        },
        {
          id: 'b9l2', title: 'Vì sao?', titleEn: 'どうして・〜から', icon: '🤷',
          goal: 'Hỏi lý do với どうして, trả lời với 〜から.',
          vocab: [
            { ja: 'どうして', romaji: 'dōshite', vi: 'tại sao', emoji: '❓' },
            { ja: '用事', kana: 'ようじ', romaji: 'yōji', vi: 'việc bận', emoji: '📌' },
            { ja: '時間', kana: 'じかん', romaji: 'jikan', vi: 'thời gian', emoji: '⏳' },
            { ja: 'お金', kana: 'おかね', romaji: 'okane', vi: 'tiền', emoji: '💴' },
            { ja: '約束', kana: 'やくそく', romaji: 'yakusoku', vi: 'cuộc hẹn, lời hứa', emoji: '🤙' },
            { ja: 'アルバイト', romaji: 'arubaito', vi: 'việc làm thêm', emoji: '🧑‍🍳' },
            { ja: '風邪', kana: 'かぜ', romaji: 'kaze', vi: 'cảm lạnh', emoji: '🤧' },
            { ja: '忙しい', kana: 'いそがしい', romaji: 'isogashii', vi: 'bận rộn', emoji: '🏃' },
            { ja: '残念', kana: 'ざんねん', romaji: 'zannen', vi: 'đáng tiếc, tiếc quá', emoji: '😞' },
            { ja: 'たくさん', romaji: 'takusan', vi: 'nhiều', emoji: '📚' },
            { ja: '全然', kana: 'ぜんぜん', romaji: 'zenzen', vi: 'hoàn toàn (không)', emoji: '🚫' },
            { ja: 'よく', romaji: 'yoku', vi: 'rõ; hay, thường', emoji: '👌' },
          ],
          grammar: {
            title: 'どうして / 〜から',
            points: [
              '<b>Câu 1 から、câu 2</b>: vì câu 1 nên câu 2. から đứng <b>sau</b> lý do.',
              'Hỏi lý do: <b>どうして …か</b>. Trả lời bằng <b>…から</b> (vì …).',
              '<b>N が あります</b>: có (việc, thời gian, tiền…): 用事が あります, 時間が ありません.',
              'Nghe lý do từ chối, người Nhật hay đáp: <b>そうですか。残念ですね</b> (Thế à, tiếc quá nhỉ).',
            ],
            examples: [
              { ja: '約束が ありますから。', kana: 'やくそくが ありますから。', romaji: 'yakusoku ga arimasu kara.', vi: 'Vì tôi có hẹn.' },
              { ja: 'アルバイトが ありますから、行きません。', kana: 'アルバイトが ありますから、いきません。', romaji: 'arubaito ga arimasu kara, ikimasen.', vi: 'Vì có việc làm thêm nên tôi không đi.' },
            ],
          },
          sentences: [
            { ja: 'どうして 来ませんでしたか。', kana: 'どうして きませんでしたか。', romaji: 'dōshite kimasen deshita ka.', vi: 'Tại sao bạn đã không đến?' },
            { ja: '用事が ありましたから。', kana: 'ようじが ありましたから。', romaji: 'yōji ga arimashita kara.', vi: 'Vì tôi có việc bận.' },
            { ja: '時間が ありませんから、タクシーで 行きます。', kana: 'じかんが ありませんから、タクシーで いきます。', romaji: 'jikan ga arimasen kara, takushī de ikimasu.', vi: 'Vì không có thời gian nên tôi đi taxi.' },
            { ja: '今日は 忙しいですから、行きません。', kana: 'きょうは いそがしいですから、いきません。', romaji: 'kyō wa isogashii desu kara, ikimasen.', vi: 'Hôm nay tôi bận nên không đi.' },
            { ja: 'お金が 全然 ありません。', kana: 'おかねが ぜんぜん ありません。', romaji: 'okane ga zenzen arimasen.', vi: 'Tôi hoàn toàn không có tiền.' },
            { ja: '風邪ですから、休みます。', kana: 'かぜですから、やすみます。', romaji: 'kaze desu kara, yasumimasu.', vi: 'Vì bị cảm nên tôi nghỉ.' },
          ],
          reading: {
            title: 'Không đến được bữa tiệc',
            text: '田中：ランさん、昨日 どうして パーティーに 来ませんでしたか。\nラン：すみません。アルバイトが ありましたから。\n田中：そうですか。残念ですね。\nラン：来週の パーティーは 行きます。',
            kana: 'たなか：ランさん、きのう どうして パーティーに きませんでしたか。\nラン：すみません。アルバイトが ありましたから。\nたなか：そうですか。ざんねんですね。\nラン：らいしゅうの パーティーは いきます。',
            vi: 'Tanaka: Lan ơi, hôm qua sao em không đến bữa tiệc?\nLan: Em xin lỗi. Vì em có việc làm thêm ạ.\nTanaka: Thế à. Tiếc quá nhỉ.\nLan: Bữa tiệc tuần sau thì em sẽ đi ạ.',
            questions: [
              { q: 'Vì sao Lan không đến bữa tiệc?', options: ['Có việc làm thêm', 'Bị cảm', 'Không có tiền', 'Quên mất'], answer: 0 },
              { q: 'Tanaka nói gì khi nghe lý do?', options: ['Tiếc quá nhỉ', 'Không sao đâu', 'Tại sao vậy?', 'Cảm ơn'], answer: 0 },
              { q: 'Lan sẽ đi bữa tiệc nào?', options: ['Bữa tiệc tuần sau', 'Bữa tiệc hôm nay', 'Bữa tiệc hôm qua', 'Không đi bữa nào'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '時間が ありません___、タクシーで 行きます。', options: ['から', 'まで', 'でも'], answer: 0, vi: 'Vì không có thời gian nên tôi đi taxi.' },
              { q: '___ 来ませんでしたか。—用事が ありましたから。', options: ['どうして', 'いつ', 'どこ'], answer: 0, vi: 'Tại sao bạn đã không đến? — Vì tôi có việc bận.' },
              { pick: true, options: ['お金が 全然 ありません。', 'お金が 全然 あります。', 'お金を 全然 ありません。'], answer: 0, vi: 'Tôi hoàn toàn không có tiền.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền từ thích hợp', before: '風邪です', after: '、休みます。', answer: 'から', hint: '(vì)', vi: 'Vì bị cảm nên tôi nghỉ.' },
              { type: 'correct', wrong: '約束を あります。', answer: '約束が あります。', kana: 'やくそくが あります。', vi: 'Tôi có hẹn.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 10 ─────────────────────────
    {
      id: 'b10', title: 'Có gì, ở đâu?', titleEn: '〜に 〜が あります', icon: '📦',
      goal: 'Nói ở đâu có gì / có ai, và người, vật ở vị trí nào.',
      lessons: [
        {
          id: 'b10l1', title: 'Có (đồ vật, người)', titleEn: 'あります・います', icon: '🐈',
          goal: 'Phân biệt あります và います; liệt kê với や … など.',
          vocab: [
            { ja: 'あります', romaji: 'arimasu', vi: 'có (đồ vật, cây cối)', emoji: '📦' },
            { ja: 'います', romaji: 'imasu', vi: 'có (người, động vật)', emoji: '🧍' },
            { ja: '男の人', kana: 'おとこのひと', romaji: 'otoko no hito', vi: 'người đàn ông', emoji: '👨' },
            { ja: '女の人', kana: 'おんなのひと', romaji: 'onna no hito', vi: 'người phụ nữ', emoji: '👩' },
            { ja: '子ども', kana: 'こども', romaji: 'kodomo', vi: 'trẻ em', emoji: '🧒' },
            { ja: '犬', kana: 'いぬ', romaji: 'inu', vi: 'con chó', emoji: '🐕' },
            { ja: '猫', kana: 'ねこ', romaji: 'neko', vi: 'con mèo', emoji: '🐈' },
            { ja: '木', kana: 'き', romaji: 'ki', vi: 'cái cây', emoji: '🌳' },
            { ja: '机', kana: 'つくえ', romaji: 'tsukue', vi: 'cái bàn (học, làm việc)', emoji: '🪑' },
            { ja: '冷蔵庫', kana: 'れいぞうこ', romaji: 'reizōko', vi: 'tủ lạnh', emoji: '🧊' },
            { ja: '箱', kana: 'はこ', romaji: 'hako', vi: 'cái hộp', emoji: '🎁' },
            { ja: 'いろいろ', romaji: 'iroiro', vi: 'nhiều loại, đủ thứ', emoji: '🌈' },
          ],
          grammar: {
            title: '(nơi) に N が あります / います',
            points: [
              '<b>あります</b> dùng cho đồ vật, cây cối; <b>います</b> dùng cho người và động vật.',
              '<b>(nơi) に N が あります / います</b>: ở … có N. Hỏi: <b>何が ありますか</b> / <b>だれが いますか</b> (何 ở đây đọc là <b>なに</b>).',
              '<b>N1 や N2 (など)</b>: liệt kê vài thứ tiêu biểu (… và …, v.v.). <b>と</b> thì liệt kê đầy đủ.',
            ],
            examples: [
              { ja: '机に 箱が あります。', kana: 'つくえに はこが あります。', romaji: 'tsukue ni hako ga arimasu.', vi: 'Trên bàn có một cái hộp.' },
              { ja: 'いろいろな 店が あります。', kana: 'いろいろな みせが あります。', romaji: 'iroiro na mise ga arimasu.', vi: 'Có nhiều loại cửa hàng.' },
            ],
          },
          sentences: [
            { ja: 'あそこに 男の人が います。', kana: 'あそこに おとこのひとが います。', romaji: 'asoko ni otoko no hito ga imasu.', vi: 'Ở đằng kia có một người đàn ông.' },
            { ja: '公園に 子どもが います。', kana: 'こうえんに こどもが います。', romaji: 'kōen ni kodomo ga imasu.', vi: 'Ở công viên có trẻ em.' },
            { ja: '冷蔵庫に 何が ありますか。', kana: 'れいぞうこに なにが ありますか。', romaji: 'reizōko ni nani ga arimasu ka.', vi: 'Trong tủ lạnh có gì?' },
            { ja: 'ビールや ジュースなどが あります。', romaji: 'bīru ya jūsu nado ga arimasu.', vi: 'Có bia, nước ép, v.v.' },
            { ja: 'うちに 猫が います。', kana: 'うちに ねこが います。', romaji: 'uchi ni neko ga imasu.', vi: 'Nhà tôi có mèo.' },
            { ja: '庭に 大きい 木が あります。', kana: 'にわに おおきい きが あります。', romaji: 'niwa ni ōkii ki ga arimasu.', vi: 'Trong vườn có một cái cây lớn.' },
          ],
          reading: {
            title: 'Phòng của Lan',
            text: 'ランさんの 部屋に 机と ベッドが あります。\n机に パソコンや 本などが あります。\n窓の 外に 大きい 木が あります。\n木の 下に 猫が います。',
            kana: 'ランさんの へやに つくえと ベッドが あります。\nつくえに パソコンや ほんなどが あります。\nまどの そとに おおきい きが あります。\nきの したに ねこが います。',
            vi: 'Trong phòng Lan có bàn học và giường.\nTrên bàn có máy tính, sách, v.v.\nNgoài cửa sổ có một cái cây lớn.\nDưới gốc cây có một con mèo.',
            questions: [
              { q: 'Trong phòng Lan có gì?', options: ['Bàn học và giường', 'Tủ lạnh và TV', 'Bàn và ghế sofa', 'Chỉ có giường'], answer: 0 },
              { q: 'Ngoài cửa sổ có gì?', options: ['Một cái cây lớn', 'Một con chó', 'Một chiếc ô tô', 'Một công viên'], answer: 0 },
              { q: 'Con mèo ở đâu?', options: ['Dưới gốc cây', 'Trên bàn', 'Trong phòng', 'Trên giường'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '公園に 子どもが ___。', options: ['います', 'あります', 'です'], answer: 0, vi: 'Ở công viên có trẻ em.' },
              { q: '冷蔵庫に ビール___ ジュースなどが あります。', options: ['や', 'が', 'を'], answer: 0, vi: 'Trong tủ lạnh có bia, nước ép, v.v.' },
              { pick: true, options: ['うちに 猫が います。', 'うちに 猫が あります。', 'うちを 猫が います。'], answer: 0, vi: 'Nhà tôi có mèo.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền động từ thích hợp', before: '庭に 大きい 木が ', after: '。', answer: 'あります', hint: '(có – đồ vật, cây cối)', vi: 'Trong vườn có một cái cây lớn.' },
              { type: 'correct', wrong: 'あそこに 女の人が あります。', answer: 'あそこに 女の人が います。', kana: 'あそこに おんなのひとが います。', vi: 'Ở đằng kia có một người phụ nữ.' },
            ],
          },
        },
        {
          id: 'b10l2', title: 'Trên, dưới, trong', titleEn: '上・下・中', icon: '🧭',
          goal: 'Nói vị trí với N1 の 上 / 下 / 中 / 隣…',
          vocab: [
            { ja: '上', kana: 'うえ', romaji: 'ue', vi: 'trên', emoji: '⬆️' },
            { ja: '下', kana: 'した', romaji: 'shita', vi: 'dưới', emoji: '⬇️' },
            { ja: '前', kana: 'まえ', romaji: 'mae', vi: 'trước', emoji: '⏩' },
            { ja: '後ろ', kana: 'うしろ', romaji: 'ushiro', vi: 'sau, đằng sau', emoji: '⏪' },
            { ja: '右', kana: 'みぎ', romaji: 'migi', vi: 'bên phải', emoji: '➡️' },
            { ja: '左', kana: 'ひだり', romaji: 'hidari', vi: 'bên trái', emoji: '⬅️' },
            { ja: '中', kana: 'なか', romaji: 'naka', vi: 'trong', emoji: '📥' },
            { ja: '外', kana: 'そと', romaji: 'soto', vi: 'ngoài', emoji: '🌳' },
            { ja: '隣', kana: 'となり', romaji: 'tonari', vi: 'bên cạnh', emoji: '↔️' },
            { ja: '近く', kana: 'ちかく', romaji: 'chikaku', vi: 'gần, chỗ gần', emoji: '📍' },
            { ja: '間', kana: 'あいだ', romaji: 'aida', vi: 'ở giữa', emoji: '⏸️' },
            { ja: '本屋', kana: 'ほんや', romaji: "hon'ya", vi: 'hiệu sách', emoji: '📚' },
          ],
          grammar: {
            title: 'N は (nơi) に あります / います; N1 の 上 / 下 …',
            points: [
              '<b>N は (nơi) に あります / います</b>: N ở đâu (N đã được nhắc đến). Có thể nói gọn: N は (nơi) です.',
              'Vị trí: <b>N1 の 上 / 下 / 前 / 後ろ / 中 / 外 / 隣 / 近く</b>: 机<b>の 上</b> (trên bàn).',
              '<b>N1 と N2 の 間</b>: ở giữa N1 và N2.',
              'So sánh: 机の 上に 本が あります (Trên bàn <b>có</b> sách) / 本は 机の 上に あります (Sách <b>ở</b> trên bàn).',
            ],
            examples: [
              { ja: 'かばんは いすの 下に あります。', kana: 'かばんは いすの したに あります。', romaji: 'kaban wa isu no shita ni arimasu.', vi: 'Cái cặp ở dưới ghế.' },
              { ja: '銀行の 前に 車が あります。', kana: 'ぎんこうの まえに くるまが あります。', romaji: 'ginkō no mae ni kuruma ga arimasu.', vi: 'Trước ngân hàng có một chiếc ô tô.' },
            ],
          },
          sentences: [
            { ja: '本は 机の 上に あります。', kana: 'ほんは つくえの うえに あります。', romaji: 'hon wa tsukue no ue ni arimasu.', vi: 'Quyển sách ở trên bàn.' },
            { ja: '猫は 箱の 中に います。', kana: 'ねこは はこの なかに います。', romaji: 'neko wa hako no naka ni imasu.', vi: 'Con mèo ở trong hộp.' },
            { ja: '郵便局は 銀行の 隣です。', kana: 'ゆうびんきょくは ぎんこうの となりです。', romaji: 'yūbinkyoku wa ginkō no tonari desu.', vi: 'Bưu điện ở cạnh ngân hàng.' },
            { ja: '駅の 近くに 本屋が あります。', kana: 'えきの ちかくに ほんやが あります。', romaji: "eki no chikaku ni hon'ya ga arimasu.", vi: 'Gần nhà ga có một hiệu sách.' },
            { ja: '田中さんは 鈴木さんの 右に います。', kana: 'たなかさんは すずきさんの みぎに います。', romaji: 'Tanaka-san wa Suzuki-san no migi ni imasu.', vi: 'Anh Tanaka ở bên phải chị Suzuki.' },
            { ja: 'スーパーは 公園と 駅の 間に あります。', kana: 'スーパーは こうえんと えきの あいだに あります。', romaji: 'sūpā wa kōen to eki no aida ni arimasu.', vi: 'Siêu thị ở giữa công viên và nhà ga.' },
          ],
          reading: {
            title: 'Tìm chìa khoá',
            text: 'ラン：鈴木さん、私の 鍵は どこに ありますか。\n鈴木：机の 上に ありませんか。\nラン：ありません。\n鈴木：じゃ、かばんの 中は？\nラン：あ、ありました。かばんの 中に ありました。',
            kana: 'ラン：すずきさん、わたしの かぎは どこに ありますか。\nすずき：つくえの うえに ありませんか。\nラン：ありません。\nすずき：じゃ、かばんの なかは？\nラン：あ、ありました。かばんの なかに ありました。',
            vi: 'Lan: Chị Suzuki ơi, chìa khoá của em ở đâu ạ?\nSuzuki: Không có ở trên bàn à?\nLan: Không có ạ.\nSuzuki: Vậy trong cặp thì sao?\nLan: A, có rồi ạ. Nó ở trong cặp.',
            questions: [
              { q: 'Lan đang tìm gì?', options: ['Chìa khoá', 'Cái cặp', 'Điện thoại', 'Quyển sách'], answer: 0 },
              { q: 'Chìa khoá có ở trên bàn không?', options: ['Không', 'Có', 'Không biết', 'Ở dưới bàn'], answer: 0 },
              { q: 'Cuối cùng chìa khoá ở đâu?', options: ['Trong cặp', 'Trên bàn', 'Dưới ghế', 'Ngoài cửa'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '本は 机___ 上に あります。', options: ['の', 'に', 'が'], answer: 0, vi: 'Quyển sách ở trên bàn.' },
              { q: '駅の 近く___ 本屋が あります。', options: ['に', 'を', 'で'], answer: 0, vi: 'Gần nhà ga có một hiệu sách.' },
              { pick: true, options: ['スーパーは 公園と 駅の 間に あります。', 'スーパーは 公園と 駅に 間が あります。', 'スーパーは 公園と 駅の 間を あります。'], answer: 0, vi: 'Siêu thị ở giữa công viên và nhà ga.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền từ chỉ vị trí', before: '猫は 箱の ', after: 'に います。', answer: '中', reading: 'なか', hint: '(trong)', vi: 'Con mèo ở trong hộp.' },
              { type: 'correct', wrong: '郵便局は 銀行に 隣です。', answer: '郵便局は 銀行の 隣です。', kana: 'ゆうびんきょくは ぎんこうの となりです。', vi: 'Bưu điện ở cạnh ngân hàng.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 11 ─────────────────────────
    {
      id: 'b11', title: 'Đếm số lượng', titleEn: 'いくつ ありますか', icon: '🔢',
      goal: 'Đếm đồ vật, người; nói tần suất và thời gian bao lâu.',
      lessons: [
        {
          id: 'b11l1', title: 'Đếm đồ vật', titleEn: '〜つ・〜枚・〜台', icon: '🍎',
          goal: 'Đếm với つ, 枚, 台; mua hàng với "(số lượng) ください".',
          vocab: [
            { ja: '一つ', kana: 'ひとつ', romaji: 'hitotsu', vi: 'một cái (đồ vật)', emoji: '1️⃣' },
            { ja: '二つ', kana: 'ふたつ', romaji: 'futatsu', vi: 'hai cái', emoji: '2️⃣' },
            { ja: '三つ', kana: 'みっつ', romaji: 'mittsu', vi: 'ba cái', emoji: '3️⃣' },
            { ja: 'いくつ', romaji: 'ikutsu', vi: 'mấy cái', emoji: '❓' },
            { ja: '一枚', kana: 'いちまい', romaji: 'ichimai', vi: 'một tờ, một tấm', emoji: '📄' },
            { ja: '何枚', kana: 'なんまい', romaji: 'nanmai', vi: 'mấy tờ, mấy tấm', emoji: '🗂️' },
            { ja: '一台', kana: 'いちだい', romaji: 'ichidai', vi: 'một chiếc (máy, xe)', emoji: '🚙' },
            { ja: '何台', kana: 'なんだい', romaji: 'nandai', vi: 'mấy chiếc', emoji: '🚗' },
            { ja: '切手', kana: 'きって', romaji: 'kitte', vi: 'tem thư', emoji: '📮' },
            { ja: '封筒', kana: 'ふうとう', romaji: 'fūtō', vi: 'phong bì', emoji: '✉️' },
            { ja: 'りんご', romaji: 'ringo', vi: 'quả táo', emoji: '🍎' },
            { ja: 'はがき', romaji: 'hagaki', vi: 'bưu thiếp', emoji: '💌' },
          ],
          grammar: {
            title: 'Đếm số lượng: 〜つ / 〜枚 / 〜台',
            points: [
              'Đồ vật nói chung đếm bằng <b>つ</b>: 一つ, 二つ, 三つ, 四つ (よっつ), 五つ (いつつ)… đến 十 (とお). Hỏi: <b>いくつ</b>.',
              'Vật mỏng, phẳng (giấy, tem, áo) đếm bằng <b>枚</b> (まい); máy móc, xe cộ đếm bằng <b>台</b> (だい).',
              'Số lượng đứng <b>ngay trước động từ</b> và không có trợ từ: りんごを <b>三つ</b> 買います.',
              'Mua hàng: <b>N を (số lượng) ください</b>.',
            ],
            examples: [
              { ja: 'パソコンが 一台 あります。', kana: 'パソコンが いちだい あります。', romaji: 'pasokon ga ichidai arimasu.', vi: 'Có một chiếc máy tính.' },
              { ja: 'りんごを 二つ 買いました。', kana: 'りんごを ふたつ かいました。', romaji: 'ringo o futatsu kaimashita.', vi: 'Tôi đã mua hai quả táo.' },
            ],
          },
          sentences: [
            { ja: 'りんごを 三つ ください。', kana: 'りんごを みっつ ください。', romaji: 'ringo o mittsu kudasai.', vi: 'Cho tôi ba quả táo.' },
            { ja: 'みかんは いくつ ありますか。', romaji: 'mikan wa ikutsu arimasu ka.', vi: 'Có mấy quả quýt?' },
            { ja: '八十円の 切手を 五枚 ください。', kana: 'はちじゅうえんの きってを ごまい ください。', romaji: 'hachijū en no kitte o gomai kudasai.', vi: 'Cho tôi 5 con tem loại 80 yên.' },
            { ja: '封筒を 一枚 ください。', kana: 'ふうとうを いちまい ください。', romaji: 'fūtō o ichimai kudasai.', vi: 'Cho tôi một chiếc phong bì.' },
            { ja: 'うちに 車が 二台 あります。', kana: 'うちに くるまが にだい あります。', romaji: 'uchi ni kuruma ga nidai arimasu.', vi: 'Nhà tôi có hai chiếc ô tô.' },
            { ja: 'はがきは 何枚 ありますか。', kana: 'はがきは なんまい ありますか。', romaji: 'hagaki wa nanmai arimasu ka.', vi: 'Có mấy tấm bưu thiếp?' },
          ],
          reading: {
            title: 'Ở bưu điện',
            text: 'ラン：すみません。八十円の 切手を 五枚 ください。\n局員：はい。それから？\nラン：はがきを 三枚と 封筒を 一枚 ください。\n局員：全部で 七百円です。',
            kana: 'ラン：すみません。はちじゅうえんの きってを ごまい ください。\nきょくいん：はい。それから？\nラン：はがきを さんまいと ふうとうを いちまい ください。\nきょくいん：ぜんぶで ななひゃくえんです。',
            vi: 'Lan: Xin lỗi. Cho tôi 5 con tem loại 80 yên.\nNhân viên: Vâng. Còn gì nữa không ạ?\nLan: Cho tôi 3 tấm bưu thiếp và 1 chiếc phong bì.\nNhân viên: Tất cả là 700 yên.',
            questions: [
              { q: 'Lan mua mấy con tem?', options: ['5 con', '3 con', '1 con', '8 con'], answer: 0 },
              { q: 'Lan mua mấy tấm bưu thiếp?', options: ['3 tấm', '5 tấm', '1 tấm', '2 tấm'], answer: 0 },
              { q: 'Tất cả bao nhiêu tiền?', options: ['700 yên', '600 yên', '800 yên', '500 yên'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'りんごを ___ ください。', options: ['三つ', '三枚', '三台'], answer: 0, vi: 'Cho tôi ba quả táo.' },
              { q: 'うちに 車が 二___ あります。', options: ['台', '枚', 'つ'], answer: 0, vi: 'Nhà tôi có hai chiếc ô tô.' },
              { pick: true, options: ['切手を 五枚 ください。', '切手を 五枚を ください。', '五枚の 切手を を ください。'], answer: 0, vi: 'Cho tôi 5 con tem.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền từ để hỏi', before: 'みかんは ', after: ' ありますか。', answer: 'いくつ', hint: '(mấy cái)', vi: 'Có mấy quả quýt?' },
              { type: 'correct', wrong: '封筒を 一枚を ください。', answer: '封筒を 一枚 ください。', kana: 'ふうとうを いちまい ください。', vi: 'Cho tôi một chiếc phong bì.' },
            ],
          },
        },
        {
          id: 'b11l2', title: 'Đếm người, thời gian', titleEn: '〜人・〜回・どのくらい', icon: '⏱️',
          goal: 'Đếm người, nói tần suất và thời gian bao lâu.',
          vocab: [
            { ja: '二人', kana: 'ふたり', romaji: 'futari', vi: 'hai người', emoji: '👥' },
            { ja: '何人', kana: 'なんにん', romaji: 'nannin', vi: 'mấy người', emoji: '👪' },
            { ja: '兄弟', kana: 'きょうだい', romaji: 'kyōdai', vi: 'anh chị em', emoji: '🧑‍🤝‍🧑' },
            { ja: '一回', kana: 'いっかい', romaji: 'ikkai', vi: 'một lần', emoji: '☝️' },
            { ja: '何回', kana: 'なんかい', romaji: 'nankai', vi: 'mấy lần', emoji: '🔁' },
            { ja: '一時間', kana: 'いちじかん', romaji: 'ichijikan', vi: 'một tiếng (đồng hồ)', emoji: '🕐' },
            { ja: 'どのくらい', romaji: 'donokurai', vi: 'bao lâu, khoảng bao nhiêu', emoji: '📏' },
            { ja: '一週間', kana: 'いっしゅうかん', romaji: 'isshūkan', vi: 'một tuần', emoji: '📅' },
            { ja: '一か月', kana: 'いっかげつ', romaji: 'ikkagetsu', vi: 'một tháng', emoji: '🗓️' },
            { ja: '一年', kana: 'いちねん', romaji: 'ichinen', vi: 'một năm', emoji: '📆' },
            { ja: '外国人', kana: 'がいこくじん', romaji: 'gaikokujin', vi: 'người nước ngoài', emoji: '🌍' },
            { ja: '留学生', kana: 'りゅうがくせい', romaji: 'ryūgakusei', vi: 'du học sinh', emoji: '🎒' },
          ],
          grammar: {
            title: '〜人 / 〜回 / どのくらい',
            points: [
              'Đếm người: 一人 (<b>ひとり</b>), 二人 (<b>ふたり</b>); từ 3 trở đi thêm <b>人</b> (にん): 三人, 四人 (よにん). Hỏi: <b>何人</b>.',
              'Tần suất: <b>(khoảng thời gian) に 〜回</b> – 一週間<b>に</b> 三回 (ba lần một tuần).',
              'Khoảng thời gian: 〜時間 (tiếng), 〜週間 (tuần), 〜か月 (tháng), 〜年 (năm). Hỏi: <b>どのくらい</b>.',
              '<b>(thời gian, tiền) かかります</b>: mất bao lâu, tốn bao nhiêu.',
            ],
            examples: [
              { ja: '一年 日本語を 勉強しました。', kana: 'いちねん にほんごを べんきょうしました。', romaji: 'ichinen nihongo o benkyō shimashita.', vi: 'Tôi đã học tiếng Nhật một năm.' },
              { ja: '一か月に 一回 映画を 見ます。', kana: 'いっかげつに いっかい えいがを みます。', romaji: 'ikkagetsu ni ikkai eiga o mimasu.', vi: 'Tôi xem phim một tháng một lần.' },
            ],
          },
          sentences: [
            { ja: 'クラスに 留学生が 何人 いますか。', kana: 'クラスに りゅうがくせいが なんにん いますか。', romaji: 'kurasu ni ryūgakusei ga nannin imasu ka.', vi: 'Trong lớp có mấy du học sinh?' },
            { ja: '十人 います。', kana: 'じゅうにん います。', romaji: 'jūnin imasu.', vi: 'Có 10 người.' },
            { ja: '兄弟が 二人 います。', kana: 'きょうだいが ふたり います。', romaji: 'kyōdai ga futari imasu.', vi: 'Tôi có hai anh chị em.' },
            { ja: '一週間に 三回 テニスを します。', kana: 'いっしゅうかんに さんかい テニスを します。', romaji: 'isshūkan ni sankai tenisu o shimasu.', vi: 'Tôi chơi quần vợt ba lần một tuần.' },
            { ja: 'ハノイから 東京まで どのくらい かかりますか。', kana: 'ハノイから とうきょうまで どのくらい かかりますか。', romaji: 'Hanoi kara Tōkyō made donokurai kakarimasu ka.', vi: 'Từ Hà Nội đến Tokyo mất bao lâu?' },
            { ja: '飛行機で 六時間 かかります。', kana: 'ひこうきで ろくじかん かかります。', romaji: 'hikōki de rokujikan kakarimasu.', vi: 'Đi máy bay mất 6 tiếng.' },
          ],
          reading: {
            title: 'Lớp tiếng Nhật',
            text: '鈴木：ランさんの クラスに 外国人が 何人 いますか。\nラン：十二人 います。ベトナム人は 三人です。\n鈴木：一週間に 何回 授業が ありますか。\nラン：五回 あります。毎日 二時間です。',
            kana: 'すずき：ランさんの クラスに がいこくじんが なんにん いますか。\nラン：じゅうににん います。ベトナムじんは さんにんです。\nすずき：いっしゅうかんに なんかい じゅぎょうが ありますか。\nラン：ごかい あります。まいにち にじかんです。',
            vi: 'Suzuki: Lớp của Lan có bao nhiêu người nước ngoài?\nLan: Có 12 người. Người Việt Nam là 3 người.\nSuzuki: Một tuần có mấy buổi học?\nLan: Có 5 buổi. Mỗi ngày 2 tiếng.',
            questions: [
              { q: 'Lớp Lan có bao nhiêu người nước ngoài?', options: ['12 người', '3 người', '10 người', '5 người'], answer: 0 },
              { q: 'Trong lớp có mấy người Việt Nam?', options: ['3 người', '12 người', '2 người', '5 người'], answer: 0 },
              { q: 'Mỗi buổi học kéo dài bao lâu?', options: ['2 tiếng', '5 tiếng', '1 tiếng', '3 tiếng'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '兄弟が ___ います。', options: ['二人', '二つ', '二台'], answer: 0, vi: 'Tôi có hai anh chị em.' },
              { q: '一週間___ 三回 テニスを します。', options: ['に', 'で', 'を'], answer: 0, vi: 'Tôi chơi quần vợt ba lần một tuần.' },
              { pick: true, options: ['東京まで どのくらい かかりますか。', '東京まで どのくらいに かかりますか。', '東京まで どのくらいを かかりますか。'], answer: 0, vi: 'Đến Tokyo mất bao lâu?' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền từ để hỏi', before: 'クラスに 留学生が ', after: ' いますか。', answer: '何人', reading: 'なんにん', hint: '(mấy người)', vi: 'Trong lớp có mấy du học sinh?' },
              { type: 'correct', wrong: '兄弟が 二つ います。', answer: '兄弟が 二人 います。', kana: 'きょうだいが ふたり います。', vi: 'Tôi có hai anh chị em.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 12 ─────────────────────────
    {
      id: 'b12', title: 'So sánh', titleEn: 'どちらが 好きですか', icon: '⚖️',
      goal: 'Kể việc đã qua với tính từ; so sánh hơn và nhất.',
      lessons: [
        {
          id: 'b12l1', title: 'Đã thế nào?', titleEn: '〜でした・〜かったです', icon: '🧳',
          goal: 'Chia quá khứ danh từ, tính từ đuôi な và đuôi い.',
          vocab: [
            { ja: '雨', kana: 'あめ', romaji: 'ame', vi: 'mưa', emoji: '🌧️' },
            { ja: '天気', kana: 'てんき', romaji: 'tenki', vi: 'thời tiết', emoji: '🌤️' },
            { ja: '旅行', kana: 'りょこう', romaji: 'ryokō', vi: 'du lịch, chuyến đi', emoji: '🧳' },
            { ja: 'パーティー', romaji: 'pātī', vi: 'bữa tiệc', emoji: '🥳' },
            { ja: '試合', kana: 'しあい', romaji: 'shiai', vi: 'trận đấu', emoji: '🏟️' },
            { ja: '楽しい', kana: 'たのしい', romaji: 'tanoshii', vi: 'vui', emoji: '😄' },
            { ja: 'つまらない', romaji: 'tsumaranai', vi: 'chán, nhạt nhẽo', emoji: '😑' },
            { ja: 'いい', romaji: 'ii', vi: 'tốt, hay', emoji: '👍' },
            { ja: '悪い', kana: 'わるい', romaji: 'warui', vi: 'xấu, tệ', emoji: '👎' },
            { ja: '簡単', kana: 'かんたん', romaji: 'kantan', vi: 'đơn giản, dễ', emoji: '🟢' },
            { ja: '大変', kana: 'たいへん', romaji: 'taihen', vi: 'vất vả', emoji: '😩' },
            { ja: '涼しい', kana: 'すずしい', romaji: 'suzushii', vi: 'mát mẻ', emoji: '🍃' },
          ],
          grammar: {
            title: 'Quá khứ của danh từ và tính từ',
            points: [
              'Danh từ, tính từ đuôi な: <b>〜でした</b> / <b>〜じゃ ありませんでした</b> – 雨でした, 簡単じゃ ありませんでした.',
              'Tính từ đuôi い: bỏ い, thêm <b>かったです</b> / <b>くなかったです</b> – 楽しい → 楽し<b>かったです</b> / 楽し<b>くなかったです</b>.',
              'Đặc biệt: いい → <b>よかったです</b> / <b>よくなかったです</b>.',
              'Hỏi cảm nhận về việc đã qua: <b>N は どうでしたか</b>.',
            ],
            examples: [
              { ja: '試合は どうでしたか。', kana: 'しあいは どうでしたか。', romaji: 'shiai wa dō deshita ka.', vi: 'Trận đấu thế nào?' },
              { ja: '仕事は 大変でした。', kana: 'しごとは たいへんでした。', romaji: 'shigoto wa taihen deshita.', vi: 'Công việc đã rất vất vả.' },
            ],
          },
          sentences: [
            { ja: '昨日は 雨でした。', kana: 'きのうは あめでした。', romaji: 'kinō wa ame deshita.', vi: 'Hôm qua trời mưa.' },
            { ja: '旅行は 楽しかったです。', kana: 'りょこうは たのしかったです。', romaji: 'ryokō wa tanoshikatta desu.', vi: 'Chuyến du lịch đã rất vui.' },
            { ja: '試験は 簡単でしたか。', kana: 'しけんは かんたんでしたか。', romaji: 'shiken wa kantan deshita ka.', vi: 'Kỳ thi có dễ không?' },
            { ja: 'いいえ、簡単じゃ ありませんでした。', kana: 'いいえ、かんたんじゃ ありませんでした。', romaji: 'iie, kantan ja arimasen deshita.', vi: 'Không, không dễ chút nào.' },
            { ja: '天気は よかったです。', kana: 'てんきは よかったです。', romaji: 'tenki wa yokatta desu.', vi: 'Thời tiết đã rất đẹp.' },
            { ja: 'パーティーは あまり 楽しくなかったです。', kana: 'パーティーは あまり たのしくなかったです。', romaji: 'pātī wa amari tanoshikunakatta desu.', vi: 'Bữa tiệc không vui lắm.' },
          ],
          reading: {
            title: 'Chuyến đi Hokkaido',
            text: '田中：ランさん、北海道は どうでしたか。\nラン：とても 楽しかったです。\n田中：天気は どうでしたか。\nラン：あまり よくなかったです。雨でした。でも 涼しかったです。',
            kana: 'たなか：ランさん、ほっかいどうは どうでしたか。\nラン：とても たのしかったです。\nたなか：てんきは どうでしたか。\nラン：あまり よくなかったです。あめでした。でも すずしかったです。',
            vi: 'Tanaka: Lan ơi, Hokkaido thế nào?\nLan: Rất vui ạ.\nTanaka: Thời tiết thế nào?\nLan: Không đẹp lắm ạ. Trời mưa. Nhưng mát mẻ.',
            questions: [
              { q: 'Chuyến đi Hokkaido của Lan thế nào?', options: ['Rất vui', 'Chán', 'Vất vả', 'Đắt đỏ'], answer: 0 },
              { q: 'Thời tiết ở Hokkaido thế nào?', options: ['Không đẹp lắm, trời mưa', 'Rất đẹp', 'Rất nóng', 'Có tuyết'], answer: 0 },
              { q: 'Không khí ở Hokkaido ra sao?', options: ['Mát mẻ', 'Nóng bức', 'Lạnh buốt', 'Ẩm ướt'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '昨日は 雨___。', options: ['でした', 'かったです', 'です'], answer: 0, vi: 'Hôm qua trời mưa.' },
              { q: '旅行は 楽し___。', options: ['かったです', 'でした', 'いでした'], answer: 0, vi: 'Chuyến du lịch đã rất vui.' },
              { pick: true, options: ['天気は よかったです。', '天気は いかったです。', '天気は いいでした。'], answer: 0, vi: 'Thời tiết đã rất đẹp.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia sang quá khứ', before: '試験は ', after: '。', answer: '簡単でした', reading: 'かんたんでした', hint: '(簡単です → quá khứ)', vi: 'Kỳ thi đã dễ.' },
              { type: 'correct', wrong: 'パーティーは 楽しいでした。', answer: 'パーティーは 楽しかったです。', kana: 'パーティーは たのしかったです。', vi: 'Bữa tiệc đã rất vui.' },
            ],
          },
        },
        {
          id: 'b12l2', title: 'Hơn và nhất', titleEn: '〜より・いちばん', icon: '🏆',
          goal: 'So sánh hai thứ với より, どちら; so sánh nhất với いちばん.',
          vocab: [
            { ja: 'より', romaji: 'yori', vi: 'hơn (so với)', emoji: '⚖️' },
            { ja: 'どっち', romaji: 'dotchi', vi: 'cái nào (trong hai – thân mật)', emoji: '🤔' },
            { ja: 'いちばん', romaji: 'ichiban', vi: 'nhất', emoji: '🥇' },
            { ja: 'ずっと', romaji: 'zutto', vi: '… hơn nhiều', emoji: '📈' },
            { ja: '速い', kana: 'はやい', romaji: 'hayai', vi: 'nhanh', emoji: '⚡' },
            { ja: '遅い', kana: 'おそい', romaji: 'osoi', vi: 'chậm; muộn', emoji: '🐢' },
            { ja: '多い', kana: 'おおい', romaji: 'ōi', vi: 'nhiều (số lượng)', emoji: '👥' },
            { ja: '少ない', kana: 'すくない', romaji: 'sukunai', vi: 'ít', emoji: '🤏' },
            { ja: '季節', kana: 'きせつ', romaji: 'kisetsu', vi: 'mùa', emoji: '🍂' },
            { ja: '夏', kana: 'なつ', romaji: 'natsu', vi: 'mùa hè', emoji: '☀️' },
            { ja: '冬', kana: 'ふゆ', romaji: 'fuyu', vi: 'mùa đông', emoji: '❄️' },
            { ja: '春', kana: 'はる', romaji: 'haru', vi: 'mùa xuân', emoji: '🌸' },
          ],
          grammar: {
            title: 'N1 は N2 より 〜 / どちら / いちばん',
            points: [
              '<b>N1 は N2 より Adj です</b>: N1 … hơn N2. <b>ずっと</b> = hơn nhiều.',
              'Hỏi so sánh hai thứ: <b>N1 と N2 と どちらが Adj ですか</b>. Trả lời: <b>N の ほうが Adj です</b>.',
              'So sánh nhất: <b>N1 (の 中) で N2 が いちばん Adj です</b> – 季節の 中で 春が いちばん 好きです.',
              'Khi nói thân mật, どちら → <b>どっち</b>.',
            ],
            examples: [
              { ja: '飛行機の ほうが 速いです。', kana: 'ひこうきの ほうが はやいです。', romaji: 'hikōki no hō ga hayai desu.', vi: 'Máy bay nhanh hơn.' },
              { ja: 'どっちが 安いですか。', kana: 'どっちが やすいですか。', romaji: 'dotchi ga yasui desu ka.', vi: 'Cái nào rẻ hơn?' },
            ],
          },
          sentences: [
            { ja: '新幹線は バスより 速いです。', kana: 'しんかんせんは バスより はやいです。', romaji: 'shinkansen wa basu yori hayai desu.', vi: 'Tàu cao tốc nhanh hơn xe buýt.' },
            { ja: '夏と 冬と どちらが 好きですか。', kana: 'なつと ふゆと どちらが すきですか。', romaji: 'natsu to fuyu to dochira ga suki desu ka.', vi: 'Bạn thích mùa hè hay mùa đông hơn?' },
            { ja: '冬の ほうが 好きです。', kana: 'ふゆの ほうが すきです。', romaji: 'fuyu no hō ga suki desu.', vi: 'Tôi thích mùa đông hơn.' },
            { ja: '季節の 中で 春が いちばん 好きです。', kana: 'きせつの なかで はるが いちばん すきです。', romaji: 'kisetsu no naka de haru ga ichiban suki desu.', vi: 'Trong các mùa, tôi thích mùa xuân nhất.' },
            { ja: '東京は ハノイより 人が 多いです。', kana: 'とうきょうは ハノイより ひとが おおいです。', romaji: 'Tōkyō wa Hanoi yori hito ga ōi desu.', vi: 'Tokyo đông người hơn Hà Nội.' },
            { ja: 'この バスは ずっと 遅いです。', kana: 'この バスは ずっと おそいです。', romaji: 'kono basu wa zutto osoi desu.', vi: 'Chiếc xe buýt này chậm hơn nhiều.' },
          ],
          reading: {
            title: 'Mùa nào đẹp nhất?',
            text: '鈴木：ランさん、ベトナムと 日本と どちらが 暑いですか。\nラン：ベトナムの ほうが 暑いです。\n鈴木：日本の 季節の 中で いつが いちばん 好きですか。\nラン：春が いちばん 好きです。花見が 楽しいですから。',
            kana: 'すずき：ランさん、ベトナムと にほんと どちらが あついですか。\nラン：ベトナムの ほうが あついです。\nすずき：にほんの きせつの なかで いつが いちばん すきですか。\nラン：はるが いちばん すきです。はなみが たのしいですから。',
            vi: 'Suzuki: Lan ơi, Việt Nam và Nhật Bản, nơi nào nóng hơn?\nLan: Việt Nam nóng hơn ạ.\nSuzuki: Trong các mùa ở Nhật, em thích mùa nào nhất?\nLan: Em thích mùa xuân nhất. Vì ngắm hoa anh đào rất vui ạ.',
            questions: [
              { q: 'Theo Lan, nơi nào nóng hơn?', options: ['Việt Nam', 'Nhật Bản', 'Như nhau', 'Không biết'], answer: 0 },
              { q: 'Lan thích mùa nào nhất ở Nhật?', options: ['Mùa xuân', 'Mùa hè', 'Mùa thu', 'Mùa đông'], answer: 0 },
              { q: 'Vì sao Lan thích mùa đó?', options: ['Vì ngắm hoa anh đào rất vui', 'Vì trời mát', 'Vì có tuyết', 'Vì được nghỉ học'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '新幹線は バス___ 速いです。', options: ['より', 'ほう', 'いちばん'], answer: 0, vi: 'Tàu cao tốc nhanh hơn xe buýt.' },
              { q: '夏と 冬と ___が 好きですか。', options: ['どちら', 'どこ', 'どう'], answer: 0, vi: 'Bạn thích mùa hè hay mùa đông hơn?' },
              { pick: true, options: ['季節の 中で 春が いちばん 好きです。', '季節の 中で 春を いちばん 好きです。', '季節の 中に 春が いちばん 好きです。'], answer: 0, vi: 'Trong các mùa, tôi thích mùa xuân nhất.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền từ thích hợp', before: '冬の ', after: 'が 好きです。', answer: 'ほう', hint: '(… hơn – khi chọn một trong hai)', vi: 'Tôi thích mùa đông hơn.' },
              { type: 'correct', wrong: '飛行機が ほうが 速いです。', answer: '飛行機の ほうが 速いです。', kana: 'ひこうきの ほうが はやいです。', vi: 'Máy bay nhanh hơn.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 13 ─────────────────────────
    {
      id: 'b13', title: 'Mong muốn', titleEn: '〜が ほしいです', icon: '🌟',
      goal: 'Nói muốn có gì, muốn làm gì; đi đâu để làm gì.',
      lessons: [
        {
          id: 'b13l1', title: 'Muốn có, muốn làm', titleEn: 'ほしい・〜たい', icon: '📷',
          goal: 'Dùng N が ほしいです và V たいです.',
          vocab: [
            { ja: 'ほしい', romaji: 'hoshii', vi: 'muốn có', emoji: '🤩' },
            { ja: '結婚します', kana: 'けっこんします', romaji: 'kekkon shimasu', vi: 'kết hôn', emoji: '💍' },
            { ja: '買い物します', kana: 'かいものします', romaji: 'kaimono shimasu', vi: 'mua sắm', emoji: '🛍️' },
            { ja: '泳ぎます', kana: 'およぎます', romaji: 'oyogimasu', vi: 'bơi', emoji: '🏊' },
            { ja: '遊びます', kana: 'あそびます', romaji: 'asobimasu', vi: 'chơi, đi chơi', emoji: '🎠' },
            { ja: '散歩します', kana: 'さんぽします', romaji: 'sanpo shimasu', vi: 'đi dạo', emoji: '🚶' },
            { ja: 'カメラ', romaji: 'kamera', vi: 'máy ảnh', emoji: '📷' },
            { ja: 'ペット', romaji: 'petto', vi: 'thú cưng', emoji: '🐹' },
            { ja: '家', kana: 'いえ', romaji: 'ie', vi: 'ngôi nhà', emoji: '🏡' },
            { ja: '休み', kana: 'やすみ', romaji: 'yasumi', vi: 'kỳ nghỉ, ngày nghỉ', emoji: '🏖️' },
            { ja: '海', kana: 'うみ', romaji: 'umi', vi: 'biển', emoji: '🌊' },
            { ja: 'お腹が すきました', kana: 'おなかが すきました', romaji: 'onaka ga sukimashita', vi: 'đói bụng rồi', emoji: '🍽️' },
          ],
          grammar: {
            title: 'N が ほしいです / V たいです',
            points: [
              '<b>N が ほしいです</b>: muốn có N (nói về mình, hoặc hỏi người nghe).',
              '<b>V (bỏ ます) + たいです</b>: muốn làm V – 泳ぎ<b>たいです</b>. Tân ngữ dùng を hoặc が: 何を（何が）食べたいですか.',
              'Phủ định: <b>ほしくないです</b>, <b>V たくないです</b> (chia như tính từ đuôi い).',
              '<b>何も</b> + phủ định: không … gì cả; <b>何か</b>: cái gì đó.',
            ],
            examples: [
              { ja: 'ペットが ほしいです。', romaji: 'petto ga hoshii desu.', vi: 'Tôi muốn có thú cưng.' },
              { ja: '公園を 散歩したいです。', kana: 'こうえんを さんぽしたいです。', romaji: 'kōen o sanpo shitai desu.', vi: 'Tôi muốn đi dạo trong công viên.' },
            ],
          },
          sentences: [
            { ja: '新しい カメラが ほしいです。', kana: 'あたらしい カメラが ほしいです。', romaji: 'atarashii kamera ga hoshii desu.', vi: 'Tôi muốn có một chiếc máy ảnh mới.' },
            { ja: '海で 泳ぎたいです。', kana: 'うみで およぎたいです。', romaji: 'umi de oyogitai desu.', vi: 'Tôi muốn bơi ở biển.' },
            { ja: '何が ほしいですか。', kana: 'なにが ほしいですか。', romaji: 'nani ga hoshii desu ka.', vi: 'Bạn muốn có gì?' },
            { ja: '今 何も したくないです。', kana: 'いま なにも したくないです。', romaji: 'ima nani mo shitakunai desu.', vi: 'Bây giờ tôi không muốn làm gì cả.' },
            { ja: '休みに 何を したいですか。', kana: 'やすみに なにを したいですか。', romaji: 'yasumi ni nani o shitai desu ka.', vi: 'Kỳ nghỉ bạn muốn làm gì?' },
            { ja: 'お腹が すきました。何か 食べたいです。', kana: 'おなかが すきました。なにか たべたいです。', romaji: 'onaka ga sukimashita. nanika tabetai desu.', vi: 'Tôi đói rồi. Tôi muốn ăn gì đó.' },
          ],
          reading: {
            title: 'Kỳ nghỉ hè',
            text: '田中：ランさん、夏休みに 何を したいですか。\nラン：海へ 行きたいです。海で 泳ぎたいです。\n田中：いいですね。今 何が ほしいですか。\nラン：新しい カメラが ほしいです。海の 写真を 撮りたいですから。',
            kana: 'たなか：ランさん、なつやすみに なにを したいですか。\nラン：うみへ いきたいです。うみで およぎたいです。\nたなか：いいですね。いま なにが ほしいですか。\nラン：あたらしい カメラが ほしいです。うみの しゃしんを とりたいですから。',
            vi: 'Tanaka: Lan ơi, kỳ nghỉ hè em muốn làm gì?\nLan: Em muốn đi biển. Em muốn bơi ở biển.\nTanaka: Hay nhỉ. Bây giờ em muốn có gì?\nLan: Em muốn có một chiếc máy ảnh mới. Vì em muốn chụp ảnh biển.',
            questions: [
              { q: 'Kỳ nghỉ hè Lan muốn đi đâu?', options: ['Biển', 'Núi', 'Kyoto', 'Việt Nam'], answer: 0 },
              { q: 'Lan muốn có gì?', options: ['Máy ảnh mới', 'Thú cưng', 'Ngôi nhà', 'Xe đạp'], answer: 0 },
              { q: 'Vì sao Lan muốn có thứ đó?', options: ['Để chụp ảnh biển', 'Để làm việc', 'Để tặng bạn', 'Vì nó rẻ'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '新しい カメラ___ ほしいです。', options: ['が', 'で', 'に'], answer: 0, vi: 'Tôi muốn có một chiếc máy ảnh mới.' },
              { q: '海で 泳ぎ___です。', options: ['たい', 'ほしい', 'たく'], answer: 0, vi: 'Tôi muốn bơi ở biển.' },
              { pick: true, options: ['今 何も したくないです。', '今 何も したいです。', '今 何か したくないです。'], answer: 0, vi: 'Bây giờ tôi không muốn làm gì cả.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia động từ trong ngoặc', before: '何か ', after: '。', answer: '食べたいです', reading: 'たべたいです', hint: '(食べます → muốn)', vi: 'Tôi muốn ăn gì đó.' },
              { type: 'correct', wrong: 'ペットを ほしいです。', answer: 'ペットが ほしいです。', kana: 'ペットが ほしいです。', vi: 'Tôi muốn có thú cưng.' },
            ],
          },
        },
        {
          id: 'b13l2', title: 'Đi để làm gì', titleEn: '〜に 行きます', icon: '🎏',
          goal: 'Nói đi đâu để làm gì với (nơi) へ V に 行きます.',
          vocab: [
            { ja: '迎えます', kana: 'むかえます', romaji: 'mukaemasu', vi: 'đón', emoji: '🙋' },
            { ja: '返します', kana: 'かえします', romaji: 'kaeshimasu', vi: 'trả lại', emoji: '↩️' },
            { ja: '見物します', kana: 'けんぶつします', romaji: 'kenbutsu shimasu', vi: 'tham quan', emoji: '🏯' },
            { ja: '食事', kana: 'しょくじ', romaji: 'shokuji', vi: 'bữa ăn, dùng bữa', emoji: '🍱' },
            { ja: '美術館', kana: 'びじゅつかん', romaji: 'bijutsukan', vi: 'bảo tàng mỹ thuật', emoji: '🖼️' },
            { ja: '図書館', kana: 'としょかん', romaji: 'toshokan', vi: 'thư viện', emoji: '📚' },
            { ja: '空港', kana: 'くうこう', romaji: 'kūkō', vi: 'sân bay', emoji: '🛫' },
            { ja: '川', kana: 'かわ', romaji: 'kawa', vi: 'sông', emoji: '🏞️' },
            { ja: '釣り', kana: 'つり', romaji: 'tsuri', vi: 'câu cá', emoji: '🎣' },
            { ja: 'スキー', romaji: 'sukī', vi: 'trượt tuyết', emoji: '⛷️' },
            { ja: '着物', kana: 'きもの', romaji: 'kimono', vi: 'kimono', emoji: '👘' },
            { ja: 'お祭り', kana: 'おまつり', romaji: 'omatsuri', vi: 'lễ hội', emoji: '🏮' },
          ],
          grammar: {
            title: '(nơi) へ V / N に 行きます',
            points: [
              '<b>(nơi) へ V (bỏ ます) に 行きます / 来ます / 帰ります</b>: đi đâu để làm gì – 図書館へ 本を 返し<b>に</b> 行きます.',
              'Với danh từ chỉ hoạt động (食事, 買い物, 釣り, スキー…): <b>N に 行きます</b> – 釣り<b>に</b> 行きます.',
              'Kết hợp với Bài trước: <b>〜に 行きたいです</b> (muốn đi để …).',
            ],
            examples: [
              { ja: '美術館へ 絵を 見に 行きます。', kana: 'びじゅつかんへ えを みに いきます。', romaji: 'bijutsukan e e o mi ni ikimasu.', vi: 'Tôi đến bảo tàng mỹ thuật để xem tranh.' },
              { ja: '京都を 見物します。', kana: 'きょうとを けんぶつします。', romaji: 'Kyōto o kenbutsu shimasu.', vi: 'Tôi tham quan Kyoto.' },
            ],
          },
          sentences: [
            { ja: '空港へ 友達を 迎えに 行きます。', kana: 'くうこうへ ともだちを むかえに いきます。', romaji: 'kūkō e tomodachi o mukae ni ikimasu.', vi: 'Tôi ra sân bay đón bạn.' },
            { ja: '図書館へ 本を 返しに 行きます。', kana: 'としょかんへ ほんを かえしに いきます。', romaji: 'toshokan e hon o kaeshi ni ikimasu.', vi: 'Tôi đến thư viện để trả sách.' },
            { ja: '京都へ お祭りを 見に 行きました。', kana: 'きょうとへ おまつりを みに いきました。', romaji: 'Kyōto e omatsuri o mi ni ikimashita.', vi: 'Tôi đã đi Kyoto xem lễ hội.' },
            { ja: '川へ 釣りに 行きませんか。', kana: 'かわへ つりに いきませんか。', romaji: 'kawa e tsuri ni ikimasen ka.', vi: 'Đi câu cá ở sông không?' },
            { ja: '北海道へ スキーに 行きたいです。', kana: 'ほっかいどうへ スキーに いきたいです。', romaji: 'Hokkaidō e sukī ni ikitai desu.', vi: 'Tôi muốn đi Hokkaido trượt tuyết.' },
            { ja: 'レストランへ 食事に 行きましょう。', kana: 'レストランへ しょくじに いきましょう。', romaji: 'resutoran e shokuji ni ikimashō.', vi: 'Mình đi nhà hàng ăn nhé.' },
          ],
          reading: {
            title: 'Cuối tuần ở Kyoto',
            text: 'ランさんは 先週 京都へ 遊びに 行きました。\n町を 見物しました。それから 着物を 着ました。\n晩 お祭りを 見に 行きました。\nとても 楽しかったです。',
            kana: 'ランさんは せんしゅう きょうとへ あそびに いきました。\nまちを けんぶつしました。それから きものを きました。\nばん おまつりを みに いきました。\nとても たのしかったです。',
            vi: 'Tuần trước Lan đi Kyoto chơi.\nCô ấy tham quan thành phố. Sau đó cô ấy mặc thử kimono.\nBuổi tối cô ấy đi xem lễ hội.\nChuyến đi rất vui.',
            questions: [
              { q: 'Lan đến Kyoto để làm gì?', options: ['Đi chơi', 'Đi làm', 'Đi học', 'Thăm bạn'], answer: 0 },
              { q: 'Lan đã mặc gì?', options: ['Kimono', 'Áo sơ mi', 'Áo khoác', 'Váy'], answer: 0 },
              { q: 'Buổi tối Lan làm gì?', options: ['Đi xem lễ hội', 'Đi trượt tuyết', 'Đi câu cá', 'Đi ăn nhà hàng'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '図書館へ 本を 返し___ 行きます。', options: ['に', 'を', 'で'], answer: 0, vi: 'Tôi đến thư viện để trả sách.' },
              { q: '川へ 釣り___ 行きませんか。', options: ['に', 'を', 'で'], answer: 0, vi: 'Đi câu cá ở sông không?' },
              { pick: true, options: ['空港へ 友達を 迎えに 行きます。', '空港へ 友達を 迎えますに 行きます。', '空港へ 友達を 迎えるに 行きます。'], answer: 0, vi: 'Tôi ra sân bay đón bạn.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia động từ trong ngoặc', before: '京都へ お祭りを ', after: 'に 行きました。', answer: '見', reading: 'み', hint: '(見ます → bỏ ます)', vi: 'Tôi đã đi Kyoto xem lễ hội.' },
              { type: 'correct', wrong: 'レストランへ 食事を 行きましょう。', answer: 'レストランへ 食事に 行きましょう。', kana: 'レストランへ しょくじに いきましょう。', vi: 'Mình đi nhà hàng ăn nhé.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 14 ─────────────────────────
    {
      id: 'b14', title: 'Nhờ vả', titleEn: '〜て ください', icon: '🙏',
      goal: 'Chia thể て; nhờ ai đó làm gì; nói việc đang làm; đề nghị giúp đỡ.',
      lessons: [
        {
          id: 'b14l1', title: 'Thể て, nhờ vả', titleEn: '〜て ください', icon: '🙏',
          goal: 'Chia động từ sang thể て và dùng V て ください.',
          vocab: [
            { ja: '待ちます', kana: 'まちます', romaji: 'machimasu', vi: 'đợi', emoji: '⏳' },
            { ja: '急ぎます', kana: 'いそぎます', romaji: 'isogimasu', vi: 'vội, nhanh lên', emoji: '🏃' },
            { ja: '手伝います', kana: 'てつだいます', romaji: 'tetsudaimasu', vi: 'giúp đỡ', emoji: '🤝' },
            { ja: '見せます', kana: 'みせます', romaji: 'misemasu', vi: 'cho xem', emoji: '👀' },
            { ja: '言います', kana: 'いいます', romaji: 'iimasu', vi: 'nói', emoji: '🗣️' },
            { ja: '開けます', kana: 'あけます', romaji: 'akemasu', vi: 'mở', emoji: '🔓' },
            { ja: '閉めます', kana: 'しめます', romaji: 'shimemasu', vi: 'đóng', emoji: '🔒' },
            { ja: 'つけます', romaji: 'tsukemasu', vi: 'bật (điện, máy)', emoji: '💡' },
            { ja: '消します', kana: 'けします', romaji: 'keshimasu', vi: 'tắt (điện, máy); xoá', emoji: '🔌' },
            { ja: '窓', kana: 'まど', romaji: 'mado', vi: 'cửa sổ', emoji: '🪟' },
            { ja: '電気', kana: 'でんき', romaji: 'denki', vi: 'điện, đèn', emoji: '💡' },
            { ja: '住所', kana: 'じゅうしょ', romaji: 'jūsho', vi: 'địa chỉ', emoji: '🏠' },
          ],
          grammar: {
            title: 'Thể て / V て ください',
            points: [
              'Chia thể て từ thể ます: …きます → <b>いて</b> (書きます → 書いて); …ぎます → <b>いで</b> (急ぎます → 急いで); …います / ちます / ります → <b>って</b> (待ちます → 待って); …みます / びます / にます → <b>んで</b> (読みます → 読んで); …します → <b>して</b>.',
              'Ngoại lệ: 行きます → <b>行って</b>. Động từ có âm え trước ます (開けます, 見せます) và 見ます, 起きます: bỏ ます thêm <b>て</b>. 来ます → <b>来て</b> (きて).',
              '<b>V て ください</b>: hãy …, xin vui lòng … (nhờ vả, chỉ dẫn). Lịch sự hơn: <b>すみませんが、〜て ください</b>.',
            ],
            examples: [
              { ja: '写真を 見せて ください。', kana: 'しゃしんを みせて ください。', romaji: 'shashin o misete kudasai.', vi: 'Cho tôi xem ảnh với.' },
              { ja: 'すみませんが、手伝って ください。', kana: 'すみませんが、てつだって ください。', romaji: 'sumimasen ga, tetsudatte kudasai.', vi: 'Xin lỗi, giúp tôi với.' },
            ],
          },
          sentences: [
            { ja: 'ちょっと 待って ください。', kana: 'ちょっと まって ください。', romaji: 'chotto matte kudasai.', vi: 'Xin đợi một chút.' },
            { ja: '窓を 開けて ください。', kana: 'まどを あけて ください。', romaji: 'mado o akete kudasai.', vi: 'Hãy mở cửa sổ ra.' },
            { ja: 'すみませんが、住所を 書いて ください。', kana: 'すみませんが、じゅうしょを かいて ください。', romaji: 'sumimasen ga, jūsho o kaite kudasai.', vi: 'Xin lỗi, xin hãy viết địa chỉ.' },
            { ja: '電気を 消して ください。', kana: 'でんきを けして ください。', romaji: 'denki o keshite kudasai.', vi: 'Hãy tắt đèn.' },
            { ja: 'もう 一度 言って ください。', kana: 'もう いちど いって ください。', romaji: 'mō ichido itte kudasai.', vi: 'Hãy nói lại một lần nữa.' },
            { ja: '急いで ください。', kana: 'いそいで ください。', romaji: 'isoide kudasai.', vi: 'Hãy nhanh lên.' },
          ],
          reading: {
            title: 'Ở văn phòng',
            text: '田中：ランさん、ちょっと 手伝って ください。\nラン：はい。何ですか。\n田中：この 資料を コピーして ください。それから 部長に 見せて ください。\nラン：わかりました。何枚 コピーしますか。\n田中：十枚 お願いします。',
            kana: 'たなか：ランさん、ちょっと てつだって ください。\nラン：はい。なんですか。\nたなか：この しりょうを コピーして ください。それから ぶちょうに みせて ください。\nラン：わかりました。なんまい コピーしますか。\nたなか：じゅうまい おねがいします。',
            vi: 'Tanaka: Lan ơi, giúp tôi một chút.\nLan: Vâng. Việc gì ạ?\nTanaka: Hãy photo tài liệu này. Sau đó đưa cho trưởng phòng xem.\nLan: Em hiểu rồi. Photo mấy bản ạ?\nTanaka: Nhờ em 10 bản.',
            questions: [
              { q: 'Tanaka nhờ Lan làm gì trước?', options: ['Photo tài liệu', 'Mở cửa sổ', 'Gọi điện', 'Viết địa chỉ'], answer: 0 },
              { q: 'Sau đó Lan phải đưa tài liệu cho ai xem?', options: ['Trưởng phòng', 'Chị Suzuki', 'Khách hàng', 'Giáo viên'], answer: 0 },
              { q: 'Lan cần photo mấy bản?', options: ['10 bản', '1 bản', '5 bản', '3 bản'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'ちょっと 待___ ください。', options: ['って', 'いて', 'んで'], answer: 0, vi: 'Xin đợi một chút.' },
              { q: '窓を 開け___ ください。', options: ['て', 'って', 'いて'], answer: 0, vi: 'Hãy mở cửa sổ ra.' },
              { pick: true, options: ['電気を 消して ください。', '電気を 消しって ください。', '電気を 消します ください。'], answer: 0, vi: 'Hãy tắt đèn.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia động từ sang thể て', before: '住所を ', after: ' ください。', answer: '書いて', reading: 'かいて', hint: '(書きます)', vi: 'Hãy viết địa chỉ.' },
              { type: 'correct', wrong: '急ぎて ください。', answer: '急いで ください。', kana: 'いそいで ください。', vi: 'Hãy nhanh lên.' },
            ],
          },
        },
        {
          id: 'b14l2', title: 'Đang làm, làm giúp nhé?', titleEn: '〜て います・〜ましょうか', icon: '☔',
          goal: 'Nói việc đang làm với V て います; đề nghị giúp với V ましょうか.',
          vocab: [
            { ja: '降ります', kana: 'ふります', romaji: 'furimasu', vi: 'rơi (mưa, tuyết)', emoji: '🌧️' },
            { ja: '話します', kana: 'はなします', romaji: 'hanashimasu', vi: 'nói chuyện', emoji: '💬' },
            { ja: '作ります', kana: 'つくります', romaji: 'tsukurimasu', vi: 'làm, nấu', emoji: '🍳' },
            { ja: '呼びます', kana: 'よびます', romaji: 'yobimasu', vi: 'gọi (người, xe)', emoji: '📣' },
            { ja: '使います', kana: 'つかいます', romaji: 'tsukaimasu', vi: 'sử dụng', emoji: '🛠️' },
            { ja: '持ちます', kana: 'もちます', romaji: 'mochimasu', vi: 'cầm, mang', emoji: '👜' },
            { ja: '荷物', kana: 'にもつ', romaji: 'nimotsu', vi: 'hành lý, đồ đạc', emoji: '🧳' },
            { ja: '地図', kana: 'ちず', romaji: 'chizu', vi: 'bản đồ', emoji: '🗺️' },
            { ja: 'コピーします', romaji: 'kopī shimasu', vi: 'photo, sao chép', emoji: '📠' },
            { ja: '電話番号', kana: 'でんわばんごう', romaji: 'denwa bangō', vi: 'số điện thoại', emoji: '☎️' },
            { ja: 'ゆっくり', romaji: 'yukkuri', vi: 'chậm rãi, thong thả', emoji: '🐌' },
            { ja: 'すぐ', romaji: 'sugu', vi: 'ngay lập tức', emoji: '⚡' },
          ],
          grammar: {
            title: 'V て います / V ましょうか',
            points: [
              '<b>V て います</b>: đang làm V (hành động đang diễn ra) – 雨が 降って います.',
              '<b>V ましょうか</b>: đề nghị làm giúp (để tôi … nhé?) – 荷物を 持ちましょうか.',
              'Nhận lời đề nghị: <b>ええ、お願いします</b>. Từ chối: <b>いいえ、結構です</b> (không cần đâu ạ).',
              'Nhờ nói chậm: <b>ゆっくり 話して ください</b>.',
            ],
            examples: [
              { ja: '地図を 書きましょうか。', kana: 'ちずを かきましょうか。', romaji: 'chizu o kakimashō ka.', vi: 'Tôi vẽ bản đồ cho nhé?' },
              { ja: '電話番号を 教えて ください。', kana: 'でんわばんごうを おしえて ください。', romaji: 'denwa bangō o oshiete kudasai.', vi: 'Hãy cho tôi biết số điện thoại.' },
            ],
          },
          sentences: [
            { ja: '今 雨が 降って います。', kana: 'いま あめが ふって います。', romaji: 'ima ame ga futte imasu.', vi: 'Bây giờ trời đang mưa.' },
            { ja: '田中さんは 電話で 話して います。', kana: 'たなかさんは でんわで はなして います。', romaji: 'Tanaka-san wa denwa de hanashite imasu.', vi: 'Anh Tanaka đang nói chuyện điện thoại.' },
            { ja: '母は 晩ご飯を 作って います。', kana: 'ははは ばんごはんを つくって います。', romaji: 'haha wa bangohan o tsukutte imasu.', vi: 'Mẹ tôi đang nấu bữa tối.' },
            { ja: '荷物を 持ちましょうか。', kana: 'にもつを もちましょうか。', romaji: 'nimotsu o mochimashō ka.', vi: 'Để tôi mang hành lý giúp nhé?' },
            { ja: 'ゆっくり 話して ください。', kana: 'ゆっくり はなして ください。', romaji: 'yukkuri hanashite kudasai.', vi: 'Xin hãy nói chậm thôi.' },
            { ja: 'タクシーを 呼びましょうか。', kana: 'タクシーを よびましょうか。', romaji: 'takushī o yobimashō ka.', vi: 'Tôi gọi taxi cho nhé?' },
          ],
          reading: {
            title: 'Trời đang mưa',
            text: 'ラン：あ、雨が 降って いますね。\n鈴木：ランさん、傘を 持って いますか。\nラン：いいえ、持って いません。\n鈴木：じゃ、私の 傘を 使って ください。駅まで 一緒に 行きましょうか。\nラン：ありがとう ございます。お願いします。',
            kana: 'ラン：あ、あめが ふって いますね。\nすずき：ランさん、かさを もって いますか。\nラン：いいえ、もって いません。\nすずき：じゃ、わたしの かさを つかって ください。えきまで いっしょに いきましょうか。\nラン：ありがとう ございます。おねがいします。',
            vi: 'Lan: A, trời đang mưa nhỉ.\nSuzuki: Lan có mang ô không?\nLan: Không, em không mang.\nSuzuki: Vậy dùng ô của chị đi. Chị đi cùng em ra ga nhé?\nLan: Em cảm ơn chị. Nhờ chị ạ.',
            questions: [
              { q: 'Bên ngoài trời thế nào?', options: ['Đang mưa', 'Nắng đẹp', 'Có tuyết', 'Rất lạnh'], answer: 0 },
              { q: 'Lan có mang ô không?', options: ['Không', 'Có', 'Có hai cái', 'Không biết'], answer: 0 },
              { q: 'Suzuki đề nghị gì?', options: ['Cho mượn ô và cùng ra ga', 'Gọi taxi', 'Đợi tạnh mưa', 'Mua ô mới'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '今 雨が 降って ___。', options: ['います', 'ください', 'ましょう'], answer: 0, vi: 'Bây giờ trời đang mưa.' },
              { q: '荷物を 持ち___か。—ええ、お願いします。', options: ['ましょう', 'ません', 'たい'], answer: 0, vi: 'Để tôi mang hành lý nhé? — Vâng, nhờ anh.' },
              { pick: true, options: ['田中さんは 電話で 話して います。', '田中さんは 電話で 話しって います。', '田中さんは 電話で 話します います。'], answer: 0, vi: 'Anh Tanaka đang nói chuyện điện thoại.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia động từ trong ngoặc', before: '母は 晩ご飯を ', after: ' います。', answer: '作って', reading: 'つくって', hint: '(作ります → đang làm)', vi: 'Mẹ tôi đang nấu bữa tối.' },
              { type: 'correct', wrong: 'タクシーを 呼んましょうか。', answer: 'タクシーを 呼びましょうか。', kana: 'タクシーを よびましょうか。', vi: 'Tôi gọi taxi cho nhé?' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 15 ─────────────────────────
    {
      id: 'b15', title: 'Xin phép', titleEn: '〜ても いいですか', icon: '🙋',
      goal: 'Xin phép, nói điều cấm; nói về nghề nghiệp, nơi sống.',
      lessons: [
        {
          id: 'b15l1', title: 'Được phép, không được', titleEn: '〜ても いいです・〜ては いけません', icon: '🚭',
          goal: 'Dùng V ても いいですか và V ては いけません.',
          vocab: [
            { ja: '座ります', kana: 'すわります', romaji: 'suwarimasu', vi: 'ngồi', emoji: '🪑' },
            { ja: '立ちます', kana: 'たちます', romaji: 'tachimasu', vi: 'đứng', emoji: '🧍' },
            { ja: '入ります', kana: 'はいります', romaji: 'hairimasu', vi: 'vào', emoji: '🚪' },
            { ja: '置きます', kana: 'おきます', romaji: 'okimasu', vi: 'đặt, để', emoji: '📥' },
            { ja: '吸います', kana: 'すいます', romaji: 'suimasu', vi: 'hút (thuốc)', emoji: '🚬' },
            { ja: 'たばこ', romaji: 'tabako', vi: 'thuốc lá', emoji: '🚭' },
            { ja: '止めます', kana: 'とめます', romaji: 'tomemasu', vi: 'đỗ (xe), dừng', emoji: '🅿️' },
            { ja: 'いす', romaji: 'isu', vi: 'cái ghế', emoji: '🪑' },
            { ja: '駐車場', kana: 'ちゅうしゃじょう', romaji: 'chūshajō', vi: 'bãi đỗ xe', emoji: '🚗' },
            { ja: '入口', kana: 'いりぐち', romaji: 'iriguchi', vi: 'lối vào', emoji: '➡️' },
            { ja: '出口', kana: 'でぐち', romaji: 'deguchi', vi: 'lối ra', emoji: '🚪' },
            { ja: 'もちろん', romaji: 'mochiron', vi: 'tất nhiên', emoji: '👌' },
          ],
          grammar: {
            title: 'V ても いいですか / V ては いけません',
            points: [
              '<b>V て + も いいですか</b>: tôi … có được không? (xin phép). Đồng ý: <b>ええ、いいですよ</b> / <b>どうぞ</b>.',
              '<b>V て + は いけません</b>: không được … (cấm). Thường dùng cho quy định, biển báo; không nói với người trên.',
              'Từ chối lời xin phép nhẹ nhàng: <b>すみません、ちょっと…</b>.',
              'Điểm đến của hành động dùng <b>に</b>: いす<b>に</b> 座ります, ここ<b>に</b> 置きます, 駐車場<b>に</b> 止めます.',
            ],
            examples: [
              { ja: '駐車場に 車を 止めても いいです。', kana: 'ちゅうしゃじょうに くるまを とめても いいです。', romaji: 'chūshajō ni kuruma o tomete mo ii desu.', vi: 'Có thể đỗ xe ở bãi đỗ xe.' },
              { ja: '入口から 入って ください。', kana: 'いりぐちから はいって ください。', romaji: 'iriguchi kara haitte kudasai.', vi: 'Hãy vào bằng lối vào.' },
            ],
          },
          sentences: [
            { ja: 'ここに 座っても いいですか。', kana: 'ここに すわっても いいですか。', romaji: 'koko ni suwatte mo ii desu ka.', vi: 'Tôi ngồi ở đây được không?' },
            { ja: 'ええ、どうぞ。', romaji: 'ē, dōzo.', vi: 'Vâng, xin mời.' },
            { ja: '写真を 撮っても いいですか。', kana: 'しゃしんを とっても いいですか。', romaji: 'shashin o totte mo ii desu ka.', vi: 'Tôi chụp ảnh được không?' },
            { ja: 'ここで たばこを 吸っては いけません。', kana: 'ここで たばこを すっては いけません。', romaji: 'koko de tabako o sutte wa ikemasen.', vi: 'Không được hút thuốc ở đây.' },
            { ja: 'ここに 車を 止めては いけません。', kana: 'ここに くるまを とめては いけません。', romaji: 'koko ni kuruma o tomete wa ikemasen.', vi: 'Không được đỗ xe ở đây.' },
            { ja: '荷物を ここに 置いても いいですか。', kana: 'にもつを ここに おいても いいですか。', romaji: 'nimotsu o koko ni oite mo ii desu ka.', vi: 'Tôi để hành lý ở đây được không?' },
          ],
          reading: {
            title: 'Ở bảo tàng mỹ thuật',
            text: 'ラン：すみません。中で 写真を 撮っても いいですか。\n係：すみません、写真は ちょっと…。\nラン：そうですか。この かばんを ここに 置いても いいですか。\n係：はい、どうぞ。でも 中で 飲み物を 飲んでは いけません。',
            kana: 'ラン：すみません。なかで しゃしんを とっても いいですか。\nかかり：すみません、しゃしんは ちょっと…。\nラン：そうですか。この かばんを ここに おいても いいですか。\nかかり：はい、どうぞ。でも なかで のみものを のんでは いけません。',
            vi: 'Lan: Xin lỗi. Tôi chụp ảnh bên trong được không ạ?\nNhân viên: Xin lỗi, chụp ảnh thì không được ạ.\nLan: Vậy à. Tôi để cái cặp này ở đây được không?\nNhân viên: Vâng, xin mời. Nhưng không được uống đồ uống bên trong ạ.',
            questions: [
              { q: 'Có được chụp ảnh bên trong không?', options: ['Không được', 'Được', 'Chỉ được chụp tranh', 'Không rõ'], answer: 0 },
              { q: 'Lan để cặp ở đâu?', options: ['Ở chỗ nhân viên', 'Mang vào trong', 'Ở bãi đỗ xe', 'Ở lối ra'], answer: 0 },
              { q: 'Bên trong không được làm gì?', options: ['Uống đồ uống', 'Ngồi', 'Đọc thông tin', 'Đi chậm'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'ここに 座っても ___ですか。', options: ['いい', 'いけ', 'だめ'], answer: 0, vi: 'Tôi ngồi ở đây được không?' },
              { q: 'ここで たばこを 吸っては ___。', options: ['いけません', 'いいです', 'ください'], answer: 0, vi: 'Không được hút thuốc ở đây.' },
              { pick: true, options: ['写真を 撮っても いいですか。', '写真を 撮りても いいですか。', '写真を 撮っては いいですか。'], answer: 0, vi: 'Tôi chụp ảnh được không?' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia động từ sang thể て', before: '荷物を ここに ', after: 'も いいですか。', answer: '置いて', reading: 'おいて', hint: '(置きます)', vi: 'Tôi để hành lý ở đây được không?' },
              { type: 'correct', wrong: 'ここに 車を 止めても いけません。', answer: 'ここに 車を 止めては いけません。', kana: 'ここに くるまを とめては いけません。', vi: 'Không được đỗ xe ở đây.' },
            ],
          },
        },
        {
          id: 'b15l2', title: 'Nghề nghiệp, nơi sống', titleEn: '〜て います (trạng thái)', icon: '🏭',
          goal: 'Dùng V て います để nói nơi sống, công việc, trạng thái.',
          vocab: [
            { ja: '住みます', kana: 'すみます', romaji: 'sumimasu', vi: 'sống, cư trú', emoji: '🏘️' },
            { ja: '知ります', kana: 'しります', romaji: 'shirimasu', vi: 'biết (知って います)', emoji: '🧠' },
            { ja: '売ります', kana: 'うります', romaji: 'urimasu', vi: 'bán', emoji: '🏪' },
            { ja: '勤めます', kana: 'つとめます', romaji: 'tsutomemasu', vi: 'làm việc (cho công ty)', emoji: '💼' },
            { ja: '独身', kana: 'どくしん', romaji: 'dokushin', vi: 'độc thân', emoji: '🧍' },
            { ja: '製品', kana: 'せいひん', romaji: 'seihin', vi: 'sản phẩm', emoji: '📦' },
            { ja: '工場', kana: 'こうじょう', romaji: 'kōjō', vi: 'nhà máy', emoji: '🏭' },
            { ja: '大阪', kana: 'おおさか', romaji: 'Ōsaka', vi: 'Osaka', emoji: '🏯' },
            { ja: '専門', kana: 'せんもん', romaji: 'senmon', vi: 'chuyên môn, chuyên ngành', emoji: '🎓' },
            { ja: '経済', kana: 'けいざい', romaji: 'keizai', vi: 'kinh tế', emoji: '📈' },
            { ja: '歯医者', kana: 'はいしゃ', romaji: 'haisha', vi: 'nha sĩ', emoji: '🦷' },
            { ja: '資料', kana: 'しりょう', romaji: 'shiryō', vi: 'tài liệu', emoji: '📑' },
          ],
          grammar: {
            title: 'V て います (trạng thái, nghề nghiệp)',
            points: [
              '<b>V て います</b> còn diễn tả <b>trạng thái</b>: 結婚して います (đã kết hôn), 住んで います (đang sống), 知って います (biết).',
              'Công việc lâu dài: 会社に 勤めて います, 製品を 売って います.',
              '<b>知って いますか</b> – trả lời phủ định là <b>知りません</b> (không nói 知って いません).',
              'Nơi sống, nơi làm việc dùng <b>に</b>: 大阪<b>に</b> 住んで います, 会社<b>に</b> 勤めて います.',
            ],
            examples: [
              { ja: '姉は 歯医者です。独身です。', kana: 'あねは はいしゃです。どくしんです。', romaji: 'ane wa haisha desu. dokushin desu.', vi: 'Chị gái tôi là nha sĩ. Chị ấy độc thân.' },
              { ja: '工場で 資料を 作って います。', kana: 'こうじょうで しりょうを つくって います。', romaji: 'kōjō de shiryō o tsukutte imasu.', vi: 'Tôi đang làm tài liệu ở nhà máy.' },
            ],
          },
          sentences: [
            { ja: '私は 大阪に 住んで います。', kana: 'わたしは おおさかに すんで います。', romaji: 'watashi wa Ōsaka ni sunde imasu.', vi: 'Tôi sống ở Osaka.' },
            { ja: '田中さんを 知って いますか。', kana: 'たなかさんを しって いますか。', romaji: 'Tanaka-san o shitte imasu ka.', vi: 'Bạn có biết anh Tanaka không?' },
            { ja: 'いいえ、知りません。', kana: 'いいえ、しりません。', romaji: 'iie, shirimasen.', vi: 'Không, tôi không biết.' },
            { ja: '兄は 自動車の 会社に 勤めて います。', kana: 'あには じどうしゃの かいしゃに つとめて います。', romaji: 'ani wa jidōsha no kaisha ni tsutomete imasu.', vi: 'Anh trai tôi làm việc ở công ty ô tô.' },
            { ja: 'あの 店は いろいろな 製品を 売って います。', kana: 'あの みせは いろいろな せいひんを うって います。', romaji: 'ano mise wa iroiro na seihin o utte imasu.', vi: 'Cửa hàng kia bán nhiều loại sản phẩm.' },
            { ja: '専門は 経済です。', kana: 'せんもんは けいざいです。', romaji: 'senmon wa keizai desu.', vi: 'Chuyên ngành của tôi là kinh tế.' },
          ],
          reading: {
            title: 'Gia đình anh Tanaka',
            text: '田中さんの 家族は 四人です。\nお父さんは 銀行に 勤めて います。\nお兄さんは 結婚して います。東京に 住んで います。\n妹さんは 大学で 経済を 勉強して います。',
            kana: 'たなかさんの かぞくは よにんです。\nおとうさんは ぎんこうに つとめて います。\nおにいさんは けっこんして います。とうきょうに すんで います。\nいもうとさんは だいがくで けいざいを べんきょうして います。',
            vi: 'Gia đình anh Tanaka có 4 người.\nBố anh ấy làm việc ở ngân hàng.\nAnh trai anh ấy đã kết hôn. Anh ấy sống ở Tokyo.\nEm gái anh ấy đang học kinh tế ở trường đại học.',
            questions: [
              { q: 'Gia đình anh Tanaka có mấy người?', options: ['4 người', '3 người', '5 người', '2 người'], answer: 0 },
              { q: 'Anh trai Tanaka sống ở đâu?', options: ['Tokyo', 'Osaka', 'Kyoto', 'Hokkaido'], answer: 0 },
              { q: 'Em gái Tanaka học ngành gì?', options: ['Kinh tế', 'Y khoa', 'Âm nhạc', 'Tiếng Anh'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '私は 大阪___ 住んで います。', options: ['に', 'で', 'を'], answer: 0, vi: 'Tôi sống ở Osaka.' },
              { q: '田中さんを 知って いますか。—いいえ、___。', options: ['知りません', '知って いません', '知りました'], answer: 0, vi: 'Bạn có biết anh Tanaka không? — Không, tôi không biết.' },
              { pick: true, options: ['兄は 自動車の 会社に 勤めて います。', '兄は 自動車の 会社を 勤めて います。', '兄は 自動車の 会社に 勤めって います。'], answer: 0, vi: 'Anh trai tôi làm việc ở công ty ô tô.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia động từ trong ngoặc', before: 'あの 店は いろいろな 製品を ', after: ' います。', answer: '売って', reading: 'うって', hint: '(売ります)', vi: 'Cửa hàng kia bán nhiều loại sản phẩm.' },
              { type: 'correct', wrong: '私は 大阪で 住んで います。', answer: '私は 大阪に 住んで います。', kana: 'わたしは おおさかに すんで います。', vi: 'Tôi sống ở Osaka.' },
            ],
          },
        },
      ],
    },
  ],
});
