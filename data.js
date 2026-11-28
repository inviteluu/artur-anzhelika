/* Открытка «Створки»: детская часть (створки с сердечком → детское фото, вопрос «кем мы станем») →
   взрослая «набор приглашений» на голубом столе (конверт, фото-карточки, отрывной календарь, программа-гармошка, ответ).
   Две версии: русская (index.html) и армянская (hy/index.html). Язык берётся из <html lang>.
   Все данные — только в этом файле, код не трогаем. */
window.WEDDINGS = {
  ru: {
    groom: 'Артур',
    bride: 'Анжелика',
    date: '2027-07-27T14:00:00+04:00',     // время главного события (Армения +04:00): таймер, календарь, надписи
    city: 'Ереван',
    dateLong: '27 июля 2027',              // под заголовком программы

    // Детская часть (рукописный шрифт): створки → «Узнаёте?» с детским фото → «Мы хотим вам кое-что сообщить…»
    kids: {
      gateNames: 'Артур + Анжелика',
      gateHint: 'Нажмите на сердечко',
      ask: 'Узнаёте?',
      tell: 'Мы хотим вам кое-что сообщить…'
    },

    // Взрослая часть
    answer: 'Мужем и женой',                // первая строка приглашения из конверта
    cardInvite: 'с любовью приглашают вас\nна свою свадьбу',   // \n — новая строка
    photoCaps: { hero: '27 июля', close: 'А & А' },           // подписи под фото-карточками
    invite: {
      title: 'Дорогие гости',
      text: 'Один из самых красивых дней нашей жизни совсем скоро. Мы решили соединить наши сердца и начать новый путь вместе.\nС любовью приглашаем вас разделить с нами этот незабываемый день.'
    },
    dateKicker: 'Сохраните дату',

    // Программа дня. icon: 'church', 'glasses' или 'hall'. map — ссылка на карту; пусто — поиск по place и city
    programTitle: 'Программа дня',
    program: [
      { time: '14:00', title: 'Венчание',         place: 'Церковь Святой Анны', city: 'Ереван', icon: 'church',
        map: 'https://yandex.com/maps/?text=Saint%20Anna%20Church%2C%20Yerevan' },
      { time: '17:00', title: 'Встреча гостей',   place: 'Ресторан «Харберд»',  city: 'Ереван', icon: 'glasses',
        map: 'https://yandex.com/maps/?text=Tufenkian%20Historic%20Yerevan%20Hotel' },
      { time: '18:00', title: 'Свадебный банкет', place: 'Ресторан «Харберд»',  city: 'Ереван', icon: 'hall',
        map: 'https://yandex.com/maps/?text=Tufenkian%20Historic%20Yerevan%20Hotel' }
    ],

    rsvpTitle: 'Ждём вас!',
    rsvp: {
      until: '10 июля',
      email: 'ПОЧТА@example.com',            // сюда приходят ответы (formsubmit.co; первое письмо — «Activate Form»)
      subject: 'Анкета — Артур & Анжелика'
    },
    closing: 'До встречи!',

    ui: {
      docTitle: 'приглашение на свадьбу',
      scroll: 'Листайте',
      countLabel: 'До свадьбы осталось',
      countUnits: ['дн.', 'час.', 'мин.', 'сек.'],
      mapButton: 'Карта',
      rsvpLead: 'Пожалуйста, подтвердите присутствие до',
      fName: 'Имя и фамилия',
      fAttend: 'Сможете ли вы прийти?',
      attendYes: 'С радостью приду',
      attendNo: 'К сожалению, не смогу',
      fSide: 'Вы гость со стороны',
      sideGroom: 'Жениха',
      sideBride: 'Невесты',
      fCount: 'Сколько вас будет?',
      countPlaceholder: 'Например, 2',
      errFill: 'Пожалуйста, укажите имя и ответьте, сможете ли прийти.',
      errSend: 'Не удалось отправить. Попробуйте ещё раз.',
      send: 'Отправить ответ',
      sending: 'Отправляем…',
      thanks: 'Спасибо!',
      thanksText: 'Ваш ответ получен. Мы очень ждём встречи.',
      months: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
      mail: { name: 'Имя', attend: 'Придёт?', side: 'Сторона', count: 'Сколько человек' }
    }
  },

  hy: {
    groom: 'Արթուր',
    bride: 'Անժելիկա',
    date: '2027-07-27T14:00:00+04:00',
    city: 'Երևան',
    dateLong: '2027 թ. հուլիսի 27',

    kids: {
      gateNames: 'Արթուր + Անժելիկա',
      gateHint: 'Հպեք սրտիկին',
      ask: 'Ճանաչեցի՞ք',
      tell: 'Ուզում ենք Ձեզ մի բան հայտնել…'
    },

    answer: 'Ամուսիններ',
    cardInvite: 'սիրով հրավիրում են Ձեզ\nիրենց հարսանիքին',
    photoCaps: { hero: 'հուլիսի 27', close: 'Ա & Ա' },
    invite: {
      title: 'Սիրելի հյուրեր',
      text: 'Մեր կյանքի ամենագեղեցիկ օրերից մեկը շուտով կգա։ Մենք որոշել ենք միավորել մեր սրտերն ու սկսել կյանքի նոր ճանապարհը միասին։\nՍիրով հրավիրում ենք Ձեզ կիսելու մեզ հետ այս անմոռանալի օրը։'
    },
    dateKicker: 'Պահպանեք ամսաթիվը',

    programTitle: 'Օրվա ծրագիրը',
    program: [
      { time: '14:00', title: 'Պսակադրություն',          place: 'Սուրբ Աննա եկեղեցի', city: 'Երևան', icon: 'church',
        map: 'https://yandex.com/maps/?text=Saint%20Anna%20Church%2C%20Yerevan' },
      { time: '17:00', title: 'Հյուրերի դիմավորում',     place: '«Խարբերդ» ռեստորան', city: 'Երևան', icon: 'glasses',
        map: 'https://yandex.com/maps/?text=Tufenkian%20Historic%20Yerevan%20Hotel' },
      { time: '18:00', title: 'Հարսանյաց հանդիսություն', place: '«Խարբերդ» ռեստորան', city: 'Երևան', icon: 'hall',
        map: 'https://yandex.com/maps/?text=Tufenkian%20Historic%20Yerevan%20Hotel' }
    ],

    rsvpTitle: 'Սպասում ենք Ձեզ',
    rsvp: {
      until: 'հուլիսի 10-ը',
      email: 'ПОЧТА@example.com',
      subject: 'Հարցաթերթիկ — Արթուր & Անժելիկա'
    },
    closing: 'Մինչ հանդիպում',

    ui: {
      docTitle: 'հարսանեկան հրավեր',
      scroll: 'Թերթեք',
      countLabel: 'Մինչ հարսանիքը մնաց',
      countUnits: ['Օր', 'Ժամ', 'Րոպե', 'Վայրկյան'],
      mapButton: 'Քարտեզ',
      rsvpLead: 'Խնդրում ենք հաստատել Ձեր մասնակցությունը մինչև',
      fName: 'Անուն Ազգանուն',
      fAttend: 'Կմասնակցե՞ք',
      attendYes: 'Այո, սիրով',
      attendNo: 'Ցավոք, չեմ կարող',
      fSide: 'Ու՞մ կողմից եք',
      sideGroom: 'Փեսայի',
      sideBride: 'Հարսի',
      fCount: 'Քանի՞ հոգի կլինեք',
      countPlaceholder: 'Օրինակ՝ 2',
      errFill: 'Խնդրում ենք լրացնել անունը և նշել՝ կմասնակցեք, թե ոչ։',
      errSend: 'Չհաջողվեց ուղարկել։ Խնդրում ենք փորձել կրկին։',
      send: 'Ուղարկել',
      sending: 'Ուղարկվում է…',
      thanks: 'Շնորհակալություն',
      thanksText: 'Ձեր պատասխանը ստացվել է։ Անհամբեր սպասում ենք հանդիպմանը։',
      months: ['Հունվար', 'Փետրվար', 'Մարտ', 'Ապրիլ', 'Մայիս', 'Հունիս', 'Հուլիս', 'Օգոստոս', 'Սեպտեմբեր', 'Հոկտեմբեր', 'Նոյեմբեր', 'Դեկտեմբեր'],
      mail: { name: 'Անուն Ազգանուն', attend: 'Կմասնակցի՞', side: 'Կողմ', count: 'Քանի՞ հոգի' }
    }
  }
};

// Общее для обеих версий
window.WEDDING_COMMON = {
  // kids — детское фото (в створках и в подвале); hero и close — фото-карточки взрослой части
  photos: { kids: 'img/kids.jpg', hero: 'img/hero.jpg', close: 'img/close.jpg' },
  music: ''                                // 'music/song.mp3' — включается касанием сердечка; пусто — без музыки
};

window.WEDDING = Object.assign({}, window.WEDDING_COMMON,
  window.WEDDINGS[document.documentElement.lang] || window.WEDDINGS.ru,
  { lang: window.WEDDINGS[document.documentElement.lang] ? document.documentElement.lang : 'ru' });
