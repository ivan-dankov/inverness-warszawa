/**
 * Copy for the Inverness MED partner page (/{locale}/inverness-med).
 * Polish is the source; RU/UK/EN follow it one-to-one.
 */
import type { Locale } from './seo';

export interface B2BFaq {
  q: string;
  a: string;
  link?: { href: string; label: string };
}

export interface B2BCopy {
  htmlLang: string;
  ogLocale: string;
  title: string;
  description: string;
  topCta: string;
  hero: { sub: string; h1: string; who: string; text: string; cta: string; wa: string; clientQ: string; clientLink: string; photoAlt: string };
  why: { h2: string; imgAlt: string; items: Array<{ title: string; text: string }>; docLabel: string };
  earrings: { h2: string; lead: string; altPrefix: string; names: string[]; facts: Array<{ title: string; text: string }> };
  kit: { h2: string; imgAlt: string; items: Array<{ title: string; text: string }> };
  steps: { h2: string; items: Array<{ title: string; text: string }> };
  partners: {
    h2: string;
    places: { mokotow: string; wola: string; ozarow: string };
    own: { count: string; text: string };
    youTitle: string;
    youText: string;
  };
  faq: { h2: string; items: B2BFaq[] };
  contact: {
    h2: string;
    h2Accent: string;
    lead: string;
    personRole: string;
    name: string;
    phone: string;
    city: string;
    consent: string;
    submit: string;
    submitNote: string;
    sending: string;
    okTitle: string;
    okText: string;
    or: string;
    callLabel: string;
    whatsappLabel: string;
    footer: string;
  };
  js: {
    errRequired: string;
    errConsent: string;
    errSend: string;
    errSendWa: string;
    errSendCall: string;
    waIntro: string;
    waName: string;
    waCity: string;
    waPhone: string;
    waSalon: string;
  };
  schema: { name: string; serviceType: string; areaServed: string };
}

