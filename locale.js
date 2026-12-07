// O'zbek, qirg'iz va qozoq tillari uchun o'z formatlash ma'lumotlari.
// Brauzerlar (Edge/Chrome) bu tillarda davlat nomlari va sanalarni to'liq bilmaydi,
// shuning uchun ularni shu yerda qo'lda yozamiz. Rus va ingliz tillari brauzerning o'zidan olinadi.
window.LOCAL = {
  uz: {
    months: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'],
    date: '{y}-yil {d}-{M}',
    day: '{d}-{M}',
    units: ['ming', 'mln', 'mlrd'],
    rel: { year: 'yil', month: 'oy', week: 'hafta', day: 'kun', hour: 'soat', minute: 'daqiqa', second: 'soniya' },
    ago: '{n} {u} oldin', now: 'hozirgina',
    fallback: 'en',
    countries: {
      US: 'AQSH', GB: 'Buyuk Britaniya', CA: 'Kanada', AU: 'Avstraliya', NZ: 'Yangi Zelandiya', IE: 'Irlandiya',
      DE: 'Germaniya', FR: 'Fransiya', IT: 'Italiya', ES: 'Ispaniya', PT: 'Portugaliya', NL: 'Niderlandiya', BE: 'Belgiya',
      CH: 'Shveytsariya', AT: 'Avstriya', SE: 'Shvetsiya', NO: 'Norvegiya', DK: 'Daniya', FI: 'Finlandiya', PL: 'Polsha',
      CZ: 'Chexiya', SK: 'Slovakiya', HU: 'Vengriya', RO: 'Ruminiya', BG: 'Bolgariya', GR: 'Gretsiya', RS: 'Serbiya',
      HR: 'Xorvatiya', UA: 'Ukraina', BY: 'Belarus', MD: 'Moldova', LT: 'Litva', LV: 'Latviya', EE: 'Estoniya',
      RU: 'Rossiya', KZ: "Qozog'iston", UZ: "O'zbekiston", KG: "Qirg'iziston", TJ: 'Tojikiston', TM: 'Turkmaniston',
      AZ: 'Ozarbayjon', GE: 'Gruziya', AM: 'Armaniston', TR: 'Turkiya', IR: 'Eron', IQ: 'Iroq', SA: 'Saudiya Arabistoni',
      AE: 'Birlashgan Arab Amirliklari', QA: 'Qatar', KW: 'Quvayt', IL: 'Isroil', EG: 'Misr', MA: 'Marokash', DZ: 'Jazoir',
      TN: 'Tunis', NG: 'Nigeriya', KE: 'Keniya', ZA: 'Janubiy Afrika', IN: 'Hindiston', PK: 'Pokiston', BD: 'Bangladesh',
      AF: "Afg'oniston", CN: 'Xitoy', JP: 'Yaponiya', KR: 'Janubiy Koreya', MN: "Mo'g'uliston", TW: 'Tayvan', HK: 'Gonkong',
      SG: 'Singapur', MY: 'Malayziya', ID: 'Indoneziya', PH: 'Filippin', TH: 'Tailand', VN: 'Vyetnam', BR: 'Braziliya',
      MX: 'Meksika', AR: 'Argentina', CO: 'Kolumbiya', CL: 'Chili', PE: 'Peru', VE: 'Venesuela', CU: 'Kuba'
    },
    langs: {
      en: 'ingliz tili', ru: 'rus tili', uz: "o'zbek tili", kk: 'qozoq tili', ky: "qirg'iz tili", tg: 'tojik tili', tr: 'turk tili',
      de: 'nemis tili', fr: 'fransuz tili', es: 'ispan tili', pt: 'portugal tili', it: 'italyan tili', ja: 'yapon tili',
      ko: 'koreys tili', ar: 'arab tili', hi: 'hind tili', id: 'indonez tili', pl: 'polyak tili', uk: 'ukrain tili'
    }
  },
  ky: {
    months: ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'],
    date: '{y}-ж., {d}-{M}',
    day: '{d}-{M}',
    units: ['миң', 'млн', 'млрд'],
    rel: { year: 'жыл', month: 'ай', week: 'апта', day: 'күн', hour: 'саат', minute: 'мүнөт', second: 'секунд' },
    ago: '{n} {u} мурун', now: 'азыр эле',
    fallback: 'ru',
    countries: {
      US: 'АКШ', GB: 'Улуу Британия', CA: 'Канада', AU: 'Австралия', NZ: 'Жаңы Зеландия', IE: 'Ирландия',
      DE: 'Германия', FR: 'Франция', IT: 'Италия', ES: 'Испания', PT: 'Португалия', NL: 'Нидерланддар', BE: 'Бельгия',
      CH: 'Швейцария', AT: 'Австрия', SE: 'Швеция', NO: 'Норвегия', DK: 'Дания', FI: 'Финляндия', PL: 'Польша',
      CZ: 'Чехия', SK: 'Словакия', HU: 'Венгрия', RO: 'Румыния', BG: 'Болгария', GR: 'Греция', RS: 'Сербия',
      HR: 'Хорватия', UA: 'Украина', BY: 'Беларусь', MD: 'Молдова', LT: 'Литва', LV: 'Латвия', EE: 'Эстония',
      RU: 'Россия', KZ: 'Казакстан', UZ: 'Өзбекстан', KG: 'Кыргызстан', TJ: 'Тажикстан', TM: 'Түркмөнстан',
      AZ: 'Азербайжан', GE: 'Грузия', AM: 'Армения', TR: 'Түркия', IR: 'Иран', IQ: 'Ирак', SA: 'Сауд Арабиясы',
      AE: 'Бириккен Араб Эмирликтери', QA: 'Катар', KW: 'Кувейт', IL: 'Израиль', EG: 'Египет', MA: 'Марокко', DZ: 'Алжир',
      TN: 'Тунис', NG: 'Нигерия', KE: 'Кения', ZA: 'Түштүк Африка', IN: 'Индия', PK: 'Пакистан', BD: 'Бангладеш',
      AF: 'Афганистан', CN: 'Кытай', JP: 'Жапония', KR: 'Түштүк Корея', MN: 'Монголия', TW: 'Тайвань', HK: 'Гонконг',
      SG: 'Сингапур', MY: 'Малайзия', ID: 'Индонезия', PH: 'Филиппин', TH: 'Таиланд', VN: 'Вьетнам', BR: 'Бразилия',
      MX: 'Мексика', AR: 'Аргентина', CO: 'Колумбия', CL: 'Чили', PE: 'Перу', VE: 'Венесуэла', CU: 'Куба'
    },
    langs: {
      en: 'англис тили', ru: 'орус тили', uz: 'өзбек тили', kk: 'казак тили', ky: 'кыргыз тили', tg: 'тажик тили', tr: 'түрк тили',
      de: 'немис тили', fr: 'француз тили', es: 'испан тили', pt: 'португал тили', it: 'итальян тили', ja: 'жапон тили',
      ko: 'корей тили', ar: 'араб тили', hi: 'хинди тили', id: 'индонезия тили', pl: 'поляк тили', uk: 'украин тили'
    }
  },
  kk: {
    months: ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'],
    date: '{y} жылғы {d} {M}',
    day: '{d} {M}',
    units: ['мың', 'млн', 'млрд'],
    rel: { year: 'жыл', month: 'ай', week: 'апта', day: 'күн', hour: 'сағат', minute: 'минут', second: 'секунд' },
    ago: '{n} {u} бұрын', now: 'жаңа ғана',
    fallback: 'ru',
    countries: {
      US: 'АҚШ', GB: 'Ұлыбритания', CA: 'Канада', AU: 'Аустралия', NZ: 'Жаңа Зеландия', IE: 'Ирландия',
      DE: 'Германия', FR: 'Франция', IT: 'Италия', ES: 'Испания', PT: 'Португалия', NL: 'Нидерланд', BE: 'Бельгия',
      CH: 'Швейцария', AT: 'Австрия', SE: 'Швеция', NO: 'Норвегия', DK: 'Дания', FI: 'Финляндия', PL: 'Польша',
      CZ: 'Чехия', SK: 'Словакия', HU: 'Венгрия', RO: 'Румыния', BG: 'Болгария', GR: 'Грекия', RS: 'Сербия',
      HR: 'Хорватия', UA: 'Украина', BY: 'Беларусь', MD: 'Молдова', LT: 'Литва', LV: 'Латвия', EE: 'Эстония',
      RU: 'Ресей', KZ: 'Қазақстан', UZ: 'Өзбекстан', KG: 'Қырғызстан', TJ: 'Тәжікстан', TM: 'Түрікменстан',
      AZ: 'Әзербайжан', GE: 'Грузия', AM: 'Армения', TR: 'Түркия', IR: 'Иран', IQ: 'Ирак', SA: 'Сауд Арабиясы',
      AE: 'Біріккен Араб Әмірліктері', QA: 'Катар', KW: 'Кувейт', IL: 'Израиль', EG: 'Мысыр', MA: 'Марокко', DZ: 'Алжир',
      TN: 'Тунис', NG: 'Нигерия', KE: 'Кения', ZA: 'Оңтүстік Африка', IN: 'Үндістан', PK: 'Пәкістан', BD: 'Бангладеш',
      AF: 'Ауғанстан', CN: 'Қытай', JP: 'Жапония', KR: 'Оңтүстік Корея', MN: 'Моңғолия', TW: 'Тайвань', HK: 'Гонконг',
      SG: 'Сингапур', MY: 'Малайзия', ID: 'Индонезия', PH: 'Филиппин', TH: 'Тайланд', VN: 'Вьетнам', BR: 'Бразилия',
      MX: 'Мексика', AR: 'Аргентина', CO: 'Колумбия', CL: 'Чили', PE: 'Перу', VE: 'Венесуэла', CU: 'Куба'
    },
    langs: {
      en: 'ағылшын тілі', ru: 'орыс тілі', uz: 'өзбек тілі', kk: 'қазақ тілі', ky: 'қырғыз тілі', tg: 'тәжік тілі', tr: 'түрік тілі',
      de: 'неміс тілі', fr: 'француз тілі', es: 'испан тілі', pt: 'португал тілі', it: 'итальян тілі', ja: 'жапон тілі',
      ko: 'корей тілі', ar: 'араб тілі', hi: 'хинди тілі', id: 'индонезия тілі', pl: 'поляк тілі', uk: 'украин тілі'
    }
  }
};
