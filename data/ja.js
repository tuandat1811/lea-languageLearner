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
  level: 'N5 → N3',
  tagline: 'Theo trình tự ngữ pháp Minna no Nihongo · Sơ cấp',
  description:
    'Lộ trình 70 bài: Bài 1 – 50 theo trình tự ngữ pháp của giáo trình Minna no Nihongo (N5 → N4), Bài 51 – 70 là ngữ pháp Trung cấp N3. Bắt đầu với bảng chữ kana, mỗi bài luyện đủ 4 kỹ năng Nghe – Nói – Đọc – Viết. Hiện đã có Bài 1 – 30 (trọn Sơ cấp I · N5 và phần đầu Sơ cấp II · N4); tiếp theo là phần còn lại của N4 rồi Trung cấp (N3).',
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
        { unit: 'b16', grammar: 'Nối câu bằng thể て; V て から; Adj くて / で; N は N が Adj' },
        { unit: 'b17', grammar: 'Thể ない; V ないで ください; V なければ なりません; V なくても いいです; までに' },
        { unit: 'b18', grammar: 'Thể từ điển; V ことが できます; 趣味は V ことです; V る / N の 前に' },
        { unit: 'b19', grammar: 'Thể た; V た ことが あります; V たり V たり します; 〜く / に なります' },
        { unit: 'b20', grammar: 'Thể thông thường (普通形) của động từ, tính từ, danh từ; うん / ううん; 〜けど' },
        { unit: 'b21', grammar: '〜と 思います; 〜と 言いました / 伝えて ください; 〜でしょう？' },
        { unit: 'b22', grammar: 'Mệnh đề bổ nghĩa cho danh từ (động từ, tính từ); V る 時間 / 約束' },
        { unit: 'b23', grammar: '〜とき (V る / V た とき); V る と (hệ quả tất yếu, chỉ đường)' },
        { unit: 'b24', grammar: 'くれます; V て あげます / もらいます / くれます' },
        { unit: 'b25', grammar: '〜たら (nếu, sau khi); 〜ても (dù … vẫn); いくら / 何度 〜ても' },
      ],
    },
    {
      id: 'N4', name: 'Cấp 2 · Sơ cấp II', cefr: 'Bài 26 – 50 · N4', status: 'available', icon: '🗻',
      outcome: 'Giải thích, xin lời khuyên, bày tỏ ý định và dự đoán; câu bị động, sai khiến; kính ngữ cơ bản.',
      units: [
        { unit: 'b26', grammar: '〜んです; V て いただけませんか' },
        { unit: 'b27', grammar: 'Thể khả năng; 見えます / 聞こえます; しか' },
        { unit: 'b28', grammar: 'V ながら; V て います (thói quen); 〜し、〜し' },
        { unit: 'b29', grammar: 'V て います (kết quả); V て しまいます' },
        { unit: 'b30', grammar: 'V て あります; V て おきます' },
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
    {
      id: 'N3', name: 'Cấp 3 · Trung cấp', cefr: 'Bài 51 – 70 · N3', status: 'planned', icon: '🎋',
      outcome: 'Hiểu và dùng ngữ pháp trung cấp trong đời sống, công việc: trình bày lý do, quan điểm, so sánh, nhấn mạnh; đọc hiểu bài viết ngắn, nghe hội thoại tự nhiên.',
      units: [
        { title: 'Bài 51 · Bị động sai khiến', grammar: 'V させられる (bị bắt phải làm); ôn bị động và sai khiến' },
        { title: 'Bài 52 · Càng… càng…', grammar: '〜ば 〜ほど; 〜ほど; 〜くらい' },
        { title: 'Bài 53 · Theo, tuỳ theo', grammar: '〜によって; 〜によると; 〜による' },
        { title: 'Bài 54 · Về, đối với', grammar: '〜について; 〜に対して; 〜に関して' },
        { title: 'Bài 55 · Với tư cách là', grammar: '〜として; 〜にとって' },
        { title: 'Bài 56 · Lý do là vậy', grammar: '〜わけだ; 〜わけではない; 〜わけにはいかない' },
        { title: 'Bài 57 · Chắc chắn là', grammar: '〜はずだ; 〜はずがない' },
        { title: 'Bài 58 · Hình như', grammar: '〜ようだ; 〜みたいだ; 〜らしい' },
        { title: 'Bài 59 · Có xu hướng', grammar: '〜っぽい; 〜がち; 〜気味' },
        { title: 'Bài 60 · Quyết định, được quyết định', grammar: '〜ことにする; 〜ことになる; 〜ことにしている' },
        { title: 'Bài 61 · Trong khi còn…', grammar: '〜うちに; 〜間に; 〜間' },
        { title: 'Bài 62 · Giá mà…', grammar: '〜ばよかった; 〜ばいいのに; 〜たらいい' },
        { title: 'Bài 63 · Mà không…', grammar: '〜ずに; 〜ないで; 〜ても構わない' },
        { title: 'Bài 64 · Mỗi khi', grammar: '〜たびに; 〜ごとに; 〜おきに' },
        { title: 'Bài 65 · Ngay khi, nhân tiện', grammar: '〜とたん（に）; 〜最中に; 〜ついでに' },
        { title: 'Bài 66 · Mặt khác', grammar: '〜かわりに; 〜反面; 〜一方で' },
        { title: 'Bài 67 · Vậy mà…', grammar: '〜くせに; 〜のに; 〜ものの' },
        { title: 'Bài 68 · Ngay cả, chính là', grammar: '〜さえ; 〜こそ; 〜しか…ない' },
        { title: 'Bài 69 · Cảm thán, khuyên nhủ', grammar: '〜ことはない; 〜ことか; 〜ものだ' },
        { title: 'Bài 70 · Kính ngữ trong công việc', grammar: 'お / ご〜になる; お / ご〜する; 〜させていただく' },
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

    // ───────────────────────── BÀI 16 ─────────────────────────
    {
      id: 'b16', title: 'Nối hành động', titleEn: '〜て、〜て', icon: '🔗',
      goal: 'Kể các việc theo thứ tự; mô tả người, vật bằng nhiều đặc điểm.',
      lessons: [
        {
          id: 'b16l1', title: 'Làm việc này rồi việc kia', titleEn: 'V て、V て・V てから', icon: '🏧',
          goal: 'Nối các hành động bằng thể て và V てから.',
          vocab: [
            { ja: '乗ります', kana: 'のります', romaji: 'norimasu', vi: 'lên (tàu, xe)', emoji: '🚃' },
            { ja: '浴びます', kana: 'あびます', romaji: 'abimasu', vi: 'tắm (vòi sen)', emoji: '🚿' },
            { ja: 'シャワー', romaji: 'shawā', vi: 'vòi sen', emoji: '🚿' },
            { ja: '出かけます', kana: 'でかけます', romaji: 'dekakemasu', vi: 'ra ngoài', emoji: '🚪' },
            { ja: '引き出します', kana: 'ひきだします', romaji: 'hikidashimasu', vi: 'rút (tiền)', emoji: '🏧' },
            { ja: '入れます', kana: 'いれます', romaji: 'iremasu', vi: 'cho vào, bỏ vào', emoji: '📥' },
            { ja: '押します', kana: 'おします', romaji: 'oshimasu', vi: 'ấn, bấm', emoji: '👆' },
            { ja: 'ボタン', romaji: 'botan', vi: 'nút bấm', emoji: '🔘' },
            { ja: 'カード', romaji: 'kādo', vi: 'thẻ', emoji: '💳' },
            { ja: '暗証番号', kana: 'あんしょうばんごう', romaji: 'anshō bangō', vi: 'mã PIN', emoji: '🔢' },
            { ja: 'まず', romaji: 'mazu', vi: 'trước tiên', emoji: '1️⃣' },
            { ja: '次に', kana: 'つぎに', romaji: 'tsugi ni', vi: 'tiếp theo', emoji: '2️⃣' },
          ],
          grammar: {
            title: 'V て、V て、V ます / V てから',
            points: [
              '<b>V て、V て、V ます</b>: nối các hành động theo thứ tự thời gian. Thì của cả câu do động từ cuối quyết định.',
              '<b>V てから</b>: sau khi làm V xong (nhấn mạnh thứ tự) – 仕事が 終わって<b>から</b>、出かけます.',
              '(tàu, xe) <b>に</b> 乗ります: lên phương tiện.',
              'Liệt kê các bước: <b>まず</b>… (trước tiên), <b>次に</b>… (tiếp theo), <b>それから</b>… (sau đó), <b>最後に</b>… (cuối cùng).',
            ],
            examples: [
              { ja: 'ボタンを 押して ください。', kana: 'ボタンを おして ください。', romaji: 'botan o oshite kudasai.', vi: 'Hãy bấm nút.' },
              { ja: 'シャワーを 浴びてから、寝ます。', kana: 'シャワーを あびてから、ねます。', romaji: 'shawā o abite kara, nemasu.', vi: 'Tắm xong rồi tôi đi ngủ.' },
            ],
          },
          sentences: [
            { ja: '朝 起きて、シャワーを 浴びます。', kana: 'あさ おきて、シャワーを あびます。', romaji: 'asa okite, shawā o abimasu.', vi: 'Buổi sáng tôi thức dậy rồi tắm.' },
            { ja: '昨日 京都へ 行って、お寺を 見て、帰りました。', kana: 'きのう きょうとへ いって、おてらを みて、かえりました。', romaji: 'kinō Kyōto e itte, otera o mite, kaerimashita.', vi: 'Hôm qua tôi đi Kyoto, xem chùa rồi về.' },
            { ja: 'まず カードを 入れて、次に 暗証番号を 押します。', kana: 'まず カードを いれて、つぎに あんしょうばんごうを おします。', romaji: 'mazu kādo o irete, tsugi ni anshō bangō o oshimasu.', vi: 'Trước tiên đút thẻ vào, tiếp theo bấm mã PIN.' },
            { ja: '仕事が 終わってから、出かけます。', kana: 'しごとが おわってから、でかけます。', romaji: 'shigoto ga owatte kara, dekakemasu.', vi: 'Sau khi xong việc, tôi ra ngoài.' },
            { ja: 'お金を 引き出してから、買い物します。', kana: 'おかねを ひきだしてから、かいものします。', romaji: 'okane o hikidashite kara, kaimono shimasu.', vi: 'Rút tiền xong tôi đi mua sắm.' },
            { ja: '駅で 電車に 乗ります。', kana: 'えきで でんしゃに のります。', romaji: 'eki de densha ni norimasu.', vi: 'Tôi lên tàu ở nhà ga.' },
          ],
          reading: {
            title: 'Cách rút tiền ở máy ATM',
            text: 'まず カードを 入れて ください。\n次に 暗証番号を 押して ください。\nそれから 金額を 入れて、「確認」の ボタンを 押して ください。\n最後に お金と カードを 取って ください。',
            kana: 'まず カードを いれて ください。\nつぎに あんしょうばんごうを おして ください。\nそれから きんがくを いれて、「かくにん」の ボタンを おして ください。\nさいごに おかねと カードを とって ください。',
            vi: 'Trước tiên, hãy đút thẻ vào.\nTiếp theo, hãy bấm mã PIN.\nSau đó nhập số tiền và bấm nút "Xác nhận".\nCuối cùng, hãy lấy tiền và thẻ.',
            questions: [
              { q: 'Bước đầu tiên là gì?', options: ['Đút thẻ vào', 'Bấm mã PIN', 'Nhập số tiền', 'Lấy tiền'], answer: 0 },
              { q: 'Nhập số tiền xong thì bấm nút nào?', options: ['Xác nhận', 'Huỷ', 'Bắt đầu', 'Quay lại'], answer: 0 },
              { q: 'Bước cuối cùng là gì?', options: ['Lấy tiền và thẻ', 'Bấm mã PIN', 'Đút thẻ', 'Nhập số tiền'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '朝 起き___、シャワーを 浴びます。', options: ['て', 'た', 'ます'], answer: 0, vi: 'Buổi sáng tôi thức dậy rồi tắm.' },
              { q: '仕事が 終わって___、出かけます。', options: ['から', 'まで', 'より'], answer: 0, vi: 'Sau khi xong việc, tôi ra ngoài.' },
              { pick: true, options: ['駅で 電車に 乗ります。', '駅で 電車を 乗ります。', '駅で 電車で 乗ります。'], answer: 0, vi: 'Tôi lên tàu ở nhà ga.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia động từ sang thể て', before: 'まず カードを ', after: '、次に 暗証番号を 押します。', answer: '入れて', reading: 'いれて', hint: '(入れます)', vi: 'Trước tiên đút thẻ vào, tiếp theo bấm mã PIN.' },
              { type: 'correct', wrong: '昨日 京都へ 行きて、お寺を 見ました。', answer: '昨日 京都へ 行って、お寺を 見ました。', kana: 'きのう きょうとへ いって、おてらを みました。', vi: 'Hôm qua tôi đi Kyoto và xem chùa.' },
            ],
          },
        },
        {
          id: 'b16l2', title: 'Mô tả nhiều đặc điểm', titleEn: 'Adj くて・Adj で', icon: '🧑',
          goal: 'Nối tính từ bằng くて / で; mô tả người với N は N が Adj.',
          vocab: [
            { ja: '若い', kana: 'わかい', romaji: 'wakai', vi: 'trẻ', emoji: '🧑' },
            { ja: '長い', kana: 'ながい', romaji: 'nagai', vi: 'dài', emoji: '📏' },
            { ja: '短い', kana: 'みじかい', romaji: 'mijikai', vi: 'ngắn', emoji: '✂️' },
            { ja: '明るい', kana: 'あかるい', romaji: 'akarui', vi: 'sáng sủa; vui vẻ', emoji: '🔆' },
            { ja: '暗い', kana: 'くらい', romaji: 'kurai', vi: 'tối', emoji: '🌑' },
            { ja: '背が 高い', kana: 'せが たかい', romaji: 'se ga takai', vi: 'cao (người)', emoji: '🦒' },
            { ja: '頭が いい', kana: 'あたまが いい', romaji: 'atama ga ii', vi: 'thông minh', emoji: '🧠' },
            { ja: '髪', kana: 'かみ', romaji: 'kami', vi: 'tóc', emoji: '💇' },
            { ja: '目', kana: 'め', romaji: 'me', vi: 'mắt', emoji: '👁️' },
            { ja: '顔', kana: 'かお', romaji: 'kao', vi: 'khuôn mặt', emoji: '🙂' },
            { ja: '体', kana: 'からだ', romaji: 'karada', vi: 'cơ thể', emoji: '🧍' },
            { ja: 'サービス', romaji: 'sābisu', vi: 'dịch vụ', emoji: '🛎️' },
          ],
          grammar: {
            title: 'Adj くて / Adj で / N で',
            points: [
              'Nối tính từ đuôi い: bỏ い, thêm <b>くて</b> – 広い → 広<b>くて</b>; いい → <b>よくて</b>.',
              'Tính từ đuôi な và danh từ: thêm <b>で</b> – 静か<b>で</b>, 学生<b>で</b>.',
              'Mô tả người: <b>N1 は N2 が Adj です</b> – 田中さんは 背が 高いです (anh Tanaka cao).',
              'Hai đặc điểm nối bằng くて / で nên cùng chiều (cùng tốt hoặc cùng xấu). Trái chiều thì dùng <b>が</b> hoặc <b>でも</b>.',
            ],
            examples: [
              { ja: '体が 大きくて、強いです。', kana: 'からだが おおきくて、つよいです。', romaji: 'karada ga ōkikute, tsuyoi desu.', vi: 'Người to khoẻ và mạnh.' },
              { ja: 'あの 部屋は 暗くて、狭いです。', kana: 'あの へやは くらくて、せまいです。', romaji: 'ano heya wa kurakute, semai desu.', vi: 'Căn phòng kia tối và chật.' },
            ],
          },
          sentences: [
            { ja: 'この 部屋は 広くて、明るいです。', kana: 'この へやは ひろくて、あかるいです。', romaji: 'kono heya wa hirokute, akarui desu.', vi: 'Căn phòng này rộng và sáng sủa.' },
            { ja: 'ランさんは 若くて、頭が いいです。', kana: 'ランさんは わかくて、あたまが いいです。', romaji: 'Ran-san wa wakakute, atama ga ii desu.', vi: 'Lan trẻ và thông minh.' },
            { ja: '鈴木さんは 髪が 長くて、目が 大きいです。', kana: 'すずきさんは かみが ながくて、めが おおきいです。', romaji: 'Suzuki-san wa kami ga nagakute, me ga ōkii desu.', vi: 'Chị Suzuki tóc dài, mắt to.' },
            { ja: '京都は 静かで、きれいな 町です。', kana: 'きょうとは しずかで、きれいな まちです。', romaji: 'Kyōto wa shizuka de, kirei na machi desu.', vi: 'Kyoto là thành phố yên tĩnh và đẹp.' },
            { ja: '田中さんは 背が 高くて、優しい 人です。', kana: 'たなかさんは せが たかくて、やさしい ひとです。', romaji: 'Tanaka-san wa se ga takakute, yasashii hito desu.', vi: 'Anh Tanaka cao và hiền.' },
            { ja: 'この ホテルは サービスが よくて、安いです。', kana: 'この ホテルは サービスが よくて、やすいです。', romaji: 'kono hoteru wa sābisu ga yokute, yasui desu.', vi: 'Khách sạn này dịch vụ tốt mà lại rẻ.' },
          ],
          reading: {
            title: 'Bạn mới của Lan',
            text: 'ランさんの 新しい 友達は アンナさんです。\nアンナさんは ドイツ人で、二十二歳です。\n背が 高くて、髪が 長いです。\n明るくて、とても 親切な 人です。',
            kana: 'ランさんの あたらしい ともだちは アンナさんです。\nアンナさんは ドイツじんで、にじゅうにさいです。\nせが たかくて、かみが ながいです。\nあかるくて、とても しんせつな ひとです。',
            vi: 'Người bạn mới của Lan là Anna.\nAnna là người Đức, 22 tuổi.\nCô ấy cao và có mái tóc dài.\nCô ấy vui vẻ và rất tốt bụng.',
            questions: [
              { q: 'Bạn mới của Lan là người nước nào?', options: ['Đức', 'Brazil', 'Mỹ', 'Hàn Quốc'], answer: 0 },
              { q: 'Anna trông thế nào?', options: ['Cao, tóc dài', 'Thấp, tóc ngắn', 'Cao, tóc ngắn', 'Thấp, tóc dài'], answer: 0 },
              { q: 'Tính cách Anna thế nào?', options: ['Vui vẻ và rất tốt bụng', 'Ít nói', 'Nghiêm khắc', 'Lười biếng'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'この 部屋は 広___、明るいです。', options: ['くて', 'で', 'いで'], answer: 0, vi: 'Căn phòng này rộng và sáng sủa.' },
              { q: '京都は 静か___、きれいな 町です。', options: ['で', 'くて', 'な'], answer: 0, vi: 'Kyoto là thành phố yên tĩnh và đẹp.' },
              { pick: true, options: ['この ホテルは サービスが よくて、安いです。', 'この ホテルは サービスが いくて、安いです。', 'この ホテルは サービスが いいで、安いです。'], answer: 0, vi: 'Khách sạn này dịch vụ tốt mà lại rẻ.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Nối tính từ trong ngoặc', before: 'ランさんは ', after: '、頭が いいです。', answer: '若くて', reading: 'わかくて', hint: '(若い)', vi: 'Lan trẻ và thông minh.' },
              { type: 'correct', wrong: '鈴木さんは 髪が 長いで、目が 大きいです。', answer: '鈴木さんは 髪が 長くて、目が 大きいです。', kana: 'すずきさんは かみが ながくて、めが おおきいです。', vi: 'Chị Suzuki tóc dài, mắt to.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 17 ─────────────────────────
    {
      id: 'b17', title: 'Không được, phải', titleEn: '〜ないで ください', icon: '⛔',
      goal: 'Chia thể ない; nhắc đừng làm; nói việc phải làm và không cần làm.',
      lessons: [
        {
          id: 'b17l1', title: 'Thể ない, xin đừng…', titleEn: '〜ないで ください', icon: '🙅',
          goal: 'Chia thể ない và dùng V ないで ください.',
          vocab: [
            { ja: '忘れます', kana: 'わすれます', romaji: 'wasuremasu', vi: 'quên', emoji: '🤦' },
            { ja: 'なくします', romaji: 'nakushimasu', vi: 'làm mất', emoji: '🔍' },
            { ja: '払います', kana: 'はらいます', romaji: 'haraimasu', vi: 'trả (tiền)', emoji: '💸' },
            { ja: '心配します', kana: 'しんぱいします', romaji: 'shinpai shimasu', vi: 'lo lắng', emoji: '😟' },
            { ja: '触ります', kana: 'さわります', romaji: 'sawarimasu', vi: 'chạm, sờ', emoji: '✋' },
            { ja: '出します', kana: 'だします', romaji: 'dashimasu', vi: 'nộp; đưa ra', emoji: '📤' },
            { ja: '脱ぎます', kana: 'ぬぎます', romaji: 'nugimasu', vi: 'cởi (quần áo, giày)', emoji: '👟' },
            { ja: '危ない', kana: 'あぶない', romaji: 'abunai', vi: 'nguy hiểm', emoji: '⚠️' },
            { ja: '大切', kana: 'たいせつ', romaji: 'taisetsu', vi: 'quan trọng, quý', emoji: '💎' },
            { ja: '大丈夫', kana: 'だいじょうぶ', romaji: 'daijōbu', vi: 'không sao, ổn', emoji: '👌' },
            { ja: 'パスポート', romaji: 'pasupōto', vi: 'hộ chiếu', emoji: '🛂' },
            { ja: '保険証', kana: 'ほけんしょう', romaji: 'hokenshō', vi: 'thẻ bảo hiểm y tế', emoji: '🪪' },
          ],
          grammar: {
            title: 'Thể ない / V ないで ください',
            points: [
              'Thể ない từ thể ます: Nhóm I đổi âm い → <b>あ</b> + ない (書きます → 書かない; …います → …<b>わ</b>ない: 払います → 払わない). Nhóm II bỏ ます + ない (食べます → 食べない).',
              'Bất quy tắc: します → <b>しない</b>, 来ます → <b>来ない</b> (こない).',
              '<b>V ないで ください</b>: xin đừng … (nhắc nhở, yêu cầu nhẹ nhàng).',
              'Đáp lại lời xin lỗi, sự lo lắng: <b>大丈夫です</b> (không sao).',
            ],
            examples: [
              { ja: '保険証を 忘れないで ください。', kana: 'ほけんしょうを わすれないで ください。', romaji: 'hokenshō o wasurenaide kudasai.', vi: 'Đừng quên thẻ bảo hiểm.' },
              { ja: '大切な 物を なくさないで ください。', kana: 'たいせつな ものを なくさないで ください。', romaji: 'taisetsu na mono o nakusanaide kudasai.', vi: 'Đừng làm mất đồ quan trọng.' },
            ],
          },
          sentences: [
            { ja: '写真を 撮らないで ください。', kana: 'しゃしんを とらないで ください。', romaji: 'shashin o toranaide kudasai.', vi: 'Xin đừng chụp ảnh.' },
            { ja: '心配しないで ください。', kana: 'しんぱいしないで ください。', romaji: 'shinpai shinaide kudasai.', vi: 'Đừng lo lắng.' },
            { ja: '危ないですから、触らないで ください。', kana: 'あぶないですから、さわらないで ください。', romaji: 'abunai desu kara, sawaranaide kudasai.', vi: 'Nguy hiểm đấy, đừng chạm vào.' },
            { ja: 'パスポートを なくさないで ください。', romaji: 'pasupōto o nakusanaide kudasai.', vi: 'Đừng làm mất hộ chiếu.' },
            { ja: 'ここで 靴を 脱いで ください。', kana: 'ここで くつを ぬいで ください。', romaji: 'koko de kutsu o nuide kudasai.', vi: 'Hãy cởi giày ở đây.' },
            { ja: '大丈夫です。', kana: 'だいじょうぶです。', romaji: 'daijōbu desu.', vi: 'Không sao đâu.' },
          ],
          reading: {
            title: 'Ở bệnh viện',
            text: '受付：保険証を 出して ください。\nラン：すみません、保険証を 忘れました。\n受付：大丈夫ですよ。今日は お金を 払って ください。来週 保険証を 持って 来て ください。\nラン：わかりました。\n受付：それから、ここで 携帯電話を 使わないで ください。',
            kana: 'うけつけ：ほけんしょうを だして ください。\nラン：すみません、ほけんしょうを わすれました。\nうけつけ：だいじょうぶですよ。きょうは おかねを はらって ください。らいしゅう ほけんしょうを もって きて ください。\nラン：わかりました。\nうけつけ：それから、ここで けいたいでんわを つかわないで ください。',
            vi: 'Lễ tân: Xin cho xem thẻ bảo hiểm.\nLan: Xin lỗi, tôi quên mang thẻ bảo hiểm.\nLễ tân: Không sao đâu. Hôm nay chị trả tiền trước. Tuần sau mang thẻ bảo hiểm đến nhé.\nLan: Tôi hiểu rồi.\nLễ tân: Ngoài ra, xin đừng dùng điện thoại di động ở đây.',
            questions: [
              { q: 'Lan quên mang gì?', options: ['Thẻ bảo hiểm', 'Hộ chiếu', 'Tiền', 'Điện thoại'], answer: 0 },
              { q: 'Hôm nay Lan phải làm gì?', options: ['Trả tiền', 'Về nhà lấy thẻ', 'Không cần trả tiền', 'Đợi đến tuần sau'], answer: 0 },
              { q: 'Ở đây không được làm gì?', options: ['Dùng điện thoại di động', 'Ngồi đợi', 'Uống nước', 'Nói chuyện'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '写真を 撮ら___ ください。', options: ['ないで', 'なくて', 'ない'], answer: 0, vi: 'Xin đừng chụp ảnh.' },
              { q: '危ないですから、触___ ください。', options: ['らないで', 'いないで', 'りないで'], answer: 0, vi: 'Nguy hiểm đấy, đừng chạm vào.' },
              { pick: true, options: ['パスポートを なくさないで ください。', 'パスポートを なくしないで ください。', 'パスポートを なくさなくて ください。'], answer: 0, vi: 'Đừng làm mất hộ chiếu.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia sang thể ない', before: '保険証を ', after: 'で ください。', answer: '忘れない', reading: 'わすれない', hint: '(忘れます)', vi: 'Đừng quên thẻ bảo hiểm.' },
              { type: 'correct', wrong: 'お金を 払いないで ください。', answer: 'お金を 払わないで ください。', kana: 'おかねを はらわないで ください。', vi: 'Xin đừng trả tiền.' },
            ],
          },
        },
        {
          id: 'b17l2', title: 'Phải làm, không cần làm', titleEn: '〜なければ なりません', icon: '📋',
          goal: 'Nói nghĩa vụ với なければ なりません và なくても いいです.',
          vocab: [
            { ja: '薬', kana: 'くすり', romaji: 'kusuri', vi: 'thuốc', emoji: '💊' },
            { ja: '残業します', kana: 'ざんぎょうします', romaji: 'zangyō shimasu', vi: 'làm thêm giờ', emoji: '🌙' },
            { ja: '出張します', kana: 'しゅっちょうします', romaji: 'shutchō shimasu', vi: 'đi công tác', emoji: '💼' },
            { ja: '提出します', kana: 'ていしゅつします', romaji: 'teishutsu shimasu', vi: 'nộp (bài, hồ sơ)', emoji: '📨' },
            { ja: '宿題', kana: 'しゅくだい', romaji: 'shukudai', vi: 'bài tập về nhà', emoji: '📝' },
            { ja: '締め切り', kana: 'しめきり', romaji: 'shimekiri', vi: 'hạn chót', emoji: '⏰' },
            { ja: 'までに', romaji: 'made ni', vi: 'trước (thời hạn)', emoji: '📅' },
            { ja: '必ず', kana: 'かならず', romaji: 'kanarazu', vi: 'nhất định, chắc chắn', emoji: '❗' },
            { ja: '規則', kana: 'きそく', romaji: 'kisoku', vi: 'quy định, nội quy', emoji: '📜' },
            { ja: 'お風呂', kana: 'おふろ', romaji: 'ofuro', vi: 'bồn tắm', emoji: '🛁' },
            { ja: '入院します', kana: 'にゅういんします', romaji: 'nyūin shimasu', vi: 'nhập viện', emoji: '🏥' },
            { ja: '健康', kana: 'けんこう', romaji: 'kenkō', vi: 'sức khoẻ', emoji: '💪' },
          ],
          grammar: {
            title: 'V なければ なりません / V なくても いいです',
            points: [
              '<b>V ない → なければ なりません</b>: phải làm V (nghĩa vụ) – 飲ま<b>なければ なりません</b>.',
              '<b>V ない → なくても いいです</b>: không cần làm V – 来<b>なくても いいです</b>.',
              '<b>(thời hạn) までに</b>: trước, chậm nhất là … – 金曜日<b>までに</b> 出します. Khác với まで (liên tục đến …).',
              'Trong hội thoại thân mật, なければ なりません thường rút gọn thành <b>なきゃ</b>.',
            ],
            examples: [
              { ja: '宿題を 必ず 出して ください。', kana: 'しゅくだいを かならず だして ください。', romaji: 'shukudai o kanarazu dashite kudasai.', vi: 'Nhất định phải nộp bài tập nhé.' },
              { ja: '締め切りは 金曜日です。', kana: 'しめきりは きんようびです。', romaji: "shimekiri wa kin'yōbi desu.", vi: 'Hạn chót là thứ Sáu.' },
            ],
          },
          sentences: [
            { ja: '毎日 薬を 飲まなければ なりません。', kana: 'まいにち くすりを のまなければ なりません。', romaji: 'mainichi kusuri o nomanakereba narimasen.', vi: 'Tôi phải uống thuốc mỗi ngày.' },
            { ja: '金曜日までに レポートを 出さなければ なりません。', kana: 'きんようびまでに レポートを ださなければ なりません。', romaji: "kin'yōbi made ni repōto o dasanakereba narimasen.", vi: 'Tôi phải nộp báo cáo trước thứ Sáu.' },
            { ja: '明日は 来なくても いいです。', kana: 'あしたは こなくても いいです。', romaji: 'ashita wa konakute mo ii desu.', vi: 'Ngày mai bạn không cần đến.' },
            { ja: '今日は 残業しなくても いいですか。', kana: 'きょうは ざんぎょうしなくても いいですか。', romaji: 'kyō wa zangyō shinakute mo ii desu ka.', vi: 'Hôm nay tôi không làm thêm giờ có được không?' },
            { ja: '来週 大阪へ 出張しなければ なりません。', kana: 'らいしゅう おおさかへ しゅっちょうしなければ なりません。', romaji: 'raishū Ōsaka e shutchō shinakereba narimasen.', vi: 'Tuần sau tôi phải đi công tác Osaka.' },
            { ja: '今晩 お風呂に 入らないで ください。', kana: 'こんばん おふろに はいらないで ください。', romaji: 'konban ofuro ni hairanaide kudasai.', vi: 'Tối nay đừng tắm bồn.' },
          ],
          reading: {
            title: 'Lời dặn của bác sĩ',
            text: '医者：風邪ですね。この 薬を 一日 三回 飲まなければ なりません。\nラン：仕事を 休まなければ なりませんか。\n医者：いいえ、休まなくても いいです。でも 残業しないで ください。\nラン：お風呂に 入っても いいですか。\n医者：今晩は 入らないで ください。',
            kana: 'いしゃ：かぜですね。この くすりを いちにち さんかい のまなければ なりません。\nラン：しごとを やすまなければ なりませんか。\nいしゃ：いいえ、やすまなくても いいです。でも ざんぎょうしないで ください。\nラン：おふろに はいっても いいですか。\nいしゃ：こんばんは はいらないで ください。',
            vi: 'Bác sĩ: Chị bị cảm rồi. Chị phải uống thuốc này một ngày 3 lần.\nLan: Tôi có phải nghỉ làm không ạ?\nBác sĩ: Không, không cần nghỉ. Nhưng đừng làm thêm giờ.\nLan: Tôi tắm bồn có được không ạ?\nBác sĩ: Tối nay thì đừng tắm bồn.',
            questions: [
              { q: 'Lan phải uống thuốc mấy lần một ngày?', options: ['3 lần', '1 lần', '2 lần', '4 lần'], answer: 0 },
              { q: 'Lan có phải nghỉ làm không?', options: ['Không cần nghỉ', 'Phải nghỉ', 'Nghỉ một tuần', 'Không rõ'], answer: 0 },
              { q: 'Tối nay Lan không được làm gì?', options: ['Tắm bồn', 'Uống thuốc', 'Ăn cơm', 'Đi ngủ sớm'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '毎日 薬を 飲ま___ なりません。', options: ['なければ', 'なくても', 'ないで'], answer: 0, vi: 'Tôi phải uống thuốc mỗi ngày.' },
              { q: '明日は 来なくても ___。', options: ['いいです', 'なりません', 'ください'], answer: 0, vi: 'Ngày mai bạn không cần đến.' },
              { pick: true, options: ['金曜日までに レポートを 出さなければ なりません。', '金曜日まで レポートを 出さなければ いいです。', '金曜日までに レポートを 出しなければ なりません。'], answer: 0, vi: 'Tôi phải nộp báo cáo trước thứ Sáu.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia động từ trong ngoặc', before: '来週 大阪へ ', after: ' なりません。', answer: '出張しなければ', reading: 'しゅっちょうしなければ', hint: '(出張します → phải)', vi: 'Tuần sau tôi phải đi công tác Osaka.' },
              { type: 'correct', wrong: '今日は 残業しないても いいですか。', answer: '今日は 残業しなくても いいですか。', kana: 'きょうは ざんぎょうしなくても いいですか。', vi: 'Hôm nay tôi không làm thêm giờ có được không?' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 18 ─────────────────────────
    {
      id: 'b18', title: 'Khả năng', titleEn: '〜ことが できます', icon: '🎹',
      goal: 'Chia thể từ điển; nói có thể làm gì, sở thích, trước khi làm gì.',
      lessons: [
        {
          id: 'b18l1', title: 'Có thể làm', titleEn: '辞書形・〜ことが できます', icon: '🎹',
          goal: 'Chia thể từ điển và dùng V ことが できます.',
          vocab: [
            { ja: 'できます', romaji: 'dekimasu', vi: 'có thể', emoji: '✅' },
            { ja: '弾きます', kana: 'ひきます', romaji: 'hikimasu', vi: 'chơi (đàn)', emoji: '🎸' },
            { ja: 'ピアノ', romaji: 'piano', vi: 'đàn piano', emoji: '🎹' },
            { ja: '運転します', kana: 'うんてんします', romaji: 'unten shimasu', vi: 'lái (xe)', emoji: '🚗' },
            { ja: '予約します', kana: 'よやくします', romaji: 'yoyaku shimasu', vi: 'đặt trước', emoji: '📅' },
            { ja: '両替します', kana: 'りょうがえします', romaji: 'ryōgae shimasu', vi: 'đổi tiền', emoji: '💱' },
            { ja: '見学します', kana: 'けんがくします', romaji: 'kengaku shimasu', vi: 'tham quan học tập', emoji: '🏭' },
            { ja: '現金', kana: 'げんきん', romaji: 'genkin', vi: 'tiền mặt', emoji: '💵' },
            { ja: 'クレジットカード', romaji: 'kurejitto kādo', vi: 'thẻ tín dụng', emoji: '💳' },
            { ja: 'ホテル', romaji: 'hoteru', vi: 'khách sạn', emoji: '🏨' },
            { ja: 'インターネット', romaji: 'intānetto', vi: 'internet', emoji: '🌐' },
            { ja: '歌います', kana: 'うたいます', romaji: 'utaimasu', vi: 'hát', emoji: '🎤' },
          ],
          grammar: {
            title: 'Thể từ điển / V ことが できます',
            points: [
              'Thể từ điển (辞書形): Nhóm I đổi い → <b>う</b> (書きます → 書く, 払います → 払う). Nhóm II bỏ ます + <b>る</b> (食べます → 食べる).',
              'Bất quy tắc: します → <b>する</b>, 来ます → <b>来る</b> (くる).',
              '<b>N が できます</b> / <b>V(từ điển) ことが できます</b>: có thể (biết làm hoặc được phép) – 日本語が できます, ピアノを 弾く ことが できます.',
              '<b>だけ</b> = chỉ: 現金<b>だけ</b> (chỉ tiền mặt).',
            ],
            examples: [
              { ja: '工場を 見学する ことが できます。', kana: 'こうじょうを けんがくする ことが できます。', romaji: 'kōjō o kengaku suru koto ga dekimasu.', vi: 'Có thể tham quan nhà máy.' },
              { ja: '日本の 歌を 歌う ことが できます。', kana: 'にほんの うたを うたう ことが できます。', romaji: 'Nihon no uta o utau koto ga dekimasu.', vi: 'Tôi có thể hát bài hát Nhật.' },
            ],
          },
          sentences: [
            { ja: 'ランさんは ピアノを 弾く ことが できます。', kana: 'ランさんは ピアノを ひく ことが できます。', romaji: 'Ran-san wa piano o hiku koto ga dekimasu.', vi: 'Lan biết chơi piano.' },
            { ja: '私は 車を 運転する ことが できません。', kana: 'わたしは くるまを うんてんする ことが できません。', romaji: 'watashi wa kuruma o unten suru koto ga dekimasen.', vi: 'Tôi không biết lái ô tô.' },
            { ja: 'ここで お金を 両替する ことが できますか。', kana: 'ここで おかねを りょうがえする ことが できますか。', romaji: 'koko de okane o ryōgae suru koto ga dekimasu ka.', vi: 'Ở đây có đổi tiền được không?' },
            { ja: 'インターネットで ホテルを 予約する ことが できます。', kana: 'インターネットで ホテルを よやくする ことが できます。', romaji: 'intānetto de hoteru o yoyaku suru koto ga dekimasu.', vi: 'Có thể đặt khách sạn qua internet.' },
            { ja: 'クレジットカードで 払う ことが できますか。', kana: 'クレジットカードで はらう ことが できますか。', romaji: 'kurejitto kādo de harau koto ga dekimasu ka.', vi: 'Có trả bằng thẻ tín dụng được không?' },
            { ja: 'いいえ、現金だけです。', kana: 'いいえ、げんきんだけです。', romaji: 'iie, genkin dake desu.', vi: 'Không, chỉ tiền mặt thôi.' },
          ],
          reading: {
            title: 'Ở quầy lễ tân khách sạn',
            text: 'ラン：すみません。ここで 両替する ことが できますか。\nフロント：はい、できます。\nラン：クレジットカードで 払う ことが できますか。\nフロント：申し訳 ありません。現金だけです。',
            kana: 'ラン：すみません。ここで りょうがえする ことが できますか。\nフロント：はい、できます。\nラン：クレジットカードで はらう ことが できますか。\nフロント：もうしわけ ありません。げんきんだけです。',
            vi: 'Lan: Xin lỗi. Ở đây có đổi tiền được không ạ?\nLễ tân: Vâng, được ạ.\nLan: Có trả bằng thẻ tín dụng được không ạ?\nLễ tân: Thành thật xin lỗi. Chỉ nhận tiền mặt ạ.',
            questions: [
              { q: 'Ở khách sạn có đổi tiền được không?', options: ['Được', 'Không được', 'Chỉ buổi sáng', 'Không rõ'], answer: 0 },
              { q: 'Có trả bằng thẻ tín dụng được không?', options: ['Không, chỉ tiền mặt', 'Được', 'Chỉ thẻ ngân hàng', 'Không rõ'], answer: 0 },
              { q: '"申し訳ありません" là câu gì?', options: ['Lời xin lỗi rất lịch sự', 'Lời cảm ơn', 'Lời chào', 'Lời tạm biệt'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'ピアノを 弾く ___が できます。', options: ['こと', 'もの', 'ところ'], answer: 0, vi: 'Tôi biết chơi piano.' },
              { q: '車を 運転___ ことが できません。', options: ['する', 'します', 'して'], answer: 0, vi: 'Tôi không biết lái ô tô.' },
              { pick: true, options: ['クレジットカードで 払う ことが できますか。', 'クレジットカードで 払います ことが できますか。', 'クレジットカードで 払う ことを できますか。'], answer: 0, vi: 'Có trả bằng thẻ tín dụng được không?' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia sang thể từ điển', before: 'インターネットで ホテルを ', after: ' ことが できます。', answer: '予約する', reading: 'よやくする', hint: '(予約します)', vi: 'Có thể đặt khách sạn qua internet.' },
              { type: 'correct', wrong: 'ランさんは ピアノを 弾きます ことが できます。', answer: 'ランさんは ピアノを 弾く ことが できます。', kana: 'ランさんは ピアノを ひく ことが できます。', vi: 'Lan biết chơi piano.' },
            ],
          },
        },
        {
          id: 'b18l2', title: 'Sở thích, trước khi…', titleEn: '趣味は 〜ことです・〜前に', icon: '🪴',
          goal: 'Nói sở thích với 〜ことです; trước khi làm gì với 〜前に.',
          vocab: [
            { ja: '趣味', kana: 'しゅみ', romaji: 'shumi', vi: 'sở thích', emoji: '🎨' },
            { ja: '集めます', kana: 'あつめます', romaji: 'atsumemasu', vi: 'sưu tầm, thu thập', emoji: '🗃️' },
            { ja: '旅行します', kana: 'りょこうします', romaji: 'ryokō shimasu', vi: 'đi du lịch', emoji: '✈️' },
            { ja: '登ります', kana: 'のぼります', romaji: 'noborimasu', vi: 'leo (núi)', emoji: '🧗' },
            { ja: '育てます', kana: 'そだてます', romaji: 'sodatemasu', vi: 'nuôi, trồng', emoji: '🌱' },
            { ja: '洗います', kana: 'あらいます', romaji: 'araimasu', vi: 'rửa', emoji: '🧼' },
            { ja: '動物', kana: 'どうぶつ', romaji: 'dōbutsu', vi: 'động vật', emoji: '🐾' },
            { ja: 'ゲーム', romaji: 'gēmu', vi: 'trò chơi điện tử', emoji: '🎮' },
            { ja: '植物', kana: 'しょくぶつ', romaji: 'shokubutsu', vi: 'thực vật, cây cảnh', emoji: '🪴' },
            { ja: '歯', kana: 'は', romaji: 'ha', vi: 'răng', emoji: '🦷' },
            { ja: '磨きます', kana: 'みがきます', romaji: 'migakimasu', vi: 'đánh (răng), lau bóng', emoji: '🪥' },
            { ja: '日記', kana: 'にっき', romaji: 'nikki', vi: 'nhật ký', emoji: '📔' },
          ],
          grammar: {
            title: '趣味は V ことです / V 前に',
            points: [
              '<b>趣味は V(từ điển) ことです</b>: sở thích là làm V – 趣味は 山に 登る ことです.',
              '<b>V(từ điển) 前に</b>: trước khi làm V – 寝る 前に. Với danh từ: <b>N の 前に</b> – 食事の 前に.',
              'Với khoảng thời gian: <b>(thời gian) 前に</b> – 三年前に (3 năm trước).',
              'Động từ trước 前に luôn ở thể từ điển, kể cả khi cả câu ở quá khứ: 来る 前に、勉強しました.',
            ],
            examples: [
              { ja: '趣味は 切手を 集める ことです。', kana: 'しゅみは きってを あつめる ことです。', romaji: 'shumi wa kitte o atsumeru koto desu.', vi: 'Sở thích của tôi là sưu tầm tem.' },
              { ja: '毎晩 寝る 前に、日記を 書きます。', kana: 'まいばん ねる まえに、にっきを かきます。', romaji: 'maiban neru mae ni, nikki o kakimasu.', vi: 'Mỗi tối trước khi ngủ, tôi viết nhật ký.' },
            ],
          },
          sentences: [
            { ja: '私の 趣味は 写真を 撮る ことです。', kana: 'わたしの しゅみは しゃしんを とる ことです。', romaji: 'watashi no shumi wa shashin o toru koto desu.', vi: 'Sở thích của tôi là chụp ảnh.' },
            { ja: '趣味は 何ですか。', kana: 'しゅみは なんですか。', romaji: 'shumi wa nan desu ka.', vi: 'Sở thích của bạn là gì?' },
            { ja: '寝る 前に、歯を 磨きます。', kana: 'ねる まえに、はを みがきます。', romaji: 'neru mae ni, ha o migakimasu.', vi: 'Trước khi ngủ, tôi đánh răng.' },
            { ja: '食べる 前に、手を 洗って ください。', kana: 'たべる まえに、てを あらって ください。', romaji: 'taberu mae ni, te o aratte kudasai.', vi: 'Trước khi ăn, hãy rửa tay.' },
            { ja: '日本へ 来る 前に、日本語を 勉強しました。', kana: 'にほんへ くる まえに、にほんごを べんきょうしました。', romaji: 'Nihon e kuru mae ni, nihongo o benkyō shimashita.', vi: 'Trước khi đến Nhật, tôi đã học tiếng Nhật.' },
            { ja: '旅行の 前に、ホテルを 予約します。', kana: 'りょこうの まえに、ホテルを よやくします。', romaji: 'ryokō no mae ni, hoteru o yoyaku shimasu.', vi: 'Trước chuyến đi, tôi đặt khách sạn.' },
          ],
          reading: {
            title: 'Sở thích của mọi người',
            text: '田中さんの 趣味は 山に 登る ことです。\n鈴木さんの 趣味は 植物を 育てる ことです。\nランさんの 趣味は 日本の 歌を 聞く ことです。\nランさんは 毎晩 寝る 前に、日本の 歌を 聞きます。',
            kana: 'たなかさんの しゅみは やまに のぼる ことです。\nすずきさんの しゅみは しょくぶつを そだてる ことです。\nランさんの しゅみは にほんの うたを きく ことです。\nランさんは まいばん ねる まえに、にほんの うたを ききます。',
            vi: 'Sở thích của anh Tanaka là leo núi.\nSở thích của chị Suzuki là trồng cây cảnh.\nSở thích của Lan là nghe nhạc Nhật.\nMỗi tối trước khi ngủ, Lan nghe nhạc Nhật.',
            questions: [
              { q: 'Sở thích của anh Tanaka là gì?', options: ['Leo núi', 'Trồng cây', 'Nghe nhạc', 'Chụp ảnh'], answer: 0 },
              { q: 'Sở thích của chị Suzuki là gì?', options: ['Trồng cây cảnh', 'Leo núi', 'Sưu tầm tem', 'Nấu ăn'], answer: 0 },
              { q: 'Lan nghe nhạc Nhật khi nào?', options: ['Mỗi tối trước khi ngủ', 'Mỗi sáng', 'Khi đi làm', 'Cuối tuần'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '私の 趣味は 写真を 撮る ___です。', options: ['こと', 'もの', 'ところ'], answer: 0, vi: 'Sở thích của tôi là chụp ảnh.' },
              { q: '寝る ___、歯を 磨きます。', options: ['前に', '後で', 'までに'], answer: 0, vi: 'Trước khi ngủ, tôi đánh răng.' },
              { pick: true, options: ['日本へ 来る 前に、日本語を 勉強しました。', '日本へ 来た 前に、日本語を 勉強しました。', '日本へ 来ます 前に、日本語を 勉強しました。'], answer: 0, vi: 'Trước khi đến Nhật, tôi đã học tiếng Nhật.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền trợ từ thích hợp', before: '食事', after: ' 前に、手を 洗います。', answer: 'の', hint: '(danh từ + … 前に)', vi: 'Trước bữa ăn, tôi rửa tay.' },
              { type: 'correct', wrong: '食べます 前に、手を 洗って ください。', answer: '食べる 前に、手を 洗って ください。', kana: 'たべる まえに、てを あらって ください。', vi: 'Trước khi ăn, hãy rửa tay.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 19 ─────────────────────────
    {
      id: 'b19', title: 'Trải nghiệm', titleEn: '〜た ことが あります', icon: '🗻',
      goal: 'Chia thể た; kể trải nghiệm; liệt kê hoạt động; nói sự thay đổi.',
      lessons: [
        {
          id: 'b19l1', title: 'Đã từng…', titleEn: 'た形・〜た ことが あります', icon: '♨️',
          goal: 'Chia thể た và dùng V た ことが あります.',
          vocab: [
            { ja: '相撲', kana: 'すもう', romaji: 'sumō', vi: 'sumo', emoji: '🤼' },
            { ja: '富士山', kana: 'ふじさん', romaji: 'Fujisan', vi: 'núi Phú Sĩ', emoji: '🗻' },
            { ja: '温泉', kana: 'おんせん', romaji: 'onsen', vi: 'suối nước nóng', emoji: '♨️' },
            { ja: '泊まります', kana: 'とまります', romaji: 'tomarimasu', vi: 'trọ lại, nghỉ lại', emoji: '🛏️' },
            { ja: '旅館', kana: 'りょかん', romaji: 'ryokan', vi: 'nhà trọ kiểu Nhật', emoji: '🏯' },
            { ja: '納豆', kana: 'なっとう', romaji: 'nattō', vi: 'natto (đậu tương lên men)', emoji: '🫘' },
            { ja: '一度', kana: 'いちど', romaji: 'ichido', vi: 'một lần', emoji: '1️⃣' },
            { ja: '一度も', kana: 'いちども', romaji: 'ichido mo', vi: 'chưa một lần nào (+ phủ định)', emoji: '🚫' },
            { ja: '外国', kana: 'がいこく', romaji: 'gaikoku', vi: 'nước ngoài', emoji: '🌐' },
            { ja: '馬', kana: 'うま', romaji: 'uma', vi: 'con ngựa', emoji: '🐎' },
            { ja: 'お城', kana: 'おしろ', romaji: 'oshiro', vi: 'lâu đài', emoji: '🏰' },
            { ja: '着ます', kana: 'きます', romaji: 'kimasu', vi: 'mặc (áo)', emoji: '👘' },
          ],
          grammar: {
            title: 'Thể た / V た ことが あります',
            points: [
              'Thể た: giống thể て, chỉ đổi て → <b>た</b>, で → <b>だ</b> (書いて → 書いた, 読んで → 読んだ, 行って → 行った).',
              '<b>V た ことが あります</b>: đã từng làm V (trải nghiệm). Chưa từng: <b>V た ことが ありません</b>.',
              'Trả lời ngắn: <b>はい、あります</b> / <b>いいえ、一度も ありません</b> (chưa lần nào).',
              'Không dùng cho việc vừa làm gần đây: 昨日 すしを 食べました (không nói 食べた ことが あります).',
            ],
            examples: [
              { ja: '着物を 着た ことが あります。', kana: 'きものを きた ことが あります。', romaji: 'kimono o kita koto ga arimasu.', vi: 'Tôi đã từng mặc kimono.' },
              { ja: '外国へ 行った ことが ありますか。', kana: 'がいこくへ いった ことが ありますか。', romaji: 'gaikoku e itta koto ga arimasu ka.', vi: 'Bạn đã từng ra nước ngoài chưa?' },
            ],
          },
          sentences: [
            { ja: '富士山に 登った ことが ありますか。', kana: 'ふじさんに のぼった ことが ありますか。', romaji: 'Fujisan ni nobotta koto ga arimasu ka.', vi: 'Bạn đã từng leo núi Phú Sĩ chưa?' },
            { ja: 'はい、一度 あります。', kana: 'はい、いちど あります。', romaji: 'hai, ichido arimasu.', vi: 'Rồi, một lần.' },
            { ja: '納豆を 食べた ことが ありません。', kana: 'なっとうを たべた ことが ありません。', romaji: 'nattō o tabeta koto ga arimasen.', vi: 'Tôi chưa từng ăn natto.' },
            { ja: '旅館に 泊まった ことが あります。', kana: 'りょかんに とまった ことが あります。', romaji: 'ryokan ni tomatta koto ga arimasu.', vi: 'Tôi đã từng trọ ở nhà trọ kiểu Nhật.' },
            { ja: '相撲を 見た ことが ありますか。', kana: 'すもうを みた ことが ありますか。', romaji: 'sumō o mita koto ga arimasu ka.', vi: 'Bạn đã từng xem sumo chưa?' },
            { ja: 'いいえ、一度も ありません。', kana: 'いいえ、いちども ありません。', romaji: 'iie, ichido mo arimasen.', vi: 'Chưa, chưa lần nào.' },
          ],
          reading: {
            title: 'Trải nghiệm ở Nhật',
            text: '鈴木：ランさん、温泉に 入った ことが ありますか。\nラン：はい、あります。去年 箱根で 入りました。\n鈴木：馬に 乗った ことが ありますか。\nラン：いいえ、一度も ありません。乗りたいです。',
            kana: 'すずき：ランさん、おんせんに はいった ことが ありますか。\nラン：はい、あります。きょねん はこねで はいりました。\nすずき：うまに のった ことが ありますか。\nラン：いいえ、いちども ありません。のりたいです。',
            vi: 'Suzuki: Lan đã từng tắm suối nước nóng chưa?\nLan: Rồi ạ. Năm ngoái em tắm ở Hakone.\nSuzuki: Em đã từng cưỡi ngựa chưa?\nLan: Chưa, chưa lần nào ạ. Em muốn thử.',
            questions: [
              { q: 'Lan đã tắm suối nước nóng chưa?', options: ['Rồi, ở Hakone năm ngoái', 'Chưa bao giờ', 'Rồi, ở Kyoto', 'Chưa, nhưng sắp đi'], answer: 0 },
              { q: 'Lan đã cưỡi ngựa chưa?', options: ['Chưa lần nào', 'Rồi, một lần', 'Rồi, nhiều lần', 'Không thích'], answer: 0 },
              { q: 'Lan muốn làm gì?', options: ['Cưỡi ngựa', 'Tắm suối nước nóng', 'Leo núi', 'Xem sumo'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '富士山に 登った ___が ありますか。', options: ['こと', 'もの', 'ところ'], answer: 0, vi: 'Bạn đã từng leo núi Phú Sĩ chưa?' },
              { q: '相撲を 見た ことが ありますか。—いいえ、一度___ ありません。', options: ['も', 'は', 'が'], answer: 0, vi: 'Bạn đã từng xem sumo chưa? — Chưa, chưa lần nào.' },
              { pick: true, options: ['旅館に 泊まった ことが あります。', '旅館に 泊まりた ことが あります。', '旅館に 泊まって ことが あります。'], answer: 0, vi: 'Tôi đã từng trọ ở nhà trọ kiểu Nhật.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia sang thể た', before: '外国へ ', after: ' ことが ありますか。', answer: '行った', reading: 'いった', hint: '(行きます)', vi: 'Bạn đã từng ra nước ngoài chưa?' },
              { type: 'correct', wrong: '着物を 着て ことが あります。', answer: '着物を 着た ことが あります。', kana: 'きものを きた ことが あります。', vi: 'Tôi đã từng mặc kimono.' },
            ],
          },
        },
        {
          id: 'b19l2', title: 'Lúc thì…, trở nên…', titleEn: '〜たり〜たり・〜く なります', icon: '🌤️',
          goal: 'Liệt kê hoạt động với たり〜たり; nói sự thay đổi với なります.',
          vocab: [
            { ja: '掃除します', kana: 'そうじします', romaji: 'sōji shimasu', vi: 'dọn dẹp', emoji: '🧹' },
            { ja: '洗濯します', kana: 'せんたくします', romaji: 'sentaku shimasu', vi: 'giặt giũ', emoji: '🧺' },
            { ja: '練習します', kana: 'れんしゅうします', romaji: 'renshū shimasu', vi: 'luyện tập', emoji: '🏋️' },
            { ja: 'ドライブ', romaji: 'doraibu', vi: 'lái xe đi chơi', emoji: '🚙' },
            { ja: 'なります', romaji: 'narimasu', vi: 'trở nên, trở thành', emoji: '🔄' },
            { ja: '眠い', kana: 'ねむい', romaji: 'nemui', vi: 'buồn ngủ', emoji: '😪' },
            { ja: '強い', kana: 'つよい', romaji: 'tsuyoi', vi: 'mạnh, khoẻ', emoji: '💪' },
            { ja: '弱い', kana: 'よわい', romaji: 'yowai', vi: 'yếu', emoji: '🪶' },
            { ja: '将来', kana: 'しょうらい', romaji: 'shōrai', vi: 'tương lai, sau này', emoji: '🔮' },
            { ja: '看護師', kana: 'かんごし', romaji: 'kangoshi', vi: 'y tá', emoji: '👩‍⚕️' },
            { ja: '最近', kana: 'さいきん', romaji: 'saikin', vi: 'gần đây', emoji: '🆕' },
            { ja: '暖かい', kana: 'あたたかい', romaji: 'atatakai', vi: 'ấm áp', emoji: '🌤️' },
          ],
          grammar: {
            title: 'V たり V たり します / 〜く・〜に なります',
            points: [
              '<b>V たり、V たり します</b>: làm việc này, việc kia… (liệt kê vài hoạt động tiêu biểu, không theo thứ tự).',
              'Tính từ đuôi い: bỏ い + <b>く なります</b> – 暖か<b>く なりました</b> (đã ấm lên).',
              'Tính từ đuôi な và danh từ: + <b>に なります</b> – 上手<b>に なりました</b>, 看護師<b>に なりたいです</b>.',
            ],
            examples: [
              { ja: 'テニスの 練習を したり、泳いだり します。', kana: 'テニスの れんしゅうを したり、およいだり します。', romaji: 'tenisu no renshū o shitari, oyoidari shimasu.', vi: 'Tôi tập quần vợt, đi bơi…' },
              { ja: '眠く なりました。', kana: 'ねむく なりました。', romaji: 'nemuku narimashita.', vi: 'Tôi buồn ngủ rồi.' },
            ],
          },
          sentences: [
            { ja: '日曜日は 掃除したり、洗濯したり します。', kana: 'にちようびは そうじしたり、せんたくしたり します。', romaji: 'nichiyōbi wa sōji shitari, sentaku shitari shimasu.', vi: 'Chủ nhật tôi dọn dẹp, giặt giũ…' },
            { ja: '休みの 日は 本を 読んだり、ドライブしたり します。', kana: 'やすみの ひは ほんを よんだり、ドライブしたり します。', romaji: 'yasumi no hi wa hon o yondari, doraibu shitari shimasu.', vi: 'Ngày nghỉ tôi đọc sách, lái xe đi chơi…' },
            { ja: '暖かく なりました。', kana: 'あたたかく なりました。', romaji: 'atatakaku narimashita.', vi: 'Trời đã ấm lên.' },
            { ja: '日本語が 上手に なりました。', kana: 'にほんごが じょうずに なりました。', romaji: 'nihongo ga jōzu ni narimashita.', vi: 'Tiếng Nhật của tôi đã giỏi lên.' },
            { ja: '将来 看護師に なりたいです。', kana: 'しょうらい かんごしに なりたいです。', romaji: 'shōrai kangoshi ni naritai desu.', vi: 'Sau này tôi muốn trở thành y tá.' },
            { ja: '最近 体が 強く なりました。', kana: 'さいきん からだが つよく なりました。', romaji: 'saikin karada ga tsuyoku narimashita.', vi: 'Gần đây cơ thể tôi khoẻ lên.' },
          ],
          reading: {
            title: 'Một năm ở Nhật',
            text: 'ランさんは 日本へ 来て、一年に なりました。\n最初は 日本語が 下手でしたが、上手に なりました。\n週末は 友達と 買い物したり、映画を 見たり します。\n将来 日本の 会社で 働きたいです。',
            kana: 'ランさんは にほんへ きて、いちねんに なりました。\nさいしょは にほんごが へたでしたが、じょうずに なりました。\nしゅうまつは ともだちと かいものしたり、えいがを みたり します。\nしょうらい にほんの かいしゃで はたらきたいです。',
            vi: 'Lan đến Nhật đã được một năm.\nLúc đầu tiếng Nhật của cô ấy còn kém, nhưng giờ đã giỏi lên.\nCuối tuần cô ấy cùng bạn đi mua sắm, xem phim…\nSau này cô ấy muốn làm việc ở công ty Nhật.',
            questions: [
              { q: 'Lan ở Nhật được bao lâu rồi?', options: ['Một năm', 'Hai năm', 'Sáu tháng', 'Ba năm'], answer: 0 },
              { q: 'Tiếng Nhật của Lan bây giờ thế nào?', options: ['Đã giỏi lên', 'Vẫn còn kém', 'Không thay đổi', 'Kém đi'], answer: 0 },
              { q: 'Sau này Lan muốn làm gì?', options: ['Làm việc ở công ty Nhật', 'Về Việt Nam', 'Làm y tá', 'Đi du lịch'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '日曜日は 掃除したり、洗濯___ します。', options: ['したり', 'して', 'します'], answer: 0, vi: 'Chủ nhật tôi dọn dẹp, giặt giũ…' },
              { q: '暖か___ なりました。', options: ['く', 'に', 'な'], answer: 0, vi: 'Trời đã ấm lên.' },
              { pick: true, options: ['将来 看護師に なりたいです。', '将来 看護師く なりたいです。', '将来 看護師を なりたいです。'], answer: 0, vi: 'Sau này tôi muốn trở thành y tá.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền trợ từ thích hợp', before: '日本語が 上手', after: ' なりました。', answer: 'に', hint: '(tính từ đuôi な + … なります)', vi: 'Tiếng Nhật của tôi đã giỏi lên.' },
              { type: 'correct', wrong: '休みの 日は 本を 読みたり、ドライブしたり します。', answer: '休みの 日は 本を 読んだり、ドライブしたり します。', kana: 'やすみの ひは ほんを よんだり、ドライブしたり します。', vi: 'Ngày nghỉ tôi đọc sách, lái xe đi chơi…' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 20 ─────────────────────────
    {
      id: 'b20', title: 'Nói chuyện thân mật', titleEn: '普通形', icon: '💬',
      goal: 'Dùng thể thông thường khi nói chuyện với bạn bè, người thân.',
      lessons: [
        {
          id: 'b20l1', title: 'Động từ thể thông thường', titleEn: '普通形（動詞）', icon: '📱',
          goal: 'Chuyển động từ sang thể thông thường; hỏi đáp thân mật.',
          vocab: [
            { ja: 'うん', romaji: 'un', vi: 'ừ (thân mật)', emoji: '🙂' },
            { ja: 'ううん', romaji: 'uun', vi: 'không (thân mật)', emoji: '🙅' },
            { ja: '来る', kana: 'くる', romaji: 'kuru', vi: 'đến (thể từ điển)', emoji: '🛬' },
            { ja: '行く', kana: 'いく', romaji: 'iku', vi: 'đi (thể từ điển)', emoji: '🚶' },
            { ja: 'する', romaji: 'suru', vi: 'làm (thể từ điển)', emoji: '⚙️' },
            { ja: '飲む', kana: 'のむ', romaji: 'nomu', vi: 'uống (thể từ điển)', emoji: '🥤' },
            { ja: '食べる', kana: 'たべる', romaji: 'taberu', vi: 'ăn (thể từ điển)', emoji: '🍙' },
            { ja: '見る', kana: 'みる', romaji: 'miru', vi: 'xem (thể từ điển)', emoji: '📺' },
            { ja: '帰る', kana: 'かえる', romaji: 'kaeru', vi: 'về (thể từ điển)', emoji: '🏠' },
            { ja: 'ごめん', romaji: 'gomen', vi: 'xin lỗi (thân mật)', emoji: '🙏' },
            { ja: 'じゃあね', romaji: 'jā ne', vi: 'tạm biệt nhé', emoji: '👋' },
            { ja: 'ビール', romaji: 'bīru', vi: 'bia', emoji: '🍺' },
          ],
          grammar: {
            title: 'Thể thông thường của động từ',
            points: [
              'Với bạn bè, gia đình dùng <b>thể thông thường</b> thay cho です・ます: 行きます → <b>行く</b>, 行きません → <b>行かない</b>, 行きました → <b>行った</b>, 行きませんでした → <b>行かなかった</b>.',
              'Câu hỏi thân mật bỏ か, lên giọng cuối câu – 行く？ Trợ từ を, へ thường được lược bỏ – ビール 飲む？',
              'Trả lời: <b>うん</b> (ừ) / <b>ううん</b> (không). Rủ rê: <b>V ない？</b> (… không?).',
              'Chỉ dùng với người thân, bạn bè, người nhỏ tuổi hơn; với người lạ, cấp trên vẫn dùng です・ます.',
            ],
            examples: [
              { ja: 'ごめん、今日は 帰る。', kana: 'ごめん、きょうは かえる。', romaji: 'gomen, kyō wa kaeru.', vi: 'Xin lỗi, hôm nay tớ về đây.' },
              { ja: 'じゃあね、また 明日。', kana: 'じゃあね、また あした。', romaji: 'jā ne, mata ashita.', vi: 'Tạm biệt nhé, mai gặp.' },
            ],
          },
          sentences: [
            { ja: '明日 学校へ 行く？', kana: 'あした がっこうへ いく？', romaji: 'ashita gakkō e iku?', vi: 'Mai cậu có đi học không?' },
            { ja: 'うん、行く。', kana: 'うん、いく。', romaji: 'un, iku.', vi: 'Ừ, có đi.' },
            { ja: 'ううん、行かない。', kana: 'ううん、いかない。', romaji: 'uun, ikanai.', vi: 'Không, không đi.' },
            { ja: '昨日 何 した？', kana: 'きのう なに した？', romaji: 'kinō nani shita?', vi: 'Hôm qua cậu làm gì thế?' },
            { ja: '映画を 見た。', kana: 'えいがを みた。', romaji: 'eiga o mita.', vi: 'Tớ xem phim.' },
            { ja: '一緒に ビール 飲まない？', kana: 'いっしょに ビール のまない？', romaji: 'issho ni bīru nomanai?', vi: 'Uống bia cùng không?' },
          ],
          reading: {
            title: 'Rủ bạn đi ăn',
            text: 'ユキ：ラン、今晩 暇？\nラン：うん、暇。どうして？\nユキ：一緒に ご飯 食べない？\nラン：いいね！ どこで 食べる？\nユキ：駅の 前の ラーメン屋は どう？\nラン：いいよ。じゃあ、七時に 駅で。',
            kana: 'ユキ：ラン、こんばん ひま？\nラン：うん、ひま。どうして？\nユキ：いっしょに ごはん たべない？\nラン：いいね！ どこで たべる？\nユキ：えきの まえの ラーメンやは どう？\nラン：いいよ。じゃあ、しちじに えきで。',
            vi: 'Yuki: Lan ơi, tối nay rảnh không?\nLan: Ừ, rảnh. Sao thế?\nYuki: Đi ăn cùng không?\nLan: Hay đấy! Ăn ở đâu?\nYuki: Quán ramen trước ga thì sao?\nLan: Được. Vậy 7 giờ gặp ở ga nhé.',
            questions: [
              { q: 'Yuki rủ Lan làm gì?', options: ['Đi ăn tối', 'Xem phim', 'Đi mua sắm', 'Học bài'], answer: 0 },
              { q: 'Họ ăn ở đâu?', options: ['Quán ramen trước ga', 'Nhà Yuki', 'Nhà hàng Ý', 'Nhà ăn của trường'], answer: 0 },
              { q: 'Họ gặp nhau lúc mấy giờ?', options: ['7 giờ', '6 giờ', '8 giờ', '9 giờ'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '明日 学校へ 行く？—ううん、___。', options: ['行かない', '行く', '行った'], answer: 0, vi: 'Mai cậu có đi học không? — Không, không đi.' },
              { q: '昨日 何 ___？—映画を 見た。', options: ['した', 'する', 'しない'], answer: 0, vi: 'Hôm qua cậu làm gì thế? — Tớ xem phim.' },
              { pick: true, options: ['一緒に ビール 飲まない？', '一緒に ビール 飲みない？', '一緒に ビール 飲むない？'], answer: 0, vi: 'Uống bia cùng không?' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chuyển sang thể thông thường', before: '昨日 映画を ', after: '。', answer: '見た', reading: 'みた', hint: '(見ました)', vi: 'Hôm qua tớ xem phim.' },
              { type: 'correct', wrong: 'ううん、行きない。', answer: 'ううん、行かない。', kana: 'ううん、いかない。', vi: 'Không, không đi.' },
            ],
          },
        },
        {
          id: 'b20l2', title: 'Tính từ, danh từ thể thông thường', titleEn: '普通形（形容詞・名詞）', icon: '📺',
          goal: 'Chuyển tính từ, danh từ sang thể thông thường; nói chuyện tự nhiên.',
          vocab: [
            { ja: 'すごい', romaji: 'sugoi', vi: 'tuyệt, ghê', emoji: '🤩' },
            { ja: 'かわいい', romaji: 'kawaii', vi: 'dễ thương', emoji: '🥰' },
            { ja: 'おもしろい', romaji: 'omoshiroi', vi: 'thú vị, hay', emoji: '😆' },
            { ja: '変', kana: 'へん', romaji: 'hen', vi: 'lạ, kỳ cục', emoji: '🤨' },
            { ja: '本当', kana: 'ほんとう', romaji: 'hontō', vi: 'thật, sự thật', emoji: '✔️' },
            { ja: '嘘', kana: 'うそ', romaji: 'uso', vi: 'nói dối, chuyện bịa', emoji: '🤥' },
            { ja: '彼', kana: 'かれ', romaji: 'kare', vi: 'anh ấy; bạn trai', emoji: '🧑' },
            { ja: 'まあまあ', romaji: 'māmā', vi: 'tàm tạm', emoji: '😐' },
            { ja: 'けど', romaji: 'kedo', vi: 'nhưng (thân mật)', emoji: '↔️' },
            { ja: 'そう', romaji: 'sō', vi: 'vậy, thế', emoji: '💬' },
            { ja: '大好き', kana: 'だいすき', romaji: 'daisuki', vi: 'rất thích', emoji: '😍' },
            { ja: 'ドラマ', romaji: 'dorama', vi: 'phim truyền hình', emoji: '📺' },
          ],
          grammar: {
            title: 'Thể thông thường của tính từ và danh từ',
            points: [
              'Tính từ đuôi い: chỉ bỏ です – <b>おもしろい</b>, <b>おもしろくない</b>, <b>おもしろかった</b>, <b>おもしろくなかった</b>.',
              'Tính từ đuôi な và danh từ: です → <b>だ</b> – 簡単<b>だ</b>, 簡単<b>じゃ ない</b>, 簡単<b>だった</b>, 簡単<b>じゃ なかった</b>.',
              'Câu hỏi thân mật bỏ だ: 元気？ 本当？ (không nói 元気だ？).',
              'Nối ý trái ngược khi nói chuyện thân mật: <b>〜けど</b> (nhưng).',
            ],
            examples: [
              { ja: 'この 猫、かわいい！', kana: 'この ねこ、かわいい！', romaji: 'kono neko, kawaii!', vi: 'Con mèo này dễ thương quá!' },
              { ja: '高いけど、大好き。', kana: 'たかいけど、だいすき。', romaji: 'takai kedo, daisuki.', vi: 'Đắt nhưng tớ rất thích.' },
            ],
          },
          sentences: [
            { ja: 'この ドラマ、おもしろい？', romaji: 'kono dorama, omoshiroi?', vi: 'Phim này hay không?' },
            { ja: 'うん、すごく おもしろい。', romaji: 'un, sugoku omoshiroi.', vi: 'Ừ, hay cực.' },
            { ja: '昨日の 試験、難しかった？', kana: 'きのうの しけん、むずかしかった？', romaji: 'kinō no shiken, muzukashikatta?', vi: 'Bài thi hôm qua có khó không?' },
            { ja: 'ううん、簡単だった。', kana: 'ううん、かんたんだった。', romaji: 'uun, kantan datta.', vi: 'Không, dễ lắm.' },
            { ja: 'その 話、本当？', kana: 'その はなし、ほんとう？', romaji: 'sono hanashi, hontō?', vi: 'Chuyện đó thật à?' },
            { ja: '彼は 学生じゃ ない。', kana: 'かれは がくせいじゃ ない。', romaji: 'kare wa gakusei ja nai.', vi: 'Anh ấy không phải sinh viên.' },
          ],
          reading: {
            title: 'Nói chuyện về phim',
            text: 'ユキ：昨日の ドラマ、見た？\nラン：うん、見た。すごく おもしろかった。\nユキ：最後、ちょっと 変だったけど。\nラン：そう？ 私は 大好き。\nユキ：来週も 一緒に 見ない？\nラン：うん、見る！',
            kana: 'ユキ：きのうの ドラマ、みた？\nラン：うん、みた。すごく おもしろかった。\nユキ：さいご、ちょっと へんだったけど。\nラン：そう？ わたしは だいすき。\nユキ：らいしゅうも いっしょに みない？\nラン：うん、みる！',
            vi: 'Yuki: Phim hôm qua, cậu xem chưa?\nLan: Ừ, xem rồi. Hay cực kỳ.\nYuki: Đoạn cuối hơi lạ nhỉ.\nLan: Thế à? Tớ thì rất thích.\nYuki: Tuần sau cũng xem cùng không?\nLan: Ừ, xem!',
            questions: [
              { q: 'Lan thấy bộ phim thế nào?', options: ['Rất hay', 'Chán', 'Hơi lạ', 'Khó hiểu'], answer: 0 },
              { q: 'Yuki thấy đoạn cuối thế nào?', options: ['Hơi lạ', 'Rất hay', 'Buồn', 'Quá dài'], answer: 0 },
              { q: 'Tuần sau họ định làm gì?', options: ['Cùng xem phim tiếp', 'Đi ăn', 'Đi mua sắm', 'Không gặp nhau'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '昨日の 試験、難し___？', options: ['かった', 'だった', 'いだった'], answer: 0, vi: 'Bài thi hôm qua có khó không?' },
              { q: 'ううん、簡単___。', options: ['だった', 'かった', 'くなかった'], answer: 0, vi: 'Không, dễ lắm.' },
              { pick: true, options: ['彼は 学生じゃ ない。', '彼は 学生くない。', '彼は 学生だない。'], answer: 0, vi: 'Anh ấy không phải sinh viên.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chuyển sang thể thông thường', before: 'この ドラマ、すごく ', after: '。', answer: 'おもしろかった', hint: '(おもしろかったです)', vi: 'Phim này hay cực kỳ.' },
              { type: 'correct', wrong: 'その 話、本当だ？', answer: 'その 話、本当？', kana: 'その はなし、ほんとう？', vi: 'Chuyện đó thật à?' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 21 ─────────────────────────
    {
      id: 'b21', title: 'Ý kiến', titleEn: '〜と 思います', icon: '💭',
      goal: 'Nói suy nghĩ, ý kiến; thuật lại lời người khác; xác nhận với でしょう.',
      lessons: [
        {
          id: 'b21l1', title: 'Tôi nghĩ rằng…', titleEn: '〜と 思います', icon: '💭',
          goal: 'Nói phán đoán, ý kiến với 〜と 思います.',
          vocab: [
            { ja: '思います', kana: 'おもいます', romaji: 'omoimasu', vi: 'nghĩ', emoji: '💭' },
            { ja: '意見', kana: 'いけん', romaji: 'iken', vi: 'ý kiến', emoji: '🗨️' },
            { ja: '賛成', kana: 'さんせい', romaji: 'sansei', vi: 'tán thành', emoji: '👍' },
            { ja: '反対', kana: 'はんたい', romaji: 'hantai', vi: 'phản đối', emoji: '👎' },
            { ja: 'たぶん', romaji: 'tabun', vi: 'có lẽ', emoji: '🤔' },
            { ja: 'きっと', romaji: 'kitto', vi: 'chắc chắn, nhất định', emoji: '💯' },
            { ja: '物価', kana: 'ぶっか', romaji: 'bukka', vi: 'vật giá', emoji: '🏷️' },
            { ja: '交通', kana: 'こうつう', romaji: 'kōtsū', vi: 'giao thông', emoji: '🚦' },
            { ja: '不便', kana: 'ふべん', romaji: 'fuben', vi: 'bất tiện', emoji: '😣' },
            { ja: 'ニュース', romaji: 'nyūsu', vi: 'tin tức', emoji: '📰' },
            { ja: '勝ちます', kana: 'かちます', romaji: 'kachimasu', vi: 'thắng', emoji: '🏆' },
            { ja: '負けます', kana: 'まけます', romaji: 'makemasu', vi: 'thua', emoji: '😞' },
          ],
          grammar: {
            title: '(thể thông thường) と 思います',
            points: [
              '<b>(thể thông thường) と 思います</b>: tôi nghĩ rằng … (phán đoán, ý kiến). Tính từ đuôi な và danh từ thêm <b>だ</b>: 便利<b>だ</b>と 思います.',
              'Phán đoán phủ định thường đặt ở vế trước: 雨は 降らないと 思います (Tôi nghĩ trời sẽ không mưa).',
              'Hỏi ý kiến: <b>N に ついて どう 思いますか</b> (Bạn nghĩ gì về N?).',
              'Tán thành / phản đối: <b>N に 賛成です / 反対です</b>.',
            ],
            examples: [
              { ja: 'たぶん 負けると 思います。', kana: 'たぶん まけると おもいます。', romaji: 'tabun makeru to omoimasu.', vi: 'Tôi nghĩ có lẽ sẽ thua.' },
              { ja: 'きっと 勝つと 思います。', kana: 'きっと かつと おもいます。', romaji: 'kitto katsu to omoimasu.', vi: 'Tôi nghĩ chắc chắn sẽ thắng.' },
            ],
          },
          sentences: [
            { ja: '明日は 雨が 降ると 思います。', kana: 'あしたは あめが ふると おもいます。', romaji: 'ashita wa ame ga furu to omoimasu.', vi: 'Tôi nghĩ ngày mai trời sẽ mưa.' },
            { ja: '日本は 物価が 高いと 思います。', kana: 'にほんは ぶっかが たかいと おもいます。', romaji: 'Nihon wa bukka ga takai to omoimasu.', vi: 'Tôi nghĩ vật giá ở Nhật cao.' },
            { ja: '東京の 交通は 便利だと 思います。', kana: 'とうきょうの こうつうは べんりだと おもいます。', romaji: 'Tōkyō no kōtsū wa benri da to omoimasu.', vi: 'Tôi nghĩ giao thông ở Tokyo tiện lợi.' },
            { ja: '田中さんは もう 帰ったと 思います。', kana: 'たなかさんは もう かえったと おもいます。', romaji: 'Tanaka-san wa mō kaetta to omoimasu.', vi: 'Tôi nghĩ anh Tanaka đã về rồi.' },
            { ja: 'その 意見に 賛成です。', kana: 'その いけんに さんせいです。', romaji: 'sono iken ni sansei desu.', vi: 'Tôi tán thành ý kiến đó.' },
            { ja: 'どちらが 勝つと 思いますか。', kana: 'どちらが かつと おもいますか。', romaji: 'dochira ga katsu to omoimasu ka.', vi: 'Bạn nghĩ bên nào sẽ thắng?' },
          ],
          reading: {
            title: 'Trận bóng ngày mai',
            text: '田中：明日の サッカーの 試合、どちらが 勝つと 思いますか。\nラン：日本が 勝つと 思います。\n田中：そうですか。私は 負けると 思います。相手は とても 強いですから。\nラン：でも 日本の 選手は 最近 上手に なりましたよ。',
            kana: 'たなか：あしたの サッカーの しあい、どちらが かつと おもいますか。\nラン：にほんが かつと おもいます。\nたなか：そうですか。わたしは まけると おもいます。あいては とても つよいですから。\nラン：でも にほんの せんしゅは さいきん じょうずに なりましたよ。',
            vi: 'Tanaka: Trận bóng đá ngày mai, em nghĩ bên nào sẽ thắng?\nLan: Em nghĩ Nhật Bản sẽ thắng.\nTanaka: Thế à. Anh nghĩ sẽ thua. Vì đối thủ rất mạnh.\nLan: Nhưng gần đây các cầu thủ Nhật đã giỏi lên rồi mà.',
            questions: [
              { q: 'Lan nghĩ đội nào sẽ thắng?', options: ['Nhật Bản', 'Đội đối thủ', 'Hai đội hoà', 'Không biết'], answer: 0 },
              { q: 'Vì sao Tanaka nghĩ Nhật sẽ thua?', options: ['Vì đối thủ rất mạnh', 'Vì trời mưa', 'Vì cầu thủ bị thương', 'Vì Nhật chơi kém'], answer: 0 },
              { q: 'Lan nói gì về các cầu thủ Nhật?', options: ['Gần đây họ đã giỏi lên', 'Họ đã già', 'Họ rất yếu', 'Họ ít luyện tập'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '東京の 交通は 便利___ 思います。', options: ['だと', 'と', 'だ'], answer: 0, vi: 'Tôi nghĩ giao thông ở Tokyo tiện lợi.' },
              { q: '明日は 雨が 降る___ 思います。', options: ['と', 'を', 'に'], answer: 0, vi: 'Tôi nghĩ ngày mai trời sẽ mưa.' },
              { pick: true, options: ['その 意見に 賛成です。', 'その 意見を 賛成です。', 'その 意見で 賛成です。'], answer: 0, vi: 'Tôi tán thành ý kiến đó.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chuyển sang thể thông thường', before: '田中さんは もう ', after: 'と 思います。', answer: '帰った', reading: 'かえった', hint: '(帰りました)', vi: 'Tôi nghĩ anh Tanaka đã về rồi.' },
              { type: 'correct', wrong: '日本は 物価が 高いだと 思います。', answer: '日本は 物価が 高いと 思います。', kana: 'にほんは ぶっかが たかいと おもいます。', vi: 'Tôi nghĩ vật giá ở Nhật cao.' },
            ],
          },
        },
        {
          id: 'b21l2', title: 'Thuật lại, xác nhận', titleEn: '〜と 言いました・〜でしょう？', icon: '📞',
          goal: 'Thuật lại lời người khác; nhắn lời; xác nhận và phỏng đoán với でしょう.',
          vocab: [
            { ja: '伝えます', kana: 'つたえます', romaji: 'tsutaemasu', vi: 'truyền đạt, nhắn lại', emoji: '📨' },
            { ja: '社長', kana: 'しゃちょう', romaji: 'shachō', vi: 'giám đốc', emoji: '🧑‍💼' },
            { ja: '会議', kana: 'かいぎ', romaji: 'kaigi', vi: 'cuộc họp', emoji: '🗓️' },
            { ja: '間に合います', kana: 'まにあいます', romaji: 'maniaimasu', vi: 'kịp (giờ)', emoji: '⏱️' },
            { ja: 'スピーチ', romaji: 'supīchi', vi: 'bài phát biểu', emoji: '🎤' },
            { ja: '大事', kana: 'だいじ', romaji: 'daiji', vi: 'quan trọng', emoji: '⭐' },
            { ja: '説明', kana: 'せつめい', romaji: 'setsumei', vi: 'sự giải thích', emoji: '🧑‍🏫' },
            { ja: '疲れました', kana: 'つかれました', romaji: 'tsukaremashita', vi: 'mệt rồi', emoji: '😮‍💨' },
            { ja: '道', kana: 'みち', romaji: 'michi', vi: 'con đường', emoji: '🛣️' },
            { ja: '混みます', kana: 'こみます', romaji: 'komimasu', vi: 'đông, tắc', emoji: '🚗' },
            { ja: '確か', kana: 'たしか', romaji: 'tashika', vi: 'hình như, nếu tôi nhớ không nhầm', emoji: '🧐' },
            { ja: '同じ', kana: 'おなじ', romaji: 'onaji', vi: 'giống nhau, cùng', emoji: '🟰' },
          ],
          grammar: {
            title: '〜と 言いました / 〜でしょう？',
            points: [
              '<b>「câu」と 言いました</b> (dẫn nguyên văn) hoặc <b>(thể thông thường) と 言いました</b> (thuật lại): ai đó đã nói rằng ….',
              '<b>(thể thông thường) と 伝えて ください</b>: hãy nhắn với ai rằng ….',
              '<b>〜でしょう？</b> (lên giọng): xác nhận điều người nghe cũng biết (… phải không?). <b>〜でしょう</b> (xuống giọng): phỏng đoán (có lẽ …).',
              'Danh từ, tính từ đuôi な + でしょう không cần だ: 大事でしょう.',
            ],
            examples: [
              { ja: '社長は「スピーチを します」と 言いました。', kana: 'しゃちょうは「スピーチを します」と いいました。', romaji: 'shachō wa "supīchi o shimasu" to iimashita.', vi: 'Giám đốc nói: "Tôi sẽ phát biểu."' },
              { ja: 'みんな 同じだと 思います。', kana: 'みんな おなじだと おもいます。', romaji: 'minna onaji da to omoimasu.', vi: 'Tôi nghĩ mọi người đều giống nhau.' },
            ],
          },
          sentences: [
            { ja: '社長は 会議に 出ないと 言いました。', kana: 'しゃちょうは かいぎに でないと いいました。', romaji: 'shachō wa kaigi ni denai to iimashita.', vi: 'Giám đốc nói rằng sẽ không dự họp.' },
            { ja: '田中さんに 遅れると 伝えて ください。', kana: 'たなかさんに おくれると つたえて ください。', romaji: 'Tanaka-san ni okureru to tsutaete kudasai.', vi: 'Hãy nhắn với anh Tanaka là tôi sẽ đến muộn.' },
            { ja: '今日は 疲れたでしょう？', kana: 'きょうは つかれたでしょう？', romaji: 'kyō wa tsukareta deshō?', vi: 'Hôm nay mệt rồi phải không?' },
            { ja: '道が 混んで いますから、間に合わないでしょう。', kana: 'みちが こんで いますから、まにあわないでしょう。', romaji: 'michi ga konde imasu kara, maniawanai deshō.', vi: 'Đường đang tắc nên có lẽ không kịp.' },
            { ja: '会議の 説明は 大事でしょう？', kana: 'かいぎの せつめいは だいじでしょう？', romaji: 'kaigi no setsumei wa daiji deshō?', vi: 'Phần giải thích ở cuộc họp quan trọng mà, phải không?' },
            { ja: '確か 二人は 同じ 大学でしょう？', kana: 'たしか ふたりは おなじ だいがくでしょう？', romaji: 'tashika futari wa onaji daigaku deshō?', vi: 'Hình như hai người học cùng trường đại học, phải không?' },
          ],
          reading: {
            title: 'Nhắn lời',
            text: '鈴木：ランさん、田中さんから 電話が ありましたよ。\nラン：何と 言いましたか。\n鈴木：道が 混んで いるから、会議に 間に合わないと 言いました。\nラン：そうですか。じゃ、社長に 伝えます。\n鈴木：お願いします。',
            kana: 'すずき：ランさん、たなかさんから でんわが ありましたよ。\nラン：なんと いいましたか。\nすずき：みちが こんで いるから、かいぎに まにあわないと いいました。\nラン：そうですか。じゃ、しゃちょうに つたえます。\nすずき：おねがいします。',
            vi: 'Suzuki: Lan ơi, anh Tanaka vừa gọi điện đấy.\nLan: Anh ấy nói gì ạ?\nSuzuki: Anh ấy nói đường đang tắc nên không kịp cuộc họp.\nLan: Thế ạ. Vậy em sẽ báo lại với giám đốc.\nSuzuki: Nhờ em nhé.',
            questions: [
              { q: 'Ai đã gọi điện?', options: ['Anh Tanaka', 'Giám đốc', 'Lan', 'Chị Suzuki'], answer: 0 },
              { q: 'Vì sao anh ấy không kịp cuộc họp?', options: ['Vì đường tắc', 'Vì bị ốm', 'Vì quên', 'Vì có khách'], answer: 0 },
              { q: 'Lan sẽ làm gì?', options: ['Báo lại cho giám đốc', 'Gọi lại cho Tanaka', 'Hoãn cuộc họp', 'Đi đón Tanaka'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '社長は 会議に 出ない___ 言いました。', options: ['と', 'を', 'に'], answer: 0, vi: 'Giám đốc nói rằng sẽ không dự họp.' },
              { q: '今日は 疲れた___？', options: ['でしょう', 'ます', 'です'], answer: 0, vi: 'Hôm nay mệt rồi phải không?' },
              { pick: true, options: ['会議の 説明は 大事でしょう？', '会議の 説明は 大事だでしょう？', '会議の 説明は 大事なでしょう？'], answer: 0, vi: 'Phần giải thích ở cuộc họp quan trọng mà, phải không?' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền trợ từ thích hợp', before: '田中さんに 遅れる', after: ' 伝えて ください。', answer: 'と', hint: '(trợ từ dẫn lời)', vi: 'Hãy nhắn với anh Tanaka là tôi sẽ đến muộn.' },
              { type: 'correct', wrong: '道が 混んで いますから、間に合いないでしょう。', answer: '道が 混んで いますから、間に合わないでしょう。', kana: 'みちが こんで いますから、まにあわないでしょう。', vi: 'Đường đang tắc nên có lẽ không kịp.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 22 ─────────────────────────
    {
      id: 'b22', title: 'Bổ nghĩa danh từ', titleEn: '〜た 人・〜する 時間', icon: '🧩',
      goal: 'Mô tả người, vật, nơi chốn bằng mệnh đề đứng trước danh từ.',
      lessons: [
        {
          id: 'b22l1', title: 'Người mà…, vật mà…', titleEn: 'Mệnh đề bổ nghĩa (động từ)', icon: '👓',
          goal: 'Đặt mệnh đề động từ trước danh từ để mô tả.',
          vocab: [
            { ja: '眼鏡', kana: 'めがね', romaji: 'megane', vi: 'kính mắt', emoji: '👓' },
            { ja: 'かけます', romaji: 'kakemasu', vi: 'đeo (kính)', emoji: '🤓' },
            { ja: 'かぶります', romaji: 'kaburimasu', vi: 'đội (mũ)', emoji: '🧢' },
            { ja: 'はきます', romaji: 'hakimasu', vi: 'đi, mặc (giày, quần, váy)', emoji: '👖' },
            { ja: '帽子', kana: 'ぼうし', romaji: 'bōshi', vi: 'cái mũ', emoji: '👒' },
            { ja: 'スカート', romaji: 'sukāto', vi: 'váy', emoji: '👗' },
            { ja: 'ズボン', romaji: 'zubon', vi: 'quần dài', emoji: '👖' },
            { ja: '生まれます', kana: 'うまれます', romaji: 'umaremasu', vi: 'được sinh ra', emoji: '👶' },
            { ja: 'ケーキ', romaji: 'kēki', vi: 'bánh ngọt, bánh kem', emoji: '🍰' },
            { ja: '焼きます', kana: 'やきます', romaji: 'yakimasu', vi: 'nướng', emoji: '🔥' },
            { ja: '人気', kana: 'にんき', romaji: 'ninki', vi: 'sự được yêu thích', emoji: '🔥' },
            { ja: '店員', kana: 'てんいん', romaji: "ten'in", vi: 'nhân viên cửa hàng', emoji: '🧑‍💼' },
          ],
          grammar: {
            title: 'Mệnh đề bổ nghĩa cho danh từ',
            points: [
              'Mệnh đề bổ nghĩa đứng <b>trước</b> danh từ, động từ ở thể thông thường: 母が 焼いた ケーキ (chiếc bánh mẹ nướng).',
              'Chủ ngữ trong mệnh đề bổ nghĩa dùng <b>が</b> (không dùng は): 私<b>が</b> 生まれた 町.',
              'Mô tả người qua trang phục: 眼鏡を <b>かけて いる</b> / 帽子を <b>かぶって いる</b> / スカートを <b>はいて いる</b> 人.',
              'Tiếng Việt cần "mà", "nơi mà"; tiếng Nhật chỉ cần đặt mệnh đề trước danh từ.',
            ],
            examples: [
              { ja: 'ズボンを はいて いる 人は 私の 兄です。', kana: 'ズボンを はいて いる ひとは わたしの あにです。', romaji: 'zubon o haite iru hito wa watashi no ani desu.', vi: 'Người đang mặc quần dài là anh trai tôi.' },
              { ja: '人気が ある 店です。', kana: 'にんきが ある みせです。', romaji: 'ninki ga aru mise desu.', vi: 'Đây là cửa hàng được nhiều người thích.' },
            ],
          },
          sentences: [
            { ja: '眼鏡を かけて いる 人は 田中さんです。', kana: 'めがねを かけて いる ひとは たなかさんです。', romaji: 'megane o kakete iru hito wa Tanaka-san desu.', vi: 'Người đang đeo kính là anh Tanaka.' },
            { ja: '帽子を かぶって いる 人は だれですか。', kana: 'ぼうしを かぶって いる ひとは だれですか。', romaji: 'bōshi o kabutte iru hito wa dare desu ka.', vi: 'Người đang đội mũ là ai?' },
            { ja: 'これは 母が 焼いた ケーキです。', kana: 'これは ははが やいた ケーキです。', romaji: 'kore wa haha ga yaita kēki desu.', vi: 'Đây là chiếc bánh mẹ tôi nướng.' },
            { ja: '私が 生まれた 町は ハノイです。', kana: 'わたしが うまれた まちは ハノイです。', romaji: 'watashi ga umareta machi wa Hanoi desu.', vi: 'Thành phố nơi tôi sinh ra là Hà Nội.' },
            { ja: '赤い スカートを はいて いる 店員に 聞いて ください。', kana: 'あかい スカートを はいて いる てんいんに きいて ください。', romaji: "akai sukāto o haite iru ten'in ni kiite kudasai.", vi: 'Hãy hỏi nhân viên đang mặc váy đỏ.' },
            { ja: 'これは 今 いちばん 人気が ある ゲームです。', kana: 'これは いま いちばん にんきが ある ゲームです。', romaji: 'kore wa ima ichiban ninki ga aru gēmu desu.', vi: 'Đây là trò chơi được yêu thích nhất hiện nay.' },
          ],
          reading: {
            title: 'Ảnh bữa tiệc',
            text: 'ラン：これは 先週の パーティーの 写真です。\n鈴木：帽子を かぶって いる 人は だれですか。\nラン：私の クラスの 先生です。\n鈴木：隣で ケーキを 食べて いる 人は？\nラン：アンナさんです。その ケーキは アンナさんが 焼いた ケーキです。',
            kana: 'ラン：これは せんしゅうの パーティーの しゃしんです。\nすずき：ぼうしを かぶって いる ひとは だれですか。\nラン：わたしの クラスの せんせいです。\nすずき：となりで ケーキを たべて いる ひとは？\nラン：アンナさんです。その ケーキは アンナさんが やいた ケーキです。',
            vi: 'Lan: Đây là ảnh bữa tiệc tuần trước.\nSuzuki: Người đang đội mũ là ai vậy?\nLan: Là giáo viên lớp em.\nSuzuki: Còn người đang ăn bánh bên cạnh?\nLan: Là Anna. Chiếc bánh đó là bánh Anna tự nướng.',
            questions: [
              { q: 'Người đội mũ là ai?', options: ['Giáo viên lớp của Lan', 'Anna', 'Anh Tanaka', 'Bố của Lan'], answer: 0 },
              { q: 'Người đang ăn bánh là ai?', options: ['Anna', 'Giáo viên', 'Lan', 'Chị Suzuki'], answer: 0 },
              { q: 'Ai đã nướng chiếc bánh?', options: ['Anna', 'Lan', 'Giáo viên', 'Mẹ của Lan'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'これは 母___ 焼いた ケーキです。', options: ['が', 'を', 'で'], answer: 0, vi: 'Đây là chiếc bánh mẹ tôi nướng.' },
              { q: '眼鏡を ___ いる 人は 田中さんです。', options: ['かけて', 'かぶって', 'はいて'], answer: 0, vi: 'Người đang đeo kính là anh Tanaka.' },
              { pick: true, options: ['私が 生まれた 町は ハノイです。', '私が 生まれたの 町は ハノイです。', '私が 生まれました 町は ハノイです。'], answer: 0, vi: 'Thành phố nơi tôi sinh ra là Hà Nội.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền động từ thích hợp', before: '帽子を ', after: ' いる 人は だれですか。', answer: 'かぶって', hint: '(đội – thể て)', vi: 'Người đang đội mũ là ai?' },
              { type: 'correct', wrong: 'これは 母は 焼いた ケーキです。', answer: 'これは 母が 焼いた ケーキです。', kana: 'これは ははが やいた ケーキです。', vi: 'Đây là chiếc bánh mẹ tôi nướng.' },
            ],
          },
        },
        {
          id: 'b22l2', title: 'Tìm căn hộ', titleEn: '〜する 時間・〜い 部屋', icon: '🏢',
          goal: 'Mô tả bằng mệnh đề tính từ; dùng V る 時間 / 約束.',
          vocab: [
            { ja: '手紙', kana: 'てがみ', romaji: 'tegami', vi: 'bức thư', emoji: '✉️' },
            { ja: 'アパート', romaji: 'apāto', vi: 'căn hộ (chung cư nhỏ)', emoji: '🏢' },
            { ja: '探します', kana: 'さがします', romaji: 'sagashimasu', vi: 'tìm', emoji: '🔍' },
            { ja: '部屋', kana: 'へや', romaji: 'heya', vi: 'căn phòng', emoji: '🚪' },
            { ja: '家賃', kana: 'やちん', romaji: 'yachin', vi: 'tiền thuê nhà', emoji: '💴' },
            { ja: '広い', kana: 'ひろい', romaji: 'hiroi', vi: 'rộng', emoji: '↔️' },
            { ja: '狭い', kana: 'せまい', romaji: 'semai', vi: 'chật, hẹp', emoji: '🤏' },
            { ja: '場所', kana: 'ばしょ', romaji: 'basho', vi: 'địa điểm, chỗ', emoji: '📍' },
            { ja: '条件', kana: 'じょうけん', romaji: 'jōken', vi: 'điều kiện', emoji: '📋' },
            { ja: '台所', kana: 'だいどころ', romaji: 'daidokoro', vi: 'nhà bếp', emoji: '🍳' },
            { ja: '日当たり', kana: 'ひあたり', romaji: 'hiatari', vi: 'ánh nắng (chiếu vào nhà)', emoji: '☀️' },
            { ja: '不動産屋', kana: 'ふどうさんや', romaji: "fudōsan'ya", vi: 'văn phòng bất động sản', emoji: '🏘️' },
          ],
          grammar: {
            title: 'Mệnh đề bổ nghĩa với tính từ / V る 時間',
            points: [
              'Mệnh đề tính từ đứng trước danh từ: 家賃が 安い 部屋 (phòng tiền thuê rẻ), 台所が 広い 部屋.',
              '<b>V(từ điển) 時間 / 約束 / 用事</b>: thời gian / cuộc hẹn / việc để làm V – 手紙を 書く 時間が ありません.',
              'Mệnh đề bổ nghĩa có thể dài, nhưng luôn đứng trước danh từ và chủ ngữ trong nó dùng が.',
            ],
            examples: [
              { ja: '不動産屋で 部屋を 探します。', kana: 'ふどうさんやで へやを さがします。', romaji: "fudōsan'ya de heya o sagashimasu.", vi: 'Tôi tìm phòng ở văn phòng bất động sản.' },
              { ja: '条件が いい アパートは 高いです。', kana: 'じょうけんが いい アパートは たかいです。', romaji: 'jōken ga ii apāto wa takai desu.', vi: 'Căn hộ điều kiện tốt thì đắt.' },
            ],
          },
          sentences: [
            { ja: '駅に 近い アパートを 探して います。', kana: 'えきに ちかい アパートを さがして います。', romaji: 'eki ni chikai apāto o sagashite imasu.', vi: 'Tôi đang tìm căn hộ gần ga.' },
            { ja: '家賃が 安い 部屋は ありますか。', kana: 'やちんが やすい へやは ありますか。', romaji: 'yachin ga yasui heya wa arimasu ka.', vi: 'Có phòng nào tiền thuê rẻ không?' },
            { ja: '台所が 広い 部屋が いいです。', kana: 'だいどころが ひろい へやが いいです。', romaji: 'daidokoro ga hiroi heya ga ii desu.', vi: 'Tôi thích phòng có bếp rộng.' },
            { ja: '手紙を 書く 時間が ありません。', kana: 'てがみを かく じかんが ありません。', romaji: 'tegami o kaku jikan ga arimasen.', vi: 'Tôi không có thời gian viết thư.' },
            { ja: '今日は 友達と 会う 約束が あります。', kana: 'きょうは ともだちと あう やくそくが あります。', romaji: 'kyō wa tomodachi to au yakusoku ga arimasu.', vi: 'Hôm nay tôi có hẹn gặp bạn.' },
            { ja: '日当たりが いい 場所が 好きです。', kana: 'ひあたりが いい ばしょが すきです。', romaji: 'hiatari ga ii basho ga suki desu.', vi: 'Tôi thích chỗ có nhiều nắng.' },
          ],
          reading: {
            title: 'Ở văn phòng bất động sản',
            text: '不動産屋：どんな 部屋が いいですか。\nラン：駅から 歩いて 十分ぐらいの 部屋が いいです。\n不動産屋：家賃は？\nラン：五万円ぐらいが いいです。台所が 広くて、日当たりが いい 部屋を 探して います。\n不動産屋：じゃ、この アパートは どうですか。',
            kana: 'ふどうさんや：どんな へやが いいですか。\nラン：えきから あるいて じゅっぷんぐらいの へやが いいです。\nふどうさんや：やちんは？\nラン：ごまんえんぐらいが いいです。だいどころが ひろくて、ひあたりが いい へやを さがして います。\nふどうさんや：じゃ、この アパートは どうですか。',
            vi: 'Nhân viên: Chị muốn phòng như thế nào ạ?\nLan: Tôi muốn phòng cách ga khoảng 10 phút đi bộ.\nNhân viên: Còn tiền thuê?\nLan: Khoảng 50.000 yên. Tôi đang tìm phòng có bếp rộng và nhiều nắng.\nNhân viên: Vậy căn hộ này thì sao ạ?',
            questions: [
              { q: 'Lan muốn phòng cách ga bao xa?', options: ['Khoảng 10 phút đi bộ', 'Khoảng 5 phút', 'Khoảng 30 phút', 'Ngay cạnh ga'], answer: 0 },
              { q: 'Lan muốn tiền thuê khoảng bao nhiêu?', options: ['50.000 yên', '100.000 yên', '30.000 yên', '10.000 yên'], answer: 0 },
              { q: 'Lan muốn căn phòng thế nào?', options: ['Bếp rộng, nhiều nắng', 'Gần trường', 'Có vườn', 'Ở tầng cao'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '駅に 近い アパートを 探して ___。', options: ['います', 'あります', 'でした'], answer: 0, vi: 'Tôi đang tìm căn hộ gần ga.' },
              { q: '手紙を 書く ___が ありません。', options: ['時間', '人間', '間'], answer: 0, vi: 'Tôi không có thời gian viết thư.' },
              { pick: true, options: ['家賃が 安い 部屋は ありますか。', '家賃が 安いの 部屋は ありますか。', '家賃が 安いな 部屋は ありますか。'], answer: 0, vi: 'Có phòng nào tiền thuê rẻ không?' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia sang thể từ điển', before: '今日は 友達と ', after: ' 約束が あります。', answer: '会う', reading: 'あう', hint: '(会います)', vi: 'Hôm nay tôi có hẹn gặp bạn.' },
              { type: 'correct', wrong: '日当たりが いいな 場所が 好きです。', answer: '日当たりが いい 場所が 好きです。', kana: 'ひあたりが いい ばしょが すきです。', vi: 'Tôi thích chỗ có nhiều nắng.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 23 ─────────────────────────
    {
      id: 'b23', title: 'Khi…', titleEn: '〜とき・〜と', icon: '⏳',
      goal: 'Nói "khi…" với とき; nói hệ quả tất yếu, chỉ đường với と.',
      lessons: [
        {
          id: 'b23l1', title: 'Khi…', titleEn: '〜とき', icon: '🧳',
          goal: 'Dùng とき với động từ, tính từ, danh từ; phân biệt V る とき / V た とき.',
          vocab: [
            { ja: 'とき', romaji: 'toki', vi: 'khi, lúc', emoji: '⏳' },
            { ja: '寂しい', kana: 'さびしい', romaji: 'sabishii', vi: 'buồn, cô đơn', emoji: '🥺' },
            { ja: '困ります', kana: 'こまります', romaji: 'komarimasu', vi: 'gặp khó khăn, bối rối', emoji: '😥' },
            { ja: '使い方', kana: 'つかいかた', romaji: 'tsukaikata', vi: 'cách sử dụng', emoji: '📘' },
            { ja: 'お礼', kana: 'おれい', romaji: 'orei', vi: 'lời cảm ơn, quà cảm ơn', emoji: '🙇' },
            { ja: '挨拶', kana: 'あいさつ', romaji: 'aisatsu', vi: 'chào hỏi', emoji: '👋' },
            { ja: '道に 迷います', kana: 'みちに まよいます', romaji: 'michi ni mayoimasu', vi: 'lạc đường', emoji: '🧭' },
            { ja: 'コンビニ', romaji: 'konbini', vi: 'cửa hàng tiện lợi', emoji: '🏪' },
            { ja: '留守', kana: 'るす', romaji: 'rusu', vi: 'vắng nhà', emoji: '🚪' },
            { ja: '引っ越します', kana: 'ひっこします', romaji: 'hikkoshimasu', vi: 'chuyển nhà', emoji: '📦' },
            { ja: 'お年寄り', kana: 'おとしより', romaji: 'otoshiyori', vi: 'người già', emoji: '👴' },
            { ja: '席', kana: 'せき', romaji: 'seki', vi: 'chỗ ngồi', emoji: '💺' },
          ],
          grammar: {
            title: '(thể thông thường) とき',
            points: [
              '<b>(thể thông thường) とき</b>: khi … – 寂しい とき, 子ども<b>の</b> とき, 暇<b>な</b> とき.',
              '<b>V(từ điển) とき</b>: việc ở vế sau xảy ra trước hoặc trong lúc V chưa xong – 日本へ 来る とき (trên đường sang Nhật).',
              '<b>V(た) とき</b>: việc ở vế sau xảy ra sau khi V đã xong – 日本へ 来た とき (khi đã đến Nhật).',
              'Danh từ + <b>の</b> とき; tính từ đuôi な + <b>な</b> とき.',
            ],
            examples: [
              { ja: '引っ越した とき、近所の 人に 挨拶しました。', kana: 'ひっこした とき、きんじょの ひとに あいさつしました。', romaji: 'hikkoshita toki, kinjo no hito ni aisatsu shimashita.', vi: 'Khi chuyển nhà đến, tôi đã chào hỏi hàng xóm.' },
              { ja: '留守の とき、荷物が 来ました。', kana: 'るすの とき、にもつが きました。', romaji: 'rusu no toki, nimotsu ga kimashita.', vi: 'Lúc tôi vắng nhà thì có đồ gửi đến.' },
            ],
          },
          sentences: [
            { ja: '道に 迷った とき、交番で 聞きます。', kana: 'みちに まよった とき、こうばんで ききます。', romaji: 'michi ni mayotta toki, kōban de kikimasu.', vi: 'Khi lạc đường, tôi hỏi ở đồn cảnh sát.' },
            { ja: '寂しい とき、家族に 電話します。', kana: 'さびしい とき、かぞくに でんわします。', romaji: 'sabishii toki, kazoku ni denwa shimasu.', vi: 'Khi buồn, tôi gọi điện cho gia đình.' },
            { ja: '子どもの とき、よく 川で 遊びました。', kana: 'こどもの とき、よく かわで あそびました。', romaji: 'kodomo no toki, yoku kawa de asobimashita.', vi: 'Hồi nhỏ, tôi hay chơi ở sông.' },
            { ja: '日本へ 来る とき、空港で 本を 買いました。', kana: 'にほんへ くる とき、くうこうで ほんを かいました。', romaji: 'Nihon e kuru toki, kūkō de hon o kaimashita.', vi: 'Lúc sang Nhật, tôi đã mua sách ở sân bay (trước khi bay).' },
            { ja: '日本へ 来た とき、友達が 迎えに 来ました。', kana: 'にほんへ きた とき、ともだちが むかえに きました。', romaji: 'Nihon e kita toki, tomodachi ga mukae ni kimashita.', vi: 'Khi tôi đến Nhật, bạn tôi đã ra đón.' },
            { ja: '使い方が わからない とき、先生に 聞きます。', kana: 'つかいかたが わからない とき、せんせいに ききます。', romaji: 'tsukaikata ga wakaranai toki, sensei ni kikimasu.', vi: 'Khi không biết cách dùng, tôi hỏi giáo viên.' },
          ],
          reading: {
            title: 'Khi mới đến Nhật',
            text: 'ランさんは 日本へ 来た とき、日本語が 少しだけ わかりました。\n道に 迷った とき、とても 困りました。\nでも コンビニの 店員が 親切に 道を 教えました。\n寂しい とき、ランさんは 家族と 話します。',
            kana: 'ランさんは にほんへ きた とき、にほんごが すこしだけ わかりました。\nみちに まよった とき、とても こまりました。\nでも コンビニの てんいんが しんせつに みちを おしえました。\nさびしい とき、ランさんは かぞくと はなします。',
            vi: 'Khi mới đến Nhật, Lan chỉ hiểu một chút tiếng Nhật.\nKhi bị lạc đường, cô ấy đã rất bối rối.\nNhưng nhân viên cửa hàng tiện lợi đã tận tình chỉ đường cho cô.\nKhi buồn, Lan nói chuyện với gia đình.',
            questions: [
              { q: 'Khi mới đến Nhật, tiếng Nhật của Lan thế nào?', options: ['Chỉ hiểu một chút', 'Rất giỏi', 'Hoàn toàn không biết', 'Khá tốt'], answer: 0 },
              { q: 'Ai đã chỉ đường cho Lan?', options: ['Nhân viên cửa hàng tiện lợi', 'Cảnh sát', 'Anh Tanaka', 'Hàng xóm'], answer: 0 },
              { q: 'Khi buồn, Lan làm gì?', options: ['Nói chuyện với gia đình', 'Đi mua sắm', 'Đi ngủ', 'Xem phim'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '寂しい ___、家族に 電話します。', options: ['とき', 'より', 'まで'], answer: 0, vi: 'Khi buồn, tôi gọi điện cho gia đình.' },
              { q: '子ども___ とき、よく 川で 遊びました。', options: ['の', 'な', 'だ'], answer: 0, vi: 'Hồi nhỏ, tôi hay chơi ở sông.' },
              { pick: true, options: ['日本へ 来た とき、友達が 迎えに 来ました。', '日本へ 来たの とき、友達が 迎えに 来ました。', '日本へ 来ました とき、友達が 迎えに 来ました。'], answer: 0, vi: 'Khi tôi đến Nhật, bạn tôi đã ra đón.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền từ thích hợp', before: '暇', after: ' とき、何を しますか。', answer: 'な', hint: '(tính từ đuôi な + … とき)', vi: 'Khi rảnh bạn làm gì?' },
              { type: 'correct', wrong: '留守な とき、荷物が 来ました。', answer: '留守の とき、荷物が 来ました。', kana: 'るすの とき、にもつが きました。', vi: 'Lúc tôi vắng nhà thì có đồ gửi đến.' },
            ],
          },
        },
        {
          id: 'b23l2', title: 'Hễ… thì…', titleEn: 'V る と', icon: '🗺️',
          goal: 'Dùng V る と để hướng dẫn cách dùng máy móc và chỉ đường.',
          vocab: [
            { ja: '回します', kana: 'まわします', romaji: 'mawashimasu', vi: 'vặn, xoay', emoji: '🔄' },
            { ja: '引きます', kana: 'ひきます', romaji: 'hikimasu', vi: 'kéo', emoji: '🫳' },
            { ja: '動きます', kana: 'うごきます', romaji: 'ugokimasu', vi: 'chuyển động, chạy (máy)', emoji: '⚙️' },
            { ja: '出ます', kana: 'でます', romaji: 'demasu', vi: 'ra, chảy ra', emoji: '💧' },
            { ja: '音', kana: 'おと', romaji: 'oto', vi: 'âm thanh', emoji: '🔊' },
            { ja: 'お湯', kana: 'おゆ', romaji: 'oyu', vi: 'nước nóng', emoji: '♨️' },
            { ja: 'つまみ', romaji: 'tsumami', vi: 'núm vặn', emoji: '🎛️' },
            { ja: '曲がります', kana: 'まがります', romaji: 'magarimasu', vi: 'rẽ', emoji: '↪️' },
            { ja: '信号', kana: 'しんごう', romaji: 'shingō', vi: 'đèn giao thông', emoji: '🚦' },
            { ja: '橋', kana: 'はし', romaji: 'hashi', vi: 'cây cầu', emoji: '🌉' },
            { ja: '渡ります', kana: 'わたります', romaji: 'watarimasu', vi: 'băng qua', emoji: '🚶' },
            { ja: '交差点', kana: 'こうさてん', romaji: 'kōsaten', vi: 'ngã tư', emoji: '✖️' },
          ],
          grammar: {
            title: 'V(từ điển) と、…',
            points: [
              '<b>V(từ điển) と、vế 2</b>: hễ / cứ làm V thì (tất yếu) xảy ra vế 2. Dùng để hướng dẫn cách dùng máy móc, chỉ đường, nói quy luật tự nhiên.',
              'Vế 2 không thể là ý muốn, lời mời, lời nhờ: không nói ×押すと、来て ください.',
              'Chỉ đường: (nơi) <b>を</b> 曲がります / 渡ります / まっすぐ 行きます.',
            ],
            examples: [
              { ja: '春に なると、花が 咲きます。', kana: 'はるに なると、はなが さきます。', romaji: 'haru ni naru to, hana ga sakimasu.', vi: 'Cứ đến mùa xuân là hoa nở.' },
              { ja: '信号を 渡ると、右に 銀行が あります。', kana: 'しんごうを わたると、みぎに ぎんこうが あります。', romaji: 'shingō o wataru to, migi ni ginkō ga arimasu.', vi: 'Qua đèn giao thông sẽ thấy ngân hàng bên phải.' },
            ],
          },
          sentences: [
            { ja: 'この ボタンを 押すと、お湯が 出ます。', kana: 'この ボタンを おすと、おゆが でます。', romaji: 'kono botan o osu to, oyu ga demasu.', vi: 'Bấm nút này thì nước nóng sẽ chảy ra.' },
            { ja: 'つまみを 右へ 回すと、音が 大きく なります。', kana: 'つまみを みぎへ まわすと、おとが おおきく なります。', romaji: 'tsumami o migi e mawasu to, oto ga ōkiku narimasu.', vi: 'Vặn núm sang phải thì âm thanh to lên.' },
            { ja: 'これを 引くと、機械が 動きます。', kana: 'これを ひくと、きかいが うごきます。', romaji: 'kore o hiku to, kikai ga ugokimasu.', vi: 'Kéo cái này thì máy chạy.' },
            { ja: '二つ目の 信号を 右へ 曲がると、駅が あります。', kana: 'ふたつめの しんごうを みぎへ まがると、えきが あります。', romaji: 'futatsume no shingō o migi e magaru to, eki ga arimasu.', vi: 'Rẽ phải ở đèn giao thông thứ hai sẽ thấy nhà ga.' },
            { ja: '橋を 渡ると、左に 郵便局が あります。', kana: 'はしを わたると、ひだりに ゆうびんきょくが あります。', romaji: 'hashi o wataru to, hidari ni yūbinkyoku ga arimasu.', vi: 'Qua cầu sẽ thấy bưu điện bên trái.' },
            { ja: '交差点を まっすぐ 行くと、公園が 見えます。', kana: 'こうさてんを まっすぐ いくと、こうえんが みえます。', romaji: 'kōsaten o massugu iku to, kōen ga miemasu.', vi: 'Đi thẳng qua ngã tư sẽ thấy công viên.' },
          ],
          reading: {
            title: 'Đường đến thư viện',
            text: 'ラン：すみません。図書館は どこですか。\n男の人：この 道を まっすぐ 行くと、交差点が あります。\n男の人：交差点を 右へ 曲がると、橋が あります。\n男の人：橋を 渡ると、左に 図書館が ありますよ。\nラン：ありがとう ございました。',
            kana: 'ラン：すみません。としょかんは どこですか。\nおとこのひと：この みちを まっすぐ いくと、こうさてんが あります。\nおとこのひと：こうさてんを みぎへ まがると、はしが あります。\nおとこのひと：はしを わたると、ひだりに としょかんが ありますよ。\nラン：ありがとう ございました。',
            vi: 'Lan: Xin lỗi. Thư viện ở đâu ạ?\nNgười đàn ông: Đi thẳng con đường này sẽ có một ngã tư.\nNgười đàn ông: Rẽ phải ở ngã tư sẽ có một cây cầu.\nNgười đàn ông: Qua cầu thì thư viện ở bên trái đấy.\nLan: Cảm ơn anh nhiều ạ.',
            questions: [
              { q: 'Đi thẳng thì đến đâu trước?', options: ['Ngã tư', 'Cây cầu', 'Thư viện', 'Nhà ga'], answer: 0 },
              { q: 'Ở ngã tư rẽ hướng nào?', options: ['Bên phải', 'Bên trái', 'Đi thẳng', 'Quay lại'], answer: 0 },
              { q: 'Thư viện ở đâu?', options: ['Bên trái, sau khi qua cầu', 'Bên phải ngã tư', 'Ngay trước cầu', 'Cạnh nhà ga'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'この ボタンを 押す___、お湯が 出ます。', options: ['と', 'を', 'で'], answer: 0, vi: 'Bấm nút này thì nước nóng sẽ chảy ra.' },
              { q: '橋を ___と、左に 郵便局が あります。', options: ['渡る', '渡った', '渡って'], answer: 0, vi: 'Qua cầu sẽ thấy bưu điện bên trái.' },
              { pick: true, options: ['つまみを 右へ 回すと、音が 大きく なります。', 'つまみを 右へ 回したと、音が 大きく なります。', 'つまみを 右へ 回すと、音が 大きいに なります。'], answer: 0, vi: 'Vặn núm sang phải thì âm thanh to lên.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia sang thể từ điển', before: 'これを ', after: 'と、機械が 動きます。', answer: '引く', reading: 'ひく', hint: '(引きます)', vi: 'Kéo cái này thì máy chạy.' },
              { type: 'correct', wrong: '二つ目の 信号を 右へ 曲がると、駅を あります。', answer: '二つ目の 信号を 右へ 曲がると、駅が あります。', kana: 'ふたつめの しんごうを みぎへ まがると、えきが あります。', vi: 'Rẽ phải ở đèn giao thông thứ hai sẽ thấy nhà ga.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 24 ─────────────────────────
    {
      id: 'b24', title: 'Cho và nhận', titleEn: 'くれます・〜て あげます', icon: '🤝',
      goal: 'Nói người khác cho mình gì; làm giúp và được làm giúp.',
      lessons: [
        {
          id: 'b24l1', title: 'Ai đó cho tôi', titleEn: 'くれます', icon: '🧣',
          goal: 'Phân biệt あげます / くれます / もらいます.',
          vocab: [
            { ja: 'くれます', romaji: 'kuremasu', vi: 'cho (tôi)', emoji: '🎁' },
            { ja: '妹', kana: 'いもうと', romaji: 'imōto', vi: 'em gái (của mình)', emoji: '👧' },
            { ja: '弟', kana: 'おとうと', romaji: 'otōto', vi: 'em trai (của mình)', emoji: '👦' },
            { ja: '兄', kana: 'あに', romaji: 'ani', vi: 'anh trai (của mình)', emoji: '🧑' },
            { ja: '姉', kana: 'あね', romaji: 'ane', vi: 'chị gái (của mình)', emoji: '👩' },
            { ja: '祖母', kana: 'そぼ', romaji: 'sobo', vi: 'bà (của mình)', emoji: '👵' },
            { ja: 'ネックレス', romaji: 'nekkuresu', vi: 'dây chuyền', emoji: '📿' },
            { ja: '財布', kana: 'さいふ', romaji: 'saifu', vi: 'cái ví', emoji: '👛' },
            { ja: 'ハンカチ', romaji: 'hankachi', vi: 'khăn tay', emoji: '🧻' },
            { ja: '手袋', kana: 'てぶくろ', romaji: 'tebukuro', vi: 'găng tay', emoji: '🧤' },
            { ja: 'マフラー', romaji: 'mafurā', vi: 'khăn quàng cổ', emoji: '🧣' },
            { ja: 'お祝い', kana: 'おいわい', romaji: 'oiwai', vi: 'quà chúc mừng', emoji: '🎉' },
          ],
          grammar: {
            title: 'あげます / くれます / もらいます',
            points: [
              '<b>(người khác) が (tôi) に N を くれます</b>: ai đó cho, tặng <b>tôi</b> (hoặc người nhà tôi).',
              '<b>あげます</b>: tôi cho người khác. <b>くれます</b>: người khác cho tôi. <b>もらいます</b>: tôi nhận từ người khác (に hoặc から).',
              'Người nhận là tôi thì thường lược bỏ 私に: 姉は 財布を くれました.',
              'Nói về anh chị em của mình: 兄, 姉, 弟, 妹; của người khác: お兄さん, お姉さん, 弟さん, 妹さん.',
            ],
            examples: [
              { ja: 'もらった ネックレスは とても きれいです。', romaji: 'moratta nekkuresu wa totemo kirei desu.', vi: 'Chiếc dây chuyền được tặng rất đẹp.' },
              { ja: '妹に お祝いを あげます。', kana: 'いもうとに おいわいを あげます。', romaji: 'imōto ni oiwai o agemasu.', vi: 'Tôi tặng quà chúc mừng cho em gái.' },
            ],
          },
          sentences: [
            { ja: '母が 私に マフラーを くれました。', kana: 'ははが わたしに マフラーを くれました。', romaji: 'haha ga watashi ni mafurā o kuremashita.', vi: 'Mẹ đã cho tôi chiếc khăn quàng.' },
            { ja: '姉は 誕生日に 財布を くれました。', kana: 'あねは たんじょうびに さいふを くれました。', romaji: 'ane wa tanjōbi ni saifu o kuremashita.', vi: 'Chị gái đã tặng tôi chiếc ví vào sinh nhật.' },
            { ja: 'この 手袋は 祖母が くれました。', kana: 'この てぶくろは そぼが くれました。', romaji: 'kono tebukuro wa sobo ga kuremashita.', vi: 'Đôi găng tay này bà đã cho tôi.' },
            { ja: '弟に ハンカチを あげました。', kana: 'おとうとに ハンカチを あげました。', romaji: 'otōto ni hankachi o agemashita.', vi: 'Tôi đã tặng em trai chiếc khăn tay.' },
            { ja: '兄から お祝いを もらいました。', kana: 'あにから おいわいを もらいました。', romaji: 'ani kara oiwai o moraimashita.', vi: 'Tôi đã nhận quà chúc mừng từ anh trai.' },
            { ja: 'だれが その ネックレスを くれましたか。', romaji: 'dare ga sono nekkuresu o kuremashita ka.', vi: 'Ai đã tặng bạn chiếc dây chuyền đó?' },
          ],
          reading: {
            title: 'Quà sinh nhật',
            text: '先週は ランさんの 誕生日でした。\nお母さんが マフラーを くれました。\nお姉さんは 財布を くれました。\nランさんは とても うれしかったです。',
            kana: 'せんしゅうは ランさんの たんじょうびでした。\nおかあさんが マフラーを くれました。\nおねえさんは さいふを くれました。\nランさんは とても うれしかったです。',
            vi: 'Tuần trước là sinh nhật Lan.\nMẹ đã tặng Lan chiếc khăn quàng.\nChị gái tặng Lan chiếc ví.\nLan rất vui.',
            questions: [
              { q: 'Mẹ tặng Lan gì?', options: ['Khăn quàng cổ', 'Cái ví', 'Dây chuyền', 'Găng tay'], answer: 0 },
              { q: 'Chị gái tặng Lan gì?', options: ['Cái ví', 'Khăn quàng cổ', 'Khăn tay', 'Quyển sách'], answer: 0 },
              { q: 'Lan cảm thấy thế nào?', options: ['Rất vui', 'Buồn', 'Mệt', 'Bình thường'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '母が 私に マフラーを ___。', options: ['くれました', 'あげました', 'もらいました'], answer: 0, vi: 'Mẹ đã cho tôi chiếc khăn quàng.' },
              { q: '兄___ お祝いを もらいました。', options: ['から', 'が', 'を'], answer: 0, vi: 'Tôi đã nhận quà chúc mừng từ anh trai.' },
              { pick: true, options: ['この 手袋は 祖母が くれました。', 'この 手袋は 祖母が あげました。', 'この 手袋は 祖母を くれました。'], answer: 0, vi: 'Đôi găng tay này bà đã cho tôi.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền động từ cho / nhận', before: '姉は 誕生日に 財布を ', after: '。', answer: 'くれました', hint: '(chị gái cho tôi)', vi: 'Chị gái đã tặng tôi chiếc ví vào sinh nhật.' },
              { type: 'correct', wrong: '弟に ハンカチを くれました。', answer: '弟に ハンカチを あげました。', kana: 'おとうとに ハンカチを あげました。', vi: 'Tôi đã tặng em trai chiếc khăn tay.' },
            ],
          },
        },
        {
          id: 'b24l2', title: 'Làm giúp', titleEn: '〜て あげます・もらいます・くれます', icon: '🛠️',
          goal: 'Nói làm giúp ai, được ai làm giúp với て あげます / もらいます / くれます.',
          vocab: [
            { ja: '直します', kana: 'なおします', romaji: 'naoshimasu', vi: 'sửa', emoji: '🔧' },
            { ja: '連れて 行きます', kana: 'つれて いきます', romaji: 'tsurete ikimasu', vi: 'dẫn (ai) đi', emoji: '🧑‍🧒' },
            { ja: '持って 行きます', kana: 'もって いきます', romaji: 'motte ikimasu', vi: 'mang (đồ) đi', emoji: '🎒' },
            { ja: '案内します', kana: 'あんないします', romaji: 'annai shimasu', vi: 'hướng dẫn, dẫn đường', emoji: '🧭' },
            { ja: '説明します', kana: 'せつめいします', romaji: 'setsumei shimasu', vi: 'giải thích', emoji: '🗣️' },
            { ja: '修理', kana: 'しゅうり', romaji: 'shūri', vi: 'việc sửa chữa', emoji: '🛠️' },
            { ja: 'おじいさん', romaji: 'ojiisan', vi: 'ông, cụ ông', emoji: '👴' },
            { ja: 'おばあさん', romaji: 'obāsan', vi: 'bà, cụ bà', emoji: '👵' },
            { ja: '近所', kana: 'きんじょ', romaji: 'kinjo', vi: 'hàng xóm, khu lân cận', emoji: '🏘️' },
            { ja: '引っ越し', kana: 'ひっこし', romaji: 'hikkoshi', vi: 'việc chuyển nhà', emoji: '📦' },
            { ja: '親切に', kana: 'しんせつに', romaji: 'shinsetsu ni', vi: 'một cách tận tình', emoji: '🤗' },
            { ja: 'お弁当', kana: 'おべんとう', romaji: 'obentō', vi: 'cơm hộp', emoji: '🍱' },
          ],
          grammar: {
            title: 'V て あげます / V て もらいます / V て くれます',
            points: [
              '<b>V て あげます</b>: tôi làm giúp ai đó. Tránh nói trực tiếp với người trên vì nghe như kể công.',
              '<b>(người) に V て もらいます</b>: tôi được ai đó làm giúp.',
              '<b>(người) が V て くれます</b>: ai đó làm giúp tôi – thể hiện sự biết ơn.',
              'Muốn bày tỏ lòng biết ơn, người Nhật thường dùng て くれました / て もらいました thay vì chỉ nói V ました.',
            ],
            examples: [
              { ja: '先生が 文法を 説明して くれました。', kana: 'せんせいが ぶんぽうを せつめいして くれました。', romaji: 'sensei ga bunpō o setsumei shite kuremashita.', vi: 'Thầy đã giải thích ngữ pháp cho tôi.' },
              { ja: '修理を して もらいました。', kana: 'しゅうりを して もらいました。', romaji: 'shūri o shite moraimashita.', vi: 'Tôi đã được người ta sửa giúp.' },
            ],
          },
          sentences: [
            { ja: '私は おばあさんの 荷物を 持って あげました。', kana: 'わたしは おばあさんの にもつを もって あげました。', romaji: 'watashi wa obāsan no nimotsu o motte agemashita.', vi: 'Tôi đã mang đồ giúp cụ bà.' },
            { ja: '友達が 引っ越しを 手伝って くれました。', kana: 'ともだちが ひっこしを てつだって くれました。', romaji: 'tomodachi ga hikkoshi o tetsudatte kuremashita.', vi: 'Bạn đã giúp tôi chuyển nhà.' },
            { ja: '田中さんに 自転車を 直して もらいました。', kana: 'たなかさんに じてんしゃを なおして もらいました。', romaji: 'Tanaka-san ni jitensha o naoshite moraimashita.', vi: 'Tôi được anh Tanaka sửa xe đạp giúp.' },
            { ja: '近所の 人が 駅まで 案内して くれました。', kana: 'きんじょの ひとが えきまで あんないして くれました。', romaji: 'kinjo no hito ga eki made annai shite kuremashita.', vi: 'Người hàng xóm đã dẫn tôi ra ga.' },
            { ja: '母が お弁当を 作って くれました。', kana: 'ははが おべんとうを つくって くれました。', romaji: 'haha ga obentō o tsukutte kuremashita.', vi: 'Mẹ đã làm cơm hộp cho tôi.' },
            { ja: '子どもを 公園へ 連れて 行って あげます。', kana: 'こどもを こうえんへ つれて いって あげます。', romaji: 'kodomo o kōen e tsurete itte agemasu.', vi: 'Tôi dẫn bọn trẻ đi công viên.' },
          ],
          reading: {
            title: 'Ngày chuyển nhà',
            text: '先週 ランさんは 引っ越しを しました。\nアンナさんが 手伝って くれました。\n田中さんに 車で 荷物を 運んで もらいました。\nランさんは お礼に 二人に ベトナム料理を 作って あげました。',
            kana: 'せんしゅう ランさんは ひっこしを しました。\nアンナさんが てつだって くれました。\nたなかさんに くるまで にもつを はこんで もらいました。\nランさんは おれいに ふたりに ベトナムりょうりを つくって あげました。',
            vi: 'Tuần trước Lan chuyển nhà.\nAnna đã giúp cô ấy.\nAnh Tanaka đã chở đồ giúp bằng ô tô.\nĐể cảm ơn, Lan đã nấu món Việt Nam cho hai người.',
            questions: [
              { q: 'Ai đã giúp Lan chuyển nhà?', options: ['Anna', 'Mẹ của Lan', 'Hàng xóm', 'Chị Suzuki'], answer: 0 },
              { q: 'Anh Tanaka giúp Lan việc gì?', options: ['Chở đồ bằng ô tô', 'Dọn dẹp', 'Nấu ăn', 'Sửa xe đạp'], answer: 0 },
              { q: 'Lan cảm ơn hai người bằng cách nào?', options: ['Nấu món Việt Nam', 'Tặng quà', 'Mời đi ăn nhà hàng', 'Gửi thư'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '友達が 引っ越しを 手伝って ___。', options: ['くれました', 'あげました', 'もらいました'], answer: 0, vi: 'Bạn đã giúp tôi chuyển nhà.' },
              { q: '田中さん___ 自転車を 直して もらいました。', options: ['に', 'が', 'を'], answer: 0, vi: 'Tôi được anh Tanaka sửa xe đạp giúp.' },
              { pick: true, options: ['母が お弁当を 作って くれました。', '母が お弁当を 作って もらいました。', '母に お弁当を 作って くれました。'], answer: 0, vi: 'Mẹ đã làm cơm hộp cho tôi.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia động từ sang thể て', before: '私は おばあさんの 荷物を ', after: ' あげました。', answer: '持って', reading: 'もって', hint: '(持ちます)', vi: 'Tôi đã mang đồ giúp cụ bà.' },
              { type: 'correct', wrong: '近所の 人に 駅まで 案内して くれました。', answer: '近所の 人が 駅まで 案内して くれました。', kana: 'きんじょの ひとが えきまで あんないして くれました。', vi: 'Người hàng xóm đã dẫn tôi ra ga.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── BÀI 25 ─────────────────────────
    {
      id: 'b25', title: 'Nếu, dù…', titleEn: '〜たら・〜ても', icon: '🔀',
      goal: 'Nói điều kiện với たら; nói "dù… vẫn…" với ても.',
      lessons: [
        {
          id: 'b25l1', title: 'Nếu…, sau khi…', titleEn: '〜たら', icon: '🎟️',
          goal: 'Dùng たら cho giả định và cho việc chắc chắn sẽ xảy ra.',
          vocab: [
            { ja: '宝くじ', kana: 'たからくじ', romaji: 'takarakuji', vi: 'xổ số', emoji: '🎟️' },
            { ja: '当たります', kana: 'あたります', romaji: 'atarimasu', vi: 'trúng (thưởng)', emoji: '🎯' },
            { ja: '着きます', kana: 'つきます', romaji: 'tsukimasu', vi: 'đến nơi', emoji: '📍' },
            { ja: '連絡します', kana: 'れんらくします', romaji: 'renraku shimasu', vi: 'liên lạc', emoji: '📲' },
            { ja: '卒業します', kana: 'そつぎょうします', romaji: 'sotsugyō shimasu', vi: 'tốt nghiệp', emoji: '🎓' },
            { ja: '就職します', kana: 'しゅうしょくします', romaji: 'shūshoku shimasu', vi: 'đi làm, xin được việc', emoji: '💼' },
            { ja: '留学します', kana: 'りゅうがくします', romaji: 'ryūgaku shimasu', vi: 'du học', emoji: '✈️' },
            { ja: 'もし', romaji: 'moshi', vi: 'nếu, giả sử', emoji: '🤔' },
            { ja: '億', kana: 'おく', romaji: 'oku', vi: 'trăm triệu', emoji: '💰' },
            { ja: '世界', kana: 'せかい', romaji: 'sekai', vi: 'thế giới', emoji: '🌍' },
            { ja: '田舎', kana: 'いなか', romaji: 'inaka', vi: 'quê, nông thôn', emoji: '🌾' },
            { ja: '生活', kana: 'せいかつ', romaji: 'seikatsu', vi: 'cuộc sống, sinh hoạt', emoji: '🏡' },
          ],
          grammar: {
            title: '〜たら',
            points: [
              '<b>(thể た) + ら</b>: nếu … thì – 降った<b>ら</b>, 安かった<b>ら</b>, 暇だった<b>ら</b>.',
              'Giả định: <b>もし 〜たら</b> (nếu như …).',
              'Việc chắc chắn sẽ xảy ra: 〜たら = sau khi / khi … xong – 駅に 着い<b>たら</b>、連絡して ください.',
              'Khác với と (Bài 23): vế sau たら có thể là mong muốn, lời nhờ, ý định.',
            ],
            examples: [
              { ja: 'もし 一億円 あったら、何を しますか。', kana: 'もし いちおくえん あったら、なにを しますか。', romaji: 'moshi ichioku en attara, nani o shimasu ka.', vi: 'Nếu có 100 triệu yên, bạn sẽ làm gì?' },
              { ja: '留学したら、田舎の 生活も 見たいです。', kana: 'りゅうがくしたら、いなかの せいかつも みたいです。', romaji: 'ryūgaku shitara, inaka no seikatsu mo mitai desu.', vi: 'Khi đi du học, tôi cũng muốn xem cuộc sống ở nông thôn.' },
            ],
          },
          sentences: [
            { ja: 'もし 宝くじが 当たったら、世界旅行を したいです。', kana: 'もし たからくじが あたったら、せかいりょこうを したいです。', romaji: 'moshi takarakuji ga atattara, sekai ryokō o shitai desu.', vi: 'Nếu trúng xổ số, tôi muốn đi du lịch vòng quanh thế giới.' },
            { ja: '駅に 着いたら、連絡して ください。', kana: 'えきに ついたら、れんらくして ください。', romaji: 'eki ni tsuitara, renraku shite kudasai.', vi: 'Đến ga thì liên lạc cho tôi nhé.' },
            { ja: '大学を 卒業したら、日本で 就職したいです。', kana: 'だいがくを そつぎょうしたら、にほんで しゅうしょくしたいです。', romaji: 'daigaku o sotsugyō shitara, Nihon de shūshoku shitai desu.', vi: 'Tốt nghiệp đại học xong, tôi muốn đi làm ở Nhật.' },
            { ja: '雨が 降ったら、行きません。', kana: 'あめが ふったら、いきません。', romaji: 'ame ga futtara, ikimasen.', vi: 'Nếu trời mưa thì tôi không đi.' },
            { ja: '安かったら、買います。', kana: 'やすかったら、かいます。', romaji: 'yasukattara, kaimasu.', vi: 'Nếu rẻ thì tôi mua.' },
            { ja: '暇だったら、田舎へ 帰りたいです。', kana: 'ひまだったら、いなかへ かえりたいです。', romaji: 'hima dattara, inaka e kaeritai desu.', vi: 'Nếu rảnh, tôi muốn về quê.' },
          ],
          reading: {
            title: 'Nếu trúng xổ số',
            text: '田中：もし 宝くじが 当たったら、何を しますか。\nラン：家族と 世界旅行を したいです。\n田中：いいですね。私は 田舎に 大きい 家を 買いたいです。\nラン：じゃ、宝くじが 当たったら、私を 招待して ください。',
            kana: 'たなか：もし たからくじが あたったら、なにを しますか。\nラン：かぞくと せかいりょこうを したいです。\nたなか：いいですね。わたしは いなかに おおきい いえを かいたいです。\nラン：じゃ、たからくじが あたったら、わたしを しょうたいして ください。',
            vi: 'Tanaka: Nếu trúng xổ số, em sẽ làm gì?\nLan: Em muốn cùng gia đình đi du lịch vòng quanh thế giới.\nTanaka: Hay nhỉ. Anh thì muốn mua một ngôi nhà lớn ở quê.\nLan: Vậy nếu anh trúng xổ số thì mời em đến chơi nhé.',
            questions: [
              { q: 'Nếu trúng xổ số, Lan muốn làm gì?', options: ['Du lịch thế giới cùng gia đình', 'Mua nhà', 'Mua ô tô', 'Đi du học'], answer: 0 },
              { q: 'Tanaka muốn mua gì?', options: ['Ngôi nhà lớn ở quê', 'Ô tô', 'Đồng hồ', 'Máy ảnh'], answer: 0 },
              { q: 'Lan nhờ Tanaka điều gì?', options: ['Mời Lan đến chơi', 'Cho Lan mượn tiền', 'Cùng đi du lịch', 'Mua vé số giúp'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '駅に 着い___、連絡して ください。', options: ['たら', 'ても', 'と'], answer: 0, vi: 'Đến ga thì liên lạc cho tôi nhé.' },
              { q: '暇___ら、田舎へ 帰りたいです。', options: ['だった', 'かった', 'な'], answer: 0, vi: 'Nếu rảnh, tôi muốn về quê.' },
              { pick: true, options: ['安かったら、買います。', '安いだったら、買います。', '安くたら、買います。'], answer: 0, vi: 'Nếu rẻ thì tôi mua.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia sang thể たら', before: '雨が ', after: '、行きません。', answer: '降ったら', reading: 'ふったら', hint: '(降ります)', vi: 'Nếu trời mưa thì tôi không đi.' },
              { type: 'correct', wrong: '大学を 卒業すったら、日本で 就職したいです。', answer: '大学を 卒業したら、日本で 就職したいです。', kana: 'だいがくを そつぎょうしたら、にほんで しゅうしょくしたいです。', vi: 'Tốt nghiệp đại học xong, tôi muốn đi làm ở Nhật.' },
            ],
          },
        },
        {
          id: 'b25l2', title: 'Dù… vẫn…', titleEn: '〜ても', icon: '💪',
          goal: 'Dùng ても để nói kết quả trái với mong đợi.',
          vocab: [
            { ja: '考えます', kana: 'かんがえます', romaji: 'kangaemasu', vi: 'suy nghĩ', emoji: '🤔' },
            { ja: '諦めます', kana: 'あきらめます', romaji: 'akiramemasu', vi: 'bỏ cuộc, từ bỏ', emoji: '🏳️' },
            { ja: '頑張ります', kana: 'がんばります', romaji: 'ganbarimasu', vi: 'cố gắng', emoji: '💪' },
            { ja: '失敗します', kana: 'しっぱいします', romaji: 'shippai shimasu', vi: 'thất bại', emoji: '❌' },
            { ja: '答え', kana: 'こたえ', romaji: 'kotae', vi: 'câu trả lời, đáp án', emoji: '✅' },
            { ja: '問題', kana: 'もんだい', romaji: 'mondai', vi: 'vấn đề, câu hỏi', emoji: '❓' },
            { ja: '夢', kana: 'ゆめ', romaji: 'yume', vi: 'giấc mơ, ước mơ', emoji: '🌠' },
            { ja: '意味', kana: 'いみ', romaji: 'imi', vi: 'ý nghĩa', emoji: '💡' },
            { ja: '調べます', kana: 'しらべます', romaji: 'shirabemasu', vi: 'tra cứu, tìm hiểu', emoji: '🔎' },
            { ja: '何度も', kana: 'なんども', romaji: 'nando mo', vi: 'nhiều lần', emoji: '🔁' },
            { ja: '最後まで', kana: 'さいごまで', romaji: 'saigo made', vi: 'đến cùng', emoji: '🏁' },
            { ja: '自分', kana: 'じぶん', romaji: 'jibun', vi: 'bản thân, tự mình', emoji: '🙋' },
          ],
          grammar: {
            title: '〜ても',
            points: [
              '<b>V て + も</b>, <b>Adj い → くても</b>, <b>Adj な / N + でも</b>: dù … vẫn … (kết quả trái với mong đợi).',
              '<b>いくら / 何度 〜ても</b>: dù bao nhiêu / dù bao nhiêu lần … đi nữa.',
              'So sánh: <b>〜たら</b> (nếu … thì) – <b>〜ても</b> (dù … vẫn).',
            ],
            examples: [
              { ja: '問題が あっても、自分で 考えます。', kana: 'もんだいが あっても、じぶんで かんがえます。', romaji: 'mondai ga atte mo, jibun de kangaemasu.', vi: 'Dù có vấn đề, tôi vẫn tự mình suy nghĩ.' },
              { ja: '何度も 練習しました。', kana: 'なんども れんしゅうしました。', romaji: 'nando mo renshū shimashita.', vi: 'Tôi đã luyện tập nhiều lần.' },
            ],
          },
          sentences: [
            { ja: 'いくら 考えても、答えが わかりません。', kana: 'いくら かんがえても、こたえが わかりません。', romaji: 'ikura kangaete mo, kotae ga wakarimasen.', vi: 'Dù nghĩ bao nhiêu, tôi cũng không ra câu trả lời.' },
            { ja: '何度 失敗しても、諦めません。', kana: 'なんど しっぱいしても、あきらめません。', romaji: 'nando shippai shite mo, akiramemasen.', vi: 'Dù thất bại bao nhiêu lần, tôi cũng không bỏ cuộc.' },
            { ja: '雨が 降っても、試合は あります。', kana: 'あめが ふっても、しあいは あります。', romaji: 'ame ga futte mo, shiai wa arimasu.', vi: 'Dù trời mưa, trận đấu vẫn diễn ra.' },
            { ja: '辞書で 調べても、意味が わかりません。', kana: 'じしょで しらべても、いみが わかりません。', romaji: 'jisho de shirabete mo, imi ga wakarimasen.', vi: 'Dù tra từ điển, tôi vẫn không hiểu nghĩa.' },
            { ja: '高くても、この カメラが ほしいです。', kana: 'たかくても、この カメラが ほしいです。', romaji: 'takakute mo, kono kamera ga hoshii desu.', vi: 'Dù đắt, tôi vẫn muốn chiếc máy ảnh này.' },
            { ja: '大変でも、最後まで 頑張ります。', kana: 'たいへんでも、さいごまで がんばります。', romaji: 'taihen demo, saigo made ganbarimasu.', vi: 'Dù vất vả, tôi sẽ cố gắng đến cùng.' },
          ],
          reading: {
            title: 'Kỳ thi năng lực tiếng Nhật',
            text: 'ランさんの 夢は 日本の 会社で 働く ことです。\nそれで 日本語能力試験を 受けます。\n漢字は 難しくて、何度 練習しても 忘れます。\nでも ランさんは 諦めません。最後まで 頑張ります。',
            kana: 'ランさんの ゆめは にほんの かいしゃで はたらく ことです。\nそれで にほんごのうりょくしけんを うけます。\nかんじは むずかしくて、なんど れんしゅうしても わすれます。\nでも ランさんは あきらめません。さいごまで がんばります。',
            vi: 'Ước mơ của Lan là làm việc ở một công ty Nhật.\nVì vậy cô ấy sẽ thi năng lực tiếng Nhật.\nChữ Hán khó, luyện bao nhiêu lần cô ấy vẫn quên.\nNhưng Lan không bỏ cuộc. Cô ấy sẽ cố gắng đến cùng.',
            questions: [
              { q: 'Ước mơ của Lan là gì?', options: ['Làm việc ở công ty Nhật', 'Đi du lịch thế giới', 'Làm giáo viên', 'Mở nhà hàng'], answer: 0 },
              { q: 'Phần nào khó với Lan?', options: ['Chữ Hán', 'Nghe', 'Ngữ pháp', 'Nói'], answer: 0 },
              { q: 'Lan sẽ làm gì?', options: ['Cố gắng đến cùng', 'Bỏ cuộc', 'Đổi kỳ thi', 'Về nước'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '雨が 降っ___、試合は あります。', options: ['ても', 'たら', 'て'], answer: 0, vi: 'Dù trời mưa, trận đấu vẫn diễn ra.' },
              { q: '高く___、この カメラが ほしいです。', options: ['ても', 'たら', 'でも'], answer: 0, vi: 'Dù đắt, tôi vẫn muốn chiếc máy ảnh này.' },
              { pick: true, options: ['大変でも、最後まで 頑張ります。', '大変くても、最後まで 頑張ります。', '大変だても、最後まで 頑張ります。'], answer: 0, vi: 'Dù vất vả, tôi sẽ cố gắng đến cùng.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia sang thể ても', before: '辞書で ', after: '、意味が わかりません。', answer: '調べても', reading: 'しらべても', hint: '(調べます)', vi: 'Dù tra từ điển, tôi vẫn không hiểu nghĩa.' },
              { type: 'correct', wrong: 'いくら 考えたら、答えが わかりません。', answer: 'いくら 考えても、答えが わかりません。', kana: 'いくら かんがえても、こたえが わかりません。', vi: 'Dù nghĩ bao nhiêu, tôi cũng không ra câu trả lời.' },
            ],
          },
        },
      ],
    },
    {
      id: 'b26', title: 'Giải thích', titleEn: '〜んです', icon: '💬',
      goal: 'Hỏi và giải thích lý do với んです; nhờ vả lịch sự với て いただけませんか.',
      lessons: [
        {
          id: 'b26l1', title: 'Giải thích với んです', titleEn: '〜んです', icon: '🤒',
          goal: 'Dùng んです để hỏi han và giải thích tình huống.',
          vocab: [
            { ja: '遅刻します', kana: 'ちこくします', romaji: 'chikoku shimasu', vi: 'đến muộn', emoji: '⏰' },
            { ja: '寝坊します', kana: 'ねぼうします', romaji: 'nebō shimasu', vi: 'ngủ dậy muộn', emoji: '😴' },
            { ja: '頭', kana: 'あたま', romaji: 'atama', vi: 'đầu', emoji: '🙆' },
            { ja: '痛い', kana: 'いたい', romaji: 'itai', vi: 'đau', emoji: '🤕' },
            { ja: '熱', kana: 'ねつ', romaji: 'netsu', vi: 'sốt', emoji: '🌡️' },
            { ja: '喉', kana: 'のど', romaji: 'nodo', vi: 'họng', emoji: '🗣️' },
            { ja: '具合', kana: 'ぐあい', romaji: 'guai', vi: 'tình trạng (sức khoẻ)', emoji: '🩺' },
            { ja: '顔色', kana: 'かおいろ', romaji: 'kaoiro', vi: 'sắc mặt', emoji: '😟' },
            { ja: '事故', kana: 'じこ', romaji: 'jiko', vi: 'tai nạn, sự cố', emoji: '🚧' },
            { ja: '実は', kana: 'じつは', romaji: 'jitsu wa', vi: 'thật ra là', emoji: '🤫' },
            { ja: '急に', kana: 'きゅうに', romaji: 'kyū ni', vi: 'đột nhiên', emoji: '⚡' },
            { ja: '早退します', kana: 'そうたいします', romaji: 'sōtai shimasu', vi: 'về sớm (nghỉ giữa chừng)', emoji: '🚪' },
          ],
          grammar: {
            title: '〜んです',
            points: [
              '<b>Thể thông thường + んです</b>: nhấn mạnh giải thích, lý do – 頭が 痛い<b>んです</b>.',
              'Danh từ / Adj な: <b>だ → な</b> + んです – 学生<b>な</b>んです, 暇<b>な</b>んです.',
              'Hỏi han khi thấy điều lạ: <b>どう したんですか</b> (Có chuyện gì vậy?).',
              'Dùng nhiều trong hội thoại; không nên lạm dụng khi chỉ kể sự việc bình thường.',
            ],
            examples: [
              { ja: 'どうして 遅れたんですか。', kana: 'どうして おくれたんですか。', romaji: 'dōshite okureta n desu ka.', vi: 'Sao bạn đến muộn vậy?' },
              { ja: '事故が あったんです。それで 遅刻しました。', kana: 'じこが あったんです。それで ちこくしました。', romaji: 'jiko ga atta n desu. sore de chikoku shimashita.', vi: 'Có tai nạn ấy ạ. Vì vậy tôi đến muộn.' },
            ],
          },
          sentences: [
            { ja: 'どう したんですか。', kana: 'どう したんですか。', romaji: 'dō shita n desu ka.', vi: 'Có chuyện gì vậy?' },
            { ja: '頭が 痛いんです。', kana: 'あたまが いたいんです。', romaji: 'atama ga itai n desu.', vi: 'Tôi bị đau đầu.' },
            { ja: '今朝 寝坊したんです。', kana: 'けさ ねぼうしたんです。', romaji: 'kesa nebō shita n desu.', vi: 'Sáng nay tôi ngủ dậy muộn (nên mới vậy).' },
            { ja: '顔色が 悪いですね。具合が 悪いんですか。', kana: 'かおいろが わるいですね。ぐあいが わるいんですか。', romaji: 'kaoiro ga warui desu ne. guai ga warui n desu ka.', vi: 'Sắc mặt bạn kém quá. Bạn không khoẻ à?' },
            { ja: '喉が 痛いんです。早退しても いいですか。', kana: 'のどが いたいんです。そうたいしても いいですか。', romaji: 'nodo ga itai n desu. sōtai shite mo ii desu ka.', vi: 'Tôi bị đau họng. Tôi về sớm có được không?' },
            { ja: '実は 急に 熱が 出たんです。', kana: 'じつは きゅうに ねつが でたんです。', romaji: 'jitsu wa kyū ni netsu ga deta n desu.', vi: 'Thật ra là tôi đột nhiên bị sốt.' },
          ],
          reading: {
            title: 'Bạn không khoẻ à?',
            text: '先生：ランさん、どう したんですか。顔色が 悪いですね。\nラン：実は 朝から 頭が 痛いんです。\n先生：熱が あるんですか。\nラン：はい、少し あるんです。早退しても いいですか。\n先生：ええ、いいですよ。お大事に。',
            kana: 'せんせい：ランさん、どう したんですか。かおいろが わるいですね。\nラン：じつは あさから あたまが いたいんです。\nせんせい：ねつが あるんですか。\nラン：はい、すこし あるんです。そうたいしても いいですか。\nせんせい：ええ、いいですよ。おだいじに。',
            vi: 'Thầy giáo: Lan, có chuyện gì vậy? Sắc mặt em kém quá.\nLan: Thật ra là từ sáng em bị đau đầu ạ.\nThầy giáo: Em có sốt không?\nLan: Dạ, em hơi sốt. Em về sớm có được không ạ?\nThầy giáo: Ừ, được. Em giữ gìn sức khoẻ nhé.',
            questions: [
              { q: 'Lan bị làm sao?', options: ['Đau đầu và hơi sốt', 'Đau họng', 'Đau bụng', 'Ngủ dậy muộn'], answer: 0 },
              { q: 'Lan bị đau từ khi nào?', options: ['Từ sáng', 'Từ hôm qua', 'Từ tuần trước', 'Từ trưa'], answer: 0 },
              { q: 'Lan xin thầy điều gì?', options: ['Được về sớm', 'Được nghỉ thi', 'Được uống thuốc', 'Được gọi điện'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '頭が 痛い___。', options: ['んです', 'なんです', 'のんです'], answer: 0, vi: 'Tôi bị đau đầu.' },
              { q: '熱が ある___か。', options: ['んです', 'なんです', 'でした'], answer: 0, vi: 'Bạn có sốt không?' },
              { pick: true, options: ['実は 学生なんです。', '実は 学生んです。', '実は 学生だんです。'], answer: 0, vi: 'Thật ra tôi là sinh viên.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Giải thích với んです', before: '今朝 ', after: '。', answer: '寝坊したんです', reading: 'ねぼうしたんです', hint: '(寝坊しました → んです)', vi: 'Sáng nay tôi ngủ dậy muộn (nên mới vậy).' },
              { type: 'correct', wrong: '喉が 痛いなんです。', answer: '喉が 痛いんです。', kana: 'のどが いたいんです。', vi: 'Tôi bị đau họng.' },
            ],
          },
        },
        {
          id: 'b26l2', title: 'Nhờ vả lịch sự', titleEn: '〜て いただけませんか', icon: '🙏',
          goal: 'Nêu hoàn cảnh với んですが rồi nhờ vả bằng て いただけませんか.',
          vocab: [
            { ja: '書き方', kana: 'かきかた', romaji: 'kakikata', vi: 'cách viết', emoji: '✍️' },
            { ja: '読み方', kana: 'よみかた', romaji: 'yomikata', vi: 'cách đọc', emoji: '📖' },
            { ja: '申込書', kana: 'もうしこみしょ', romaji: 'mōshikomisho', vi: 'đơn đăng ký', emoji: '📝' },
            { ja: '記入します', kana: 'きにゅうします', romaji: 'kinyū shimasu', vi: 'điền (vào giấy tờ)', emoji: '🖊️' },
            { ja: '紹介します', kana: 'しょうかいします', romaji: 'shōkai shimasu', vi: 'giới thiệu', emoji: '🤝' },
            { ja: '通訳します', kana: 'つうやくします', romaji: 'tsūyaku shimasu', vi: 'phiên dịch', emoji: '🗣️' },
            { ja: '市役所', kana: 'しやくしょ', romaji: 'shiyakusho', vi: 'toà thị chính', emoji: '🏛️' },
            { ja: '窓口', kana: 'まどぐち', romaji: 'madoguchi', vi: 'quầy giao dịch', emoji: '🪟' },
            { ja: '番号', kana: 'ばんごう', romaji: 'bangō', vi: 'số (thứ tự)', emoji: '🔢' },
            { ja: '書類', kana: 'しょるい', romaji: 'shorui', vi: 'giấy tờ, hồ sơ', emoji: '📄' },
            { ja: '印鑑', kana: 'いんかん', romaji: 'inkan', vi: 'con dấu cá nhân', emoji: '🔖' },
            { ja: '名前', kana: 'なまえ', romaji: 'namae', vi: 'tên', emoji: '📛' },
          ],
          grammar: {
            title: '〜んですが、〜て いただけませんか',
            points: [
              '<b>V て いただけませんか</b>: nhờ vả rất lịch sự (lịch sự hơn て ください).',
              '<b>〜んですが、…</b>: nêu hoàn cảnh trước rồi mới nhờ – 道が わからない<b>んですが</b>、….',
              '<b>V ます-gốc + 方</b>: cách làm – 書き<b>方</b>, 読み<b>方</b>.',
            ],
            examples: [
              { ja: 'いい 先生を 紹介して いただけませんか。', kana: 'いい せんせいを しょうかいして いただけませんか。', romaji: 'ii sensei o shōkai shite itadakemasen ka.', vi: 'Anh có thể giới thiệu cho tôi một giáo viên giỏi được không?' },
              { ja: 'この 番号に 電話して ください。', kana: 'この ばんごうに でんわして ください。', romaji: 'kono bangō ni denwa shite kudasai.', vi: 'Hãy gọi vào số này.' },
            ],
          },
          sentences: [
            { ja: '申込書の 書き方が わからないんですが、教えて いただけませんか。', kana: 'もうしこみしょの かきかたが わからないんですが、おしえて いただけませんか。', romaji: 'mōshikomisho no kakikata ga wakaranai n desu ga, oshiete itadakemasen ka.', vi: 'Tôi không biết cách điền đơn, anh chỉ giúp tôi được không?' },
            { ja: 'この 漢字の 読み方を 教えて いただけませんか。', kana: 'この かんじの よみかたを おしえて いただけませんか。', romaji: 'kono kanji no yomikata o oshiete itadakemasen ka.', vi: 'Anh chỉ cho tôi cách đọc chữ Hán này được không?' },
            { ja: '市役所へ 行きたいんですが、道を 教えて いただけませんか。', kana: 'しやくしょへ いきたいんですが、みちを おしえて いただけませんか。', romaji: 'shiyakusho e ikitai n desu ga, michi o oshiete itadakemasen ka.', vi: 'Tôi muốn đến toà thị chính, anh chỉ đường giúp tôi được không?' },
            { ja: '会議で 通訳して いただけませんか。', kana: 'かいぎで つうやくして いただけませんか。', romaji: 'kaigi de tsūyaku shite itadakemasen ka.', vi: 'Anh phiên dịch giúp tôi trong cuộc họp được không?' },
            { ja: 'ここに 名前と 住所を 記入して ください。', kana: 'ここに なまえと じゅうしょを きにゅうして ください。', romaji: 'koko ni namae to jūsho o kinyū shite kudasai.', vi: 'Hãy điền tên và địa chỉ vào đây.' },
            { ja: '書類は 三番の 窓口へ 出して ください。', kana: 'しょるいは さんばんの まどぐちへ だして ください。', romaji: 'shorui wa sanban no madoguchi e dashite kudasai.', vi: 'Hãy nộp giấy tờ ở quầy số 3.' },
          ],
          reading: {
            title: 'Ở toà thị chính',
            text: 'ラン：すみません。住所の 変更を したいんですが…。\n係の人：では、この 書類に 記入して ください。\nラン：書き方が よく わからないんですが、教えて いただけませんか。\n係の人：いいですよ。ここに 名前と 新しい 住所を 書いて ください。それから 印鑑を お願いします。\nラン：わかりました。どこへ 出しますか。\n係の人：五番の 窓口へ 出して ください。',
            kana: 'ラン：すみません。じゅうしょの へんこうを したいんですが…。\nかかりのひと：では、この しょるいに きにゅうして ください。\nラン：かきかたが よく わからないんですが、おしえて いただけませんか。\nかかりのひと：いいですよ。ここに なまえと あたらしい じゅうしょを かいて ください。それから いんかんを おねがいします。\nラン：わかりました。どこへ だしますか。\nかかりのひと：ごばんの まどぐちへ だして ください。',
            vi: 'Lan: Xin lỗi. Tôi muốn đổi địa chỉ ạ…\nNhân viên: Vậy chị điền vào tờ giấy này nhé.\nLan: Tôi không rõ cách điền lắm, anh chỉ giúp tôi được không?\nNhân viên: Được chứ. Chị viết tên và địa chỉ mới vào đây. Sau đó cho tôi xin con dấu.\nLan: Tôi hiểu rồi. Tôi nộp ở đâu ạ?\nNhân viên: Chị nộp ở quầy số 5 nhé.',
            questions: [
              { q: 'Lan muốn làm thủ tục gì?', options: ['Đổi địa chỉ', 'Làm hộ chiếu', 'Đăng ký kết hôn', 'Mở tài khoản'], answer: 0 },
              { q: 'Ngoài tên và địa chỉ, nhân viên cần gì?', options: ['Con dấu', 'Ảnh', 'Hộ chiếu', 'Tiền'], answer: 0 },
              { q: 'Lan nộp giấy tờ ở đâu?', options: ['Quầy số 5', 'Quầy số 3', 'Tầng 2', 'Bàn lễ tân'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'この 漢字の 読み方を 教えて ___。', options: ['いただけませんか', 'いただきますか', 'あげませんか'], answer: 0, vi: 'Anh chỉ cho tôi cách đọc chữ Hán này được không?' },
              { q: '道が わからない___が、教えて いただけませんか。', options: ['んです', 'ます', 'でした'], answer: 0, vi: 'Tôi không biết đường, anh chỉ giúp tôi được không?' },
              { pick: true, options: ['この 書類に 記入して いただけませんか。', 'この 書類に 記入する いただけませんか。', 'この 書類に 記入して いただきませんか。'], answer: 0, vi: 'Anh điền vào giấy tờ này giúp tôi được không?' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia sang thể て', before: '会議で ', after: ' いただけませんか。', answer: '通訳して', reading: 'つうやくして', hint: '(通訳します)', vi: 'Anh phiên dịch giúp tôi trong cuộc họp được không?' },
              { type: 'correct', wrong: '市役所へ 行きたいんですが、道を 教えて いただきませんか。', answer: '市役所へ 行きたいんですが、道を 教えて いただけませんか。', kana: 'しやくしょへ いきたいんですが、みちを おしえて いただけませんか。', vi: 'Tôi muốn đến toà thị chính, anh chỉ đường giúp tôi được không?' },
            ],
          },
        },
      ],
    },
    {
      id: 'b27', title: 'Có thể', titleEn: '可能形', icon: '🏊',
      goal: 'Nói khả năng với thể khả năng; dùng 見えます / 聞こえます và しか.',
      lessons: [
        {
          id: 'b27l1', title: 'Thể khả năng', titleEn: '可能形', icon: '🗣️',
          goal: 'Chia động từ sang thể khả năng và nói mình làm được gì.',
          vocab: [
            { ja: '話せます', kana: 'はなせます', romaji: 'hanasemasu', vi: 'nói được', emoji: '🗣️' },
            { ja: '読めます', kana: 'よめます', romaji: 'yomemasu', vi: 'đọc được', emoji: '📖' },
            { ja: '書けます', kana: 'かけます', romaji: 'kakemasu', vi: 'viết được', emoji: '✍️' },
            { ja: '来られます', kana: 'こられます', romaji: 'koraremasu', vi: 'đến được', emoji: '🚶' },
            { ja: '食べられます', kana: 'たべられます', romaji: 'taberaremasu', vi: 'ăn được', emoji: '🍽️' },
            { ja: '刺身', kana: 'さしみ', romaji: 'sashimi', vi: 'gỏi cá sống', emoji: '🍣' },
            { ja: '辛い', kana: 'からい', romaji: 'karai', vi: 'cay', emoji: '🌶️' },
            { ja: '生', kana: 'なま', romaji: 'nama', vi: 'sống (chưa nấu chín)', emoji: '🥩' },
            { ja: '自由に', kana: 'じゆうに', romaji: 'jiyū ni', vi: 'tự do, thoải mái', emoji: '🕊️' },
            { ja: '平日', kana: 'へいじつ', romaji: 'heijitsu', vi: 'ngày thường', emoji: '📅' },
            { ja: '週末', kana: 'しゅうまつ', romaji: 'shūmatsu', vi: 'cuối tuần', emoji: '🎉' },
            { ja: '店長', kana: 'てんちょう', romaji: 'tenchō', vi: 'cửa hàng trưởng', emoji: '🧑‍💼' },
          ],
          grammar: {
            title: 'Thể khả năng (可能形)',
            points: [
              'Nhóm I: đuôi <b>う → え + る</b> – 話す → 話<b>せる</b> (話せます), 書く → 書<b>ける</b>.',
              'Nhóm II: <b>る → られる</b> – 食べる → 食べ<b>られる</b>.',
              'Nhóm III: 来る → <b>来られる</b>, する → <b>できる</b>.',
              'Tân ngữ thường đổi <b>を → が</b>: 日本語<b>が</b> 話せます.',
            ],
            examples: [
              { ja: '漢字で 名前が 書けますか。', kana: 'かんじで なまえが かけますか。', romaji: 'kanji de namae ga kakemasu ka.', vi: 'Bạn viết được tên bằng chữ Hán không?' },
              { ja: '週末は 時間が ありますから、自由に 出かけられます。', kana: 'しゅうまつは じかんが ありますから、じゆうに でかけられます。', romaji: 'shūmatsu wa jikan ga arimasu kara, jiyū ni dekakeraremasu.', vi: 'Cuối tuần có thời gian nên tôi có thể thoải mái đi chơi.' },
            ],
          },
          sentences: [
            { ja: '私は 日本語が 少し 話せます。', kana: 'わたしは にほんごが すこし はなせます。', romaji: 'watashi wa Nihongo ga sukoshi hanasemasu.', vi: 'Tôi nói được một chút tiếng Nhật.' },
            { ja: 'ランさんは 漢字が たくさん 読めます。', kana: 'ランさんは かんじが たくさん よめます。', romaji: 'Ran-san wa kanji ga takusan yomemasu.', vi: 'Lan đọc được nhiều chữ Hán.' },
            { ja: '辛い 料理が 食べられますか。', kana: 'からい りょうりが たべられますか。', romaji: 'karai ryōri ga taberaremasu ka.', vi: 'Bạn ăn được đồ cay không?' },
            { ja: '刺身は 生ですから、食べられません。', kana: 'さしみは なまですから、たべられません。', romaji: 'sashimi wa nama desu kara, taberaremasen.', vi: 'Gỏi cá là đồ sống nên tôi không ăn được.' },
            { ja: '平日は 忙しいですから、来られません。', kana: 'へいじつは いそがしいですから、こられません。', romaji: 'heijitsu wa isogashii desu kara, koraremasen.', vi: 'Ngày thường tôi bận nên không đến được.' },
            { ja: 'この 店では カードで 払えます。', kana: 'この みせでは カードで はらえます。', romaji: 'kono mise de wa kādo de haraemasu.', vi: 'Ở cửa hàng này có thể trả bằng thẻ.' },
          ],
          reading: {
            title: 'Phỏng vấn làm thêm',
            text: '店長：ランさん、日本語が 話せますか。\nラン：はい、話せます。漢字も 少し 読めます。\n店長：週末も 来られますか。\nラン：土曜日は 来られますが、日曜日は 来られません。\n店長：わかりました。じゃ、来週から お願いします。',
            kana: 'てんちょう：ランさん、にほんごが はなせますか。\nラン：はい、はなせます。かんじも すこし よめます。\nてんちょう：しゅうまつも こられますか。\nラン：どようびは こられますが、にちようびは こられません。\nてんちょう：わかりました。じゃ、らいしゅうから おねがいします。',
            vi: 'Cửa hàng trưởng: Lan nói được tiếng Nhật không?\nLan: Dạ, được ạ. Em cũng đọc được một ít chữ Hán.\nCửa hàng trưởng: Cuối tuần em đến được không?\nLan: Thứ bảy em đến được, nhưng chủ nhật thì không ạ.\nCửa hàng trưởng: Được rồi. Vậy từ tuần sau em bắt đầu nhé.',
            questions: [
              { q: 'Lan có thể làm gì?', options: ['Nói tiếng Nhật và đọc một ít chữ Hán', 'Chỉ đọc được chữ Hán', 'Không nói được tiếng Nhật', 'Chỉ viết được'], answer: 0 },
              { q: 'Ngày nào Lan không đến được?', options: ['Chủ nhật', 'Thứ bảy', 'Thứ hai', 'Thứ sáu'], answer: 0 },
              { q: 'Khi nào Lan bắt đầu làm?', options: ['Từ tuần sau', 'Từ hôm nay', 'Từ ngày mai', 'Từ tháng sau'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '私は 日本語___ 少し 話せます。', options: ['が', 'に', 'で'], answer: 0, vi: 'Tôi nói được một chút tiếng Nhật.' },
              { q: '辛い 料理が 食べ___か。', options: ['られます', 'らます', 'れらます'], answer: 0, vi: 'Bạn ăn được đồ cay không?' },
              { pick: true, options: ['週末は 来られますか。', '週末は 来るられますか。', '週末は 来せますか。'], answer: 0, vi: 'Cuối tuần bạn đến được không?' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia sang thể khả năng', before: '漢字で 名前が ', after: 'か。', answer: '書けます', reading: 'かけます', hint: '(書きます)', vi: 'Bạn viết được tên bằng chữ Hán không?' },
              { type: 'correct', wrong: '刺身は 生ですから、食べれられません。', answer: '刺身は 生ですから、食べられません。', kana: 'さしみは なまですから、たべられません。', vi: 'Gỏi cá là đồ sống nên tôi không ăn được.' },
            ],
          },
        },
        {
          id: 'b27l2', title: 'Nhìn thấy, nghe thấy, chỉ…', titleEn: '見えます・聞こえます・しか', icon: '🔭',
          goal: 'Nói điều tự nhiên nhìn thấy, nghe thấy; dùng しか + phủ định.',
          vocab: [
            { ja: '見えます', kana: 'みえます', romaji: 'miemasu', vi: 'nhìn thấy', emoji: '👀' },
            { ja: '聞こえます', kana: 'きこえます', romaji: 'kikoemasu', vi: 'nghe thấy', emoji: '👂' },
            { ja: '声', kana: 'こえ', romaji: 'koe', vi: 'giọng, tiếng (người, vật)', emoji: '🗨️' },
            { ja: '景色', kana: 'けしき', romaji: 'keshiki', vi: 'phong cảnh', emoji: '🏞️' },
            { ja: '星', kana: 'ほし', romaji: 'hoshi', vi: 'ngôi sao', emoji: '⭐' },
            { ja: '鳥', kana: 'とり', romaji: 'tori', vi: 'chim', emoji: '🐦' },
            { ja: '屋上', kana: 'おくじょう', romaji: 'okujō', vi: 'sân thượng', emoji: '🏢' },
            { ja: '波', kana: 'なみ', romaji: 'nami', vi: 'sóng', emoji: '🌊' },
            { ja: '遠く', kana: 'とおく', romaji: 'tōku', vi: 'chỗ xa, đằng xa', emoji: '🔭' },
            { ja: 'しか', romaji: 'shika', vi: 'chỉ (+ phủ định)', emoji: '☝️' },
            { ja: 'はっきり', romaji: 'hakkiri', vi: 'rõ ràng', emoji: '🔍' },
            { ja: '夜景', kana: 'やけい', romaji: 'yakei', vi: 'cảnh đêm', emoji: '🌃' },
          ],
          grammar: {
            title: '見えます・聞こえます・しか',
            points: [
              '<b>N が 見えます / 聞こえます</b>: tự nhiên nhìn thấy, nghe thấy (không cố ý).',
              'Khác với 見られます / 聞けます: có điều kiện để xem, nghe (映画館で 映画が 見られます).',
              '<b>N しか + phủ định</b>: chỉ … thôi (nhấn mạnh là ít) – 千円<b>しか</b> ありません.',
              'しか thay cho が / を; đứng sau に, で…: 日本<b>でしか</b> 買えません.',
            ],
            examples: [
              { ja: 'この 部屋から 夜景が 見えます。', kana: 'この へやから やけいが みえます。', romaji: 'kono heya kara yakei ga miemasu.', vi: 'Từ phòng này nhìn thấy cảnh đêm.' },
              { ja: '朝ご飯は パンしか 食べませんでした。', kana: 'あさごはんは パンしか たべませんでした。', romaji: 'asagohan wa pan shika tabemasen deshita.', vi: 'Bữa sáng tôi chỉ ăn bánh mì thôi.' },
            ],
          },
          sentences: [
            { ja: '屋上から 富士山が 見えます。', kana: 'おくじょうから ふじさんが みえます。', romaji: 'okujō kara Fujisan ga miemasu.', vi: 'Từ sân thượng nhìn thấy núi Phú Sĩ.' },
            { ja: '鳥の 声が 聞こえます。', kana: 'とりの こえが きこえます。', romaji: 'tori no koe ga kikoemasu.', vi: 'Nghe thấy tiếng chim.' },
            { ja: '夜は 星が はっきり 見えます。', kana: 'よるは ほしが はっきり みえます。', romaji: 'yoru wa hoshi ga hakkiri miemasu.', vi: 'Ban đêm nhìn thấy sao rất rõ.' },
            { ja: '遠くから 波の 音が 聞こえます。', kana: 'とおくから なみの おとが きこえます。', romaji: 'tōku kara nami no oto ga kikoemasu.', vi: 'Nghe thấy tiếng sóng từ đằng xa.' },
            { ja: '財布に 千円しか ありません。', kana: 'さいふに せんえんしか ありません。', romaji: 'saifu ni sen en shika arimasen.', vi: 'Trong ví tôi chỉ có 1000 yên.' },
            { ja: '日本語は 少ししか 話せません。', kana: 'にほんごは すこししか はなせません。', romaji: 'Nihongo wa sukoshi shika hanasemasen.', vi: 'Tôi chỉ nói được một chút tiếng Nhật.' },
          ],
          reading: {
            title: 'Phòng khách sạn',
            text: 'ホテルの 部屋は 十階です。\n窓から 海が 見えます。夜は 町の 夜景が とても きれいです。\nでも 部屋は 狭くて、ベッドしか ありません。\n朝 早く 波の 音が 聞こえて、起きました。',
            kana: 'ホテルの へやは じゅっかいです。\nまどから うみが みえます。よるは まちの やけいが とても きれいです。\nでも へやは せまくて、ベッドしか ありません。\nあさ はやく なみの おとが きこえて、おきました。',
            vi: 'Phòng khách sạn ở tầng 10.\nTừ cửa sổ nhìn thấy biển. Buổi tối cảnh đêm thành phố rất đẹp.\nNhưng phòng hẹp, chỉ có mỗi cái giường.\nSáng sớm nghe thấy tiếng sóng nên tôi thức dậy.',
            questions: [
              { q: 'Phòng ở tầng mấy?', options: ['Tầng 10', 'Tầng 2', 'Tầng 5', 'Tầng 1'], answer: 0 },
              { q: 'Từ cửa sổ nhìn thấy gì?', options: ['Biển', 'Núi Phú Sĩ', 'Công viên', 'Nhà ga'], answer: 0 },
              { q: 'Trong phòng có gì?', options: ['Chỉ có giường', 'Bàn và ghế', 'Tivi', 'Tủ lạnh'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '屋上から 富士山___ 見えます。', options: ['が', 'を', 'で'], answer: 0, vi: 'Từ sân thượng nhìn thấy núi Phú Sĩ.' },
              { q: '財布に 千円___ ありません。', options: ['しか', 'だけ', 'に'], answer: 0, vi: 'Trong ví tôi chỉ có 1000 yên.' },
              { pick: true, options: ['鳥の 声が 聞こえます。', '鳥の 声を 聞こえます。', '鳥の 声が 聞けこえます。'], answer: 0, vi: 'Nghe thấy tiếng chim.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Điền trợ từ', before: '日本語は 少し', after: ' 話せません。', answer: 'しか', reading: 'しか', hint: '(chỉ … thôi)', vi: 'Tôi chỉ nói được một chút tiếng Nhật.' },
              { type: 'correct', wrong: '朝ご飯は パンしか 食べました。', answer: '朝ご飯は パンしか 食べませんでした。', kana: 'あさごはんは パンしか たべませんでした。', vi: 'Bữa sáng tôi chỉ ăn bánh mì thôi.' },
            ],
          },
        },
      ],
    },
    {
      id: 'b28', title: 'Vừa… vừa…', titleEn: '〜ながら・〜し', icon: '🎧',
      goal: 'Nói hai việc cùng lúc với ながら, thói quen với て います, liệt kê lý do với し.',
      lessons: [
        {
          id: 'b28l1', title: 'Vừa… vừa…', titleEn: '〜ながら', icon: '🎧',
          goal: 'Dùng ながら và て います (thói quen).',
          vocab: [
            { ja: 'ながら', romaji: 'nagara', vi: 'vừa … vừa …', emoji: '🔀' },
            { ja: '運動します', kana: 'うんどうします', romaji: 'undō shimasu', vi: 'vận động, tập thể dục', emoji: '🏃' },
            { ja: 'ジョギング', romaji: 'jogingu', vi: 'chạy bộ', emoji: '👟' },
            { ja: '通います', kana: 'かよいます', romaji: 'kayoimasu', vi: 'đi (học, làm) đều đặn', emoji: '🔁' },
            { ja: 'ジム', romaji: 'jimu', vi: 'phòng tập gym', emoji: '🏋️' },
            { ja: 'スマホ', romaji: 'sumaho', vi: 'điện thoại thông minh', emoji: '📱' },
            { ja: '朝ご飯', kana: 'あさごはん', romaji: 'asagohan', vi: 'bữa sáng', emoji: '🍳' },
            { ja: '歩きます', kana: 'あるきます', romaji: 'arukimasu', vi: 'đi bộ', emoji: '🚶' },
            { ja: '夜', kana: 'よる', romaji: 'yoru', vi: 'buổi tối, ban đêm', emoji: '🌙' },
            { ja: '塾', kana: 'じゅく', romaji: 'juku', vi: 'lớp học thêm', emoji: '🏫' },
            { ja: '英会話', kana: 'えいかいわ', romaji: 'eikaiwa', vi: 'hội thoại tiếng Anh', emoji: '🇬🇧' },
            { ja: '単語', kana: 'たんご', romaji: 'tango', vi: 'từ vựng', emoji: '🔤' },
          ],
          grammar: {
            title: '〜ながら・V て います (thói quen)',
            points: [
              '<b>V ます-gốc + ながら</b>: vừa … vừa … (cùng một chủ ngữ) – 聞き<b>ながら</b>.',
              'Hành động chính đứng ở vế sau: 音楽を 聞きながら、<b>ジョギングします</b>.',
              '<b>V て います</b> còn diễn tả thói quen lặp lại: 毎朝 ジョギングして <b>います</b>.',
              'Đi học, đi làm đều đặn: (nơi) に <b>通って います</b>.',
            ],
            examples: [
              { ja: 'テレビを 見ながら、ご飯を 食べます。', kana: 'テレビを みながら、ごはんを たべます。', romaji: 'terebi o minagara, gohan o tabemasu.', vi: 'Tôi vừa xem tivi vừa ăn cơm.' },
              { ja: '電車の 中で 英語の 単語を 覚えて います。', kana: 'でんしゃの なかで えいごの たんごを おぼえて います。', romaji: 'densha no naka de eigo no tango o oboete imasu.', vi: 'Tôi (thường) học thuộc từ tiếng Anh trên tàu.' },
            ],
          },
          sentences: [
            { ja: '音楽を 聞きながら、ジョギングします。', kana: 'おんがくを ききながら、ジョギングします。', romaji: 'ongaku o kikinagara, jogingu shimasu.', vi: 'Tôi vừa nghe nhạc vừa chạy bộ.' },
            { ja: '歩きながら、スマホを 見ないで ください。', kana: 'あるきながら、スマホを みないで ください。', romaji: 'arukinagara, sumaho o minaide kudasai.', vi: 'Đừng vừa đi vừa xem điện thoại.' },
            { ja: '新聞を 読みながら、朝ご飯を 食べます。', kana: 'しんぶんを よみながら、あさごはんを たべます。', romaji: 'shinbun o yominagara, asagohan o tabemasu.', vi: 'Tôi vừa đọc báo vừa ăn sáng.' },
            { ja: '毎朝 ジムで 運動して います。', kana: 'まいあさ ジムで うんどうして います。', romaji: 'maiasa jimu de undō shite imasu.', vi: 'Sáng nào tôi cũng tập thể dục ở phòng gym.' },
            { ja: '夜は 塾に 通って います。', kana: 'よるは じゅくに かよって います。', romaji: 'yoru wa juku ni kayotte imasu.', vi: 'Buổi tối tôi đi học thêm.' },
            { ja: '働きながら、英会話の 学校に 通って います。', kana: 'はたらきながら、えいかいわの がっこうに かよって います。', romaji: 'hatarakinagara, eikaiwa no gakkō ni kayotte imasu.', vi: 'Tôi vừa đi làm vừa học ở trường hội thoại tiếng Anh.' },
          ],
          reading: {
            title: 'Một ngày của Yuki',
            text: 'ユキさんは 昼 会社で 働いて、夜は 英会話の 学校に 通って います。\n毎朝 六時に 起きて、音楽を 聞きながら、公園を ジョギングして います。\n電車の 中では 新聞を 読みながら、英語の 単語を 覚えて います。',
            kana: 'ユキさんは ひる かいしゃで はたらいて、よるは えいかいわの がっこうに かよって います。\nまいあさ ろくじに おきて、おんがくを ききながら、こうえんを ジョギングして います。\nでんしゃの なかでは しんぶんを よみながら、えいごの たんごを おぼえて います。',
            vi: 'Ban ngày Yuki làm ở công ty, buổi tối đi học ở trường hội thoại tiếng Anh.\nSáng nào cô ấy cũng dậy lúc 6 giờ, vừa nghe nhạc vừa chạy bộ trong công viên.\nTrên tàu, cô ấy vừa đọc báo vừa học thuộc từ tiếng Anh.',
            questions: [
              { q: 'Buổi tối Yuki làm gì?', options: ['Học hội thoại tiếng Anh', 'Đi tập gym', 'Làm thêm', 'Xem tivi'], answer: 0 },
              { q: 'Khi chạy bộ Yuki làm gì?', options: ['Nghe nhạc', 'Xem điện thoại', 'Đọc báo', 'Nói chuyện với bạn'], answer: 0 },
              { q: 'Trên tàu Yuki làm gì?', options: ['Đọc báo và học từ tiếng Anh', 'Ngủ', 'Nghe nhạc', 'Xem phim'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '音楽を 聞き___、ジョギングします。', options: ['ながら', 'て', 'たり'], answer: 0, vi: 'Tôi vừa nghe nhạc vừa chạy bộ.' },
              { q: '夜は 塾に 通って ___。', options: ['います', 'あります', 'なります'], answer: 0, vi: 'Buổi tối tôi đi học thêm.' },
              { pick: true, options: ['歩きながら、スマホを 見ないで ください。', '歩くながら、スマホを 見ないで ください。', '歩いてながら、スマホを 見ないで ください。'], answer: 0, vi: 'Đừng vừa đi vừa xem điện thoại.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Dùng ながら', before: '新聞を ', after: '、朝ご飯を 食べます。', answer: '読みながら', reading: 'よみながら', hint: '(読みます)', vi: 'Tôi vừa đọc báo vừa ăn sáng.' },
              { type: 'correct', wrong: '働くながら、英会話の 学校に 通って います。', answer: '働きながら、英会話の 学校に 通って います。', kana: 'はたらきながら、えいかいわの がっこうに かよって います。', vi: 'Tôi vừa đi làm vừa học ở trường hội thoại tiếng Anh.' },
            ],
          },
        },
        {
          id: 'b28l2', title: 'Nào là…, nào là…', titleEn: '〜し、〜し', icon: '🍜',
          goal: 'Liệt kê nhiều lý do, đặc điểm với し.',
          vocab: [
            { ja: '値段', kana: 'ねだん', romaji: 'nedan', vi: 'giá cả', emoji: '🏷️' },
            { ja: '品物', kana: 'しなもの', romaji: 'shinamono', vi: 'hàng hoá', emoji: '📦' },
            { ja: '味', kana: 'あじ', romaji: 'aji', vi: 'vị, hương vị', emoji: '😋' },
            { ja: '量', kana: 'りょう', romaji: 'ryō', vi: 'lượng, khẩu phần', emoji: '⚖️' },
            { ja: '雰囲気', kana: 'ふんいき', romaji: "fun'iki", vi: 'bầu không khí', emoji: '🕯️' },
            { ja: '優しい', kana: 'やさしい', romaji: 'yasashii', vi: 'hiền, tốt bụng', emoji: '😊' },
            { ja: '真面目', kana: 'まじめ', romaji: 'majime', vi: 'nghiêm túc, chăm chỉ', emoji: '🧐' },
            { ja: 'それに', romaji: 'sore ni', vi: 'hơn nữa', emoji: '➕' },
            { ja: '近い', kana: 'ちかい', romaji: 'chikai', vi: 'gần', emoji: '📍' },
            { ja: '遠い', kana: 'とおい', romaji: 'tōi', vi: 'xa', emoji: '🛣️' },
            { ja: '駅前', kana: 'えきまえ', romaji: 'ekimae', vi: 'trước nhà ga', emoji: '🚉' },
            { ja: '新鮮', kana: 'しんせん', romaji: 'shinsen', vi: 'tươi', emoji: '🥬' },
          ],
          grammar: {
            title: '〜し、〜し',
            points: [
              '<b>Thể thông thường + し</b>: liệt kê nhiều lý do, đặc điểm – 安い<b>し</b>、おいしい<b>し</b>.',
              'Danh từ / Adj な: <b>だ + し</b> – 真面目<b>だし</b>, 静か<b>だし</b>.',
              'Thường đi với <b>も</b>: 値段<b>も</b> 安いし、味<b>も</b> いいです.',
              'Thêm một ý nữa: <b>それに</b> (hơn nữa).',
            ],
            examples: [
              { ja: '雰囲気も いいし、味も いいし、この 店が 好きです。', kana: 'ふんいきも いいし、あじも いいし、この みせが すきです。', romaji: "fun'iki mo ii shi, aji mo ii shi, kono mise ga suki desu.", vi: 'Không khí cũng hay, vị cũng ngon, nên tôi thích quán này.' },
              { ja: '会社は 遠いし、それに 給料も 安いです。', kana: 'かいしゃは とおいし、それに きゅうりょうも やすいです。', romaji: 'kaisha wa tōi shi, sore ni kyūryō mo yasui desu.', vi: 'Công ty thì xa, hơn nữa lương cũng thấp.' },
            ],
          },
          sentences: [
            { ja: 'この 店は 安いし、おいしいし、よく 来ます。', kana: 'この みせは やすいし、おいしいし、よく きます。', romaji: 'kono mise wa yasui shi, oishii shi, yoku kimasu.', vi: 'Quán này vừa rẻ vừa ngon nên tôi hay đến.' },
            { ja: '駅前の スーパーは 近いし、品物も 新鮮です。', kana: 'えきまえの スーパーは ちかいし、しなものも しんせんです。', romaji: 'ekimae no sūpā wa chikai shi, shinamono mo shinsen desu.', vi: 'Siêu thị trước ga vừa gần, hàng hoá lại tươi.' },
            { ja: '田中さんは 優しいし、真面目だし、みんなに 人気が あります。', kana: 'たなかさんは やさしいし、まじめだし、みんなに にんきが あります。', romaji: 'Tanaka-san wa yasashii shi, majime da shi, minna ni ninki ga arimasu.', vi: 'Anh Tanaka vừa tốt bụng vừa chăm chỉ nên được mọi người yêu mến.' },
            { ja: 'あの レストランは 値段も 高いし、量も 少ないです。', kana: 'あの レストランは ねだんも たかいし、りょうも すくないです。', romaji: 'ano resutoran wa nedan mo takai shi, ryō mo sukunai desu.', vi: 'Nhà hàng kia giá thì đắt, khẩu phần lại ít.' },
            { ja: '雨も 降って いるし、今日は うちに います。', kana: 'あめも ふって いるし、きょうは うちに います。', romaji: 'ame mo futte iru shi, kyō wa uchi ni imasu.', vi: 'Trời cũng đang mưa nên hôm nay tôi ở nhà.' },
            { ja: 'ここは 静かだし、駅にも 近いです。', kana: 'ここは しずかだし、えきにも ちかいです。', romaji: 'koko wa shizuka da shi, eki ni mo chikai desu.', vi: 'Chỗ này vừa yên tĩnh lại gần ga.' },
          ],
          reading: {
            title: 'Quán ăn quen',
            text: 'ラン：この 近くに いい 店が ありますか。\n鈴木：駅前の 「みどり食堂」が いいですよ。\nラン：どうしてですか。\n鈴木：安いし、量も 多いし、それに 店の 人も 優しいです。\nラン：そうですか。味は どうですか。\n鈴木：おいしいですよ。私は 毎週 行って います。',
            kana: 'ラン：この ちかくに いい みせが ありますか。\nすずき：えきまえの 「みどりしょくどう」が いいですよ。\nラン：どうしてですか。\nすずき：やすいし、りょうも おおいし、それに みせの ひとも やさしいです。\nラン：そうですか。あじは どうですか。\nすずき：おいしいですよ。わたしは まいしゅう いって います。',
            vi: 'Lan: Gần đây có quán nào ngon không?\nSuzuki: Quán "Midori" trước nhà ga được đấy.\nLan: Sao vậy ạ?\nSuzuki: Rẻ, khẩu phần nhiều, hơn nữa người trong quán cũng tốt bụng.\nLan: Vậy à. Vị thế nào ạ?\nSuzuki: Ngon lắm. Tuần nào tôi cũng đến.',
            questions: [
              { q: 'Quán Suzuki giới thiệu ở đâu?', options: ['Trước nhà ga', 'Gần trường', 'Trong công ty', 'Cạnh công viên'], answer: 0 },
              { q: 'Quán đó thế nào?', options: ['Rẻ, nhiều, người trong quán tốt bụng', 'Đắt nhưng ngon', 'Yên tĩnh nhưng xa', 'Ít món'], answer: 0 },
              { q: 'Suzuki đến quán bao lâu một lần?', options: ['Mỗi tuần', 'Mỗi ngày', 'Mỗi tháng', 'Chưa từng đến'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'この 店は 安い___、おいしいし、よく 来ます。', options: ['し', 'けど', 'ながら'], answer: 0, vi: 'Quán này vừa rẻ vừa ngon nên tôi hay đến.' },
              { q: '田中さんは 真面目___し、優しいです。', options: ['だ', 'な', 'の'], answer: 0, vi: 'Anh Tanaka vừa chăm chỉ vừa tốt bụng.' },
              { pick: true, options: ['雰囲気も いいし、味も いいです。', '雰囲気も いいだし、味も いいです。', '雰囲気も よくし、味も いいです。'], answer: 0, vi: 'Không khí cũng hay, vị cũng ngon.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Dùng し', before: '会社は ', after: '、それに 給料も 安いです。', answer: '遠いし', reading: 'とおいし', hint: '(遠い)', vi: 'Công ty thì xa, hơn nữa lương cũng thấp.' },
              { type: 'correct', wrong: '駅前の スーパーは 近いだし、品物も 新鮮です。', answer: '駅前の スーパーは 近いし、品物も 新鮮です。', kana: 'えきまえの スーパーは ちかいし、しなものも しんせんです。', vi: 'Siêu thị trước ga vừa gần, hàng hoá lại tươi.' },
            ],
          },
        },
      ],
    },
    {
      id: 'b29', title: 'Trạng thái', titleEn: '〜て います・〜て しまいます', icon: '🪟',
      goal: 'Tả trạng thái kết quả với tự động từ + て います; nói việc đã xong hoặc lỡ xảy ra với て しまいます.',
      lessons: [
        {
          id: 'b29l1', title: 'Trạng thái kết quả', titleEn: '自動詞 + て います', icon: '🪟',
          goal: 'Dùng tự động từ + て います để tả tình trạng đồ vật.',
          vocab: [
            { ja: '開きます', kana: 'あきます', romaji: 'akimasu', vi: '(cửa) mở', emoji: '🚪' },
            { ja: '閉まります', kana: 'しまります', romaji: 'shimarimasu', vi: '(cửa) đóng', emoji: '🔒' },
            { ja: 'つきます', romaji: 'tsukimasu', vi: '(đèn) bật, sáng', emoji: '💡' },
            { ja: '消えます', kana: 'きえます', romaji: 'kiemasu', vi: '(đèn) tắt', emoji: '🌑' },
            { ja: '壊れます', kana: 'こわれます', romaji: 'kowaremasu', vi: 'hỏng', emoji: '🛠️' },
            { ja: '割れます', kana: 'われます', romaji: 'waremasu', vi: 'vỡ', emoji: '💔' },
            { ja: '折れます', kana: 'おれます', romaji: 'oremasu', vi: 'gãy', emoji: '🦴' },
            { ja: '破れます', kana: 'やぶれます', romaji: 'yaburemasu', vi: 'rách', emoji: '🧻' },
            { ja: '汚れます', kana: 'よごれます', romaji: 'yogoremasu', vi: 'bẩn', emoji: '🟤' },
            { ja: '外れます', kana: 'はずれます', romaji: 'hazuremasu', vi: 'tuột, bung ra', emoji: '🔘' },
            { ja: '止まります', kana: 'とまります', romaji: 'tomarimasu', vi: 'dừng, ngừng chạy', emoji: '⏸️' },
            { ja: '落ちます', kana: 'おちます', romaji: 'ochimasu', vi: 'rơi', emoji: '🍂' },
          ],
          grammar: {
            title: 'Tự động từ + て います',
            points: [
              '<b>N が + tự động từ て います</b>: tả trạng thái là kết quả của một sự thay đổi – 窓<b>が</b> 開いて います.',
              'Tự động từ / tha động từ đi cặp: 開きます – 開けます, 消えます – 消します, 止まります – 止めます.',
              'Chỉ định một vật: <b>この / その N は</b> 〜て います – この いす<b>は</b> 壊れて います.',
            ],
            examples: [
              { ja: '袋が 破れて います。', kana: 'ふくろが やぶれて います。', romaji: 'fukuro ga yaburete imasu.', vi: 'Cái túi bị rách.' },
              { ja: 'シャツの ボタンが 外れて いますよ。', kana: 'シャツの ボタンが はずれて いますよ。', romaji: 'shatsu no botan ga hazurete imasu yo.', vi: 'Cúc áo sơ mi bị bung ra kìa.' },
            ],
          },
          sentences: [
            { ja: '窓が 開いて います。', kana: 'まどが あいて います。', romaji: 'mado ga aite imasu.', vi: 'Cửa sổ đang mở.' },
            { ja: '電気が ついて います。', kana: 'でんきが ついて います。', romaji: 'denki ga tsuite imasu.', vi: 'Đèn đang bật.' },
            { ja: 'この いすは 壊れて います。', kana: 'この いすは こわれて います。', romaji: 'kono isu wa kowarete imasu.', vi: 'Cái ghế này bị hỏng.' },
            { ja: 'コップが 割れて います。', kana: 'コップが われて います。', romaji: 'koppu ga warete imasu.', vi: 'Cái cốc bị vỡ.' },
            { ja: 'シャツが 汚れて いますよ。', kana: 'シャツが よごれて いますよ。', romaji: 'shatsu ga yogorete imasu yo.', vi: 'Áo sơ mi bị bẩn kìa.' },
            { ja: '時計が 止まって います。', kana: 'とけいが とまって います。', romaji: 'tokei ga tomatte imasu.', vi: 'Đồng hồ bị đứng (ngừng chạy).' },
          ],
          reading: {
            title: 'Gọi lễ tân khách sạn',
            text: 'ラン：すみません。部屋の エアコンが 壊れて いるんですが…。\nフロント：申し訳 ありません。すぐ 見に 行きます。\nラン：それから、窓の カーテンも 破れて います。\nフロント：わかりました。新しい 部屋を 用意します。',
            kana: 'ラン：すみません。へやの エアコンが こわれて いるんですが…。\nフロント：もうしわけ ありません。すぐ みに いきます。\nラン：それから、まどの カーテンも やぶれて います。\nフロント：わかりました。あたらしい へやを よういします。',
            vi: 'Lan: Xin lỗi. Điều hoà trong phòng tôi bị hỏng…\nLễ tân: Thành thật xin lỗi chị. Tôi sẽ đến xem ngay.\nLan: Còn nữa, rèm cửa sổ cũng bị rách.\nLễ tân: Tôi hiểu rồi. Chúng tôi sẽ chuẩn bị phòng mới cho chị.',
            questions: [
              { q: 'Cái gì bị hỏng?', options: ['Điều hoà', 'Tivi', 'Đèn', 'Tủ lạnh'], answer: 0 },
              { q: 'Rèm cửa sổ bị làm sao?', options: ['Bị rách', 'Bị bẩn', 'Bị rơi', 'Bị mất'], answer: 0 },
              { q: 'Lễ tân sẽ làm gì?', options: ['Chuẩn bị phòng mới', 'Trả lại tiền', 'Gọi cảnh sát', 'Không làm gì'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '窓が 開い___ います。', options: ['て', 'た', 'で'], answer: 0, vi: 'Cửa sổ đang mở.' },
              { q: '電気___ ついて います。', options: ['が', 'を', 'で'], answer: 0, vi: 'Đèn đang bật.' },
              { pick: true, options: ['この いすは 壊れて います。', 'この いすは 壊れで います。', 'この いすは 壊れって います。'], answer: 0, vi: 'Cái ghế này bị hỏng.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia sang thể て', before: '時計が ', after: ' います。', answer: '止まって', reading: 'とまって', hint: '(止まります)', vi: 'Đồng hồ bị đứng (ngừng chạy).' },
              { type: 'correct', wrong: 'コップが 割れって います。', answer: 'コップが 割れて います。', kana: 'コップが われて います。', vi: 'Cái cốc bị vỡ.' },
            ],
          },
        },
        {
          id: 'b29l2', title: 'Lỡ…, xong hết', titleEn: '〜て しまいます', icon: '😱',
          goal: 'Dùng て しまいます cho việc làm xong hết hoặc việc lỡ xảy ra.',
          vocab: [
            { ja: '全部', kana: 'ぜんぶ', romaji: 'zenbu', vi: 'toàn bộ, tất cả', emoji: '💯' },
            { ja: '間違えます', kana: 'まちがえます', romaji: 'machigaemasu', vi: 'nhầm, sai', emoji: '❎' },
            { ja: '乗り換えます', kana: 'のりかえます', romaji: 'norikaemasu', vi: 'đổi (tàu, xe)', emoji: '🔄' },
            { ja: '片付けます', kana: 'かたづけます', romaji: 'katazukemasu', vi: 'dọn dẹp', emoji: '🧹' },
            { ja: '終電', kana: 'しゅうでん', romaji: 'shūden', vi: 'chuyến tàu cuối', emoji: '🚃' },
            { ja: '乗り遅れます', kana: 'のりおくれます', romaji: 'noriokuremasu', vi: 'lỡ (tàu, xe)', emoji: '🏃' },
            { ja: '電池', kana: 'でんち', romaji: 'denchi', vi: 'pin', emoji: '🔋' },
            { ja: '切れます', kana: 'きれます', romaji: 'kiremasu', vi: 'hết (pin, hạn), đứt', emoji: '🪫' },
            { ja: '落とします', kana: 'おとします', romaji: 'otoshimasu', vi: 'đánh rơi', emoji: '👛' },
            { ja: '交番', kana: 'こうばん', romaji: 'kōban', vi: 'đồn cảnh sát', emoji: '👮' },
            { ja: 'しまった', romaji: 'shimatta', vi: 'chết rồi! (khi lỡ làm gì)', emoji: '😱' },
            { ja: '途中', kana: 'とちゅう', romaji: 'tochū', vi: 'giữa đường, giữa chừng', emoji: '🛤️' },
          ],
          grammar: {
            title: '〜て しまいます',
            points: [
              '<b>V て しまいます</b> (1): làm xong hết – 宿題は 全部 やって <b>しまいました</b>.',
              '<b>V て しまいます</b> (2): lỡ, trót (tiếc nuối) – 傘を 忘れて <b>しまいました</b>.',
              'Trong hội thoại thân mật: て しまった → <b>ちゃった</b> (忘れちゃった), で しまった → <b>じゃった</b>.',
            ],
            examples: [
              { ja: 'しまった！スマホの 電池が 切れて しまいました。', kana: 'しまった！スマホの でんちが きれて しまいました。', romaji: 'shimatta! sumaho no denchi ga kirete shimaimashita.', vi: 'Chết rồi! Điện thoại hết pin mất rồi.' },
              { ja: '次の 駅で 乗り換えます。', kana: 'つぎの えきで のりかえます。', romaji: 'tsugi no eki de norikaemasu.', vi: 'Tôi đổi tàu ở ga tiếp theo.' },
            ],
          },
          sentences: [
            { ja: '宿題は もう 全部 やって しまいました。', kana: 'しゅくだいは もう ぜんぶ やって しまいました。', romaji: 'shukudai wa mō zenbu yatte shimaimashita.', vi: 'Bài tập về nhà tôi đã làm xong hết rồi.' },
            { ja: '電車の 中に 傘を 忘れて しまいました。', kana: 'でんしゃの なかに かさを わすれて しまいました。', romaji: 'densha no naka ni kasa o wasurete shimaimashita.', vi: 'Tôi lỡ để quên ô trên tàu.' },
            { ja: '途中で 財布を 落として しまいました。', kana: 'とちゅうで さいふを おとして しまいました。', romaji: 'tochū de saifu o otoshite shimaimashita.', vi: 'Tôi lỡ đánh rơi ví giữa đường.' },
            { ja: '終電に 乗り遅れて しまいました。', kana: 'しゅうでんに のりおくれて しまいました。', romaji: 'shūden ni noriokurete shimaimashita.', vi: 'Tôi lỡ chuyến tàu cuối mất rồi.' },
            { ja: '電車を 間違えて しまいました。', kana: 'でんしゃを まちがえて しまいました。', romaji: 'densha o machigaete shimaimashita.', vi: 'Tôi lỡ lên nhầm tàu.' },
            { ja: '今日中に 部屋を 片付けて しまいます。', kana: 'きょうじゅうに へやを かたづけて しまいます。', romaji: 'kyōjū ni heya o katazukete shimaimasu.', vi: 'Trong hôm nay tôi sẽ dọn xong phòng.' },
          ],
          reading: {
            title: 'Một ngày xui xẻo',
            text: '昨日は 本当に 大変な 日でした。\n朝 電車を 間違えて しまって、会社に 遅刻しました。\n夜は 友達と 飲んで、終電に 乗り遅れて しまいました。\nそれに 途中で 財布を 落として しまったんです。\n今朝 交番へ 行きました。財布は 交番に ありました。よかったです。',
            kana: 'きのうは ほんとうに たいへんな ひでした。\nあさ でんしゃを まちがえて しまって、かいしゃに ちこくしました。\nよるは ともだちと のんで、しゅうでんに のりおくれて しまいました。\nそれに とちゅうで さいふを おとして しまったんです。\nけさ こうばんへ いきました。さいふは こうばんに ありました。よかったです。',
            vi: 'Hôm qua đúng là một ngày vất vả.\nBuổi sáng tôi lỡ lên nhầm tàu nên đi làm muộn.\nBuổi tối tôi đi uống với bạn rồi lỡ chuyến tàu cuối.\nHơn nữa giữa đường tôi còn đánh rơi ví.\nSáng nay tôi đến đồn cảnh sát. Ví có ở đó. May quá.',
            questions: [
              { q: 'Vì sao người viết đi làm muộn?', options: ['Lên nhầm tàu', 'Ngủ dậy muộn', 'Bị ốm', 'Tắc đường'], answer: 0 },
              { q: 'Buổi tối đã xảy ra chuyện gì?', options: ['Lỡ chuyến tàu cuối', 'Mất điện thoại', 'Quên ô', 'Bị ốm'], answer: 0 },
              { q: 'Cái ví được tìm thấy ở đâu?', options: ['Ở đồn cảnh sát', 'Ở công ty', 'Ở nhà bạn', 'Không tìm thấy'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '電車の 中に 傘を 忘れて ___。', options: ['しまいました', 'しまりました', 'なりました'], answer: 0, vi: 'Tôi lỡ để quên ô trên tàu.' },
              { q: '終電___ 乗り遅れて しまいました。', options: ['に', 'で', 'が'], answer: 0, vi: 'Tôi lỡ chuyến tàu cuối mất rồi.' },
              { pick: true, options: ['途中で 財布を 落として しまいました。', '途中で 財布を 落ちて しまいました。', '途中で 財布が 落として しまいました。'], answer: 0, vi: 'Tôi lỡ đánh rơi ví giữa đường.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia sang thể て', before: '電車を ', after: ' しまいました。', answer: '間違えて', reading: 'まちがえて', hint: '(間違えます)', vi: 'Tôi lỡ lên nhầm tàu.' },
              { type: 'correct', wrong: '宿題は もう 全部 やりて しまいました。', answer: '宿題は もう 全部 やって しまいました。', kana: 'しゅくだいは もう ぜんぶ やって しまいました。', vi: 'Bài tập về nhà tôi đã làm xong hết rồi.' },
            ],
          },
        },
      ],
    },
    {
      id: 'b30', title: 'Chuẩn bị', titleEn: '〜て あります・〜て おきます', icon: '🎒',
      goal: 'Tả trạng thái do ai đó làm sẵn với て あります; nói việc làm trước để chuẩn bị với て おきます.',
      lessons: [
        {
          id: 'b30l1', title: 'Được làm sẵn', titleEn: '〜て あります', icon: '🖼️',
          goal: 'Dùng tha động từ + て あります để tả đồ vật đã được sắp đặt.',
          vocab: [
            { ja: '貼ります', kana: 'はります', romaji: 'harimasu', vi: 'dán', emoji: '📌' },
            { ja: '掛けます', kana: 'かけます', romaji: 'kakemasu', vi: 'treo', emoji: '🖼️' },
            { ja: '飾ります', kana: 'かざります', romaji: 'kazarimasu', vi: 'trang trí, bày', emoji: '🎀' },
            { ja: '並べます', kana: 'ならべます', romaji: 'narabemasu', vi: 'xếp, bày thành hàng', emoji: '🍽️' },
            { ja: '植えます', kana: 'うえます', romaji: 'uemasu', vi: 'trồng (cây)', emoji: '🌱' },
            { ja: '戻します', kana: 'もどします', romaji: 'modoshimasu', vi: 'để lại chỗ cũ, trả về', emoji: '↩️' },
            { ja: 'ポスター', romaji: 'posutā', vi: 'áp phích', emoji: '🪧' },
            { ja: 'カレンダー', romaji: 'karendā', vi: 'lịch', emoji: '📆' },
            { ja: '壁', kana: 'かべ', romaji: 'kabe', vi: 'tường', emoji: '🧱' },
            { ja: '棚', kana: 'たな', romaji: 'tana', vi: 'giá, kệ', emoji: '🗄️' },
            { ja: '引き出し', kana: 'ひきだし', romaji: 'hikidashi', vi: 'ngăn kéo', emoji: '🗃️' },
            { ja: '予定表', kana: 'よていひょう', romaji: 'yoteihyō', vi: 'bảng kế hoạch', emoji: '🗓️' },
          ],
          grammar: {
            title: 'Tha động từ + て あります',
            points: [
              '<b>N が + tha động từ て あります</b>: đồ vật ở trạng thái do ai đó đã làm có chủ đích – カレンダー<b>が</b> 掛けて あります.',
              '(nơi) に N が V て あります; hoặc N は (nơi) に V て あります.',
              'So sánh: 窓が 開いて います (cửa đang mở, chỉ tả) – 窓が 開けて あります (ai đó đã mở sẵn).',
            ],
            examples: [
              { ja: '予定表は 壁に 貼って あります。', kana: 'よていひょうは かべに はって あります。', romaji: 'yoteihyō wa kabe ni hatte arimasu.', vi: 'Bảng kế hoạch được dán trên tường.' },
              { ja: '使った 物は 棚に 戻して ください。', kana: 'つかった ものは たなに もどして ください。', romaji: 'tsukatta mono wa tana ni modoshite kudasai.', vi: 'Đồ đã dùng thì hãy để lại lên kệ.' },
            ],
          },
          sentences: [
            { ja: '壁に カレンダーが 掛けて あります。', kana: 'かべに カレンダーが かけて あります。', romaji: 'kabe ni karendā ga kakete arimasu.', vi: 'Trên tường có treo một tờ lịch.' },
            { ja: '入口に ポスターが 貼って あります。', kana: 'いりぐちに ポスターが はって あります。', romaji: 'iriguchi ni posutā ga hatte arimasu.', vi: 'Ở lối vào có dán áp phích.' },
            { ja: '棚に お皿が 並べて あります。', kana: 'たなに おさらが ならべて あります。', romaji: 'tana ni osara ga narabete arimasu.', vi: 'Trên kệ có bày đĩa.' },
            { ja: '庭に 花が 植えて あります。', kana: 'にわに はなが うえて あります。', romaji: 'niwa ni hana ga uete arimasu.', vi: 'Trong vườn có trồng hoa.' },
            { ja: '机の 引き出しに 鍵が 入れて あります。', kana: 'つくえの ひきだしに かぎが いれて あります。', romaji: 'tsukue no hikidashi ni kagi ga irete arimasu.', vi: 'Chìa khoá được để sẵn trong ngăn kéo bàn.' },
            { ja: '玄関に 花が 飾って あります。', kana: 'げんかんに はなが かざって あります。', romaji: 'genkan ni hana ga kazatte arimasu.', vi: 'Ở sảnh vào nhà có bày hoa.' },
          ],
          reading: {
            title: 'Chuẩn bị tiệc công ty',
            text: '明日は 会社の パーティーです。\n会場の 壁に ポスターが 貼って あります。\nテーブルには お皿と コップが 並べて あります。\n入口には 花が 飾って あります。\n予定表は 受付の 机の 上に 置いて あります。',
            kana: 'あしたは かいしゃの パーティーです。\nかいじょうの かべに ポスターが はって あります。\nテーブルには おさらと コップが ならべて あります。\nいりぐちには はなが かざって あります。\nよていひょうは うけつけの つくえの うえに おいて あります。',
            vi: 'Ngày mai là tiệc của công ty.\nTrên tường hội trường có dán áp phích.\nTrên bàn có bày đĩa và cốc.\nỞ lối vào có trang trí hoa.\nBảng kế hoạch được đặt sẵn trên bàn lễ tân.',
            questions: [
              { q: 'Trên tường hội trường có gì?', options: ['Áp phích', 'Lịch', 'Tranh', 'Đồng hồ'], answer: 0 },
              { q: 'Ở lối vào có gì?', options: ['Hoa trang trí', 'Bàn', 'Áp phích', 'Ghế'], answer: 0 },
              { q: 'Bảng kế hoạch ở đâu?', options: ['Trên bàn lễ tân', 'Trên tường', 'Trong ngăn kéo', 'Trên kệ'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '壁に カレンダーが 掛けて ___。', options: ['あります', 'います', 'しまいます'], answer: 0, vi: 'Trên tường có treo một tờ lịch.' },
              { q: '庭に 花が 植え___ あります。', options: ['て', 'た', 'で'], answer: 0, vi: 'Trong vườn có trồng hoa.' },
              { pick: true, options: ['窓が 開けて あります。', '窓が 開いて あります。', '窓を 開いて あります。'], answer: 0, vi: 'Cửa sổ đã được (ai đó) mở sẵn.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia sang thể て', before: '玄関に 花が ', after: ' あります。', answer: '飾って', reading: 'かざって', hint: '(飾ります)', vi: 'Ở sảnh vào nhà có bày hoa.' },
              { type: 'correct', wrong: '机の 引き出しに 鍵が 入って あります。', answer: '机の 引き出しに 鍵が 入れて あります。', kana: 'つくえの ひきだしに かぎが いれて あります。', vi: 'Chìa khoá được để sẵn trong ngăn kéo bàn.' },
            ],
          },
        },
        {
          id: 'b30l2', title: 'Làm sẵn trước', titleEn: '〜て おきます', icon: '🧳',
          goal: 'Dùng て おきます để nói việc chuẩn bị trước, làm xong, hoặc để nguyên.',
          vocab: [
            { ja: '準備します', kana: 'じゅんびします', romaji: 'junbi shimasu', vi: 'chuẩn bị', emoji: '🎒' },
            { ja: '用意します', kana: 'よういします', romaji: 'yōi shimasu', vi: 'sửa soạn, chuẩn bị sẵn', emoji: '🧺' },
            { ja: '復習します', kana: 'ふくしゅうします', romaji: 'fukushū shimasu', vi: 'ôn bài', emoji: '🔁' },
            { ja: '予習します', kana: 'よしゅうします', romaji: 'yoshū shimasu', vi: 'xem trước bài', emoji: '👓' },
            { ja: 'そのまま', romaji: 'sonomama', vi: 'cứ để nguyên', emoji: '✋' },
            { ja: '授業', kana: 'じゅぎょう', romaji: 'jugyō', vi: 'giờ học, tiết học', emoji: '🧑‍🏫' },
            { ja: '飲み物', kana: 'のみもの', romaji: 'nomimono', vi: 'đồ uống', emoji: '🥤' },
            { ja: '会場', kana: 'かいじょう', romaji: 'kaijō', vi: 'hội trường, địa điểm', emoji: '🏟️' },
            { ja: '冷やします', kana: 'ひやします', romaji: 'hiyashimasu', vi: 'làm lạnh', emoji: '🧊' },
            { ja: '決めます', kana: 'きめます', romaji: 'kimemasu', vi: 'quyết định', emoji: '✅' },
            { ja: '予定', kana: 'よてい', romaji: 'yotei', vi: 'kế hoạch, dự định', emoji: '📋' },
            { ja: '前もって', kana: 'まえもって', romaji: 'maemotte', vi: 'trước, sẵn từ trước', emoji: '⏳' },
          ],
          grammar: {
            title: '〜て おきます',
            points: [
              '<b>V て おきます</b> (1): làm trước để chuẩn bị – 授業の 前に、予習して <b>おきます</b>.',
              '(2): làm xong một việc cho gọn – 使った 物を 片付けて <b>おきます</b>.',
              '(3): để nguyên trạng thái – そのままに して <b>おいて</b> ください.',
              'Hội thoại thân mật: ておく → <b>とく</b> (やっとく), でおく → <b>どく</b> (読んどく).',
            ],
            examples: [
              { ja: '会場と 時間を 前もって 決めて おきましょう。', kana: 'かいじょうと じかんを まえもって きめて おきましょう。', romaji: 'kaijō to jikan o maemotte kimete okimashō.', vi: 'Hãy quyết định trước địa điểm và thời gian đi.' },
              { ja: '習った ことを 復習して おきます。', kana: 'ならった ことを ふくしゅうして おきます。', romaji: 'naratta koto o fukushū shite okimasu.', vi: 'Tôi ôn lại những gì đã học.' },
            ],
          },
          sentences: [
            { ja: '授業の 前に、予習して おきます。', kana: 'じゅぎょうの まえに、よしゅうして おきます。', romaji: 'jugyō no mae ni, yoshū shite okimasu.', vi: 'Trước giờ học tôi xem trước bài.' },
            { ja: 'パーティーの 前に、飲み物を 冷やして おきます。', kana: 'パーティーの まえに、のみものを ひやして おきます。', romaji: 'pātī no mae ni, nomimono o hiyashite okimasu.', vi: 'Trước bữa tiệc tôi làm lạnh sẵn đồ uống.' },
            { ja: '旅行の 前に、ホテルを 予約して おきます。', kana: 'りょこうの まえに、ホテルを よやくして おきます。', romaji: 'ryokō no mae ni, hoteru o yoyaku shite okimasu.', vi: 'Trước chuyến đi tôi đặt khách sạn sẵn.' },
            { ja: '会議の 資料を コピーして おいて ください。', kana: 'かいぎの しりょうを コピーして おいて ください。', romaji: 'kaigi no shiryō o kopī shite oite kudasai.', vi: 'Hãy photo sẵn tài liệu cuộc họp nhé.' },
            { ja: '使ったら、元の 所に 戻して おいて ください。', kana: 'つかったら、もとの ところに もどして おいて ください。', romaji: 'tsukattara, moto no tokoro ni modoshite oite kudasai.', vi: 'Dùng xong thì hãy để lại chỗ cũ.' },
            { ja: '窓は そのままに して おいて ください。', kana: 'まどは そのままに して おいて ください。', romaji: 'mado wa sonomama ni shite oite kudasai.', vi: 'Cửa sổ thì cứ để nguyên như thế.' },
          ],
          reading: {
            title: 'Chuẩn bị đi Hokkaido',
            text: 'ラン：来月 鈴木さんと 北海道へ 旅行に 行きます。\n田中：いいですね。準備は もう しましたか。\nラン：はい。飛行機の チケットは もう 予約して おきました。\n田中：ホテルは？\nラン：ホテルも 予約して あります。冬の 北海道は 寒いですから、暖かい 服も 用意して おきます。',
            kana: 'ラン：らいげつ すずきさんと ほっかいどうへ りょこうに いきます。\nたなか：いいですね。じゅんびは もう しましたか。\nラン：はい。ひこうきの チケットは もう よやくして おきました。\nたなか：ホテルは？\nラン：ホテルも よやくして あります。ふゆの ほっかいどうは さむいですから、あたたかい ふくも よういして おきます。',
            vi: 'Lan: Tháng sau tôi đi du lịch Hokkaido với chị Suzuki.\nTanaka: Hay quá. Chuẩn bị xong chưa?\nLan: Rồi ạ. Vé máy bay tôi đã đặt trước rồi.\nTanaka: Còn khách sạn?\nLan: Khách sạn cũng đặt rồi. Hokkaido mùa đông lạnh nên tôi sẽ chuẩn bị cả quần áo ấm.',
            questions: [
              { q: 'Lan sẽ đi đâu?', options: ['Hokkaido', 'Kyoto', 'Osaka', 'Okinawa'], answer: 0 },
              { q: 'Lan đã làm gì rồi?', options: ['Đặt vé máy bay và khách sạn', 'Mua quần áo', 'Đổi tiền', 'Chưa làm gì'], answer: 0 },
              { q: 'Lan sẽ chuẩn bị thêm gì?', options: ['Quần áo ấm', 'Ô', 'Máy ảnh', 'Bản đồ'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '授業の 前に、予習して ___。', options: ['おきます', 'おくます', 'おいます'], answer: 0, vi: 'Trước giờ học tôi xem trước bài.' },
              { q: '使ったら、元の 所に 戻して ___ ください。', options: ['おいて', 'おきて', 'あって'], answer: 0, vi: 'Dùng xong thì hãy để lại chỗ cũ.' },
              { pick: true, options: ['飲み物を 冷やして おきます。', '飲み物が 冷やして おきます。', '飲み物を 冷やす おきます。'], answer: 0, vi: 'Tôi làm lạnh sẵn đồ uống.' },
            ],
            write: [
              { type: 'form', prompt: 'Tự luận · Chia sang thể て', before: '旅行の 前に、ホテルを ', after: ' おきます。', answer: '予約して', reading: 'よやくして', hint: '(予約します)', vi: 'Trước chuyến đi tôi đặt khách sạn sẵn.' },
              { type: 'correct', wrong: '会議の 資料を コピーして おきて ください。', answer: '会議の 資料を コピーして おいて ください。', kana: 'かいぎの しりょうを コピーして おいて ください。', vi: 'Hãy photo sẵn tài liệu cuộc họp nhé.' },
            ],
          },
        },
      ],
    },
  ],
});