const pl: B2BCopy = {
  htmlLang: 'pl',
  ogLocale: 'pl_PL',
  title: 'Inverness MED: system przekłuwania uszu dla salonów',
  description:
    "Inverness MED w Twoim salonie: sterylne jednorazowe kasety, hipoalergiczne kolczyki, ponad 80 modeli, szkolenie teoretyczne i praktyczne. Cała Polska.",
  topCta: "Zapytaj o cenę",
  hero: {
    sub: 'Inverness MED Polska',
    h1: "Przekłuwanie uszu w Twoim salonie",
    who: "Dla salonów beauty, barberów i fryzjerów dziecięcych",
    text: "System Inverness MED z USA. Sterylna jednorazowa kaseta przy każdym zabiegu. Szkolenie i zestaw startowy w pakiecie.",
    cta: "Zapytaj o cenę i warunki",
    wa: "Napisz na WhatsApp",
    clientQ: 'Chcesz przekłuć uszy sobie lub dziecku?',
    clientLink: 'Przekłuwanie uszu w Warszawie',
    photoAlt: "Urządzenie Inverness MED, kasety z kolczykami, model ucha i płyn do pielęgnacji",
  },
  why: {
    h2: "Dlaczego salony wybierają Inverness MED",
    imgAlt: "System Inverness MED: urządzenie do przekłuwania i sterylne kasety z kolczykami",
    items: [
      { title: "Sterylna kaseta przy każdym zabiegu", text: "Każdy kolczyk jest w osobnej kasecie. Wszystko, co dotyka klienta, jest jednorazowe." },
      { title: "Ciche urządzenie zamiast pistoletu", text: "Kolczyk wchodzi płynnym naciskiem, bez huku. Przy dzieciach to ma duże znaczenie." },
      { title: "Kolczyki hipoalergiczne", text: "Z certyfikatem REACH. Pasują też dzieciom i osobom z wrażliwą skórą." },
      { title: "Ponad 50 lat na rynku", text: "Marka z USA, z której korzystają salony w ponad 70 krajach. System jest zarejestrowany w FDA. Deklarację zgodności znajdziesz niżej." },
    ],
    docLabel: "Deklaracja zgodności (PDF)",
  },
  earrings: {
    h2: "Ponad 80 modeli kolczyków",
    lead: "Tytan medyczny, niob i stal medyczna, także z powłoką złota 24K.",
    altPrefix: "Kolczyk Inverness MED",
    names: ["jednorożec", "biedronka", "różowe serce", "kwiatek kryształ i róż", "motyl", "złota gwiazdka z kryształem", "perła", "kryształ w oprawie", "złoty kwiatek"],
    facts: [
      { title: "Kolekcja dla dzieci", text: "Jednorożce, motyle, pieski, kotki i kwiatki." },
      { title: "Krótszy lub dłuższy sztyft", text: "Krótszy do cienkich płatków, dłuższy do grubszych." },
      { title: "Zapięcie Safety Back", text: "Opatentowane i gładkie. Zakrywa ostry koniec sztyftu i pewnie trzyma kolczyk." },
    ],
  },
  kit: {
    h2: "Co otrzymujesz jako partner",
    imgAlt: "Kseniya Askerka, partner Inverness MED w Warszawie",
    items: [
      { title: "Szkolenie od podstaw", text: "Teoria i praktyka: higiena, technika zabiegu i opieka po przekłuciu." },
      { title: "Zestaw startowy", text: "Urządzenie, kasety z kolczykami i wszystko, czego potrzebujesz na start." },
      { title: "Wsparcie marketingowe", text: "Pomagamy opowiedzieć klientom o usłudze." },
      { title: "Indywidualne rabaty", text: "Rabat zależy od obrotów i wielkości zamówień." },
    ],
  },
  steps: {
    h2: "Jak zacząć",
    items: [
      { title: "Rozmowa", text: "Zostaw numer. Oddzwonimy w ciągu jednego dnia roboczego z warunkami i ceną zestawu." },
      { title: "Szkolenie", text: "Ćwiczysz technikę pod okiem instruktorki, aż poczujesz się pewnie." },
      { title: "Pierwsi klienci", text: "Zaczynasz zabiegi w swoim salonie. Pomagamy przy pierwszych i odpowiadamy na pytania." },
    ],
  },
  partners: {
    h2: 'Już z nami pracują',
    places: { mokotow: 'Warszawa, Mokotów', wola: 'Warszawa, Wola', ozarow: 'Ożarów Mazowiecki' },
    own: { count: "ponad 300 opinii na Booksy", text: "Sami pracujemy na tym systemie w naszym studiu Gentle Piercing w Warszawie." },
    youTitle: 'A teraz Twój salon',
    youText: 'Zostań partnerem Inverness MED',
  },
  faq: {
    h2: "Inverness MED: najczęstsze pytania",
    items: [
      {
        q: "Czym jest Inverness MED?",
        a: "To system przekłuwania uszu z USA. Każdy kolczyk znajduje się w sterylnej, jednorazowej kasecie, a przekłucie wykonuje się specjalnym, cichym urządzeniem, bez strzału pistoletu. Wszystkie elementy, które mają kontakt z klientem, są jednorazowe. System nadaje się dla dzieci i dorosłych, do pierwszego przekłucia i do ponownego.",
      },
      {
        q: "Czym Inverness MED różni się od pistoletu?",
        a: "Pistolet przebija ucho uderzeniem, a jego elementy często nie są jednorazowe. W Inverness MED przekłucie wykonuje się płynnym naciskiem, a kaseta z kolczykiem jest sterylna i jednorazowa.",
      },
      {
        q: "Czy potrzebuję doświadczenia i jak wygląda szkolenie?",
        a: "Doświadczenie nie jest potrzebne. Szkolenie obejmuje teorię i praktykę, a po nim pomagamy przy pierwszych zabiegach. Termin i miejsce ustalamy podczas rozmowy.",
      },
      {
        q: "Ile kosztuje zestaw startowy i jakie są rabaty?",
        a: "Cenę zestawu podajemy podczas rozmowy, bo zależy od jego zawartości. Rabaty zależą od obrotów i wielkości zamówień.",
      },
      {
        q: "Jak zamawiać kolczyki po starcie?",
        a: "Kolejne kasety z kolczykami zamawiasz u nas. Rabat zależy od obrotów i wielkości zamówień.",
      },
      {
        q: "Jakie są wymagania sanepidu?",
        a: "Przekłuwanie uszu narusza ciągłość skóry, dlatego salon musi mieć i stosować procedury chroniące przed zakażeniami. Szczegóły potwierdź w swojej stacji sanepidu.",
      },
    ],
  },
  contact: {
    h2: "Poznaj warunki współpracy",
    h2Accent: "w swoim mieście",
    lead: 'Zostaw dane, a oddzwonimy z warunkami współpracy i ceną zestawu startowego.',
    personRole: 'Partner Inverness MED · Warszawa',
    name: 'Imię',
    phone: 'Telefon',
    city: 'Miasto',
    consent:
      'Zgadzam się na kontakt. Dane wykorzystamy tylko do odpowiedzi na Twoje zapytanie.',
    submit: "Zapytaj o cenę i warunki",
    submitNote: "Bez zobowiązań. Oddzwonimy w ciągu jednego dnia roboczego.",
    sending: 'Wysyłanie…',
    okTitle: 'Dziękujemy!',
    okText: 'Odezwiemy się w ciągu jednego dnia roboczego.',
    or: 'lub napisz bezpośrednio',
    callLabel: "Zadzwoń",
    whatsappLabel: "Napisz wiadomość",
    footer: 'Inverness MED Polska · Program partnerski dla salonów',
  },
  js: {
    errRequired: 'Uzupełnij imię, telefon (min. 9 cyfr) i miasto.',
    errConsent: 'Zaznacz zgodę na kontakt, abyśmy mogli oddzwonić.',
    errSend: 'Nie udało się wysłać formularza.',
    errSendWa: 'Wyślij te same dane przez WhatsApp',
    errSendCall: 'albo zadzwoń: +48 573 818 260.',
    waIntro: 'Dzień dobry, chcę zapytać o współpracę z Inverness MED.',
    waName: 'Imię',
    waCity: 'Miasto',
    waPhone: 'Telefon',
    waSalon: 'Salon',
  },
  schema: {
    name: 'Program partnerski Inverness MED dla salonów',
    serviceType: 'Wprowadzenie usługi przekłuwania uszu systemem Inverness MED',
    areaServed: 'Polska',
  },
};

