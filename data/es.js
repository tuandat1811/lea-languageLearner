/*
 * Khoá học Tiếng Tây Ban Nha cho người mới bắt đầu, giao diện tiếng Việt.
 *
 * Cấu trúc một bài (lesson) giống tiếng Anh, nhưng chữ tiếng Tây Ban Nha ghi ở trường `es`
 * (registry chép sang `en` cho bộ máy bài tập):
 *   vocab:     [{ es, vi, ipa, emoji, alts? }]
 *   grammar:   { title, points: [html], examples: [{ es, vi }] }
 *   sentences: [{ es, vi, alts? }]
 *   reading:   { title, text, vi, questions: [{ q, options, answer }] }
 *   quiz:      câu hỏi cho bài kiểm tra ngữ pháp (bài kiểm tra tự sinh của tiếng Anh
 *              không dùng được cho tiếng Tây Ban Nha: ser/estar, giống đực/cái, chia động từ…)
 *     mcq:   { q: 'Yo ___ Ana.', options, answer, vi } hoặc { pick: true, options, answer, vi }
 *     write: { type: 'form', before, after, answer, hint, vi } hoặc { type: 'correct', wrong, answer, vi }
 * Phiên âm IPA theo giọng Mỹ Latinh (seseo: c/z đọc như s).
 */
