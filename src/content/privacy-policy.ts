import type { Locale } from '../lib/seo';

/**
 * Privacy policy copy. Strings in `p` and `ul` may contain inline HTML (links, <strong>):
 * they are authored here, never taken from users.
 *
 * Keep the four locales in step. Polish is the binding version (see the last section).
 */

export type PolicyBlock =
  | { p: string }
  | { ul: string[] }
  | { table: { head: string[]; rows: string[][] } };

export interface PolicySection {
  heading: string;
  blocks: PolicyBlock[];
}

export interface PrivacyPolicy {
  title: string;
  metaTitle: string;
  metaDescription: string;
  updated: string;
  intro: string;
  sections: PolicySection[];
}

const EMAIL = 'piercinggentle@gmail.com';
const mail = `<a href="mailto:${EMAIL}">${EMAIL}</a>`;
const phone = '<a href="tel:+48573818260">+48 573 818 260</a>';
const uodo = '<a href="https://uodo.gov.pl" target="_blank" rel="noopener noreferrer">uodo.gov.pl</a>';

export const privacyPolicy: Record<Locale, PrivacyPolicy> = {
  pl: {
    title: 'Polityka prywatności',
    metaTitle: 'Polityka prywatności | Gentle Piercing Warszawa',
    metaDescription:
      'Jak Gentle Piercing przetwarza dane osobowe: rezerwacje przez Booksy, kontakt, pliki cookies (Google Analytics, Google Ads, Meta Pixel) i Twoje prawa według RODO.',
    updated: 'Ostatnia aktualizacja: 12 grudnia 2026',
    intro:
      'Ta polityka wyjaśnia, jakie dane osobowe zbieramy przez stronę gentlepiercing.pl i przy rezerwacji wizyty, po co je zbieramy i jakie masz prawa.',
    sections: [
      {
        heading: '1. Kto jest administratorem danych',
        blocks: [
          {
            p: `Administratorem danych jest Kseniya Askerka, prowadząca działalność pod marką Gentle Piercing, ul. Ursynowska 10/1, 02-605 Warszawa, NIP 5214067116, REGON 528446661.`,
          },
          { p: `W sprawach danych osobowych napisz na ${mail} lub zadzwoń: ${phone}.` },
        ],
      },
      {
        heading: '2. Jakie dane przetwarzamy i dlaczego',
        blocks: [
          {
            ul: [
              '<strong>Rezerwacja wizyty.</strong> Wizyty rezerwujesz w serwisie Booksy. Otrzymujemy z niego imię, numer telefonu, e-mail, wybraną usługę i termin. Przetwarzamy je, żeby wykonać usługę (art. 6 ust. 1 lit. b RODO). Konto w Booksy podlega także polityce prywatności Booksy.',
              '<strong>Kontakt telefoniczny, e-mail, Instagram, WhatsApp.</strong> Przetwarzamy dane, które nam przekażesz, żeby odpowiedzieć na pytanie lub umówić wizytę (art. 6 ust. 1 lit. b i f RODO).',
              '<strong>Formularz dla salonów (Inverness MED).</strong> Imię, telefon, miasto, nazwę salonu i wiadomość wykorzystujemy tylko do odpowiedzi na zapytanie, na podstawie Twojej zgody (art. 6 ust. 1 lit. a RODO).',
              '<strong>Rozliczenia.</strong> Jeśli wystawiamy rachunek lub fakturę, przechowujemy dane wymagane przepisami podatkowymi (art. 6 ust. 1 lit. c RODO).',
              '<strong>Statystyki i reklama.</strong> Tylko za Twoją zgodą (art. 6 ust. 1 lit. a RODO) używamy Google Analytics, Google Ads i Meta Pixel. Szczegóły w punkcie 3.',
            ],
          },
          {
            p: 'Podanie danych jest dobrowolne, ale bez nich nie możemy zarezerwować wizyty ani odpowiedzieć na wiadomość.',
          },
        ],
      },
      {
        heading: '3. Pliki cookies',
        blocks: [
          {
            p: 'Strona zapisuje w przeglądarce tylko to, co niezbędne, dopóki nie wyrazisz zgody. Cookies analityczne i marketingowe włączają się dopiero po kliknięciu „Akceptuję wszystkie” albo po zaznaczeniu ich w ustawieniach. Decyzję zmienisz w każdej chwili przez link „Ustawienia cookies” w stopce strony; po wycofaniu zgody usuwamy te pliki.',
          },
          {
            table: {
              head: ['Nazwa', 'Dostawca', 'Cel', 'Czas przechowywania'],
              rows: [
                ['gp_consent_v1 (pamięć przeglądarki)', 'Gentle Piercing', 'Zapamiętuje Twój wybór dotyczący cookies (niezbędne)', '12 miesięcy'],
                ['_ga, _ga_*', 'Google Analytics', 'Statystyki odwiedzin strony (analityczne)', 'do 2 lat'],
                ['_gcl_au', 'Google Ads', 'Pomiar skuteczności reklam Google (marketingowe)', '90 dni'],
                ['_fbp, _fbc', 'Meta Pixel', 'Pomiar skuteczności reklam na Facebooku i Instagramie oraz pokazywanie reklam osobom, które odwiedziły stronę (marketingowe)', '90 dni'],
              ],
            },
          },
          {
            p: 'Google i Meta mogą łączyć te informacje z danymi z Twoich kont u nich, żeby dopasować reklamy. Zasady opisują polityki prywatności <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google</a> i <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer">Meta</a>.',
          },
        ],
      },
      {
        heading: '4. Komu przekazujemy dane',
        blocks: [
          { p: 'Dane przekazujemy tylko dostawcom, bez których strona i rezerwacje nie działają:' },
          {
            ul: [
              'Booksy: system rezerwacji wizyt;',
              'Google Ireland Limited: Google Analytics, Google Ads, poczta Gmail oraz czcionki strony (Google Fonts), przy których pobieraniu Google otrzymuje adres IP;',
              'Meta Platforms Ireland Limited: Meta Pixel, Facebook, Instagram, WhatsApp;',
              'Vercel Inc.: hosting strony;',
              'Sanity: dostarczanie zdjęć i treści strony;',
              'FormSubmit: przesyłanie wiadomości z formularza dla salonów na naszą skrzynkę e-mail;',
              'biuro rachunkowe oraz organy państwowe, gdy wymaga tego prawo.',
            ],
          },
          {
            p: 'Część tych firm przetwarza dane także w USA. Odbywa się to na podstawie decyzji Komisji Europejskiej o odpowiednim stopniu ochrony (EU-U.S. Data Privacy Framework) albo standardowych klauzul umownych, zależnie od dostawcy.',
          },
        ],
      },
      {
        heading: '5. Jak długo przechowujemy dane',
        blocks: [
          {
            ul: [
              'dane z rezerwacji: przez czas świadczenia usługi, a potem do upływu terminu przedawnienia roszczeń;',
              'korespondencję: do załatwienia sprawy, nie dłużej niż 12 miesięcy od ostatniego kontaktu;',
              'zapytania z formularza dla salonów: do 12 miesięcy od ostatniego kontaktu, chyba że rozpoczniemy współpracę;',
              'dokumenty rozliczeniowe: 5 lat od końca roku, w którym powstał obowiązek podatkowy;',
              'dane w Google Analytics: do 14 miesięcy; pliki cookies: jak w tabeli w punkcie 3.',
            ],
          },
        ],
      },
      {
        heading: '6. Twoje prawa',
        blocks: [
          {
            p: 'Masz prawo do dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przeniesienia, a także do sprzeciwu wobec przetwarzania opartego na naszym uzasadnionym interesie. Zgodę możesz wycofać w każdej chwili; nie wpływa to na zgodność z prawem przetwarzania przed jej wycofaniem.',
          },
          { p: `Żeby skorzystać z tych praw, napisz na ${mail}.` },
          {
            p: `Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa (${uodo}).`,
          },
        ],
      },
      {
        heading: '7. Zautomatyzowane decyzje',
        blocks: [
          {
            p: 'Nie podejmujemy wobec Ciebie decyzji opartych wyłącznie na zautomatyzowanym przetwarzaniu. Jeśli zgodzisz się na cookies marketingowe, Google i Meta mogą na ich podstawie dobierać wyświetlane Ci reklamy.',
          },
        ],
      },
      {
        heading: '8. Zmiany polityki',
        blocks: [
          {
            p: 'Gdy zmienimy sposób przetwarzania danych, zaktualizujemy tę stronę i datę na górze. Wersje w innych językach są tłumaczeniem; wiążąca jest wersja polska.',
          },
        ],
      },
    ],
  },

  en: {
    title: 'Privacy policy',
    metaTitle: 'Privacy policy | Gentle Piercing Warsaw',
    metaDescription:
      'How Gentle Piercing handles personal data: Booksy bookings, contact, cookies (Google Analytics, Google Ads, Meta Pixel) and your GDPR rights.',
    updated: 'Last updated: 12 December 2026',
    intro:
      'This policy explains what personal data we collect through gentlepiercing.pl and when you book a visit, why we collect it and what rights you have.',
    sections: [
      {
        heading: '1. Who the data controller is',
        blocks: [
          {
            p: 'The data controller is Kseniya Askerka, trading as Gentle Piercing, ul. Ursynowska 10/1, 02-605 Warsaw, Poland, NIP 5214067116, REGON 528446661.',
          },
          { p: `For anything about your personal data, write to ${mail} or call ${phone}.` },
        ],
      },
      {
        heading: '2. What data we process and why',
        blocks: [
          {
            ul: [
              '<strong>Booking a visit.</strong> You book through Booksy. From Booksy we receive your name, phone number, e-mail, the chosen service and time. We use them to provide the service (Art. 6(1)(b) GDPR). Your Booksy account is also covered by Booksy’s own privacy policy.',
              '<strong>Phone, e-mail, Instagram, WhatsApp.</strong> We process what you send us to answer your question or arrange a visit (Art. 6(1)(b) and (f) GDPR).',
              '<strong>Form for salons (Inverness MED).</strong> Your name, phone, city, salon name and message are used only to reply to your enquiry, based on your consent (Art. 6(1)(a) GDPR).',
              '<strong>Accounting.</strong> If we issue a receipt or invoice, we keep the data tax law requires (Art. 6(1)(c) GDPR).',
              '<strong>Statistics and advertising.</strong> Only with your consent (Art. 6(1)(a) GDPR) we use Google Analytics, Google Ads and Meta Pixel. Details in section 3.',
            ],
          },
          {
            p: 'Giving us your data is voluntary, but without it we cannot book your visit or reply to your message.',
          },
        ],
      },
      {
        heading: '3. Cookies',
        blocks: [
          {
            p: 'Until you consent, the site stores only what is strictly necessary in your browser. Analytics and marketing cookies switch on only after you click “Accept all” or tick them in the settings. You can change your choice at any time with the “Cookie settings” link in the page footer; when you withdraw consent, we delete those cookies.',
          },
          {
            table: {
              head: ['Name', 'Provider', 'Purpose', 'Kept for'],
              rows: [
                ['gp_consent_v1 (browser storage)', 'Gentle Piercing', 'Remembers your cookie choice (necessary)', '12 months'],
                ['_ga, _ga_*', 'Google Analytics', 'Visit statistics (analytics)', 'up to 2 years'],
                ['_gcl_au', 'Google Ads', 'Measuring Google ad performance (marketing)', '90 days'],
                ['_fbp, _fbc', 'Meta Pixel', 'Measuring Facebook and Instagram ad performance and showing ads to people who visited the site (marketing)', '90 days'],
              ],
            },
          },
          {
            p: 'Google and Meta may combine this information with data from your accounts with them to tailor ads. See the privacy policies of <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google</a> and <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer">Meta</a>.',
          },
        ],
      },
      {
        heading: '4. Who we share data with',
        blocks: [
          { p: 'We share data only with providers the site and bookings depend on:' },
          {
            ul: [
              'Booksy: visit booking system;',
              'Google Ireland Limited: Google Analytics, Google Ads, Gmail and the site’s fonts (Google Fonts), which give Google your IP address when they load;',
              'Meta Platforms Ireland Limited: Meta Pixel, Facebook, Instagram, WhatsApp;',
              'Vercel Inc.: website hosting;',
              'Sanity: delivery of the site’s images and content;',
              'FormSubmit: forwarding messages from the salon form to our mailbox;',
              'our accountant and public authorities where the law requires it.',
            ],
          },
          {
            p: 'Some of these companies also process data in the USA. This happens under the European Commission’s adequacy decision (EU-U.S. Data Privacy Framework) or standard contractual clauses, depending on the provider.',
          },
        ],
      },
      {
        heading: '5. How long we keep data',
        blocks: [
          {
            ul: [
              'booking data: while we provide the service, then until claims become time-barred;',
              'correspondence: until the matter is settled, no longer than 12 months after the last contact;',
              'salon form enquiries: up to 12 months after the last contact, unless we start working together;',
              'accounting records: 5 years from the end of the year the tax obligation arose;',
              'Google Analytics data: up to 14 months; cookies: as in the table in section 3.',
            ],
          },
        ],
      },
      {
        heading: '6. Your rights',
        blocks: [
          {
            p: 'You have the right to access your data, to have it corrected, erased or restricted, to data portability, and to object to processing based on our legitimate interest. You can withdraw consent at any time; this does not affect processing carried out before you withdrew it.',
          },
          { p: `To use these rights, write to ${mail}.` },
          {
            p: `You can also complain to the Polish data protection authority, Prezes Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warsaw (${uodo}).`,
          },
        ],
      },
      {
        heading: '7. Automated decisions',
        blocks: [
          {
            p: 'We do not make decisions about you based solely on automated processing. If you accept marketing cookies, Google and Meta may use them to choose which ads you see.',
          },
        ],
      },
      {
        heading: '8. Changes to this policy',
        blocks: [
          {
            p: 'If we change how we process data, we will update this page and the date at the top. Other language versions are translations; the Polish version is binding.',
          },
        ],
      },
    ],
  },

  uk: {
    title: 'Політика конфіденційності',
    metaTitle: 'Політика конфіденційності | Gentle Piercing Варшава',
    metaDescription:
      'Як Gentle Piercing обробляє персональні дані: записи через Booksy, контакт, файли cookie (Google Analytics, Google Ads, Meta Pixel) і ваші права за GDPR.',
    updated: 'Останнє оновлення: 12 грудня 2026',
    intro:
      'Ця політика пояснює, які персональні дані ми збираємо через сайт gentlepiercing.pl і під час запису на візит, навіщо ми їх збираємо і які права ви маєте.',
    sections: [
      {
        heading: '1. Хто є адміністратором даних',
        blocks: [
          {
            p: 'Адміністратор даних: Ксенія Аскерка (Kseniya Askerka), яка веде діяльність під брендом Gentle Piercing, ul. Ursynowska 10/1, 02-605 Warszawa, NIP 5214067116, REGON 528446661.',
          },
          { p: `З питань персональних даних пишіть на ${mail} або телефонуйте: ${phone}.` },
        ],
      },
      {
        heading: '2. Які дані ми обробляємо і навіщо',
        blocks: [
          {
            ul: [
              '<strong>Запис на візит.</strong> Ви записуєтесь через сервіс Booksy. Звідти ми отримуємо ім’я, номер телефону, e-mail, обрану послугу і час. Ми обробляємо їх, щоб надати послугу (ст. 6(1)(b) GDPR). Ваш акаунт у Booksy також регулює політика конфіденційності Booksy.',
              '<strong>Телефон, e-mail, Instagram, WhatsApp.</strong> Ми обробляємо те, що ви нам надсилаєте, щоб відповісти на питання або домовитися про візит (ст. 6(1)(b) і (f) GDPR).',
              '<strong>Форма для салонів (Inverness MED).</strong> Ім’я, телефон, місто, назву салону і повідомлення ми використовуємо лише для відповіді на запит, на підставі вашої згоди (ст. 6(1)(a) GDPR).',
              '<strong>Розрахунки.</strong> Якщо ми виставляємо рахунок або фактуру, зберігаємо дані, яких вимагає податкове законодавство (ст. 6(1)(c) GDPR).',
              '<strong>Статистика і реклама.</strong> Лише за вашою згодою (ст. 6(1)(a) GDPR) ми використовуємо Google Analytics, Google Ads і Meta Pixel. Деталі в пункті 3.',
            ],
          },
          {
            p: 'Надавати дані добровільно, але без них ми не зможемо записати вас на візит або відповісти на повідомлення.',
          },
        ],
      },
      {
        heading: '3. Файли cookie',
        blocks: [
          {
            p: 'Доки ви не дасте згоди, сайт зберігає у браузері лише необхідне. Аналітичні та маркетингові cookie вмикаються тільки після натискання «Прийняти всі» або якщо ви позначите їх у налаштуваннях. Змінити рішення можна будь-коли через посилання «Налаштування cookie» внизу сторінки; після відкликання згоди ми видаляємо ці файли.',
          },
          {
            table: {
              head: ['Назва', 'Постачальник', 'Мета', 'Термін зберігання'],
              rows: [
                ['gp_consent_v1 (пам’ять браузера)', 'Gentle Piercing', 'Запам’ятовує ваш вибір щодо cookie (необхідні)', '12 місяців'],
                ['_ga, _ga_*', 'Google Analytics', 'Статистика відвідувань сайту (аналітичні)', 'до 2 років'],
                ['_gcl_au', 'Google Ads', 'Вимірювання ефективності реклами Google (маркетингові)', '90 днів'],
                ['_fbp, _fbc', 'Meta Pixel', 'Вимірювання ефективності реклами у Facebook та Instagram і показ реклами тим, хто відвідав сайт (маркетингові)', '90 днів'],
              ],
            },
          },
          {
            p: 'Google і Meta можуть поєднувати цю інформацію з даними ваших акаунтів у них, щоб підбирати рекламу. Докладніше в політиках конфіденційності <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google</a> і <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer">Meta</a>.',
          },
        ],
      },
      {
        heading: '4. Кому ми передаємо дані',
        blocks: [
          { p: 'Ми передаємо дані лише постачальникам, без яких не працюють сайт і записи:' },
          {
            ul: [
              'Booksy: система запису на візити;',
              'Google Ireland Limited: Google Analytics, Google Ads, пошта Gmail і шрифти сайту (Google Fonts), під час завантаження яких Google отримує вашу IP-адресу;',
              'Meta Platforms Ireland Limited: Meta Pixel, Facebook, Instagram, WhatsApp;',
              'Vercel Inc.: хостинг сайту;',
              'Sanity: доставка фото і текстів сайту;',
              'FormSubmit: пересилання повідомлень з форми для салонів на нашу пошту;',
              'бухгалтерія та державні органи, коли цього вимагає закон.',
            ],
          },
          {
            p: 'Частина цих компаній обробляє дані також у США. Це відбувається на підставі рішення Європейської комісії про належний рівень захисту (EU-U.S. Data Privacy Framework) або стандартних договірних положень, залежно від постачальника.',
          },
        ],
      },
      {
        heading: '5. Як довго ми зберігаємо дані',
        blocks: [
          {
            ul: [
              'дані запису: поки ми надаємо послугу, а потім до спливу строку позовної давності;',
              'листування: до вирішення питання, не довше ніж 12 місяців від останнього контакту;',
              'запити з форми для салонів: до 12 місяців від останнього контакту, якщо ми не почнемо співпрацю;',
              'розрахункові документи: 5 років від кінця року, в якому виник податковий обов’язок;',
              'дані в Google Analytics: до 14 місяців; файли cookie: як у таблиці в пункті 3.',
            ],
          },
        ],
      },
      {
        heading: '6. Ваші права',
        blocks: [
          {
            p: 'Ви маєте право на доступ до своїх даних, їх виправлення, видалення, обмеження обробки та перенесення, а також право заперечити проти обробки на підставі нашого законного інтересу. Згоду можна відкликати будь-коли; це не впливає на законність обробки до відкликання.',
          },
          { p: `Щоб скористатися цими правами, напишіть на ${mail}.` },
          {
            p: `Ви також можете подати скаргу до польського органу захисту даних: Prezes Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa (${uodo}).`,
          },
        ],
      },
      {
        heading: '7. Автоматизовані рішення',
        blocks: [
          {
            p: 'Ми не ухвалюємо щодо вас рішень, що ґрунтуються лише на автоматизованій обробці. Якщо ви погодитеся на маркетингові cookie, Google і Meta можуть на їх основі підбирати рекламу, яку ви бачите.',
          },
        ],
      },
      {
        heading: '8. Зміни політики',
        blocks: [
          {
            p: 'Якщо ми змінимо спосіб обробки даних, оновимо цю сторінку і дату вгорі. Версії іншими мовами є перекладом; обов’язковою є польська версія.',
          },
        ],
      },
    ],
  },

  ru: {
    title: 'Политика конфиденциальности',
    metaTitle: 'Политика конфиденциальности | Gentle Piercing Варшава',
    metaDescription:
      'Как Gentle Piercing обрабатывает персональные данные: записи через Booksy, контакт, файлы cookie (Google Analytics, Google Ads, Meta Pixel) и ваши права по GDPR.',
    updated: 'Последнее обновление: 12 декабря 2026',
    intro:
      'Эта политика объясняет, какие персональные данные мы собираем через сайт gentlepiercing.pl и при записи на визит, зачем мы их собираем и какие у вас есть права.',
    sections: [
      {
        heading: '1. Кто является администратором данных',
        blocks: [
          {
            p: 'Администратор данных: Ксения Аскерка (Kseniya Askerka), ведущая деятельность под брендом Gentle Piercing, ul. Ursynowska 10/1, 02-605 Warszawa, NIP 5214067116, REGON 528446661.',
          },
          { p: `По вопросам персональных данных пишите на ${mail} или звоните: ${phone}.` },
        ],
      },
      {
        heading: '2. Какие данные мы обрабатываем и зачем',
        blocks: [
          {
            ul: [
              '<strong>Запись на визит.</strong> Вы записываетесь через сервис Booksy. Оттуда мы получаем имя, номер телефона, e-mail, выбранную услугу и время. Мы обрабатываем их, чтобы оказать услугу (ст. 6(1)(b) GDPR). Ваш аккаунт в Booksy также регулируется политикой конфиденциальности Booksy.',
              '<strong>Телефон, e-mail, Instagram, WhatsApp.</strong> Мы обрабатываем то, что вы нам присылаете, чтобы ответить на вопрос или договориться о визите (ст. 6(1)(b) и (f) GDPR).',
              '<strong>Форма для салонов (Inverness MED).</strong> Имя, телефон, город, название салона и сообщение мы используем только для ответа на запрос, на основании вашего согласия (ст. 6(1)(a) GDPR).',
              '<strong>Расчёты.</strong> Если мы выставляем счёт или фактуру, храним данные, которые требует налоговое законодательство (ст. 6(1)(c) GDPR).',
              '<strong>Статистика и реклама.</strong> Только с вашего согласия (ст. 6(1)(a) GDPR) мы используем Google Analytics, Google Ads и Meta Pixel. Подробнее в пункте 3.',
            ],
          },
          {
            p: 'Предоставлять данные добровольно, но без них мы не сможем записать вас на визит или ответить на сообщение.',
          },
        ],
      },
      {
        heading: '3. Файлы cookie',
        blocks: [
          {
            p: 'Пока вы не дадите согласия, сайт сохраняет в браузере только необходимое. Аналитические и маркетинговые cookie включаются только после нажатия «Принять все» или если вы отметите их в настройках. Изменить решение можно в любой момент по ссылке «Настройки cookie» внизу страницы; после отзыва согласия мы удаляем эти файлы.',
          },
          {
            table: {
              head: ['Название', 'Поставщик', 'Цель', 'Срок хранения'],
              rows: [
                ['gp_consent_v1 (память браузера)', 'Gentle Piercing', 'Запоминает ваш выбор по cookie (необходимые)', '12 месяцев'],
                ['_ga, _ga_*', 'Google Analytics', 'Статистика посещений сайта (аналитические)', 'до 2 лет'],
                ['_gcl_au', 'Google Ads', 'Измерение эффективности рекламы Google (маркетинговые)', '90 дней'],
                ['_fbp, _fbc', 'Meta Pixel', 'Измерение эффективности рекламы в Facebook и Instagram и показ рекламы тем, кто посетил сайт (маркетинговые)', '90 дней'],
              ],
            },
          },
          {
            p: 'Google и Meta могут объединять эту информацию с данными ваших аккаунтов у них, чтобы подбирать рекламу. Подробнее в политиках конфиденциальности <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google</a> и <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer">Meta</a>.',
          },
        ],
      },
      {
        heading: '4. Кому мы передаём данные',
        blocks: [
          { p: 'Мы передаём данные только поставщикам, без которых не работают сайт и записи:' },
          {
            ul: [
              'Booksy: система записи на визиты;',
              'Google Ireland Limited: Google Analytics, Google Ads, почта Gmail и шрифты сайта (Google Fonts), при загрузке которых Google получает ваш IP-адрес;',
              'Meta Platforms Ireland Limited: Meta Pixel, Facebook, Instagram, WhatsApp;',
              'Vercel Inc.: хостинг сайта;',
              'Sanity: доставка фото и текстов сайта;',
              'FormSubmit: пересылка сообщений из формы для салонов на нашу почту;',
              'бухгалтерия и государственные органы, когда этого требует закон.',
            ],
          },
          {
            p: 'Часть этих компаний обрабатывает данные также в США. Это происходит на основании решения Европейской комиссии о надлежащем уровне защиты (EU-U.S. Data Privacy Framework) или стандартных договорных положений, в зависимости от поставщика.',
          },
        ],
      },
      {
        heading: '5. Как долго мы храним данные',
        blocks: [
          {
            ul: [
              'данные записи: пока мы оказываем услугу, а затем до истечения срока исковой давности;',
              'переписку: до решения вопроса, не дольше 12 месяцев с последнего контакта;',
              'запросы из формы для салонов: до 12 месяцев с последнего контакта, если мы не начнём сотрудничество;',
              'расчётные документы: 5 лет с конца года, в котором возникла налоговая обязанность;',
              'данные в Google Analytics: до 14 месяцев; файлы cookie: как в таблице в пункте 3.',
            ],
          },
        ],
      },
      {
        heading: '6. Ваши права',
        blocks: [
          {
            p: 'Вы имеете право на доступ к своим данным, их исправление, удаление, ограничение обработки и перенос, а также право возразить против обработки на основании нашего законного интереса. Согласие можно отозвать в любой момент; это не влияет на законность обработки до отзыва.',
          },
          { p: `Чтобы воспользоваться этими правами, напишите на ${mail}.` },
          {
            p: `Вы также можете подать жалобу в польский орган по защите данных: Prezes Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa (${uodo}).`,
          },
        ],
      },
      {
        heading: '7. Автоматизированные решения',
        blocks: [
          {
            p: 'Мы не принимаем в отношении вас решений, основанных исключительно на автоматизированной обработке. Если вы согласитесь на маркетинговые cookie, Google и Meta могут на их основе подбирать рекламу, которую вы видите.',
          },
        ],
      },
      {
        heading: '8. Изменения политики',
        blocks: [
          {
            p: 'Если мы изменим способ обработки данных, обновим эту страницу и дату вверху. Версии на других языках являются переводом; обязательной является польская версия.',
          },
        ],
      },
    ],
  },
};