const ru: B2BCopy = {
  htmlLang: 'ru',
  ogLocale: 'ru_RU',
  title: 'Inverness MED: система прокола ушей для салонов в Польше',
  description:
    "Inverness MED в вашем салоне: стерильные одноразовые кассеты, гипоаллергенные серьги, 80+ моделей, теоретическое и практическое обучение. Вся Польша.",
  topCta: "Узнать цену",
  hero: {
    sub: 'Inverness MED Польша',
    h1: "Прокол ушей в вашем салоне",
    who: "Для бьюти-салонов, барбершопов и детских парикмахерских",
    text: "Система Inverness MED из США. Стерильная одноразовая кассета при каждой процедуре. Обучение и стартовый набор в комплекте.",
    cta: "Узнать цену и условия",
    wa: "Написать в WhatsApp",
    clientQ: 'Хотите проколоть уши себе или ребёнку?',
    clientLink: 'Прокол ушей в Варшаве',
    photoAlt: "Устройство Inverness MED, кассеты с серьгами, модель уха и лосьон для ухода",
  },
  why: {
    h2: "Почему салоны выбирают Inverness MED",
    imgAlt: "Система Inverness MED: устройство для прокола и стерильные кассеты с серьгами",
    items: [
      { title: "Стерильная кассета на каждую процедуру", text: "Каждая серьга в отдельной кассете. Всё, что касается клиента, одноразовое." },
      { title: "Тихое устройство вместо пистолета", text: "Серьга входит плавным нажатием, без хлопка. С детьми это очень важно." },
      { title: "Гипоаллергенные серьги", text: "С сертификатом REACH. Подходят детям и людям с чувствительной кожей." },
      { title: "Больше 50 лет на рынке", text: "Бренд из США, с которым работают салоны в более чем 70 странах. Система зарегистрирована в FDA. Декларация соответствия ниже." },
    ],
    docLabel: "Декларация соответствия (PDF)",
  },
  earrings: {
    h2: "Больше 80 моделей серёжек",
    lead: "Медицинский титан, ниобий и медицинская сталь, в том числе с покрытием золотом 24K.",
    altPrefix: "Серьга Inverness MED",
    names: ["единорог", "божья коровка", "розовое сердце", "цветок кристалл и роза", "бабочка", "золотая звёздочка с кристаллом", "жемчужина", "кристалл в оправе", "золотой цветок"],
    facts: [
      { title: "Коллекция для детей", text: "Единороги, бабочки, собачки, котики и цветочки." },
      { title: "Короткий или длинный штифт", text: "Короткий для тонких мочек, длинный для более плотных." },
      { title: "Застёжка Safety Back", text: "Запатентованная и гладкая. Закрывает острый кончик штифта и надёжно держит серьгу." },
    ],
  },
  kit: {
    h2: "Что вы получаете как партнёр",
    imgAlt: "Kseniya Askerka, партнёр Inverness MED в Варшаве",
    items: [
      { title: "Обучение с нуля", text: "Теория и практика: гигиена, техника процедуры и уход после прокола." },
      { title: "Стартовый набор", text: "Устройство, кассеты с серьгами и всё, что нужно для старта." },
      { title: "Маркетинговая поддержка", text: "Поможем рассказать клиентам об услуге." },
      { title: "Индивидуальные скидки", text: "Скидка зависит от оборота и объёма закупок." },
    ],
  },
  steps: {
    h2: "Как начать",
    items: [
      { title: "Разговор", text: "Оставьте номер. Перезвоним в течение одного рабочего дня с условиями и ценой набора." },
      { title: "Обучение", text: "Отрабатываете технику под руководством инструктора, пока не почувствуете уверенность." },
      { title: "Первые клиенты", text: "Начинаете процедуры в своём салоне. Помогаем с первыми и отвечаем на вопросы." },
    ],
  },
  partners: {
    h2: 'Уже работают с нами',
    places: { mokotow: 'Варшава, Мокотув', wola: 'Варшава, Воля', ozarow: 'Ожарув-Мазовецки' },
    own: { count: "больше 300 отзывов на Booksy", text: "Мы сами работаем на этой системе в нашей студии Gentle Piercing в Варшаве." },
    youTitle: 'А теперь ваш салон',
    youText: 'Станьте партнёром Inverness MED',
  },
  faq: {
    h2: "Inverness MED: частые вопросы",
    items: [
      {
        q: "Что такое Inverness MED?",
        a: "Это система прокола ушей из США. Каждая серьга находится в стерильной одноразовой кассете, а прокол выполняется специальным бесшумным устройством, без выстрела пистолета. Все элементы, которые касаются клиента, одноразовые. Система подходит детям и взрослым, для первого прокола и для повторного.",
      },
      {
        q: "Чем Inverness MED отличается от пистолета?",
        a: "Пистолет пробивает ухо ударом, а его детали часто не одноразовые. В Inverness MED прокол делается плавным нажатием, а кассета с серьгой стерильная и одноразовая.",
      },
      {
        q: "Нужен ли опыт и как проходит обучение?",
        a: "Опыт не нужен. Обучение включает теорию и практику, а после него мы помогаем с первыми процедурами. Дату и место согласуем в разговоре.",
      },
      {
        q: "Сколько стоит стартовый набор и какие скидки?",
        a: "Цену набора называем в разговоре, потому что она зависит от комплектации. Скидки зависят от оборота и размера заказов.",
      },
      {
        q: "Как заказывать серьги после старта?",
        a: "Новые кассеты с серьгами вы заказываете у нас. Скидка зависит от оборота и размера заказов.",
      },
      {
        q: "Какие требования у санэпида (Sanepid)?",
        a: "Прокол ушей нарушает целостность кожи, поэтому салон обязан иметь и соблюдать процедуры защиты от инфекций. Детали уточните в своей станции Sanepid.",
      },
    ],
  },
  contact: {
    h2: "Узнайте условия сотрудничества",
    h2Accent: "в вашем городе",
    lead: 'Оставьте контакты, и мы перезвоним с условиями сотрудничества и ценой стартового набора.',
    personRole: 'Партнёр Inverness MED · Варшава',
    name: 'Имя',
    phone: 'Телефон',
    city: 'Город',
    consent:
      'Я согласен(на) на связь. Данные используются только для ответа на ваш запрос.',
    submit: "Узнать цену и условия",
    submitNote: "Ни к чему не обязывает. Перезвоним в течение одного рабочего дня.",
    sending: 'Отправляем…',
    okTitle: 'Спасибо!',
    okText: 'Мы свяжемся с вами в течение одного рабочего дня.',
    or: 'или напишите напрямую',
    callLabel: "Позвонить",
    whatsappLabel: "Написать сообщение",
    footer: 'Inverness MED Польша · Партнёрская программа для салонов',
  },
  js: {
    errRequired: 'Заполните имя, телефон (минимум 9 цифр) и город.',
    errConsent: 'Отметьте согласие на связь, чтобы мы могли перезвонить.',
    errSend: 'Не удалось отправить форму.',
    errSendWa: 'Отправьте те же данные в WhatsApp',
    errSendCall: 'или позвоните: +48 573 818 260.',
    waIntro: 'Здравствуйте, хочу узнать о сотрудничестве с Inverness MED.',
    waName: 'Имя',
    waCity: 'Город',
    waPhone: 'Телефон',
    waSalon: 'Салон',
  },
  schema: {
    name: 'Партнёрская программа Inverness MED для салонов',
    serviceType: 'Запуск услуги прокола ушей системой Inverness MED',
    areaServed: 'Польша',
  },
};