LEA.registerLanguage({
  code: 'es',
  name: 'Tiếng Tây Ban Nha',
  nativeName: 'Español',
  flag: '🇪🇸',
  speechLang: 'es-MX',
  level: 'A0 → A1',
  tagline: 'Từ con số 0 – nghe, nói, đọc, viết tiếng Tây Ban Nha',
  description:
    'Lộ trình 10 chặng, 20 bài học (Cấp 1) cho người chưa biết gì về tiếng Tây Ban Nha. Mỗi bài có từ vựng, ngữ pháp và luyện đủ 4 kỹ năng Nghe – Nói – Đọc – Viết.',
  inputHint: 'Viết bằng tiếng Tây Ban Nha… (bấm nút bên dưới để gõ ñ, á, é…)',
  sampleSentence: '¡Hola! Bienvenido a Lea. Vamos a aprender español.',
  // Chữ cái có dấu, hiện thành nút dưới ô nhập đáp án.
  accentKeys: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'],
  // Máy nhận giọng nói hay trả về chữ số.
  equivalents: {
    '0': 'cero', '1': 'uno', '2': 'dos', '3': 'tres', '4': 'cuatro', '5': 'cinco', '6': 'seis', '7': 'siete',
    '8': 'ocho', '9': 'nueve', '10': 'diez', '11': 'once', '12': 'doce', '13': 'trece', '14': 'catorce',
    '15': 'quince', '16': 'dieciséis', '17': 'diecisiete', '18': 'dieciocho', '19': 'diecinueve', '20': 'veinte',
    ok: 'vale',
  },

  tips: {
    speaking: [
      'Tiếng Tây Ban Nha <b>đọc gần như đúng như viết</b>: mỗi nguyên âm a, e, i, o, u chỉ có một cách đọc, ngắn và rõ.',
      '<b>h</b> luôn câm (hola = "ô-la"); <b>j</b> và <b>g</b> trước e, i đọc như "h" bật hơi (jugo, gente); <b>ll</b> và <b>y</b> đọc gần như "d" nhẹ.',
      '<b>r</b> giữa từ rung một lần; <b>rr</b> và <b>r</b> đầu từ rung nhiều lần (perro, Roma). <b>ñ</b> đọc như "nh" (España).',
      'Trọng âm: từ tận cùng bằng nguyên âm, n, s nhấn âm tiết <b>áp chót</b>; các từ khác nhấn âm tiết cuối. Dấu sắc (á, é…) báo trọng âm đặc biệt.',
      'Bấm 🎤 để máy chấm thử. Nói chậm và rõ từng âm.',
    ],
    writing: [
      'Câu hỏi mở đầu bằng <b>¿</b> và câu cảm thán bằng <b>¡</b>: ¿Cómo estás? ¡Hola!',
      'Danh từ có <b>giống đực/giống cái</b>: el libro, la mesa. Tính từ và mạo từ đổi theo danh từ.',
      'Động từ đổi đuôi theo ngôi, nên thường <b>bỏ chủ ngữ</b>: (Yo) hablo español.',
      '<b>Dấu là một phần của chữ</b>: sí (vâng) ≠ si (nếu), está ≠ esta. Dùng các nút á, é, ñ… dưới ô nhập. Máy không bỏ qua lỗi chính tả.',
    ],
  },

  alphabet: [
    { letter: 'A', ipa: '/a/', word: 'agua', vi: 'nước', emoji: '💧' },
    { letter: 'B', ipa: '/be/', word: 'barco', vi: 'con tàu', emoji: '⛵' },
    { letter: 'C', ipa: '/se/', word: 'casa', vi: 'ngôi nhà', emoji: '🏠' },
    { letter: 'D', ipa: '/de/', word: 'dedo', vi: 'ngón tay', emoji: '☝️' },
    { letter: 'E', ipa: '/e/', word: 'estrella', vi: 'ngôi sao', emoji: '⭐' },
    { letter: 'F', ipa: '/ˈefe/', word: 'flor', vi: 'bông hoa', emoji: '🌸' },
    { letter: 'G', ipa: '/xe/', word: 'gato', vi: 'con mèo', emoji: '🐱' },
    { letter: 'H', ipa: '/ˈat͡ʃe/', word: 'helado', vi: 'kem', emoji: '🍦' },
    { letter: 'I', ipa: '/i/', word: 'isla', vi: 'hòn đảo', emoji: '🏝️' },
    { letter: 'J', ipa: '/ˈxota/', word: 'jugo', vi: 'nước ép', emoji: '🧃' },
    { letter: 'K', ipa: '/ka/', word: 'kiwi', vi: 'quả kiwi', emoji: '🥝' },
    { letter: 'L', ipa: '/ˈele/', word: 'luna', vi: 'mặt trăng', emoji: '🌙' },
    { letter: 'M', ipa: '/ˈeme/', word: 'manzana', vi: 'quả táo', emoji: '🍎' },
    { letter: 'N', ipa: '/ˈene/', word: 'naranja', vi: 'quả cam', emoji: '🍊' },
    { letter: 'Ñ', ipa: '/ˈeɲe/', word: 'niño', vi: 'cậu bé', emoji: '👦' },
    { letter: 'O', ipa: '/o/', word: 'oso', vi: 'con gấu', emoji: '🐻' },
    { letter: 'P', ipa: '/pe/', word: 'perro', vi: 'con chó', emoji: '🐶' },
    { letter: 'Q', ipa: '/ku/', word: 'queso', vi: 'phô mai', emoji: '🧀' },
    { letter: 'R', ipa: '/ˈere/', word: 'ratón', vi: 'con chuột', emoji: '🐭' },
    { letter: 'S', ipa: '/ˈese/', word: 'sol', vi: 'mặt trời', emoji: '☀️' },
    { letter: 'T', ipa: '/te/', word: 'tren', vi: 'tàu hoả', emoji: '🚆' },
    { letter: 'U', ipa: '/u/', word: 'uva', vi: 'quả nho', emoji: '🍇' },
    { letter: 'V', ipa: '/ˈuβe/', word: 'vaca', vi: 'con bò', emoji: '🐄' },
    { letter: 'W', ipa: '/ˈuβe ˈdoβle/', word: 'wifi', vi: 'wifi', emoji: '📶' },
    { letter: 'X', ipa: '/ˈekis/', word: 'xilófono', vi: 'đàn mộc cầm', emoji: '🎼' },
    { letter: 'Y', ipa: '/ʝe/', word: 'yogur', vi: 'sữa chua', emoji: '🥛' },
    { letter: 'Z', ipa: '/ˈseta/', word: 'zapato', vi: 'chiếc giày', emoji: '👞' },
  ],

  /*
   * Giáo trình theo khung CEFR. Cấp 1 đã có bài; các cấp sau mới có đề cương.
   */
  syllabus: [
    {
      id: 'L1', name: 'Cấp 1 · Nền tảng', cefr: 'A0 – A1', status: 'available', icon: '🌱',
      outcome: 'Chào hỏi, giới thiệu bản thân, nói về gia đình, đồ ăn, thói quen hằng ngày, giờ giấc và nhà cửa bằng câu đơn.',
      units: [
        { unit: 'u1', grammar: 'Lời chào theo buổi; gracias / por favor / perdón; dấu ¿ ¡' },
        { unit: 'u2', grammar: 'Đại từ yo/tú/él/ella/usted; động từ ser; llamarse; quốc tịch' },
        { unit: 'u3', grammar: 'Số 0–20; động từ tener; tener … años' },
        { unit: 'u4', grammar: 'Giống đực/cái; mạo từ el/la/un/una; số nhiều -s/-es; tính từ màu sắc hoà hợp' },
        { unit: 'u5', grammar: 'Tính từ sở hữu mi/tu/su; ser + tính từ miêu tả' },
        { unit: 'u6', grammar: 'me gusta / me gustan; quiero…; ¿Cuánto cuesta?' },
        { unit: 'u7', grammar: 'Hiện tại của động từ -ar, -er, -ir; câu phủ định no' },
        { unit: 'u8', grammar: '¿Qué hora es? es la… / son las…; ngày trong tuần với el / los' },
        { unit: 'u9', grammar: 'hay (có); estar + vị trí; giới từ en/encima de/debajo de/al lado de' },
        { unit: 'u10', grammar: 'Động từ ir; ir a + nơi chốn; ir a + động từ (dự định)' },
      ],
    },
    {
      id: 'L2', name: 'Cấp 2 · Sơ cấp', cefr: 'A2', status: 'planned', icon: '🌿',
      outcome: 'Kể việc đã xảy ra, so sánh, mua sắm, nói về sở thích và kế hoạch.',
      units: [
        { title: 'Ser và estar', grammar: 'Phân biệt ser (bản chất) và estar (trạng thái, vị trí)' },
        { title: 'Động từ bất quy tắc', grammar: 'Đổi gốc e→ie, o→ue, e→i; hacer, poner, salir' },
        { title: 'Động từ phản thân', grammar: 'levantarse, ducharse; thói quen hằng ngày' },
        { title: 'Đại từ tân ngữ', grammar: 'lo/la/los/las; me/te/le/nos/les' },
        { title: 'So sánh', grammar: 'más/menos … que; tan … como; el/la más…' },
        { title: 'Quá khứ đơn (pretérito)', grammar: 'Động từ -ar, -er, -ir; ir/ser, tener, hacer' },
        { title: 'Quá khứ chưa hoàn thành', grammar: 'Thì imperfecto: miêu tả và thói quen trong quá khứ' },
        { title: 'Tương lai', grammar: 'Thì tương lai đơn; ir a + động từ' },
        { title: 'Mệnh lệnh', grammar: 'Câu mệnh lệnh khẳng định với tú / usted' },
        { title: 'Hiện tại hoàn thành', grammar: 'haber + quá khứ phân từ; ya / todavía no' },
      ],
    },
    {
      id: 'L3', name: 'Cấp 3 · Tiền trung cấp', cefr: 'B1', status: 'planned', icon: '🌳',
      outcome: 'Kể chuyện, bày tỏ ý kiến, mong muốn và giả định đơn giản.',
      units: [
        { title: 'Pretérito và imperfecto', grammar: 'Kết hợp hai thì quá khứ khi kể chuyện' },
        { title: 'Thức giả định hiện tại', grammar: 'Subjuntivo sau quiero que, espero que, es importante que' },
        { title: 'Câu điều kiện', grammar: 'Si + hiện tại; thì điều kiện (condicional)' },
        { title: 'Đại từ quan hệ', grammar: 'que, quien, donde, lo que' },
        { title: 'Câu bị động', grammar: 'se pasiva; ser + quá khứ phân từ' },
      ],
    },
  ],

  units: [
    // ───────────────────────── CHẶNG 1 ─────────────────────────
    {
      id: 'u1', title: 'Chào hỏi', titleEn: 'Saludos', icon: '👋',
      goal: 'Chào hỏi theo buổi, tạm biệt và nói lời lịch sự.',
      lessons: [
        {
          id: 'u1l1', title: '¡Hola!', titleEn: 'Hola', icon: '👋',
          goal: 'Chào nhau theo các thời điểm trong ngày và hỏi thăm.',
          vocab: [
            { es: 'hola', vi: 'xin chào', ipa: '/ˈola/', emoji: '👋' },
            { es: 'adiós', vi: 'tạm biệt', ipa: '/aˈðjos/', emoji: '🚪' },
            { es: 'buenos días', vi: 'chào buổi sáng', ipa: '/ˈbwenos ˈðias/', emoji: '🌅' },
            { es: 'buenas tardes', vi: 'chào buổi chiều', ipa: '/ˈbwenas ˈtaɾðes/', emoji: '🌤️' },
            { es: 'buenas noches', vi: 'chào buổi tối, chúc ngủ ngon', ipa: '/ˈbwenas ˈnot͡ʃes/', emoji: '🌙' },
            { es: 'hasta luego', vi: 'hẹn gặp lại', ipa: '/ˈasta ˈlweɣo/', emoji: '🔜' },
            { es: 'hasta mañana', vi: 'hẹn gặp ngày mai', ipa: '/ˈasta maˈɲana/', emoji: '📅' },
            { es: '¿qué tal?', vi: 'thế nào rồi? (khoẻ không?)', ipa: '/ke tal/', emoji: '🙂' },
            { es: 'bien', vi: 'khoẻ, tốt', ipa: '/bjen/', emoji: '👍' },
            { es: 'mal', vi: 'không khoẻ, tệ', ipa: '/mal/', emoji: '👎' },
            { es: 'señor', vi: 'ông, ngài', ipa: '/seˈɲoɾ/', emoji: '👨' },
            { es: 'señora', vi: 'bà, cô (đã có gia đình)', ipa: '/seˈɲoɾa/', emoji: '👩' },
          ],
          grammar: {
            title: 'Chào theo thời gian trong ngày',
            points: [
              '<b>Hola</b> dùng được mọi lúc, với mọi người. Chữ <b>h</b> không đọc: hola = "ô-la".',
              '<b>Buenos días</b> (buổi sáng), <b>buenas tardes</b> (từ trưa đến tối), <b>buenas noches</b> (buổi tối – vừa để chào vừa để chúc ngủ ngon).',
              'Câu hỏi bắt đầu bằng dấu <b>¿</b> lộn ngược và kết thúc bằng <b>?</b>; câu cảm thán dùng <b>¡ … !</b>: <i>¡Hola! ¿Qué tal?</i>',
              'Tạm biệt: <b>adiós</b>; hẹn gặp lại: <b>hasta luego</b>; hẹn gặp ngày mai: <b>hasta mañana</b>.',
            ],
            examples: [
              { es: '¡Buenos días, señora!', vi: 'Chào buổi sáng, thưa bà!' },
              { es: 'Hola, ¿qué tal? – Bien, gracias.', vi: 'Chào, khoẻ không? – Khoẻ, cảm ơn.' },
            ],
          },
          sentences: [
            { es: '¡Hola, Ana!', vi: 'Chào Ana!' },
            { es: 'Buenos días, señor.', vi: 'Chào buổi sáng, thưa ông.' },
            { es: '¿Qué tal, Pedro?', vi: 'Khoẻ không, Pedro?' },
            { es: 'Muy bien, gracias.', vi: 'Rất khoẻ, cảm ơn.' },
            { es: 'Adiós, hasta mañana.', vi: 'Tạm biệt, hẹn gặp ngày mai.' },
            { es: 'Buenas noches, mamá.', vi: 'Chúc mẹ ngủ ngon.' },
          ],
          reading: {
            title: 'Buổi sáng ở trường',
            text: 'Ana: ¡Buenos días, Pedro!\nPedro: ¡Hola, Ana! ¿Qué tal?\nAna: Muy bien, gracias. ¿Y tú?\nPedro: Bien. ¡Hasta luego!\nAna: ¡Adiós!',
            vi: 'Ana: Chào buổi sáng, Pedro!\nPedro: Chào Ana! Khoẻ không?\nAna: Rất khoẻ, cảm ơn. Còn bạn?\nPedro: Khoẻ. Hẹn gặp lại!\nAna: Tạm biệt!',
            questions: [
              { q: 'Ana và Pedro gặp nhau vào buổi nào?', options: ['Buổi sáng', 'Buổi chiều', 'Buổi tối', 'Ban đêm'], answer: 0 },
              { q: 'Ana thấy thế nào?', options: ['Rất khoẻ', 'Không khoẻ', 'Buồn ngủ', 'Mệt'], answer: 0 },
              { q: '"¿Y tú?" nghĩa là gì?', options: ['Còn bạn?', 'Bạn tên gì?', 'Tạm biệt', 'Cảm ơn'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '___ días, señor.', options: ['Buenos', 'Buenas', 'Bueno'], answer: 0, vi: 'Chào buổi sáng, thưa ông.' },
              { q: 'Buenas ___, mamá.', options: ['noches', 'días', 'noche'], answer: 0, vi: 'Chúc mẹ ngủ ngon.' },
              { pick: true, options: ['¿Qué tal?', '¿Qué tal¿', 'Qué tal¿'], answer: 0, vi: 'Khoẻ không?' },
            ],
            write: [
              { type: 'form', before: 'Buenas ', after: ', señora.', answer: 'tardes', hint: '(buổi chiều)', vi: 'Chào buổi chiều, thưa bà.' },
              { type: 'correct', wrong: 'Buenos tardes, Ana.', answer: 'Buenas tardes, Ana.', vi: 'Chào buổi chiều, Ana.' },
            ],
          },
        },
        {
          id: 'u1l2', title: 'Lời nói lịch sự', titleEn: 'Por favor', icon: '🙏',
          goal: 'Nói cảm ơn, xin lỗi, làm ơn; trả lời có / không.',
          vocab: [
            { es: 'gracias', vi: 'cảm ơn', ipa: '/ˈɡɾasjas/', emoji: '🙏' },
            { es: 'muchas gracias', vi: 'cảm ơn nhiều', ipa: '/ˈmut͡ʃas ˈɡɾasjas/', emoji: '💐' },
            { es: 'por favor', vi: 'làm ơn, vui lòng', ipa: '/poɾ faˈβoɾ/', emoji: '🥺' },
            { es: 'de nada', vi: 'không có gì', ipa: '/de ˈnaða/', emoji: '😊' },
            { es: 'perdón', vi: 'xin lỗi (khi làm sai)', ipa: '/peɾˈðon/', emoji: '😔' },
            { es: 'disculpe', vi: 'xin lỗi, cho tôi hỏi', ipa: '/disˈkulpe/', emoji: '🙋' },
            { es: 'lo siento', vi: 'tôi rất tiếc', ipa: '/lo ˈsjento/', emoji: '😢' },
            { es: 'sí', vi: 'vâng, có', ipa: '/si/', emoji: '✅' },
            { es: 'no', vi: 'không', ipa: '/no/', emoji: '❌' },
            { es: 'vale', vi: 'được, đồng ý', ipa: '/ˈbale/', emoji: '👌' },
            { es: 'claro', vi: 'tất nhiên', ipa: '/ˈklaɾo/', emoji: '💯' },
            { es: 'aquí tiene', vi: 'của ông/bà đây', ipa: '/aˈki ˈtjene/', emoji: '🫴' },
          ],
          grammar: {
            title: 'Cảm ơn, xin lỗi và làm ơn',
            points: [
              '<b>Gracias</b> = cảm ơn; <b>muchas gracias</b> = cảm ơn nhiều. Đáp lại: <b>de nada</b>.',
              '<b>Perdón</b> khi bạn làm sai hoặc va phải ai đó; <b>disculpe</b> khi muốn hỏi, nhờ ai; <b>lo siento</b> = tôi rất tiếc.',
              '<b>Por favor</b> đặt ở đầu hoặc cuối câu: <i>Agua, por favor.</i>',
              'Chú ý dấu: <b>sí</b> (vâng) có dấu sắc; <b>si</b> không dấu nghĩa là "nếu".',
            ],
            examples: [
              { es: 'Muchas gracias. – De nada.', vi: 'Cảm ơn nhiều. – Không có gì.' },
              { es: 'Disculpe, ¿dónde está el baño?', vi: 'Xin lỗi, nhà vệ sinh ở đâu ạ?' },
            ],
          },
          sentences: [
            { es: 'Gracias, Ana.', vi: 'Cảm ơn Ana.' },
            { es: 'De nada.', vi: 'Không có gì.' },
            { es: 'Perdón, Pedro.', vi: 'Xin lỗi Pedro.' },
            { es: 'Sí, por favor.', vi: 'Vâng, cho tôi xin.' },
            { es: 'No, gracias.', vi: 'Không, cảm ơn.' },
            { es: 'Un café, por favor.', vi: 'Cho tôi một cà phê.' },
          ],
          reading: {
            title: 'Ở quán cà phê',
            text: 'Camarero: ¡Hola! ¿Agua?\nAna: Sí, por favor.\nCamarero: Aquí tiene.\nAna: ¡Muchas gracias!\nCamarero: De nada.',
            vi: 'Phục vụ: Xin chào! Uống nước nhé?\nAna: Vâng, cho tôi xin.\nPhục vụ: Của bạn đây.\nAna: Cảm ơn nhiều!\nPhục vụ: Không có gì.',
            questions: [
              { q: 'Ana có muốn uống nước không?', options: ['Có', 'Không', 'Không rõ', 'Ana muốn cà phê'], answer: 0 },
              { q: 'Ana nói gì sau khi nhận nước?', options: ['¡Muchas gracias!', '¡Perdón!', '¡Buenas noches!', '¡No!'], answer: 0 },
              { q: '"Aquí tiene" nghĩa là gì?', options: ['Của bạn đây', 'Bạn ở đâu?', 'Tạm biệt', 'Xin lỗi'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'Muchas gracias. – De ___.', options: ['nada', 'favor', 'perdón'], answer: 0, vi: 'Cảm ơn nhiều. – Không có gì.' },
              { q: 'Agua, por ___.', options: ['favor', 'gracias', 'nada'], answer: 0, vi: 'Cho tôi nước.' },
              { q: '¿Café? – ___, por favor.', options: ['Sí', 'Si', 'Se'], answer: 0, vi: 'Cà phê nhé? – Vâng, cho tôi xin.' },
            ],
            write: [
              { type: 'form', before: '', after: ' siento.', answer: 'Lo', hint: '(tôi rất tiếc)', vi: 'Tôi rất tiếc.' },
              { type: 'correct', wrong: 'Si, por favor.', answer: 'Sí, por favor.', vi: 'Vâng, cho tôi xin.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── CHẶNG 2 ─────────────────────────
    {
      id: 'u2', title: 'Giới thiệu bản thân', titleEn: 'Presentarse', icon: '🙂',
      goal: 'Nói tên, hỏi tên, nói mình đến từ đâu.',
      lessons: [
        {
          id: 'u2l1', title: 'Tôi tên là…', titleEn: 'Me llamo…', icon: '🏷️',
          goal: 'Dùng đại từ và động từ ser, llamarse để giới thiệu.',
          vocab: [
            { es: 'yo', vi: 'tôi', ipa: '/ʝo/', emoji: '🙋' },
            { es: 'tú', vi: 'bạn (thân mật)', ipa: '/tu/', emoji: '👉' },
            { es: 'él', vi: 'anh ấy, ông ấy', ipa: '/el/', emoji: '👨' },
            { es: 'ella', vi: 'cô ấy, bà ấy', ipa: '/ˈeʝa/', emoji: '👩' },
            { es: 'usted', vi: 'ông, bà, ngài (lịch sự)', ipa: '/usˈteð/', emoji: '🎩' },
            { es: 'soy', vi: '(tôi) là', ipa: '/soi/', emoji: '🪪' },
            { es: 'eres', vi: '(bạn) là', ipa: '/ˈeɾes/', emoji: '🫵' },
            { es: 'es', vi: '(anh ấy/cô ấy) là', ipa: '/es/', emoji: '🟰' },
            { es: 'me llamo', vi: 'tôi tên là', ipa: '/me ˈʝamo/', emoji: '🏷️' },
            { es: 'nombre', vi: 'tên', ipa: '/ˈnombɾe/', emoji: '📛' },
            { es: 'mucho gusto', vi: 'rất vui được gặp', ipa: '/ˈmut͡ʃo ˈɣusto/', emoji: '🤝' },
            { es: 'encantado', vi: 'hân hạnh (nam nói)', ipa: '/eŋkanˈtaðo/', emoji: '😊', alts: ['encantada'] },
          ],
          grammar: {
            title: 'Động từ ser (là) và llamarse (tên là)',
            points: [
              '<b>Ser</b> = "là": <b>yo soy</b>, <b>tú eres</b>, <b>él / ella / usted es</b>.',
              'Hỏi tên: <b>¿Cómo te llamas?</b> (thân mật) – <b>¿Cómo se llama usted?</b> (lịch sự). Trả lời: <b>Me llamo Ana.</b>',
              '<b>Tú</b> dùng với bạn bè, người nhỏ tuổi; <b>usted</b> dùng với người lớn, người lạ. Usted chia động từ như él/ella.',
              'Động từ đã cho biết ngôi nên thường bỏ chủ ngữ: <i>Soy Ana</i> = <i>Yo soy Ana</i>. Nam nói <b>encantado</b>, nữ nói <b>encantada</b>.',
            ],
            examples: [
              { es: '¿Cómo te llamas? – Me llamo Pedro.', vi: 'Bạn tên gì? – Mình tên là Pedro.' },
              { es: 'Ella es Ana. Es mi amiga.', vi: 'Cô ấy là Ana. Cô ấy là bạn tôi.' },
            ],
          },
          sentences: [
            { es: 'Yo soy Ana.', vi: 'Tôi là Ana.', alts: ['Soy Ana.'] },
            { es: 'Me llamo Pedro.', vi: 'Tôi tên là Pedro.' },
            { es: '¿Cómo te llamas?', vi: 'Bạn tên là gì?' },
            { es: 'Él es Luis.', vi: 'Anh ấy là Luis.' },
            { es: '¿Eres tú María?', vi: 'Bạn có phải là María không?', alts: ['¿Tú eres María?', '¿Eres María?'] },
            { es: 'Mucho gusto, señora.', vi: 'Rất vui được gặp bà.' },
          ],
          reading: {
            title: 'Bạn mới',
            text: 'Luis: Hola, me llamo Luis. ¿Cómo te llamas?\nMai: Me llamo Mai.\nLuis: Mucho gusto, Mai.\nMai: Encantada. Ella es Carmen, mi amiga.\nCarmen: ¡Hola, Luis!',
            vi: 'Luis: Chào bạn, mình tên là Luis. Bạn tên gì?\nMai: Mình tên là Mai.\nLuis: Rất vui được gặp bạn, Mai.\nMai: Hân hạnh. Đây là Carmen, bạn mình.\nCarmen: Chào Luis!',
            questions: [
              { q: 'Cô gái hỏi Luis tên là gì?', options: ['Mai', 'Carmen', 'Ana', 'María'], answer: 0 },
              { q: 'Carmen là ai?', options: ['Bạn của Mai', 'Mẹ của Mai', 'Cô giáo', 'Em gái của Luis'], answer: 0 },
              { q: 'Mai nói "Encantada" vì…', options: ['Mai là nữ', 'Mai là nam', 'Mai đang buồn', 'Mai muốn tạm biệt'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'Yo ___ Ana.', options: ['soy', 'eres', 'es'], answer: 0, vi: 'Tôi là Ana.' },
              { q: 'Tú ___ Pedro.', options: ['eres', 'soy', 'es'], answer: 0, vi: 'Bạn là Pedro.' },
              { q: 'Ella ___ María.', options: ['es', 'eres', 'soy'], answer: 0, vi: 'Cô ấy là María.' },
              { pick: true, options: ['¿Cómo te llamas?', '¿Cómo me llamas?', '¿Cómo te llamo?'], answer: 0, vi: 'Bạn tên là gì?' },
            ],
            write: [
              { type: 'form', before: 'Usted ', after: ' el profesor.', answer: 'es', hint: '(ser)', vi: 'Ông là thầy giáo.' },
              { type: 'correct', wrong: 'Yo es Luis.', answer: 'Yo soy Luis.', vi: 'Tôi là Luis.' },
            ],
          },
        },
        {
          id: 'u2l2', title: 'Bạn từ đâu đến?', titleEn: '¿De dónde eres?', icon: '🌍',
          goal: 'Nói quê quán và quốc tịch.',
          vocab: [
            { es: 'de', vi: 'từ, của', ipa: '/de/', emoji: '📍' },
            { es: '¿de dónde?', vi: 'từ đâu?', ipa: '/de ˈdonde/', emoji: '🗺️' },
            { es: 'Vietnam', vi: 'Việt Nam', ipa: '/bjetˈnam/', emoji: '🇻🇳' },
            { es: 'España', vi: 'Tây Ban Nha', ipa: '/esˈpaɲa/', emoji: '🇪🇸' },
            { es: 'México', vi: 'Mê-hi-cô', ipa: '/ˈmexiko/', emoji: '🇲🇽' },
            { es: 'vietnamita', vi: 'người / thuộc Việt Nam', ipa: '/bjetnaˈmita/', emoji: '🧑' },
            { es: 'español', vi: 'người TBN (nam); tiếng TBN', ipa: '/espaˈɲol/', emoji: '🗣️' },
            { es: 'española', vi: 'người Tây Ban Nha (nữ)', ipa: '/espaˈɲola/', emoji: '💃' },
            { es: 'mexicano', vi: 'người Mê-hi-cô (nam)', ipa: '/mexiˈkano/', emoji: '🌮' },
            { es: 'ciudad', vi: 'thành phố', ipa: '/sjuˈðað/', emoji: '🏙️' },
            { es: 'país', vi: 'đất nước', ipa: '/paˈis/', emoji: '🗾' },
            { es: 'hablo', vi: '(tôi) nói', ipa: '/ˈaβlo/', emoji: '💬' },
          ],
          grammar: {
            title: 'Ser de + nơi chốn; quốc tịch theo giống',
            points: [
              'Hỏi quê: <b>¿De dónde eres?</b> – Trả lời: <b>Soy de Vietnam.</b> (ser + de + nơi chốn).',
              'Quốc tịch đổi theo giống: nam <b>español</b>, nữ <b>española</b>; <b>mexicano / mexicana</b>. Từ tận cùng bằng <b>-a</b> như <b>vietnamita</b> dùng chung cho cả hai.',
              'Tên nước viết hoa (<b>España</b>), nhưng quốc tịch và tên ngôn ngữ viết thường (<b>español</b>).',
              '<b>Hablo español</b> = tôi nói tiếng Tây Ban Nha. Tên ngôn ngữ thường trùng với quốc tịch giống đực.',
            ],
            examples: [
              { es: '¿De dónde eres? – Soy de Hanói.', vi: 'Bạn từ đâu đến? – Mình đến từ Hà Nội.' },
              { es: 'Carmen es española. Es de Madrid.', vi: 'Carmen là người Tây Ban Nha. Cô ấy đến từ Madrid.' },
            ],
          },
          sentences: [
            { es: 'Soy de Vietnam.', vi: 'Tôi đến từ Việt Nam.', alts: ['Yo soy de Vietnam.'] },
            { es: '¿De dónde eres?', vi: 'Bạn từ đâu đến?' },
            { es: 'Soy vietnamita.', vi: 'Tôi là người Việt Nam.' },
            { es: 'Ella es española.', vi: 'Cô ấy là người Tây Ban Nha.' },
            { es: 'Él es de México.', vi: 'Anh ấy đến từ Mê-hi-cô.' },
            { es: 'Hablo un poco de español.', vi: 'Tôi nói được một chút tiếng Tây Ban Nha.' },
          ],
          reading: {
            title: 'Lớp học tiếng',
            text: 'Hola, me llamo Mai. Soy vietnamita, soy de Hanói. Mi profesor se llama Diego. Él es mexicano, de la ciudad de Puebla. Mi amiga Carmen es española. Hablo un poco de español.',
            vi: 'Xin chào, mình tên là Mai. Mình là người Việt Nam, đến từ Hà Nội. Thầy giáo mình tên là Diego. Thầy là người Mê-hi-cô, đến từ thành phố Puebla. Bạn mình là Carmen là người Tây Ban Nha. Mình nói được một chút tiếng Tây Ban Nha.',
            questions: [
              { q: 'Mai đến từ đâu?', options: ['Hà Nội', 'Madrid', 'Puebla', 'Mê-hi-cô'], answer: 0 },
              { q: 'Thầy Diego là người nước nào?', options: ['Mê-hi-cô', 'Tây Ban Nha', 'Việt Nam', 'Không rõ'], answer: 0 },
              { q: 'Carmen là người nước nào?', options: ['Tây Ban Nha', 'Việt Nam', 'Mê-hi-cô', 'Pháp'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'Soy ___ Vietnam.', options: ['de', 'en', 'a'], answer: 0, vi: 'Tôi đến từ Việt Nam.' },
              { q: 'Carmen es ___.', options: ['española', 'español', 'españolas'], answer: 0, vi: 'Carmen là người Tây Ban Nha.' },
              { q: 'Diego es ___.', options: ['mexicano', 'mexicana', 'México'], answer: 0, vi: 'Diego là người Mê-hi-cô.' },
              { pick: true, options: ['¿De dónde eres?', '¿De dónde es tú?', '¿Dónde de eres?'], answer: 0, vi: 'Bạn từ đâu đến?' },
            ],
            write: [
              { type: 'form', before: 'Ella es ', after: '.', answer: 'mexicana', hint: '(mexicano – nữ)', vi: 'Cô ấy là người Mê-hi-cô.' },
              { type: 'correct', wrong: 'Soy de españa.', answer: 'Soy de España.', vi: 'Tôi đến từ Tây Ban Nha.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── CHẶNG 3 ─────────────────────────
    {
      id: 'u3', title: 'Con số và tuổi', titleEn: 'Números', icon: '🔢',
      goal: 'Đếm từ 0 đến 20, nói số điện thoại và tuổi.',
      lessons: [
        {
          id: 'u3l1', title: 'Số 0 – 10', titleEn: 'Del cero al diez', icon: '🔟',
          goal: 'Đếm và đọc số điện thoại.',
          vocab: [
            { es: 'cero', vi: 'số không', ipa: '/ˈseɾo/', emoji: '0️⃣' },
            { es: 'uno', vi: 'một', ipa: '/ˈuno/', emoji: '1️⃣' },
            { es: 'dos', vi: 'hai', ipa: '/dos/', emoji: '2️⃣' },
            { es: 'tres', vi: 'ba', ipa: '/tɾes/', emoji: '3️⃣' },
            { es: 'cuatro', vi: 'bốn', ipa: '/ˈkwatɾo/', emoji: '4️⃣' },
            { es: 'cinco', vi: 'năm', ipa: '/ˈsiŋko/', emoji: '5️⃣' },
            { es: 'seis', vi: 'sáu', ipa: '/seis/', emoji: '6️⃣' },
            { es: 'siete', vi: 'bảy', ipa: '/ˈsjete/', emoji: '7️⃣' },
            { es: 'ocho', vi: 'tám', ipa: '/ˈot͡ʃo/', emoji: '8️⃣' },
            { es: 'nueve', vi: 'chín', ipa: '/ˈnweβe/', emoji: '9️⃣' },
            { es: 'diez', vi: 'mười', ipa: '/djes/', emoji: '🔟' },
            { es: 'número de teléfono', vi: 'số điện thoại', ipa: '/ˈnumeɾo ðe teˈlefono/', emoji: '📱' },
          ],
          grammar: {
            title: 'Đếm số và hỏi "bao nhiêu"',
            points: [
              'Đếm: <b>uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez</b>.',
              'Trước danh từ giống đực, <b>uno</b> rút thành <b>un</b>: <i>un libro</i>; trước danh từ giống cái là <b>una</b>: <i>una mesa</i>.',
              'Hỏi số điện thoại: <b>¿Cuál es tu número de teléfono?</b> Đọc từng số: <i>seis, dos, ocho…</i>',
              '<b>¿Cuántos?</b> = bao nhiêu (giống đực), <b>¿Cuántas?</b> (giống cái).',
            ],
            examples: [
              { es: 'Mi número es seis, dos, ocho, cero.', vi: 'Số của tôi là sáu, hai, tám, không.' },
              { es: '¿Cuántos libros? – Tres.', vi: 'Bao nhiêu quyển sách? – Ba.' },
            ],
          },
          sentences: [
            { es: 'Uno, dos, tres.', vi: 'Một, hai, ba.', alts: ['1, 2, 3.'] },
            { es: 'Tengo dos hermanos.', vi: 'Tôi có hai anh em.' },
            { es: '¿Cuál es tu número de teléfono?', vi: 'Số điện thoại của bạn là gì?' },
            { es: 'Son diez euros.', vi: 'Mười euro.' },
            { es: 'Hay cinco libros.', vi: 'Có năm quyển sách.' },
            { es: 'Mi número es nueve, ocho, siete.', vi: 'Số của tôi là chín, tám, bảy.' },
          ],
          reading: {
            title: 'Xin số điện thoại',
            text: 'Pedro: Ana, ¿cuál es tu número de teléfono?\nAna: Es el seis, cero, dos, cinco, ocho, uno.\nPedro: ¿Seis, cero, dos, cinco, ocho, uno?\nAna: Sí. ¿Y tu número?\nPedro: Nueve, tres, cuatro, siete, siete, cero.',
            vi: 'Pedro: Ana, số điện thoại của bạn là gì?\nAna: Là sáu, không, hai, năm, tám, một.\nPedro: Sáu, không, hai, năm, tám, một à?\nAna: Đúng. Còn số của bạn?\nPedro: Chín, ba, bốn, bảy, bảy, không.',
            questions: [
              { q: 'Số điện thoại của Ana bắt đầu bằng số mấy?', options: ['6', '9', '0', '2'], answer: 0 },
              { q: 'Số của Pedro có hai số nào giống nhau liền nhau?', options: ['7 – 7', '3 – 3', '0 – 0', '4 – 4'], answer: 0 },
              { q: '"¿Y tu número?" nghĩa là gì?', options: ['Còn số của bạn?', 'Bạn bao nhiêu tuổi?', 'Bạn tên gì?', 'Bạn ở đâu?'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'Tengo ___ libro.', options: ['un', 'uno', 'una'], answer: 0, vi: 'Tôi có một quyển sách.' },
              { q: 'Tengo ___ mesa.', options: ['una', 'un', 'uno'], answer: 0, vi: 'Tôi có một cái bàn.' },
              { q: '¿___ libros? – Tres.', options: ['Cuántos', 'Cuántas', 'Cuánto'], answer: 0, vi: 'Bao nhiêu quyển sách? – Ba.' },
              { pick: true, options: ['¿Cuál es tu número de teléfono?', '¿Cuál es tu teléfono de número?', '¿Cuál tu es número de teléfono?'], answer: 0, vi: 'Số điện thoại của bạn là gì?' },
            ],
            write: [
              { type: 'form', before: 'Cuatro más cinco son ', after: '.', answer: 'nueve', hint: '(4 + 5)', vi: 'Bốn cộng năm là chín.' },
              { type: 'correct', wrong: 'Tengo uno hermano.', answer: 'Tengo un hermano.', vi: 'Tôi có một anh trai.' },
            ],
          },
        },
        {
          id: 'u3l2', title: 'Bạn bao nhiêu tuổi?', titleEn: '¿Cuántos años tienes?', icon: '🎂',
          goal: 'Đếm đến 20, dùng tener để nói tuổi và cái mình có.',
          vocab: [
            { es: 'once', vi: 'mười một', ipa: '/ˈonse/', emoji: '🔢' },
            { es: 'doce', vi: 'mười hai', ipa: '/ˈdose/', emoji: '🕛' },
            { es: 'quince', vi: 'mười lăm', ipa: '/ˈkinse/', emoji: '🎀' },
            { es: 'dieciséis', vi: 'mười sáu', ipa: '/djesiˈseis/', emoji: '🎈' },
            { es: 'veinte', vi: 'hai mươi', ipa: '/ˈbeinte/', emoji: '🎉' },
            { es: 'año', vi: 'năm (tuổi, năm)', ipa: '/ˈaɲo/', emoji: '📆' },
            { es: 'tengo', vi: '(tôi) có', ipa: '/ˈteŋɡo/', emoji: '🤲' },
            { es: 'tienes', vi: '(bạn) có', ipa: '/ˈtjenes/', emoji: '🫴' },
            { es: 'tiene', vi: '(anh ấy/cô ấy) có', ipa: '/ˈtjene/', emoji: '👜' },
            { es: 'cumpleaños', vi: 'sinh nhật', ipa: '/kumpleˈaɲos/', emoji: '🎂' },
            { es: 'hermano', vi: 'anh/em trai', ipa: '/eɾˈmano/', emoji: '👦' },
            { es: 'hermana', vi: 'chị/em gái', ipa: '/eɾˈmana/', emoji: '👧' },
          ],
          grammar: {
            title: 'Động từ tener; nói tuổi',
            points: [
              '<b>Tener</b> = có: <b>yo tengo</b>, <b>tú tienes</b>, <b>él / ella / usted tiene</b>.',
              'Tiếng Tây Ban Nha nói tuổi bằng <b>tener</b>, không dùng ser: <b>Tengo veinte años.</b> (nghĩa đen: "tôi có 20 năm").',
              'Hỏi tuổi: <b>¿Cuántos años tienes?</b> – <b>Tengo quince años.</b>',
              'Số 11–20: once, doce, trece, catorce, quince, <b>dieciséis, diecisiete, dieciocho, diecinueve</b> (viết liền), veinte.',
            ],
            examples: [
              { es: '¿Cuántos años tienes? – Tengo doce años.', vi: 'Bạn bao nhiêu tuổi? – Mình mười hai tuổi.' },
              { es: 'Mi hermana tiene dieciséis años.', vi: 'Chị gái tôi mười sáu tuổi.' },
            ],
          },
          sentences: [
            { es: 'Tengo veinte años.', vi: 'Tôi hai mươi tuổi.', alts: ['Yo tengo veinte años.'] },
            { es: '¿Cuántos años tienes?', vi: 'Bạn bao nhiêu tuổi?' },
            { es: 'Él tiene quince años.', vi: 'Cậu ấy mười lăm tuổi.' },
            { es: 'Tengo una hermana.', vi: 'Tôi có một chị gái.' },
            { es: 'Hoy es mi cumpleaños.', vi: 'Hôm nay là sinh nhật tôi.' },
            { es: 'Mi hermano tiene once años.', vi: 'Em trai tôi mười một tuổi.' },
          ],
          reading: {
            title: 'Tiệc sinh nhật',
            text: 'Hoy es el cumpleaños de Lucía. Tiene doce años. Su hermano Pablo tiene quince años y su hermana Sara tiene veinte. Lucía tiene muchos regalos. ¡Feliz cumpleaños, Lucía!',
            vi: 'Hôm nay là sinh nhật Lucía. Cô bé mười hai tuổi. Anh trai Pablo mười lăm tuổi và chị gái Sara hai mươi tuổi. Lucía có rất nhiều quà. Chúc mừng sinh nhật Lucía!',
            questions: [
              { q: 'Lucía bao nhiêu tuổi?', options: ['12', '15', '20', '11'], answer: 0 },
              { q: 'Ai hai mươi tuổi?', options: ['Sara', 'Pablo', 'Lucía', 'Mẹ của Lucía'], answer: 0 },
              { q: '"Feliz cumpleaños" nghĩa là gì?', options: ['Chúc mừng sinh nhật', 'Chúc ngủ ngon', 'Cảm ơn nhiều', 'Hẹn gặp lại'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'Yo ___ veinte años.', options: ['tengo', 'soy', 'tiene'], answer: 0, vi: 'Tôi hai mươi tuổi.' },
              { q: '¿Cuántos años ___?', options: ['tienes', 'tengo', 'eres'], answer: 0, vi: 'Bạn bao nhiêu tuổi?' },
              { q: 'Mi hermana ___ quince años.', options: ['tiene', 'tienes', 'es'], answer: 0, vi: 'Chị tôi mười lăm tuổi.' },
              { pick: true, options: ['Tengo doce años.', 'Soy doce años.', 'Tengo doce año.'], answer: 0, vi: 'Tôi mười hai tuổi.' },
            ],
            write: [
              { type: 'form', before: 'Pablo ', after: ' dieciséis años.', answer: 'tiene', hint: '(tener)', vi: 'Pablo mười sáu tuổi.' },
              { type: 'correct', wrong: 'Yo soy veinte años.', answer: 'Yo tengo veinte años.', vi: 'Tôi hai mươi tuổi.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── CHẶNG 4 ─────────────────────────
    {
      id: 'u4', title: 'Đồ vật và màu sắc', titleEn: 'Cosas y colores', icon: '🎨',
      goal: 'Gọi tên đồ vật với el / la / un / una và miêu tả màu sắc.',
      lessons: [
        {
          id: 'u4l1', title: 'Cái này là gì?', titleEn: '¿Qué es esto?', icon: '🎒',
          goal: 'Nhận biết giống đực / giống cái và dùng mạo từ.',
          vocab: [
            { es: 'el libro', vi: 'quyển sách', ipa: '/el ˈliβɾo/', emoji: '📕' },
            { es: 'el cuaderno', vi: 'quyển vở', ipa: '/el kwaˈðeɾno/', emoji: '📓' },
            { es: 'el bolígrafo', vi: 'cây bút bi', ipa: '/el boˈliɣɾafo/', emoji: '🖊️' },
            { es: 'el lápiz', vi: 'cây bút chì', ipa: '/el ˈlapis/', emoji: '✏️' },
            { es: 'la mesa', vi: 'cái bàn', ipa: '/la ˈmesa/', emoji: '🪑' },
            { es: 'la silla', vi: 'cái ghế', ipa: '/la ˈsiʝa/', emoji: '💺' },
            { es: 'la mochila', vi: 'cái ba lô', ipa: '/la moˈt͡ʃila/', emoji: '🎒' },
            { es: 'la ventana', vi: 'cửa sổ', ipa: '/la benˈtana/', emoji: '🪟' },
            { es: 'la puerta', vi: 'cửa ra vào', ipa: '/la ˈpweɾta/', emoji: '🚪' },
            { es: 'el móvil', vi: 'điện thoại di động', ipa: '/el ˈmoβil/', emoji: '📱' },
            { es: 'esto', vi: 'cái này', ipa: '/ˈesto/', emoji: '👇' },
            { es: 'la llave', vi: 'chìa khoá', ipa: '/la ˈʝaβe/', emoji: '🔑' },
          ],
          grammar: {
            title: 'Giống đực, giống cái và mạo từ',
            points: [
              'Mọi danh từ đều có giống. Thường tận cùng <b>-o</b> là giống đực (<i>el libro</i>), <b>-a</b> là giống cái (<i>la mesa</i>). Có ngoại lệ (<i>la llave, el lápiz</i>) – hãy học từ kèm mạo từ.',
              'Mạo từ xác định ("cái…" đã biết): <b>el</b> (đực), <b>la</b> (cái). Mạo từ không xác định ("một"): <b>un</b> (đực), <b>una</b> (cái).',
              'Số nhiều: thêm <b>-s</b> sau nguyên âm (<i>libros</i>), <b>-es</b> sau phụ âm (<i>móviles</i>); <b>-z</b> đổi thành <b>-ces</b> (<i>lápices</i>). Mạo từ: <b>los / las</b>, <b>unos / unas</b>.',
              'Hỏi: <b>¿Qué es esto?</b> – <b>Es un libro.</b>',
            ],
            examples: [
              { es: '¿Qué es esto? – Es una mochila.', vi: 'Cái này là gì? – Là một cái ba lô.' },
              { es: 'Los libros están en la mesa.', vi: 'Những quyển sách ở trên bàn.' },
            ],
          },
          sentences: [
            { es: 'Es un libro.', vi: 'Đó là một quyển sách.' },
            { es: '¿Qué es esto?', vi: 'Cái này là gì?' },
            { es: 'Es una silla.', vi: 'Đó là một cái ghế.' },
            { es: 'Tengo dos lápices.', vi: 'Tôi có hai cây bút chì.' },
            { es: 'La mochila es nueva.', vi: 'Cái ba lô còn mới.' },
            { es: 'Las llaves son de Ana.', vi: 'Những chiếc chìa khoá là của Ana.' },
          ],
          reading: {
            title: 'Ba lô của Pablo',
            text: 'Esta es la mochila de Pablo. En la mochila hay un libro, dos cuadernos, tres lápices y un bolígrafo. También hay un móvil y las llaves de casa. ¡Es una mochila muy grande!',
            vi: 'Đây là ba lô của Pablo. Trong ba lô có một quyển sách, hai quyển vở, ba cây bút chì và một cây bút bi. Còn có một chiếc điện thoại và chìa khoá nhà. Thật là một cái ba lô rất to!',
            questions: [
              { q: 'Trong ba lô có mấy quyển vở?', options: ['Hai', 'Một', 'Ba', 'Không có'], answer: 0 },
              { q: 'Có bao nhiêu cây bút chì?', options: ['Ba', 'Hai', 'Một', 'Bốn'], answer: 0 },
              { q: 'Ba lô của Pablo thế nào?', options: ['Rất to', 'Rất nhỏ', 'Rất cũ', 'Màu đỏ'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'Es ___ libro.', options: ['un', 'una', 'unos'], answer: 0, vi: 'Đó là một quyển sách.' },
              { q: '___ mesa es grande.', options: ['La', 'El', 'Los'], answer: 0, vi: 'Cái bàn to.' },
              { q: 'Tengo dos ___.', options: ['lápices', 'lápizs', 'lápiz'], answer: 0, vi: 'Tôi có hai cây bút chì.' },
              { pick: true, options: ['Es una ventana.', 'Es un ventana.', 'Es una ventano.'], answer: 0, vi: 'Đó là một cửa sổ.' },
            ],
            write: [
              { type: 'form', before: '', after: ' llaves están aquí.', answer: 'Las', hint: '(mạo từ số nhiều, giống cái)', vi: 'Những chiếc chìa khoá ở đây.' },
              { type: 'correct', wrong: 'Es un mochila.', answer: 'Es una mochila.', vi: 'Đó là một cái ba lô.' },
            ],
          },
        },
        {
          id: 'u4l2', title: 'Màu sắc', titleEn: 'Los colores', icon: '🌈',
          goal: 'Nói màu sắc; tính từ hoà hợp giống và số với danh từ.',
          vocab: [
            { es: 'rojo', vi: 'màu đỏ', ipa: '/ˈroxo/', emoji: '🔴' },
            { es: 'azul', vi: 'màu xanh dương', ipa: '/aˈsul/', emoji: '🔵' },
            { es: 'verde', vi: 'màu xanh lá', ipa: '/ˈbeɾðe/', emoji: '🟢' },
            { es: 'amarillo', vi: 'màu vàng', ipa: '/amaˈɾiʝo/', emoji: '🟡' },
            { es: 'negro', vi: 'màu đen', ipa: '/ˈneɣɾo/', emoji: '⚫' },
            { es: 'blanco', vi: 'màu trắng', ipa: '/ˈblaŋko/', emoji: '⚪' },
            { es: 'rosa', vi: 'màu hồng', ipa: '/ˈrosa/', emoji: '🩷' },
            { es: 'gris', vi: 'màu xám', ipa: '/ɡɾis/', emoji: '🩶' },
            { es: 'marrón', vi: 'màu nâu', ipa: '/maˈron/', emoji: '🟤' },
            { es: 'grande', vi: 'to, lớn', ipa: '/ˈɡɾande/', emoji: '🐘' },
            { es: 'pequeño', vi: 'nhỏ, bé', ipa: '/peˈkeɲo/', emoji: '🐭' },
            { es: 'el coche', vi: 'xe ô tô', ipa: '/el ˈkot͡ʃe/', emoji: '🚗' },
          ],
          grammar: {
            title: 'Tính từ đứng sau danh từ và hoà hợp',
            points: [
              'Tính từ thường đứng <b>sau</b> danh từ: <i>un coche <b>rojo</b></i> (một chiếc xe đỏ).',
              'Tính từ đổi theo giống: <i>el libro roj<b>o</b></i> – <i>la mesa roj<b>a</b></i>. Tính từ tận cùng <b>-e</b> hoặc phụ âm (verde, azul, gris) giữ nguyên.',
              'Tính từ đổi theo số: <i>los coches roj<b>os</b></i>, <i>las sillas verde<b>s</b></i>, <i>los lápices azul<b>es</b></i>.',
              'Hỏi màu: <b>¿De qué color es?</b> – <b>Es azul.</b>',
            ],
            examples: [
              { es: '¿De qué color es el coche? – Es negro.', vi: 'Chiếc xe màu gì? – Màu đen.' },
              { es: 'Tengo una mochila roja y dos libros azules.', vi: 'Tôi có một ba lô màu đỏ và hai quyển sách màu xanh.' },
            ],
          },
          sentences: [
            { es: 'El coche es rojo.', vi: 'Chiếc xe màu đỏ.' },
            { es: 'La casa es blanca.', vi: 'Ngôi nhà màu trắng.' },
            { es: '¿De qué color es tu mochila?', vi: 'Ba lô của bạn màu gì?' },
            { es: 'Tengo un gato negro.', vi: 'Tôi có một con mèo đen.' },
            { es: 'Las flores son amarillas.', vi: 'Những bông hoa màu vàng.' },
            { es: 'Es una mesa pequeña.', vi: 'Đó là một cái bàn nhỏ.' },
          ],
          reading: {
            title: 'Phòng của Sara',
            text: 'La habitación de Sara es pequeña pero bonita. La cama es blanca y la silla es azul. En la mesa hay un libro rojo y dos lápices verdes. Su gato es gris y negro.',
            vi: 'Phòng của Sara nhỏ nhưng xinh. Cái giường màu trắng và cái ghế màu xanh dương. Trên bàn có một quyển sách đỏ và hai cây bút chì xanh lá. Con mèo của cô ấy màu xám và đen.',
            questions: [
              { q: 'Cái ghế màu gì?', options: ['Xanh dương', 'Trắng', 'Đỏ', 'Xanh lá'], answer: 0 },
              { q: 'Phòng của Sara thế nào?', options: ['Nhỏ nhưng xinh', 'To và đẹp', 'Nhỏ và tối', 'To nhưng cũ'], answer: 0 },
              { q: 'Những cây bút chì màu gì?', options: ['Xanh lá', 'Đỏ', 'Đen', 'Xám'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'La mesa es ___.', options: ['roja', 'rojo', 'rojos'], answer: 0, vi: 'Cái bàn màu đỏ.' },
              { q: 'Los coches son ___.', options: ['blancos', 'blanco', 'blancas'], answer: 0, vi: 'Những chiếc xe màu trắng.' },
              { q: 'Tengo dos libros ___.', options: ['azules', 'azuls', 'azul'], answer: 0, vi: 'Tôi có hai quyển sách màu xanh dương.' },
              { pick: true, options: ['Tengo un coche negro.', 'Tengo un negro coche.', 'Tengo una coche negra.'], answer: 0, vi: 'Tôi có một chiếc xe màu đen.' },
            ],
            write: [
              { type: 'form', before: 'La casa es ', after: '.', answer: 'pequeña', hint: '(pequeño)', vi: 'Ngôi nhà nhỏ.' },
              { type: 'correct', wrong: 'Las sillas son negro.', answer: 'Las sillas son negras.', vi: 'Những cái ghế màu đen.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── CHẶNG 5 ─────────────────────────
    {
      id: 'u5', title: 'Gia đình', titleEn: 'La familia', icon: '👨‍👩‍👧',
      goal: 'Giới thiệu các thành viên gia đình và miêu tả họ.',
      lessons: [
        {
          id: 'u5l1', title: 'Gia đình tôi', titleEn: 'Mi familia', icon: '🏡',
          goal: 'Dùng tính từ sở hữu mi / tu / su.',
          vocab: [
            { es: 'la familia', vi: 'gia đình', ipa: '/la faˈmilja/', emoji: '👨‍👩‍👧' },
            { es: 'el padre', vi: 'bố', ipa: '/el ˈpaðɾe/', emoji: '👨' },
            { es: 'la madre', vi: 'mẹ', ipa: '/la ˈmaðɾe/', emoji: '👩' },
            { es: 'los padres', vi: 'bố mẹ', ipa: '/los ˈpaðɾes/', emoji: '👫' },
            { es: 'el hijo', vi: 'con trai', ipa: '/el ˈixo/', emoji: '👦' },
            { es: 'la hija', vi: 'con gái', ipa: '/la ˈixa/', emoji: '👧' },
            { es: 'el abuelo', vi: 'ông', ipa: '/el aˈβwelo/', emoji: '👴' },
            { es: 'la abuela', vi: 'bà', ipa: '/la aˈβwela/', emoji: '👵' },
            { es: 'el tío', vi: 'chú, bác, cậu', ipa: '/el ˈtio/', emoji: '🧔' },
            { es: 'la tía', vi: 'cô, dì', ipa: '/la ˈtia/', emoji: '👩‍🦰' },
            { es: 'el primo', vi: 'anh/em họ (nam)', ipa: '/el ˈpɾimo/', emoji: '🧒' },
            { es: 'mi', vi: 'của tôi', ipa: '/mi/', emoji: '🫶' },
          ],
          grammar: {
            title: 'Tính từ sở hữu mi, tu, su',
            points: [
              '<b>mi</b> = của tôi, <b>tu</b> = của bạn, <b>su</b> = của anh ấy / cô ấy / ông bà (usted) / họ. Đứng <b>trước</b> danh từ.',
              'Danh từ số nhiều thì thêm <b>-s</b>: <b>mis</b> padres, <b>tus</b> hermanos, <b>sus</b> hijos.',
              'Chú ý dấu: <b>tu</b> (của bạn) không dấu; <b>tú</b> (bạn) có dấu.',
              'Sở hữu của người cụ thể dùng <b>de</b>: <i>la madre <b>de</b> Ana</i> = mẹ của Ana.',
            ],
            examples: [
              { es: 'Mis padres son de Hue.', vi: 'Bố mẹ tôi là người Huế.' },
              { es: '¿Cómo se llama tu hermano? – Se llama Luis.', vi: 'Anh trai bạn tên gì? – Anh ấy tên Luis.' },
            ],
          },
          sentences: [
            { es: 'Esta es mi familia.', vi: 'Đây là gia đình tôi.' },
            { es: 'Mi padre se llama Juan.', vi: 'Bố tôi tên là Juan.' },
            { es: 'Mis abuelos son muy simpáticos.', vi: 'Ông bà tôi rất dễ mến.' },
            { es: '¿Cómo se llama tu madre?', vi: 'Mẹ bạn tên là gì?' },
            { es: 'Ana es la hija de Carmen.', vi: 'Ana là con gái của Carmen.' },
            { es: 'Su tío tiene dos hijos.', vi: 'Chú của anh ấy có hai người con trai.' },
          ],
          reading: {
            title: 'Gia đình của Diego',
            text: 'Me llamo Diego. En mi familia somos cinco: mi padre Juan, mi madre Rosa, mi hermana Elena, mi abuela Carmen y yo. Mi tío Pedro vive en Madrid con sus dos hijos, mis primos.',
            vi: 'Mình tên là Diego. Gia đình mình có năm người: bố mình là Juan, mẹ là Rosa, em gái Elena, bà Carmen và mình. Chú Pedro sống ở Madrid với hai con trai, là anh em họ của mình.',
            questions: [
              { q: 'Gia đình Diego có mấy người?', options: ['Năm', 'Bốn', 'Ba', 'Sáu'], answer: 0 },
              { q: 'Mẹ của Diego tên gì?', options: ['Rosa', 'Elena', 'Carmen', 'Ana'], answer: 0 },
              { q: 'Chú Pedro sống ở đâu?', options: ['Madrid', 'Mê-hi-cô', 'Cùng nhà Diego', 'Không rõ'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '___ padres son de Hue.', options: ['Mis', 'Mi', 'Tu'], answer: 0, vi: 'Bố mẹ tôi là người Huế.' },
              { q: '¿Cómo se llama ___ madre?', options: ['tu', 'tú', 'tus'], answer: 0, vi: 'Mẹ bạn tên là gì?' },
              { q: 'Ana es la hija ___ Carmen.', options: ['de', 'su', 'en'], answer: 0, vi: 'Ana là con gái của Carmen.' },
              { pick: true, options: ['Sus hijos son altos.', 'Su hijos son altos.', 'Sus hijos es altos.'], answer: 0, vi: 'Các con trai của ông ấy cao.' },
            ],
            write: [
              { type: 'form', before: '', after: ' abuelos viven en Hanói.', answer: 'Mis', hint: '(của tôi, số nhiều)', vi: 'Ông bà tôi sống ở Hà Nội.' },
              { type: 'correct', wrong: 'Tú padre es médico.', answer: 'Tu padre es médico.', vi: 'Bố bạn là bác sĩ.' },
            ],
          },
        },
        {
          id: 'u5l2', title: 'Họ trông thế nào?', titleEn: '¿Cómo es?', icon: '🧑',
          goal: 'Miêu tả ngoại hình và tính cách với ser + tính từ.',
          vocab: [
            { es: 'alto', vi: 'cao', ipa: '/ˈalto/', emoji: '🦒' },
            { es: 'bajo', vi: 'thấp', ipa: '/ˈbaxo/', emoji: '🐧' },
            { es: 'joven', vi: 'trẻ', ipa: '/ˈxoβen/', emoji: '🧑' },
            { es: 'mayor', vi: 'lớn tuổi', ipa: '/maˈʝoɾ/', emoji: '🧓' },
            { es: 'guapo', vi: 'đẹp trai, xinh', ipa: '/ˈɡwapo/', emoji: '😍' },
            { es: 'simpático', vi: 'dễ mến, thân thiện', ipa: '/simˈpatiko/', emoji: '😊' },
            { es: 'divertido', vi: 'vui tính', ipa: '/diβeɾˈtiðo/', emoji: '🤪' },
            { es: 'serio', vi: 'nghiêm túc', ipa: '/ˈseɾjo/', emoji: '😐' },
            { es: 'inteligente', vi: 'thông minh', ipa: '/inteliˈxente/', emoji: '🧠' },
            { es: 'el pelo', vi: 'tóc', ipa: '/el ˈpelo/', emoji: '💇' },
            { es: 'los ojos', vi: 'đôi mắt', ipa: '/los ˈoxos/', emoji: '👀' },
            { es: 'muy', vi: 'rất', ipa: '/mui/', emoji: '➕' },
          ],
          grammar: {
            title: 'Ser + tính từ; số nhiều của ser',
            points: [
              'Miêu tả đặc điểm (ngoại hình, tính cách) dùng <b>ser</b>: <i>Mi padre <b>es</b> alto.</i>',
              'Ser số nhiều: <b>nosotros somos</b>, <b>vosotros sois</b> (ở Tây Ban Nha), <b>ellos / ellas / ustedes son</b>.',
              'Tính từ hoà hợp với người được tả: <i>Él es alt<b>o</b>. Ella es alt<b>a</b>. Ellos son alt<b>os</b>.</i> Tính từ tận cùng <b>-e</b> (inteligente) chỉ đổi số.',
              'Tóc và mắt dùng <b>tener</b>: <i>Tiene el pelo negro y los ojos marrones.</i> Hỏi: <b>¿Cómo es tu hermana?</b>',
            ],
            examples: [
              { es: '¿Cómo es tu madre? – Es alta y muy simpática.', vi: 'Mẹ bạn trông thế nào? – Mẹ cao và rất dễ mến.' },
              { es: 'Mis hermanos son divertidos.', vi: 'Các anh em tôi rất vui tính.' },
            ],
          },
          sentences: [
            { es: 'Mi padre es alto.', vi: 'Bố tôi cao.' },
            { es: 'Mi abuela es muy simpática.', vi: 'Bà tôi rất dễ mến.' },
            { es: 'Ellos son jóvenes.', vi: 'Họ còn trẻ.' },
            { es: 'Tiene el pelo negro.', vi: 'Cô ấy có tóc đen.' },
            { es: 'Somos estudiantes.', vi: 'Chúng tôi là sinh viên.', alts: ['Nosotros somos estudiantes.'] },
            { es: '¿Cómo es tu hermano?', vi: 'Anh trai bạn trông thế nào?' },
          ],
          reading: {
            title: 'Bạn thân của tôi',
            text: 'Mi mejor amiga se llama Lucía. Es baja y muy guapa. Tiene el pelo largo y los ojos verdes. Es inteligente y muy divertida, pero en clase es seria. Sus padres son profesores.',
            vi: 'Bạn thân nhất của mình tên là Lucía. Cô ấy thấp và rất xinh. Cô ấy có tóc dài và mắt màu xanh lá. Cô ấy thông minh và rất vui tính, nhưng trong lớp thì nghiêm túc. Bố mẹ cô ấy là giáo viên.',
            questions: [
              { q: 'Lucía có đôi mắt màu gì?', options: ['Xanh lá', 'Nâu', 'Đen', 'Xanh dương'], answer: 0 },
              { q: 'Trong lớp Lucía thế nào?', options: ['Nghiêm túc', 'Vui tính', 'Lười', 'Buồn'], answer: 0 },
              { q: 'Bố mẹ Lucía làm nghề gì?', options: ['Giáo viên', 'Bác sĩ', 'Sinh viên', 'Không rõ'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'Mi madre es ___.', options: ['alta', 'alto', 'altas'], answer: 0, vi: 'Mẹ tôi cao.' },
              { q: 'Nosotros ___ estudiantes.', options: ['somos', 'son', 'sois'], answer: 0, vi: 'Chúng tôi là sinh viên.' },
              { q: 'Mis abuelos ___ muy simpáticos.', options: ['son', 'es', 'somos'], answer: 0, vi: 'Ông bà tôi rất dễ mến.' },
              { pick: true, options: ['Tiene el pelo negro.', 'Es el pelo negro.', 'Tiene la pelo negra.'], answer: 0, vi: 'Anh ấy có tóc đen.' },
            ],
            write: [
              { type: 'form', before: 'Mis hermanas son muy ', after: '.', answer: 'divertidas', hint: '(divertido)', vi: 'Các chị em tôi rất vui tính.' },
              { type: 'correct', wrong: 'Ella es alto y simpática.', answer: 'Ella es alta y simpática.', vi: 'Cô ấy cao và dễ mến.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── CHẶNG 6 ─────────────────────────
    {
      id: 'u6', title: 'Đồ ăn và thức uống', titleEn: 'Comida y bebida', icon: '🍽️',
      goal: 'Nói món mình thích, gọi món và hỏi giá.',
      lessons: [
        {
          id: 'u6l1', title: 'Tôi thích…', titleEn: 'Me gusta…', icon: '😋',
          goal: 'Nói thích / không thích với me gusta và me gustan.',
          vocab: [
            { es: 'el pan', vi: 'bánh mì', ipa: '/el pan/', emoji: '🍞' },
            { es: 'el arroz', vi: 'cơm, gạo', ipa: '/el aˈros/', emoji: '🍚' },
            { es: 'la carne', vi: 'thịt', ipa: '/la ˈkaɾne/', emoji: '🥩' },
            { es: 'el pescado', vi: 'cá (món ăn)', ipa: '/el pesˈkaðo/', emoji: '🐟' },
            { es: 'el pollo', vi: 'thịt gà', ipa: '/el ˈpoʝo/', emoji: '🍗' },
            { es: 'la fruta', vi: 'hoa quả', ipa: '/la ˈfɾuta/', emoji: '🍎' },
            { es: 'la leche', vi: 'sữa', ipa: '/la ˈlet͡ʃe/', emoji: '🥛' },
            { es: 'el agua', vi: 'nước', ipa: '/el ˈaɣwa/', emoji: '💧' },
            { es: 'el huevo', vi: 'quả trứng', ipa: '/el ˈweβo/', emoji: '🥚' },
            { es: 'el queso', vi: 'phô mai', ipa: '/el ˈkeso/', emoji: '🧀' },
            { es: 'me gusta', vi: 'tôi thích (một thứ)', ipa: '/me ˈɣusta/', emoji: '❤️' },
            { es: 'me gustan', vi: 'tôi thích (nhiều thứ)', ipa: '/me ˈɣustan/', emoji: '💕' },
          ],
          grammar: {
            title: 'Me gusta / me gustan',
            points: [
              '<b>Gustar</b> nghĩa đen là "làm (ai) thích": thứ được thích là chủ ngữ. Một thứ: <b>me gusta</b> el pan. Nhiều thứ: <b>me gustan</b> las frutas.',
              'Với động từ dùng <b>gusta</b>: <i>Me gusta comer.</i>',
              'Phủ định: <b>no</b> đứng trước: <i><b>No</b> me gusta el pescado.</i>',
              'Người thích: <b>me</b> (tôi), <b>te</b> (bạn), <b>le</b> (anh ấy / cô ấy / ông bà). Hỏi: <b>¿Te gusta…?</b> Đáp: <b>A mí también</b> (tôi cũng vậy).',
              '<i>el agua</i> là danh từ giống cái nhưng dùng <b>el</b> vì bắt đầu bằng âm "a" nhấn: <i>el agua fría</i>.',
            ],
            examples: [
              { es: '¿Te gusta el queso? – Sí, me gusta mucho.', vi: 'Bạn có thích phô mai không? – Có, mình rất thích.' },
              { es: 'No me gustan los huevos.', vi: 'Tôi không thích trứng.' },
            ],
          },
          sentences: [
            { es: 'Me gusta el arroz.', vi: 'Tôi thích cơm.' },
            { es: 'Me gustan las frutas.', vi: 'Tôi thích hoa quả.' },
            { es: 'No me gusta la leche.', vi: 'Tôi không thích sữa.' },
            { es: '¿Te gusta el pollo?', vi: 'Bạn có thích thịt gà không?' },
            { es: 'A Ana le gusta el pescado.', vi: 'Ana thích cá.' },
            { es: 'Me gusta mucho el pan.', vi: 'Tôi rất thích bánh mì.' },
          ],
          reading: {
            title: 'Bữa sáng',
            text: 'Por la mañana me gusta tomar pan con queso y un vaso de leche. A mi hermano no le gusta la leche; le gustan los huevos y la fruta. A mi madre le gusta el café.',
            vi: 'Buổi sáng mình thích ăn bánh mì với phô mai và một cốc sữa. Em trai mình không thích sữa; em ấy thích trứng và hoa quả. Mẹ mình thích cà phê.',
            questions: [
              { q: 'Người viết thích ăn gì buổi sáng?', options: ['Bánh mì với phô mai', 'Trứng', 'Cơm', 'Hoa quả'], answer: 0 },
              { q: 'Em trai không thích gì?', options: ['Sữa', 'Trứng', 'Hoa quả', 'Bánh mì'], answer: 0 },
              { q: 'Mẹ thích gì?', options: ['Cà phê', 'Sữa', 'Phô mai', 'Nước'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'Me ___ las frutas.', options: ['gustan', 'gusta', 'gusto'], answer: 0, vi: 'Tôi thích hoa quả.' },
              { q: 'Me ___ el pan.', options: ['gusta', 'gustan', 'gusto'], answer: 0, vi: 'Tôi thích bánh mì.' },
              { q: '¿___ gusta el pollo?', options: ['Te', 'Tú', 'Tu'], answer: 0, vi: 'Bạn có thích thịt gà không?' },
              { pick: true, options: ['No me gusta el pescado.', 'Me no gusta el pescado.', 'No me gustan el pescado.'], answer: 0, vi: 'Tôi không thích cá.' },
            ],
            write: [
              { type: 'form', before: 'A Pedro ', after: ' gustan los huevos.', answer: 'le', hint: '(anh ấy)', vi: 'Pedro thích trứng.' },
              { type: 'correct', wrong: 'Me gusta los huevos.', answer: 'Me gustan los huevos.', vi: 'Tôi thích trứng.' },
            ],
          },
        },
        {
          id: 'u6l2', title: 'Ở quán ăn', titleEn: 'En el restaurante', icon: '🍴',
          goal: 'Gọi món với quiero / quisiera và hỏi giá.',
          vocab: [
            { es: 'el café', vi: 'cà phê', ipa: '/el kaˈfe/', emoji: '☕' },
            { es: 'el té', vi: 'trà', ipa: '/el te/', emoji: '🍵' },
            { es: 'el zumo', vi: 'nước ép', ipa: '/el ˈsumo/', emoji: '🧃', alts: ['el jugo'] },
            { es: 'la cuenta', vi: 'hoá đơn', ipa: '/la ˈkwenta/', emoji: '🧾' },
            { es: 'el menú', vi: 'thực đơn', ipa: '/el meˈnu/', emoji: '📋' },
            { es: 'el camarero', vi: 'người phục vụ', ipa: '/el kamaˈɾeɾo/', emoji: '🤵' },
            { es: 'quiero', vi: '(tôi) muốn', ipa: '/ˈkjeɾo/', emoji: '🙋' },
            { es: 'quisiera', vi: 'tôi muốn (lịch sự)', ipa: '/kiˈsjeɾa/', emoji: '🎩' },
            { es: '¿cuánto cuesta?', vi: 'giá bao nhiêu?', ipa: '/ˈkwanto ˈkwesta/', emoji: '💶' },
            { es: 'el euro', vi: 'đồng euro', ipa: '/el ˈewɾo/', emoji: '💶' },
            { es: 'la sopa', vi: 'món súp', ipa: '/la ˈsopa/', emoji: '🍲' },
            { es: 'para mí', vi: 'cho tôi', ipa: '/ˈpaɾa mi/', emoji: '👈' },
          ],
          grammar: {
            title: 'Gọi món và hỏi giá',
            points: [
              '<b>Quiero</b> + món = tôi muốn… Lịch sự hơn: <b>Quisiera</b> un café. Có thể nói ngắn: <b>Para mí, una sopa.</b>',
              'Hỏi giá một thứ: <b>¿Cuánto cuesta?</b> Nhiều thứ: <b>¿Cuánto cuestan?</b> Tính tiền: <b>La cuenta, por favor.</b>',
              'Trả lời giá: <b>Cuesta</b> tres euros. / <b>Son</b> diez euros (tổng cộng).',
              'Ở Tây Ban Nha nói <b>zumo</b>, ở Mỹ Latinh nói <b>jugo</b> (nước ép).',
            ],
            examples: [
              { es: 'Quisiera un té, por favor.', vi: 'Cho tôi một tách trà.' },
              { es: '¿Cuánto cuesta la sopa? – Cuesta cinco euros.', vi: 'Món súp giá bao nhiêu? – Năm euro.' },
            ],
          },
          sentences: [
            { es: 'Quiero un café, por favor.', vi: 'Tôi muốn một cà phê.' },
            { es: 'La cuenta, por favor.', vi: 'Cho tôi xin hoá đơn.' },
            { es: '¿Cuánto cuesta el zumo?', vi: 'Nước ép giá bao nhiêu?' },
            { es: 'Para mí, una sopa.', vi: 'Cho tôi một món súp.' },
            { es: 'Son ocho euros.', vi: 'Tất cả tám euro.' },
            { es: 'El menú, por favor.', vi: 'Cho tôi xem thực đơn.' },
          ],
          reading: {
            title: 'Gọi món',
            text: 'Camarero: Buenas tardes. ¿Qué quieren?\nAna: Para mí, una sopa y un zumo de naranja.\nLuis: Yo quisiera pollo con arroz y un agua.\nCamarero: Muy bien.\nLuis: ¿Cuánto cuesta todo?\nCamarero: Son quince euros.',
            vi: 'Phục vụ: Chào buổi chiều. Hai bạn dùng gì?\nAna: Cho tôi một súp và một nước cam.\nLuis: Tôi muốn gà với cơm và một chai nước.\nPhục vụ: Vâng.\nLuis: Tất cả bao nhiêu tiền?\nPhục vụ: Mười lăm euro.',
            questions: [
              { q: 'Ana gọi món gì?', options: ['Súp và nước cam', 'Gà với cơm', 'Cà phê', 'Bánh mì'], answer: 0 },
              { q: 'Luis uống gì?', options: ['Nước', 'Nước cam', 'Trà', 'Cà phê'], answer: 0 },
              { q: 'Tổng cộng bao nhiêu tiền?', options: ['15 euro', '5 euro', '50 euro', '10 euro'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '¿Cuánto ___ el café?', options: ['cuesta', 'cuestan', 'cuento'], answer: 0, vi: 'Cà phê giá bao nhiêu?' },
              { q: '¿Cuánto ___ los zumos?', options: ['cuestan', 'cuesta', 'cuestas'], answer: 0, vi: 'Những ly nước ép giá bao nhiêu?' },
              { q: 'La ___, por favor.', options: ['cuenta', 'cuesta', 'cuánto'], answer: 0, vi: 'Cho tôi xin hoá đơn.' },
              { pick: true, options: ['Quisiera un té, por favor.', 'Quisiera una té, por favor.', 'Quiero por favor un té.'], answer: 0, vi: 'Cho tôi một tách trà.' },
            ],
            write: [
              { type: 'form', before: '', after: ' un café, por favor.', answer: 'Quiero', hint: '(querer – yo)', vi: 'Tôi muốn một cà phê.' },
              { type: 'correct', wrong: '¿Cuánto cuestan la sopa?', answer: '¿Cuánto cuesta la sopa?', vi: 'Món súp giá bao nhiêu?' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── CHẶNG 7 ─────────────────────────
    {
      id: 'u7', title: 'Một ngày của tôi', titleEn: 'Mi día', icon: '📅',
      goal: 'Nói việc làm hằng ngày với động từ ở thì hiện tại.',
      lessons: [
        {
          id: 'u7l1', title: 'Tôi học, tôi làm việc', titleEn: 'Verbos en -ar', icon: '💼',
          goal: 'Chia động từ đuôi -ar ở thì hiện tại; câu phủ định với no.',
          vocab: [
            { es: 'hablar', vi: 'nói (một ngôn ngữ)', ipa: '/aˈβlaɾ/', emoji: '🗣️' },
            { es: 'trabajar', vi: 'làm việc', ipa: '/tɾaβaˈxaɾ/', emoji: '💼' },
            { es: 'estudiar', vi: 'học', ipa: '/estuˈðjaɾ/', emoji: '📚' },
            { es: 'escuchar', vi: 'nghe', ipa: '/eskuˈt͡ʃaɾ/', emoji: '🎧' },
            { es: 'cocinar', vi: 'nấu ăn', ipa: '/kosiˈnaɾ/', emoji: '🍳' },
            { es: 'caminar', vi: 'đi bộ', ipa: '/kamiˈnaɾ/', emoji: '🚶' },
            { es: 'tomar', vi: 'uống; cầm, lấy', ipa: '/toˈmaɾ/', emoji: '🥤' },
            { es: 'mirar', vi: 'nhìn, xem', ipa: '/miˈɾaɾ/', emoji: '👀' },
            { es: 'la música', vi: 'âm nhạc', ipa: '/la ˈmusika/', emoji: '🎵' },
            { es: 'la oficina', vi: 'văn phòng', ipa: '/la ofiˈsina/', emoji: '🏢' },
            { es: 'la televisión', vi: 'ti vi', ipa: '/la teleβiˈsjon/', emoji: '📺' },
            { es: 'mucho', vi: 'nhiều', ipa: '/ˈmut͡ʃo/', emoji: '📈' },
          ],
          grammar: {
            title: 'Động từ -ar ở thì hiện tại',
            points: [
              'Bỏ đuôi <b>-ar</b> rồi thêm đuôi theo ngôi. <b>hablar</b>: yo habl<b>o</b>, tú habl<b>as</b>, él / ella / usted habl<b>a</b>, nosotros habl<b>amos</b>, vosotros habl<b>áis</b>, ellos / ustedes habl<b>an</b>.',
              'Vì đuôi đã cho biết ngôi nên thường bỏ chủ ngữ: <i>Trabajo en una oficina.</i>',
              'Phủ định: đặt <b>no</b> ngay trước động từ: <i>No hablo inglés.</i>',
              'Câu hỏi có / không chỉ cần lên giọng và thêm ¿ ?: <i>¿Hablas español?</i>',
            ],
            examples: [
              { es: '¿Hablas español? – Sí, hablo un poco.', vi: 'Bạn nói tiếng Tây Ban Nha không? – Có, mình nói một chút.' },
              { es: 'Mis padres trabajan en un hospital.', vi: 'Bố mẹ tôi làm việc ở một bệnh viện.' },
            ],
          },
          sentences: [
            { es: 'Hablo vietnamita y español.', vi: 'Tôi nói tiếng Việt và tiếng Tây Ban Nha.', alts: ['Yo hablo vietnamita y español.'] },
            { es: 'Mi madre trabaja en una oficina.', vi: 'Mẹ tôi làm việc ở một văn phòng.' },
            { es: 'Estudiamos español.', vi: 'Chúng tôi học tiếng Tây Ban Nha.', alts: ['Nosotros estudiamos español.'] },
            { es: 'No miro la televisión.', vi: 'Tôi không xem ti vi.' },
            { es: '¿Escuchas música?', vi: 'Bạn có nghe nhạc không?' },
            { es: 'Ellos cocinan muy bien.', vi: 'Họ nấu ăn rất ngon.' },
          ],
          reading: {
            title: 'Gia đình bận rộn',
            text: 'Mi padre trabaja en una oficina y mi madre trabaja en un hospital. Mi hermano y yo estudiamos en la universidad. Por la noche cocinamos juntos y escuchamos música. No miramos mucho la televisión.',
            vi: 'Bố mình làm việc ở văn phòng và mẹ làm ở bệnh viện. Anh trai và mình học ở trường đại học. Buổi tối cả nhà cùng nấu ăn và nghe nhạc. Nhà mình không xem ti vi nhiều.',
            questions: [
              { q: 'Mẹ làm việc ở đâu?', options: ['Bệnh viện', 'Văn phòng', 'Trường học', 'Nhà hàng'], answer: 0 },
              { q: 'Buổi tối cả nhà làm gì?', options: ['Nấu ăn và nghe nhạc', 'Xem ti vi', 'Đi bộ', 'Học bài'], answer: 0 },
              { q: 'Anh trai và người viết làm gì?', options: ['Học đại học', 'Làm ở văn phòng', 'Làm ở bệnh viện', 'Nấu ăn ở nhà hàng'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'Yo ___ español.', options: ['hablo', 'habla', 'hablas'], answer: 0, vi: 'Tôi nói tiếng Tây Ban Nha.' },
              { q: 'Nosotros ___ en Hanói.', options: ['trabajamos', 'trabajan', 'trabajo'], answer: 0, vi: 'Chúng tôi làm việc ở Hà Nội.' },
              { q: '¿Tú ___ música?', options: ['escuchas', 'escucha', 'escucho'], answer: 0, vi: 'Bạn có nghe nhạc không?' },
              { pick: true, options: ['No hablo inglés.', 'Hablo no inglés.', 'No hablas inglés yo.'], answer: 0, vi: 'Tôi không nói tiếng Anh.' },
            ],
            write: [
              { type: 'form', before: 'Mis padres ', after: ' en un hospital.', answer: 'trabajan', hint: '(trabajar)', vi: 'Bố mẹ tôi làm việc ở bệnh viện.' },
              { type: 'correct', wrong: 'Ella cocinar muy bien.', answer: 'Ella cocina muy bien.', vi: 'Cô ấy nấu ăn rất ngon.' },
            ],
          },
        },
        {
          id: 'u7l2', title: 'Ăn, uống, sống', titleEn: 'Verbos en -er, -ir', icon: '🏠',
          goal: 'Chia động từ đuôi -er và -ir ở thì hiện tại.',
          vocab: [
            { es: 'comer', vi: 'ăn', ipa: '/koˈmeɾ/', emoji: '🍽️' },
            { es: 'beber', vi: 'uống', ipa: '/beˈβeɾ/', emoji: '🍹' },
            { es: 'leer', vi: 'đọc', ipa: '/leˈeɾ/', emoji: '📖' },
            { es: 'aprender', vi: 'học (được), học hỏi', ipa: '/apɾenˈdeɾ/', emoji: '💡' },
            { es: 'vivir', vi: 'sống', ipa: '/biˈβiɾ/', emoji: '🏡' },
            { es: 'escribir', vi: 'viết', ipa: '/eskɾiˈβiɾ/', emoji: '✍️' },
            { es: 'abrir', vi: 'mở', ipa: '/aˈβɾiɾ/', emoji: '📂' },
            { es: 'el periódico', vi: 'tờ báo', ipa: '/el peˈɾjoðiko/', emoji: '📰' },
            { es: 'la carta', vi: 'lá thư', ipa: '/la ˈkaɾta/', emoji: '✉️' },
            { es: 'siempre', vi: 'luôn luôn', ipa: '/ˈsjempɾe/', emoji: '🔁' },
            { es: 'a veces', vi: 'thỉnh thoảng', ipa: '/a ˈβeses/', emoji: '🔀' },
            { es: 'nunca', vi: 'không bao giờ', ipa: '/ˈnuŋka/', emoji: '🚫' },
          ],
          grammar: {
            title: 'Động từ -er và -ir; trạng từ tần suất',
            points: [
              '<b>comer</b> (-er): com<b>o</b>, com<b>es</b>, com<b>e</b>, com<b>emos</b>, com<b>éis</b>, com<b>en</b>.',
              '<b>vivir</b> (-ir): viv<b>o</b>, viv<b>es</b>, viv<b>e</b>, viv<b>imos</b>, viv<b>ís</b>, viv<b>en</b>. Chỉ khác -er ở ngôi nosotros và vosotros.',
              'Tần suất: <b>siempre</b> (luôn luôn), <b>a veces</b> (thỉnh thoảng), <b>nunca</b> (không bao giờ). <i>Nunca bebo café</i> = <i>No bebo café nunca</i>.',
              'Hỏi nơi ở: <b>¿Dónde vives?</b> – <b>Vivo en Hanói.</b>',
            ],
            examples: [
              { es: '¿Dónde vives? – Vivo en Da Nang.', vi: 'Bạn sống ở đâu? – Mình sống ở Đà Nẵng.' },
              { es: 'Siempre leo el periódico por la mañana.', vi: 'Tôi luôn đọc báo vào buổi sáng.' },
            ],
          },
          sentences: [
            { es: 'Vivo en Hanói.', vi: 'Tôi sống ở Hà Nội.', alts: ['Yo vivo en Hanói.'] },
            { es: 'Comemos arroz todos los días.', vi: 'Chúng tôi ăn cơm mỗi ngày.' },
            { es: 'Nunca bebo café.', vi: 'Tôi không bao giờ uống cà phê.' },
            { es: 'Ella escribe una carta.', vi: 'Cô ấy viết một lá thư.' },
            { es: '¿Dónde vives?', vi: 'Bạn sống ở đâu?' },
            { es: 'A veces leo en el parque.', vi: 'Thỉnh thoảng tôi đọc sách ở công viên.' },
          ],
          reading: {
            title: 'Ông của tôi',
            text: 'Mi abuelo vive en un pueblo pequeño. Siempre lee el periódico y bebe té por la mañana. A veces escribe cartas a sus amigos. Nunca come carne; come pescado y verduras. Ahora aprende a usar el móvil.',
            vi: 'Ông mình sống ở một ngôi làng nhỏ. Sáng nào ông cũng đọc báo và uống trà. Thỉnh thoảng ông viết thư cho bạn bè. Ông không bao giờ ăn thịt; ông ăn cá và rau. Bây giờ ông đang học dùng điện thoại.',
            questions: [
              { q: 'Ông thường uống gì buổi sáng?', options: ['Trà', 'Cà phê', 'Sữa', 'Nước ép'], answer: 0 },
              { q: 'Ông không bao giờ ăn gì?', options: ['Thịt', 'Cá', 'Rau', 'Cơm'], answer: 0 },
              { q: 'Bây giờ ông đang học gì?', options: ['Dùng điện thoại', 'Tiếng Anh', 'Nấu ăn', 'Viết thư'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'Yo ___ en Hanói.', options: ['vivo', 'vive', 'vivimos'], answer: 0, vi: 'Tôi sống ở Hà Nội.' },
              { q: 'Nosotros ___ arroz.', options: ['comemos', 'comimos', 'comen'], answer: 0, vi: 'Chúng tôi ăn cơm.' },
              { q: 'Ellos ___ cartas.', options: ['escriben', 'escribe', 'escribimos'], answer: 0, vi: 'Họ viết thư.' },
              { pick: true, options: ['Nunca bebo café.', 'Nunca no bebo café.', 'Bebo nunca café.'], answer: 0, vi: 'Tôi không bao giờ uống cà phê.' },
            ],
            write: [
              { type: 'form', before: 'Nosotros ', after: ' en Madrid.', answer: 'vivimos', hint: '(vivir)', vi: 'Chúng tôi sống ở Madrid.' },
              { type: 'correct', wrong: 'Ella leer el periódico.', answer: 'Ella lee el periódico.', vi: 'Cô ấy đọc báo.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── CHẶNG 8 ─────────────────────────
    {
      id: 'u8', title: 'Giờ giấc và ngày tháng', titleEn: 'La hora y los días', icon: '🕒',
      goal: 'Hỏi và nói giờ; nói lịch trong tuần.',
      lessons: [
        {
          id: 'u8l1', title: 'Mấy giờ rồi?', titleEn: '¿Qué hora es?', icon: '⏰',
          goal: 'Nói giờ với es la… / son las… và hẹn giờ với a las…',
          vocab: [
            { es: 'la hora', vi: 'giờ', ipa: '/la ˈoɾa/', emoji: '🕐' },
            { es: 'el reloj', vi: 'đồng hồ', ipa: '/el reˈlox/', emoji: '⌚' },
            { es: 'y media', vi: 'rưỡi', ipa: '/i ˈmeðja/', emoji: '🕧' },
            { es: 'y cuarto', vi: 'mười lăm phút (quá)', ipa: '/i ˈkwaɾto/', emoji: '🕒' },
            { es: 'menos cuarto', vi: 'kém mười lăm', ipa: '/ˈmenos ˈkwaɾto/', emoji: '🕗' },
            { es: 'en punto', vi: 'đúng (giờ)', ipa: '/em ˈpunto/', emoji: '🎯' },
            { es: 'la mañana', vi: 'buổi sáng', ipa: '/la maˈɲana/', emoji: '🌅' },
            { es: 'la tarde', vi: 'buổi chiều', ipa: '/la ˈtaɾðe/', emoji: '🌇' },
            { es: 'la noche', vi: 'buổi tối, đêm', ipa: '/la ˈnot͡ʃe/', emoji: '🌃' },
            { es: 'el mediodía', vi: 'buổi trưa', ipa: '/el meðjoˈðia/', emoji: '☀️' },
            { es: 'temprano', vi: 'sớm', ipa: '/temˈpɾano/', emoji: '🐓' },
            { es: 'tarde', vi: 'muộn', ipa: '/ˈtaɾðe/', emoji: '🐢' },
          ],
          grammar: {
            title: 'Nói giờ',
            points: [
              'Hỏi giờ: <b>¿Qué hora es?</b> Một giờ dùng số ít: <b>Es la una.</b> Các giờ khác dùng số nhiều: <b>Son las tres.</b>',
              'Phút: <b>y cinco</b> (quá năm phút), <b>y cuarto</b> (quá mười lăm), <b>y media</b> (rưỡi), <b>menos cuarto</b> (kém mười lăm), <b>menos diez</b> (kém mười).',
              'Làm gì lúc mấy giờ: <b>a la una / a las ocho</b>. Hỏi: <b>¿A qué hora…?</b>',
              'Buổi: <b>de la mañana</b> (sáng), <b>de la tarde</b> (chiều), <b>de la noche</b> (tối): <i>a las nueve de la noche</i>.',
            ],
            examples: [
              { es: '¿Qué hora es? – Son las dos y media.', vi: 'Mấy giờ rồi? – Hai giờ rưỡi.' },
              { es: '¿A qué hora comes? – A la una.', vi: 'Bạn ăn trưa lúc mấy giờ? – Lúc một giờ.' },
            ],
          },
          sentences: [
            { es: 'Es la una en punto.', vi: 'Bây giờ là đúng một giờ.' },
            { es: 'Son las tres y cuarto.', vi: 'Bây giờ là ba giờ mười lăm.' },
            { es: 'Son las ocho menos cuarto.', vi: 'Bây giờ là tám giờ kém mười lăm.' },
            { es: 'Trabajo a las nueve de la mañana.', vi: 'Tôi làm việc lúc chín giờ sáng.' },
            { es: '¿A qué hora cenas?', vi: 'Bạn ăn tối lúc mấy giờ?' },
            { es: 'Es muy tarde.', vi: 'Muộn lắm rồi.' },
          ],
          reading: {
            title: 'Lịch một ngày của Marta',
            text: 'Marta se levanta temprano, a las seis y media. Trabaja de nueve a cinco en una oficina. Come al mediodía, a las dos. Por la tarde estudia inglés y cena a las nueve de la noche.',
            vi: 'Marta dậy sớm, lúc sáu giờ rưỡi. Cô ấy làm việc từ chín giờ đến năm giờ ở văn phòng. Cô ấy ăn trưa lúc hai giờ. Buổi chiều cô ấy học tiếng Anh và ăn tối lúc chín giờ tối.',
            questions: [
              { q: 'Marta dậy lúc mấy giờ?', options: ['6 giờ 30', '9 giờ', '7 giờ', '6 giờ 15'], answer: 0 },
              { q: 'Marta ăn trưa lúc mấy giờ?', options: ['2 giờ', '12 giờ', '1 giờ', '5 giờ'], answer: 0 },
              { q: 'Buổi chiều Marta làm gì?', options: ['Học tiếng Anh', 'Nấu ăn', 'Đi bộ', 'Xem ti vi'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '___ la una.', options: ['Es', 'Son', 'Está'], answer: 0, vi: 'Bây giờ là một giờ.' },
              { q: '___ las cuatro.', options: ['Son', 'Es', 'Están'], answer: 0, vi: 'Bây giờ là bốn giờ.' },
              { q: 'Trabajo ___ las nueve.', options: ['a', 'en', 'de'], answer: 0, vi: 'Tôi làm việc lúc chín giờ.' },
              { pick: true, options: ['Son las dos y media.', 'Es las dos y media.', 'Son los dos y media.'], answer: 0, vi: 'Bây giờ là hai giờ rưỡi.' },
            ],
            write: [
              { type: 'form', before: 'Son las siete ', after: ' cuarto.', answer: 'menos', hint: '(kém)', vi: 'Bảy giờ kém mười lăm.' },
              { type: 'correct', wrong: 'Son la una.', answer: 'Es la una.', vi: 'Bây giờ là một giờ.' },
            ],
          },
        },
        {
          id: 'u8l2', title: 'Các ngày trong tuần', titleEn: 'Los días de la semana', icon: '🗓️',
          goal: 'Nói lịch tuần với el lunes / los lunes.',
          vocab: [
            { es: 'lunes', vi: 'thứ Hai', ipa: '/ˈlunes/', emoji: '1️⃣' },
            { es: 'martes', vi: 'thứ Ba', ipa: '/ˈmaɾtes/', emoji: '2️⃣' },
            { es: 'miércoles', vi: 'thứ Tư', ipa: '/ˈmjeɾkoles/', emoji: '3️⃣' },
            { es: 'jueves', vi: 'thứ Năm', ipa: '/ˈxweβes/', emoji: '4️⃣' },
            { es: 'viernes', vi: 'thứ Sáu', ipa: '/ˈbjeɾnes/', emoji: '5️⃣' },
            { es: 'sábado', vi: 'thứ Bảy', ipa: '/ˈsaβaðo/', emoji: '6️⃣' },
            { es: 'domingo', vi: 'Chủ nhật', ipa: '/doˈmiŋɡo/', emoji: '☀️' },
            { es: 'la semana', vi: 'tuần', ipa: '/la seˈmana/', emoji: '📆' },
            { es: 'el fin de semana', vi: 'cuối tuần', ipa: '/el fin de seˈmana/', emoji: '🏖️' },
            { es: 'hoy', vi: 'hôm nay', ipa: '/oi/', emoji: '📍' },
            { es: 'mañana', vi: 'ngày mai', ipa: '/maˈɲana/', emoji: '➡️' },
            { es: 'la clase', vi: 'lớp học, buổi học', ipa: '/la ˈklase/', emoji: '🏫' },
          ],
          grammar: {
            title: 'Ngày trong tuần với el / los',
            points: [
              'Tên ngày viết <b>thường</b> và là giống đực: <i>el lunes, el martes…</i>',
              'Vào một ngày cụ thể: <b>el</b> lunes (thứ Hai này). Vào mọi ngày đó: <b>los</b> lunes (các thứ Hai). <b>Không</b> dùng "en": <s>en lunes</s>.',
              'lunes → viernes giữ nguyên ở số nhiều (los martes); <b>sábados, domingos</b> thêm -s.',
              'Hỏi: <b>¿Qué día es hoy?</b> – <b>Hoy es miércoles.</b> Lưu ý: <b>mañana</b> = ngày mai, <b>la mañana</b> = buổi sáng.',
            ],
            examples: [
              { es: 'Hoy es viernes. ¡Mañana es sábado!', vi: 'Hôm nay là thứ Sáu. Mai là thứ Bảy rồi!' },
              { es: 'Los domingos como con mis abuelos.', vi: 'Chủ nhật nào tôi cũng ăn với ông bà.' },
            ],
          },
          sentences: [
            { es: 'Hoy es lunes.', vi: 'Hôm nay là thứ Hai.' },
            { es: '¿Qué día es hoy?', vi: 'Hôm nay là thứ mấy?' },
            { es: 'Tengo clase los martes y los jueves.', vi: 'Tôi có lớp vào thứ Ba và thứ Năm.' },
            { es: 'El sábado voy a la playa.', vi: 'Thứ Bảy này tôi đi biển.' },
            { es: 'Los domingos no trabajo.', vi: 'Chủ nhật tôi không làm việc.' },
            { es: 'Mañana es miércoles.', vi: 'Ngày mai là thứ Tư.' },
          ],
          reading: {
            title: 'Tuần của Hoa',
            text: 'Hoa estudia español los lunes y los miércoles. Los martes y los jueves trabaja en un café. El viernes por la noche cena con sus amigos. Los fines de semana descansa y lee. ¡Le gustan mucho los domingos!',
            vi: 'Hoa học tiếng Tây Ban Nha vào thứ Hai và thứ Tư. Thứ Ba và thứ Năm cô ấy làm ở một quán cà phê. Tối thứ Sáu cô ấy ăn tối với bạn bè. Cuối tuần cô ấy nghỉ ngơi và đọc sách. Cô ấy rất thích Chủ nhật!',
            questions: [
              { q: 'Hoa học tiếng Tây Ban Nha vào ngày nào?', options: ['Thứ Hai và thứ Tư', 'Thứ Ba và thứ Năm', 'Thứ Sáu', 'Cuối tuần'], answer: 0 },
              { q: 'Thứ Năm Hoa làm gì?', options: ['Làm ở quán cà phê', 'Học tiếng', 'Nghỉ ngơi', 'Ăn tối với bạn'], answer: 0 },
              { q: 'Hoa làm gì vào cuối tuần?', options: ['Nghỉ ngơi và đọc sách', 'Làm việc', 'Học tiếng', 'Đi biển'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'Tengo clase ___ lunes.', options: ['los', 'en', 'las'], answer: 0, vi: 'Tôi có lớp vào các thứ Hai.' },
              { q: 'Hoy ___ jueves.', options: ['es', 'son', 'está'], answer: 0, vi: 'Hôm nay là thứ Năm.' },
              { q: 'Los ___ no trabajo.', options: ['domingos', 'domingo', 'Domingos'], answer: 0, vi: 'Chủ nhật tôi không làm việc.' },
              { pick: true, options: ['El sábado voy a la playa.', 'En sábado voy a la playa.', 'El Sábado voy a la playa.'], answer: 0, vi: 'Thứ Bảy này tôi đi biển.' },
            ],
            write: [
              { type: 'form', before: 'Hoy es martes y mañana es ', after: '.', answer: 'miércoles', hint: '(thứ Tư)', vi: 'Hôm nay là thứ Ba và mai là thứ Tư.' },
              { type: 'correct', wrong: 'Trabajo en lunes.', answer: 'Trabajo el lunes.', vi: 'Tôi làm việc vào thứ Hai.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── CHẶNG 9 ─────────────────────────
    {
      id: 'u9', title: 'Nhà của tôi', titleEn: 'Mi casa', icon: '🏠',
      goal: 'Nói trong nhà có gì và đồ vật ở đâu.',
      lessons: [
        {
          id: 'u9l1', title: 'Trong nhà có…', titleEn: 'Hay…', icon: '🛋️',
          goal: 'Dùng hay để nói "có" và gọi tên các phòng.',
          vocab: [
            { es: 'la casa', vi: 'ngôi nhà', ipa: '/la ˈkasa/', emoji: '🏠' },
            { es: 'el piso', vi: 'căn hộ', ipa: '/el ˈpiso/', emoji: '🏢', alts: ['el apartamento'] },
            { es: 'la cocina', vi: 'nhà bếp', ipa: '/la koˈsina/', emoji: '🍳' },
            { es: 'el baño', vi: 'phòng tắm', ipa: '/el ˈbaɲo/', emoji: '🛁' },
            { es: 'el dormitorio', vi: 'phòng ngủ', ipa: '/el doɾmiˈtoɾjo/', emoji: '🛏️' },
            { es: 'el salón', vi: 'phòng khách', ipa: '/el saˈlon/', emoji: '🛋️' },
            { es: 'el jardín', vi: 'khu vườn', ipa: '/el xaɾˈðin/', emoji: '🌳' },
            { es: 'la cama', vi: 'cái giường', ipa: '/la ˈkama/', emoji: '🛏' },
            { es: 'el sofá', vi: 'ghế sofa', ipa: '/el soˈfa/', emoji: '🛋' },
            { es: 'la nevera', vi: 'tủ lạnh', ipa: '/la neˈβeɾa/', emoji: '🧊' },
            { es: 'hay', vi: 'có (tồn tại)', ipa: '/ai/', emoji: '✨' },
            { es: 'la lámpara', vi: 'cái đèn', ipa: '/la ˈlampaɾa/', emoji: '💡' },
          ],
          grammar: {
            title: 'Hay = có (there is / there are)',
            points: [
              '<b>Hay</b> nói cái gì đó tồn tại, dùng cho cả số ít và số nhiều: <i>Hay un sofá. Hay dos dormitorios.</i>',
              'Sau <b>hay</b> thường dùng <b>un / una / số / không mạo từ</b>, không dùng el / la: <i>Hay <b>una</b> lámpara</i> (không nói <s>hay la lámpara</s>).',
              'Phủ định: <b>No hay</b> jardín. Hỏi: <b>¿Hay</b> un baño aquí? – Sí, hay uno.',
              'Hỏi số lượng: <b>¿Cuántos dormitorios hay?</b> – Hay tres.',
            ],
            examples: [
              { es: 'En mi piso hay dos dormitorios y un baño.', vi: 'Căn hộ của tôi có hai phòng ngủ và một phòng tắm.' },
              { es: '¿Hay jardín? – No, no hay jardín.', vi: 'Có vườn không? – Không, không có vườn.' },
            ],
          },
          sentences: [
            { es: 'Hay un sofá en el salón.', vi: 'Có một ghế sofa trong phòng khách.' },
            { es: 'En mi casa hay tres dormitorios.', vi: 'Nhà tôi có ba phòng ngủ.' },
            { es: 'No hay jardín.', vi: 'Không có vườn.' },
            { es: '¿Hay un baño aquí?', vi: 'Ở đây có phòng tắm không?' },
            { es: 'La cocina es pequeña.', vi: 'Nhà bếp nhỏ.' },
            { es: '¿Cuántas camas hay?', vi: 'Có bao nhiêu cái giường?' },
          ],
          reading: {
            title: 'Căn hộ mới',
            text: 'Vivo en un piso nuevo en el centro. Hay un salón grande con un sofá azul, una cocina pequeña, dos dormitorios y un baño. No hay jardín, pero hay muchas plantas. ¡Me gusta mucho mi piso!',
            vi: 'Mình sống trong một căn hộ mới ở trung tâm. Có một phòng khách lớn với ghế sofa màu xanh, một nhà bếp nhỏ, hai phòng ngủ và một phòng tắm. Không có vườn, nhưng có nhiều cây xanh. Mình rất thích căn hộ của mình!',
            questions: [
              { q: 'Căn hộ có mấy phòng ngủ?', options: ['Hai', 'Một', 'Ba', 'Bốn'], answer: 0 },
              { q: 'Ghế sofa màu gì?', options: ['Xanh dương', 'Đỏ', 'Xám', 'Trắng'], answer: 0 },
              { q: 'Căn hộ không có gì?', options: ['Vườn', 'Phòng tắm', 'Nhà bếp', 'Cây xanh'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: '___ dos dormitorios.', options: ['Hay', 'Son', 'Están'], answer: 0, vi: 'Có hai phòng ngủ.' },
              { q: 'Hay ___ lámpara en la mesa.', options: ['una', 'la', 'el'], answer: 0, vi: 'Có một cái đèn trên bàn.' },
              { q: '¿Cuántos baños ___?', options: ['hay', 'es', 'tiene'], answer: 0, vi: 'Có bao nhiêu phòng tắm?' },
              { pick: true, options: ['No hay jardín.', 'No hay el jardín.', 'Hay no jardín.'], answer: 0, vi: 'Không có vườn.' },
            ],
            write: [
              { type: 'form', before: 'En la cocina ', after: ' una nevera.', answer: 'hay', hint: '(có)', vi: 'Trong bếp có một cái tủ lạnh.' },
              { type: 'correct', wrong: 'Hay la cama en el dormitorio.', answer: 'Hay una cama en el dormitorio.', vi: 'Có một cái giường trong phòng ngủ.' },
            ],
          },
        },
        {
          id: 'u9l2', title: 'Nó ở đâu?', titleEn: '¿Dónde está?', icon: '📍',
          goal: 'Dùng estar và giới từ chỉ vị trí.',
          vocab: [
            { es: 'está', vi: '(nó) ở, nằm ở', ipa: '/esˈta/', emoji: '📍' },
            { es: 'están', vi: '(chúng) ở, nằm ở', ipa: '/esˈtan/', emoji: '📌' },
            { es: 'en', vi: 'trong, ở, trên', ipa: '/en/', emoji: '📥' },
            { es: 'encima de', vi: 'ở trên', ipa: '/enˈsima ðe/', emoji: '⬆️' },
            { es: 'debajo de', vi: 'ở dưới', ipa: '/deˈβaxo ðe/', emoji: '⬇️' },
            { es: 'al lado de', vi: 'bên cạnh', ipa: '/al ˈlaðo ðe/', emoji: '↔️' },
            { es: 'delante de', vi: 'phía trước', ipa: '/deˈlante ðe/', emoji: '⏩' },
            { es: 'detrás de', vi: 'phía sau', ipa: '/deˈtɾas ðe/', emoji: '⏪' },
            { es: 'entre', vi: 'ở giữa', ipa: '/ˈentɾe/', emoji: '🔛' },
            { es: 'aquí', vi: 'ở đây', ipa: '/aˈki/', emoji: '👇' },
            { es: 'allí', vi: 'ở kia', ipa: '/aˈʝi/', emoji: '👉' },
            { es: 'el gato', vi: 'con mèo', ipa: '/el ˈɡato/', emoji: '🐱' },
          ],
          grammar: {
            title: 'Estar + vị trí',
            points: [
              'Nói vị trí của người, vật đã biết dùng <b>estar</b>: yo <b>estoy</b>, tú <b>estás</b>, él / ella <b>está</b>, nosotros <b>estamos</b>, ellos <b>están</b>.',
              'Phân biệt: <b>hay</b> + un / una (giới thiệu cái mới) – <b>está(n)</b> + el / la (vị trí của cái đã biết): <i>Hay un gato. El gato <b>está</b> debajo de la mesa.</i>',
              '<b>de + el</b> gộp thành <b>del</b>: <i>al lado <b>del</b> sofá</i>. <b>a + el</b> = <b>al</b>.',
              'Hỏi: <b>¿Dónde está…?</b> / <b>¿Dónde están…?</b>',
            ],
            examples: [
              { es: '¿Dónde está el gato? – Está debajo de la cama.', vi: 'Con mèo đâu rồi? – Nó ở dưới gầm giường.' },
              { es: 'Las llaves están encima del sofá.', vi: 'Chìa khoá ở trên ghế sofa.' },
            ],
          },
          sentences: [
            { es: 'El gato está debajo de la mesa.', vi: 'Con mèo ở dưới gầm bàn.' },
            { es: '¿Dónde están mis llaves?', vi: 'Chìa khoá của tôi đâu rồi?' },
            { es: 'La lámpara está al lado del sofá.', vi: 'Cái đèn ở bên cạnh ghế sofa.' },
            { es: 'Estoy en casa.', vi: 'Tôi đang ở nhà.' },
            { es: 'El baño está allí.', vi: 'Phòng tắm ở đằng kia.' },
            { es: 'El libro está entre el móvil y la lámpara.', vi: 'Quyển sách ở giữa điện thoại và cái đèn.' },
          ],
          reading: {
            title: 'Tìm con mèo',
            text: 'Mamá: Pablo, ¿dónde está el gato?\nPablo: No está en el salón. No está debajo del sofá.\nMamá: ¿Está en tu dormitorio?\nPablo: ¡Sí! Está encima de la cama, al lado de mi mochila.',
            vi: 'Mẹ: Pablo, con mèo đâu rồi?\nPablo: Nó không ở phòng khách. Không ở dưới ghế sofa.\nMẹ: Nó ở trong phòng ngủ của con à?\nPablo: Đúng rồi! Nó ở trên giường, bên cạnh ba lô của con.',
            questions: [
              { q: 'Cuối cùng con mèo ở đâu?', options: ['Trên giường', 'Dưới ghế sofa', 'Trong phòng khách', 'Trong bếp'], answer: 0 },
              { q: 'Con mèo ở cạnh cái gì?', options: ['Ba lô của Pablo', 'Cái đèn', 'Ghế sofa', 'Tủ lạnh'], answer: 0 },
              { q: '"debajo del sofá" nghĩa là gì?', options: ['Dưới ghế sofa', 'Trên ghế sofa', 'Cạnh ghế sofa', 'Sau ghế sofa'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'El gato ___ debajo de la mesa.', options: ['está', 'es', 'hay'], answer: 0, vi: 'Con mèo ở dưới gầm bàn.' },
              { q: '¿Dónde ___ mis llaves?', options: ['están', 'está', 'son'], answer: 0, vi: 'Chìa khoá của tôi đâu?' },
              { q: 'La lámpara está al lado ___ sofá.', options: ['del', 'de el', 'al'], answer: 0, vi: 'Cái đèn ở cạnh ghế sofa.' },
              { pick: true, options: ['Hay un gato. El gato está aquí.', 'Está un gato. El gato hay aquí.', 'Hay el gato. Un gato está aquí.'], answer: 0, vi: 'Có một con mèo. Con mèo ở đây.' },
            ],
            write: [
              { type: 'form', before: 'Nosotros ', after: ' en casa.', answer: 'estamos', hint: '(estar)', vi: 'Chúng tôi đang ở nhà.' },
              { type: 'correct', wrong: 'El libro es encima de la mesa.', answer: 'El libro está encima de la mesa.', vi: 'Quyển sách ở trên bàn.' },
            ],
          },
        },
      ],
    },

    // ───────────────────────── CHẶNG 10 ─────────────────────────
    {
      id: 'u10', title: 'Đi đâu, làm gì', titleEn: 'Planes', icon: '🗺️',
      goal: 'Nói mình đi đâu và sắp làm gì.',
      lessons: [
        {
          id: 'u10l1', title: 'Bạn đi đâu?', titleEn: '¿Adónde vas?', icon: '🚌',
          goal: 'Chia động từ ir và dùng ir a + nơi chốn.',
          vocab: [
            { es: 'voy', vi: '(tôi) đi', ipa: '/boi/', emoji: '🚶' },
            { es: 'vas', vi: '(bạn) đi', ipa: '/bas/', emoji: '🏃' },
            { es: 'va', vi: '(anh ấy/cô ấy) đi', ipa: '/ba/', emoji: '🚴' },
            { es: 'el colegio', vi: 'trường học (phổ thông)', ipa: '/el koˈlexjo/', emoji: '🏫' },
            { es: 'el trabajo', vi: 'chỗ làm, công việc', ipa: '/el tɾaˈβaxo/', emoji: '🧑‍💼' },
            { es: 'el mercado', vi: 'cái chợ', ipa: '/el meɾˈkaðo/', emoji: '🧺' },
            { es: 'la playa', vi: 'bãi biển', ipa: '/la ˈplaʝa/', emoji: '🏖️' },
            { es: 'el parque', vi: 'công viên', ipa: '/el ˈpaɾke/', emoji: '🌳' },
            { es: 'el cine', vi: 'rạp chiếu phim', ipa: '/el ˈsine/', emoji: '🎬' },
            { es: 'en autobús', vi: 'bằng xe buýt', ipa: '/en awtoˈβus/', emoji: '🚌' },
            { es: 'a pie', vi: 'đi bộ', ipa: '/a pje/', emoji: '👣' },
            { es: '¿adónde?', vi: 'đi đâu?', ipa: '/aˈðonde/', emoji: '❓' },
          ],
          grammar: {
            title: 'Động từ ir (đi) – bất quy tắc',
            points: [
              '<b>ir</b>: voy, vas, va, vamos, vais, van.',
              'Đi đến đâu: <b>ir a</b> + nơi chốn. <b>a + el</b> = <b>al</b>: <i>Voy <b>al</b> parque. Voy <b>a la</b> playa.</i>',
              'Phương tiện: <b>en</b> autobús / en coche / en moto; đi bộ: <b>a pie</b>.',
              'Hỏi: <b>¿Adónde vas?</b> (đi đâu – có hướng đến) khác <b>¿Dónde estás?</b> (ở đâu).',
            ],
            examples: [
              { es: '¿Adónde vas? – Voy al mercado.', vi: 'Bạn đi đâu đấy? – Mình đi chợ.' },
              { es: 'Mis hijos van al colegio en autobús.', vi: 'Các con tôi đi học bằng xe buýt.' },
            ],
          },
          sentences: [
            { es: 'Voy al parque.', vi: 'Tôi đi công viên.', alts: ['Yo voy al parque.'] },
            { es: '¿Adónde vas?', vi: 'Bạn đi đâu?' },
            { es: 'Ella va a la playa.', vi: 'Cô ấy đi biển.' },
            { es: 'Vamos al cine el sábado.', vi: 'Thứ Bảy chúng tôi đi xem phim.' },
            { es: 'Voy al trabajo en autobús.', vi: 'Tôi đi làm bằng xe buýt.' },
            { es: 'Mis padres van al mercado a pie.', vi: 'Bố mẹ tôi đi bộ đến chợ.' },
          ],
          reading: {
            title: 'Sáng thứ Bảy',
            text: 'Los sábados por la mañana mi familia está muy ocupada. Mi madre va al mercado a pie. Mi padre va al trabajo en coche. Mi hermana y yo vamos al parque. Por la tarde, todos vamos al cine.',
            vi: 'Sáng thứ Bảy nhà mình rất bận. Mẹ đi bộ ra chợ. Bố đi làm bằng ô tô. Em gái và mình ra công viên. Buổi chiều cả nhà đi xem phim.',
            questions: [
              { q: 'Mẹ đi chợ bằng gì?', options: ['Đi bộ', 'Xe buýt', 'Ô tô', 'Xe máy'], answer: 0 },
              { q: 'Bố đi đâu?', options: ['Đi làm', 'Đi chợ', 'Ra công viên', 'Đi biển'], answer: 0 },
              { q: 'Buổi chiều cả nhà làm gì?', options: ['Đi xem phim', 'Đi biển', 'Ở nhà', 'Đi chợ'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'Yo ___ al parque.', options: ['voy', 'va', 'vas'], answer: 0, vi: 'Tôi đi công viên.' },
              { q: 'Nosotros ___ a la playa.', options: ['vamos', 'van', 'vais'], answer: 0, vi: 'Chúng tôi đi biển.' },
              { q: 'Voy ___ cine.', options: ['al', 'a el', 'a la'], answer: 0, vi: 'Tôi đi xem phim.' },
              { pick: true, options: ['¿Adónde vas?', '¿Dónde vas a?', '¿Adónde va tú?'], answer: 0, vi: 'Bạn đi đâu?' },
            ],
            write: [
              { type: 'form', before: 'Mis amigos ', after: ' al colegio en autobús.', answer: 'van', hint: '(ir)', vi: 'Các bạn tôi đi học bằng xe buýt.' },
              { type: 'correct', wrong: 'Voy a el mercado.', answer: 'Voy al mercado.', vi: 'Tôi đi chợ.' },
            ],
          },
        },
        {
          id: 'u10l2', title: 'Tôi sắp…', titleEn: 'Voy a…', icon: '🧳',
          goal: 'Nói dự định với ir a + động từ nguyên mẫu.',
          vocab: [
            { es: 'viajar', vi: 'du lịch', ipa: '/bjaˈxaɾ/', emoji: '✈️' },
            { es: 'visitar', vi: 'thăm', ipa: '/bisiˈtaɾ/', emoji: '🧳' },
            { es: 'descansar', vi: 'nghỉ ngơi', ipa: '/deskanˈsaɾ/', emoji: '😌' },
            { es: 'comprar', vi: 'mua', ipa: '/komˈpɾaɾ/', emoji: '🛍️' },
            { es: 'jugar', vi: 'chơi', ipa: '/xuˈɣaɾ/', emoji: '⚽' },
            { es: 'nadar', vi: 'bơi', ipa: '/naˈðaɾ/', emoji: '🏊' },
            { es: 'el verano', vi: 'mùa hè', ipa: '/el beˈɾano/', emoji: '🌞' },
            { es: 'las vacaciones', vi: 'kỳ nghỉ', ipa: '/las βakaˈsjones/', emoji: '🏝️' },
            { es: 'el próximo', vi: '(cái) tới, sắp tới', ipa: '/el ˈpɾoksimo/', emoji: '⏭️' },
            { es: 'esta noche', vi: 'tối nay', ipa: '/ˈesta ˈnot͡ʃe/', emoji: '🌙' },
            { es: 'juntos', vi: 'cùng nhau', ipa: '/ˈxuntos/', emoji: '🫂' },
            { es: '¡vamos!', vi: 'đi thôi! / nào!', ipa: '/ˈbamos/', emoji: '🙌' },
          ],
          grammar: {
            title: 'Ir a + động từ nguyên mẫu (dự định)',
            points: [
              'Nói việc sắp làm: <b>ir</b> (chia theo ngôi) + <b>a</b> + động từ nguyên mẫu: <i>Voy a viajar.</i> (Tôi sắp đi du lịch.)',
              'Thời gian tương lai: <b>mañana</b>, <b>esta noche</b>, <b>el próximo</b> lunes / <b>la próxima</b> semana, <b>en</b> verano.',
              'Rủ nhau: <b>Vamos a</b> + động từ = "Chúng ta hãy…": <i>¡Vamos a comer!</i>',
              'Hỏi kế hoạch: <b>¿Qué vas a hacer…?</b> (bạn định làm gì…?)',
            ],
            examples: [
              { es: '¿Qué vas a hacer mañana? – Voy a descansar.', vi: 'Mai bạn định làm gì? – Mình sẽ nghỉ ngơi.' },
              { es: 'En verano vamos a visitar a mis abuelos.', vi: 'Mùa hè chúng tôi sẽ đi thăm ông bà.' },
            ],
          },
          sentences: [
            { es: 'Voy a viajar a España.', vi: 'Tôi sắp đi du lịch Tây Ban Nha.' },
            { es: '¿Qué vas a hacer esta noche?', vi: 'Tối nay bạn định làm gì?' },
            { es: 'Vamos a nadar en la playa.', vi: 'Chúng tôi sẽ đi bơi ở biển.' },
            { es: 'Ella va a comprar un móvil.', vi: 'Cô ấy định mua một chiếc điện thoại.' },
            { es: 'El próximo lunes voy a descansar.', vi: 'Thứ Hai tới tôi sẽ nghỉ ngơi.' },
            { es: '¡Vamos a jugar juntos!', vi: 'Chúng ta cùng chơi nào!' },
          ],
          reading: {
            title: 'Kế hoạch mùa hè',
            text: 'Este verano voy a viajar a México con mi hermana. Vamos a visitar Ciudad de México y vamos a nadar en la playa de Cancún. Mi hermana va a comprar muchos regalos. ¡Van a ser unas vacaciones fantásticas!',
            vi: 'Hè này mình sẽ đi du lịch Mê-hi-cô với chị gái. Bọn mình sẽ thăm Thành phố Mê-hi-cô và đi bơi ở biển Cancún. Chị mình sẽ mua nhiều quà. Đó sẽ là một kỳ nghỉ tuyệt vời!',
            questions: [
              { q: 'Người viết sẽ đi đâu?', options: ['Mê-hi-cô', 'Tây Ban Nha', 'Việt Nam', 'Không đi đâu'], answer: 0 },
              { q: 'Họ sẽ bơi ở đâu?', options: ['Biển Cancún', 'Hồ bơi', 'Sông', 'Không bơi'], answer: 0 },
              { q: 'Chị gái sẽ làm gì?', options: ['Mua nhiều quà', 'Nghỉ ngơi', 'Đi làm', 'Học tiếng'], answer: 0 },
            ],
          },
          quiz: {
            mcq: [
              { q: 'Voy ___ viajar.', options: ['a', 'de', 'en'], answer: 0, vi: 'Tôi sắp đi du lịch.' },
              { q: '¿Qué ___ a hacer mañana?', options: ['vas', 'voy', 'va'], answer: 0, vi: 'Mai bạn định làm gì?' },
              { q: 'Ellos van a ___ al fútbol.', options: ['jugar', 'juegan', 'jugando'], answer: 0, vi: 'Họ sẽ chơi bóng đá.' },
              { pick: true, options: ['Vamos a comer juntos.', 'Vamos comer juntos.', 'Vamos a comemos juntos.'], answer: 0, vi: 'Chúng ta cùng ăn nhé.' },
            ],
            write: [
              { type: 'form', before: 'Esta noche ', after: ' a descansar.', answer: 'voy', hint: '(ir – yo)', vi: 'Tối nay tôi sẽ nghỉ ngơi.' },
              { type: 'correct', wrong: 'Mi hermana va comprar un libro.', answer: 'Mi hermana va a comprar un libro.', vi: 'Chị tôi định mua một quyển sách.' },
            ],
          },
        },
      ],
    },
  ],
});