const uk: B2BCopy = {
  htmlLang: 'uk',
  ogLocale: 'uk_UA',
  title: 'Inverness MED: система проколювання вух для салонів у Польщі',
  description:
    "Inverness MED у вашому салоні: стерильні одноразові касети, гіпоалергенні сережки, понад 80 моделей, теоретичне й практичне навчання. Варшава та вся Польща.",
  topCta: "Дізнатися ціну",
  hero: {
    sub: 'Inverness MED Польща',
    h1: "Проколювання вух у вашому салоні",
    who: "Для б’юті-салонів, барбершопів і дитячих перукарень",
    text: "Система Inverness MED зі США. Стерильна одноразова касета під час кожної процедури. Навчання й стартовий набір у комплекті.",
    cta: "Дізнатися ціну й умови",
    wa: "Написати у WhatsApp",
    clientQ: 'Хочете проколоти вуха собі чи дитині?',
    clientLink: 'Прокол вух у Варшаві',
    photoAlt: "Пристрій Inverness MED, касети із сережками, модель вуха й лосьйон для догляду",
  },
  why: {
    h2: "Чому салони обирають Inverness MED",
    imgAlt: "Система Inverness MED: пристрій для проколу й стерильні касети із сережками",
    items: [
      { title: "Стерильна касета на кожну процедуру", text: "Кожна сережка в окремій касеті. Усе, що торкається клієнта, одноразове." },
      { title: "Тихий пристрій замість пістолета", text: "Сережка входить плавним натисканням, без гучного звуку. З дітьми це дуже важливо." },
      { title: "Гіпоалергенні сережки", text: "Із сертифікатом REACH. Підходять дітям і людям із чутливою шкірою." },
      { title: "Понад 50 років на ринку", text: "Бренд зі США, з яким працюють салони в понад 70 країнах. Система зареєстрована у FDA. Декларацію відповідності знайдете нижче." },
    ],
    docLabel: "Декларація відповідності (PDF)",
  },
  earrings: {
    h2: "Понад 80 моделей сережок",
    lead: "Медичний титан, ніобій і медична сталь, зокрема з покриттям золотом 24K.",
    altPrefix: "Сережка Inverness MED",
    names: ["єдиноріг", "сонечко", "рожеве серце", "квітка кришталь і троянда", "метелик", "золота зірочка з кристалом", "перлина", "кристал в оправі", "золота квітка"],
    facts: [
      { title: "Колекція для дітей", text: "Єдинороги, метелики, песики, котики та квіточки." },
      { title: "Коротший або довший штифт", text: "Коротший для тонких мочок, довший для щільніших." },
      { title: "Застібка Safety Back", text: "Запатентована й гладка. Закриває гострий кінчик штифта й надійно тримає сережку." },
    ],
  },
  kit: {
    h2: "Що ви отримуєте як партнер",
    imgAlt: "Kseniya Askerka, партнер Inverness MED у Варшаві",
    items: [
      { title: "Навчання з нуля", text: "Теорія й практика: гігієна, техніка процедури та догляд після проколу." },
      { title: "Стартовий набір", text: "Пристрій, касети із сережками й усе, що потрібно для старту." },
      { title: "Маркетингова підтримка", text: "Допоможемо розповісти клієнтам про послугу." },
      { title: "Індивідуальні знижки", text: "Знижка залежить від обороту та обсягу закупівель." },
    ],
  },
  steps: {
    h2: "Як почати",
    items: [
      { title: "Розмова", text: "Залиште номер. Передзвонимо протягом одного робочого дня з умовами та ціною набору." },
      { title: "Навчання", text: "Відпрацьовуєте техніку під керівництвом інструкторки, доки не відчуєте впевненість." },
      { title: "Перші клієнти", text: "Починаєте процедури у своєму салоні. Допомагаємо з першими й відповідаємо на запитання." },
    ],
  },
  partners: {
    h2: 'Уже працюють з нами',
    places: { mokotow: 'Варшава, Мокотів', wola: 'Варшава, Воля', ozarow: 'Ожарув-Мазовецький' },
    own: { count: "понад 300 відгуків на Booksy", text: "Ми самі працюємо на цій системі в нашій студії Gentle Piercing у Варшаві." },
    youTitle: 'А тепер ваш салон',
    youText: 'Станьте партнером Inverness MED',
  },
  faq: {
    h2: "Inverness MED: часті питання",
    items: [
      {
        q: "Що таке Inverness MED?",
        a: "Це система проколювання вух зі США. Кожна сережка знаходиться в стерильній одноразовій касеті, а прокол виконується спеціальним безшумним пристроєм, без пострілу пістолета. Усі елементи, що контактують із клієнтом, одноразові. Система підходить дітям і дорослим, для першого проколу й для повторного.",
      },
      {
        q: "Чим Inverness MED відрізняється від пістолета?",
        a: "Пістолет пробиває вухо ударом, а його деталі часто не одноразові. В Inverness MED прокол робиться плавним натисканням, а касета із сережкою стерильна й одноразова.",
      },
      {
        q: "Чи потрібен досвід і як проходить навчання?",
        a: "Досвід не потрібен. Навчання охоплює теорію й практику, а після нього ми допомагаємо з першими процедурами. Дату й місце узгоджуємо в розмові.",
      },
      {
        q: "Скільки коштує стартовий набір і які знижки?",
        a: "Ціну набору називаємо в розмові, бо вона залежить від комплектації. Знижки залежать від обороту й розміру замовлень.",
      },
      {
        q: "Як замовляти сережки після старту?",
        a: "Нові касети із сережками ви замовляєте в нас. Знижка залежить від обороту й розміру замовлень.",
      },
      {
        q: "Які вимоги санепіду (Sanepid)?",
        a: "Прокол вух порушує цілісність шкіри, тому салон зобов’язаний мати й виконувати процедури захисту від інфекцій. Деталі уточніть у своїй станції Sanepid.",
      },
    ],
  },
  contact: {
    h2: "Дізнайтеся умови співпраці",
    h2Accent: "у вашому місті",
    lead: 'Залиште контакти, і ми передзвонимо з умовами співпраці та ціною стартового набору.',
    personRole: 'Партнер Inverness MED · Варшава',
    name: 'Ім’я',
    phone: 'Телефон',
    city: 'Місто',
    consent:
      'Я погоджуюся на зв’язок. Дані використовуються лише для відповіді на ваш запит.',
    submit: "Дізнатися ціну й умови",
    submitNote: "Ні до чого не зобов’язує. Передзвонимо протягом одного робочого дня.",
    sending: 'Надсилаємо…',
    okTitle: 'Дякуємо!',
    okText: 'Ми зв’яжемося з вами протягом одного робочого дня.',
    or: 'або напишіть напряму',
    callLabel: "Зателефонувати",
    whatsappLabel: "Написати повідомлення",
    footer: 'Inverness MED Польща · Партнерська програма для салонів',
  },
  js: {
    errRequired: 'Заповніть ім’я, телефон (мінімум 9 цифр) і місто.',
    errConsent: 'Позначте згоду на зв’язок, щоб ми могли передзвонити.',
    errSend: 'Не вдалося надіслати форму.',
    errSendWa: 'Надішліть ті самі дані у WhatsApp',
    errSendCall: 'або зателефонуйте: +48 573 818 260.',
    waIntro: 'Добрий день, хочу дізнатися про співпрацю з Inverness MED.',
    waName: 'Ім’я',
    waCity: 'Місто',
    waPhone: 'Телефон',
    waSalon: 'Салон',
  },
  schema: {
    name: 'Партнерська програма Inverness MED для салонів',
    serviceType: 'Запуск послуги проколювання вух системою Inverness MED',
    areaServed: 'Польща',
  },
};

const en: B2BCopy = {
  htmlLang: 'en',
  ogLocale: 'en_GB',
  title: 'Inverness MED: ear piercing system for salons in Poland',
  description:
    "Inverness MED in your salon: sterile single-use cassettes, hypoallergenic earrings, 80+ models, theory and hands-on training. Warsaw and all of Poland.",
  topCta: "Ask about price",
  hero: {
    sub: 'Inverness MED Poland',
    h1: "Ear piercing in your salon",
    who: "For beauty salons, barbers and children's hairdressers",
    text: "The Inverness MED system from the USA. A sterile single-use cassette for every procedure. Training and a starter kit included.",
    cta: "Ask about price and terms",
    wa: "Message us on WhatsApp",
    clientQ: 'Want your or your child\'s ears pierced?',
    clientLink: 'Ear piercing in Warsaw',
    photoAlt: "Inverness MED device, earring cassettes, ear model and aftercare lotion",
  },
  why: {
    h2: "Why salons choose Inverness MED",
    imgAlt: "Inverness MED system: piercing device and sterile earring cassettes",
    items: [
      { title: "A sterile cassette for every procedure", text: "Each earring comes in its own cassette. Everything that touches the client is single-use." },
      { title: "A quiet device instead of a gun", text: "The earring goes in with smooth pressure and no bang. With children, that matters a lot." },
      { title: "Hypoallergenic earrings", text: "REACH certified. Suitable for children and sensitive skin." },
      { title: "Over 50 years on the market", text: "A brand from the USA, used by salons in more than 70 countries. The system is registered with the FDA. The declaration of conformity is below." },
    ],
    docLabel: "Declaration of conformity (PDF)",
  },
  earrings: {
    h2: "Over 80 earring models",
    lead: "Medical titanium, niobium and medical steel, including 24K gold plating.",
    altPrefix: "Inverness MED earring",
    names: ["unicorn", "ladybird", "pink heart", "crystal and rose flower", "butterfly", "gold star with crystal", "pearl", "bezel-set crystal", "gold flower"],
    facts: [
      { title: "Children's collection", text: "Unicorns, butterflies, puppies, kittens and flowers." },
      { title: "Shorter or longer post", text: "Shorter for thin lobes, longer for thicker ones." },
      { title: "Safety Back clasp", text: "Patented and smooth. It covers the sharp tip of the post and holds the earring securely." },
    ],
  },
  kit: {
    h2: "What you get as a partner",
    imgAlt: "Kseniya Askerka, Inverness MED partner in Warsaw",
    items: [
      { title: "Training from the basics", text: "Theory and practice: hygiene, technique and aftercare." },
      { title: "Starter kit", text: "The device, earring cassettes and everything you need to start." },
      { title: "Marketing support", text: "We help you tell clients about the service." },
      { title: "Individual discounts", text: "The discount depends on your turnover and order volume." },
    ],
  },
  steps: {
    h2: "How to start",
    items: [
      { title: "A call", text: "Leave your number. We call back within one business day with the terms and the kit price." },
      { title: "Training", text: "You practise the technique with an instructor until you feel confident." },
      { title: "First clients", text: "You start piercing in your own salon. We help with the first procedures and answer questions." },
    ],
  },
  partners: {
    h2: 'Already working with us',
    places: { mokotow: 'Warsaw, Mokotów', wola: 'Warsaw, Wola', ozarow: 'Ożarów Mazowiecki' },
    own: { count: "over 300 reviews on Booksy", text: "We use this system ourselves at our Gentle Piercing studio in Warsaw." },
    youTitle: 'Now it’s your salon',
    youText: 'Become an Inverness MED partner',
  },
  faq: {
    h2: "Inverness MED: frequently asked questions",
    items: [
      {
        q: "What is Inverness MED?",
        a: "It is an ear piercing system from the USA. Each earring sits in a sterile, single-use cassette and the piercing is done with a special quiet device, with no gun shot. Every part that touches the client is single-use. The system suits children and adults, for a first piercing and for re-piercing.",
      },
      {
        q: "How is Inverness MED different from a piercing gun?",
        a: "A gun punches through the ear with force, and its parts are often not single-use. With Inverness MED the piercing is done with smooth pressure, and the earring cassette is sterile and single-use.",
      },
      {
        q: "Do I need experience, and how does the training work?",
        a: "No experience is needed. The training covers theory and practice, and afterwards we help with your first procedures. We agree the date and place on the call.",
      },
      {
        q: "How much is the starter kit and what discounts are there?",
        a: "We give the kit price on the phone because it depends on what is in it. Discounts depend on turnover and order size.",
      },
      {
        q: "How do I order earrings after I start?",
        a: "You order new earring cassettes from us. The discount depends on your turnover and order size.",
      },
      {
        q: "What does Sanepid (the sanitary inspectorate) require?",
        a: "Ear piercing breaks the skin, so the salon must have and follow infection-prevention procedures. Confirm the details with your local Sanepid station.",
      },
    ],
  },
  contact: {
    h2: "Find out partnership terms",
    h2Accent: "in your city",
    lead: 'Leave your details and we will call back with partnership terms and the starter kit price.',
    personRole: 'Inverness MED partner · Warsaw',
    name: 'Name',
    phone: 'Phone',
    city: 'City',
    consent:
      'I agree to be contacted. My details are used only to reply to my enquiry.',
    submit: "Ask about price and terms",
    submitNote: "No obligation. We will call back within one business day.",
    sending: 'Sending…',
    okTitle: 'Thank you!',
    okText: 'We will get back to you within one business day.',
    or: 'or message us directly',
    callLabel: "Call us",
    whatsappLabel: "Send a message",
    footer: 'Inverness MED Poland · Partner programme for salons',
  },
  js: {
    errRequired: 'Please enter your name, phone (at least 9 digits) and city.',
    errConsent: 'Please tick the consent box so we can call you back.',
    errSend: 'The form could not be sent.',
    errSendWa: 'Send the same details via WhatsApp',
    errSendCall: 'or call +48 573 818 260.',
    waIntro: 'Hello, I would like to ask about a partnership with Inverness MED.',
    waName: 'Name',
    waCity: 'City',
    waPhone: 'Phone',
    waSalon: 'Salon',
  },
  schema: {
    name: 'Inverness MED partner programme for salons',
    serviceType: 'Launching an ear piercing service with the Inverness MED system',
    areaServed: 'Poland',
  },
};

export const b2bCopy: Record<Locale, B2BCopy> = { pl, ru, uk, en };
export const b2bLocales: Locale[] = ['pl', 'uk', 'ru', 'en'];
export const b2bPath = (locale: Locale) => `/${locale}/inverness-med`;
