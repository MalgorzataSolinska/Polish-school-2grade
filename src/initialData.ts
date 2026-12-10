import { Announcement, DailyTask, ClassSummary, Worksheet, StudentProfile, FeedbackMessage, ClassEvent } from './types';

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    date: '2026-10-28',
    title: '🎉 Uroczystość Pasowania na Drugoklasistę!',
    titleEn: '🎉 Grade 2 Student Initiation Ceremony!',
    content: 'W najbliższą sobotę obchodzimy pasowanie na ucznia klasy 2! Pani Małgosia prosi o strój galowy. Każde dziecko otrzyma pamiątkowy dyplom i polską książeczkę.',
    contentEn: 'This Saturday we are celebrating Grade 2 Initiation! Formal wear requested.',
    type: 'important'
  },
  {
    id: 'ann-2',
    date: '2026-10-20',
    title: '📚 Lektura Października: "Drzewo do nieba"',
    titleEn: '📚 October Reading: "Drzewo do nieba"',
    content: 'Zachęcamy do wspólnego czytania z rodzicami rozdziałów 1-3. W zakładce "Materiały do druku" znajdziecie kartę pracy do lektury!',
    contentEn: 'We encourage reading chapters 1-3 together with parents.',
    type: 'info'
  },
  {
    id: 'ann-3',
    date: '2026-10-15',
    title: '🎨 Konkurs Plastyczny "Moja Polska"',
    titleEn: '🎨 Art Competition "My Poland"',
    content: 'Narysuj swoje ulubione miejsce w Polsce lub polskiego smoka! Prace przynosimy do klasy do 15 listopada.',
    contentEn: 'Draw your favorite place in Poland or a Polish dragon!',
    type: 'event'
  }
];

export const INITIAL_DAILY_TASKS: DailyTask[] = [
  // --- ZJAZD 1: SOBOTA, 22 SIERPNIA 2026 ---
  {
    id: 'dt-2208-1',
    date: 'Sobota, 22 Sierpnia 2026',
    eventDateStr: 'Sobota, 22 Sierpnia 2026',
    eventIsoDate: '2026-08-22',
    topic: 'Rozpoczęcie Roku Szkolnego i Pierwsze Słówka',
    title: '🔤 Układanie Słów z Liter',
    description: 'Dotknij kafelków z literami na ekranie telefonu i ułóż polskie słowa z lekcji 22 sierpnia!',
    type: 'spelling',
    starsReward: 15,
    spelling: [
      { id: 'sp-22-1', word: 'SYRENKA', hint: 'Symbol Warszawy z mieczem i tarczą', emoji: '🧜‍♀️' },
      { id: 'sp-22-2', word: 'WARSZAWA', hint: 'Stolica Polski nad rzeką Wisłą', emoji: '🏰' },
      { id: 'sp-22-3', word: 'WISŁA', hint: 'Najdłuższa rzeka w Polsce', emoji: '🌊' },
      { id: 'sp-22-4', word: 'ORZEŁ', hint: 'Biały ptak w godle Polski', emoji: '🦅' },
      { id: 'sp-22-5', word: 'FLAGA', hint: 'Biało-czerwona flaga Polski', emoji: '🇵🇱' },
    ],
  },
  {
    id: 'dt-2208-2',
    date: 'Sobota, 22 Sierpnia 2026',
    eventDateStr: 'Sobota, 22 Sierpnia 2026',
    eventIsoDate: '2026-08-22',
    topic: 'Rozpoczęcie Roku Szkolnego i Pierwsze Słówka',
    title: '🎯 Tajne Słowo (Zgadywanka)',
    description: 'Odgadnij zakryte litery polskiego słowa, klikając w wesoły alfabet!',
    type: 'secret_word',
    starsReward: 15,
    spelling: [
      { id: 'sw-22-1', word: 'KRAKÓW', hint: 'Miasto ze Smoczą Jamą i Zamkiem Wawelskim', emoji: '🐉' },
      { id: 'sw-22-2', word: 'GDAŃSK', hint: 'Piękne polskie miasto nad Morzem Bałtyckim', emoji: '⚓' },
      { id: 'sw-22-3', word: 'PODRĘCZNIK', hint: 'Książka, z której uczymy się w sobotę', emoji: '📚' },
      { id: 'sw-22-4', word: 'SOBOTA', hint: 'Dzień, w którym spotykamy się w szkole w Walnut Creek', emoji: '🏫' },
    ],
  },
  {
    id: 'dt-2208-3',
    date: 'Sobota, 22 Sierpnia 2026',
    eventDateStr: 'Sobota, 22 Sierpnia 2026',
    eventIsoDate: '2026-08-22',
    topic: 'Rozpoczęcie Roku Szkolnego i Pierwsze Słówka',
    title: '🧩 Układanka Sylabowa',
    description: 'Połącz kolorowe klocki z sylabami (np. WAR-SZA-WA), żeby ułożyć pełne słowa!',
    type: 'syllables',
    starsReward: 15,
    spelling: [
      { id: 'syl-22-1', word: 'WARSZAWA', hint: 'Stolica Polski nad rzeką Wisłą', emoji: '🏰' },
      { id: 'syl-22-2', word: 'SYRENKA', hint: 'Warszawska Syrenka z mieczem i tarczą', emoji: '🧜‍♀️' },
      { id: 'syl-22-3', word: 'KRAKÓW', hint: 'Miasto ze Smoczą Jamą', emoji: '🐉' },
      { id: 'syl-22-4', word: 'ORZEŁ', hint: 'Biały ptak w godle Polski', emoji: '🦅' },
      { id: 'syl-22-5', word: 'SOBOTA', hint: 'Dzień, w którym idziemy do szkoły', emoji: '🏫' },
      { id: 'syl-22-6', word: 'PODRĘCZNIK', hint: 'Książka do nauki czytania', emoji: '📚' },
      { id: 'syl-22-7', word: 'FLAGA', hint: 'Biało-czerwona flaga Polski', emoji: '🇵🇱' },
    ],
  },
  {
    id: 'dt-2208-4',
    date: 'Sobota, 22 Sierpnia 2026',
    eventDateStr: 'Sobota, 22 Sierpnia 2026',
    eventIsoDate: '2026-08-22',
    topic: 'Rozpoczęcie Roku Szkolnego i Pierwsze Słówka',
    title: '🔍 Wykreślanka Słów',
    description: 'Znajdź w siatce liter ukryte nazwy polskich miast i symboli z 22 sierpnia!',
    type: 'wordsearch',
    starsReward: 15,
    wordSearch: {
      words: [
        { pl: 'WARSZAWA', en: 'Warsaw' },
        { pl: 'KRAKÓW', en: 'Krakow' },
        { pl: 'GDAŃSK', en: 'Gdansk' },
        { pl: 'ORZEŁ', en: 'Eagle' },
        { pl: 'FLAGA', en: 'Flag' },
        { pl: 'WISŁA', en: 'Vistula' },
      ],
      gridSize: 8,
    },
  },
  {
    id: 'dt-2208-5',
    date: 'Sobota, 22 Sierpnia 2026',
    eventDateStr: 'Sobota, 22 Sierpnia 2026',
    eventIsoDate: '2026-08-22',
    topic: 'Rozpoczęcie Roku Szkolnego i Pierwsze Słówka',
    title: 'Ten, Ta czy To? (Zaimki Wskazujące)',
    description: 'Dopasuj odpowiedni zaimek: TEN, TA lub TO do każdego słówka (np. ten parasol, ta kurtka, to okno)!',
    type: 'pronoun',
    starsReward: 15,
    spelling: [
      { id: 'pro-22-1', word: 'PARASOL', hint: 'Chroni przed deszczem', emoji: '☂️' },
      { id: 'pro-22-2', word: 'KURTKA', hint: 'Ciepłe ubranie na jesień i zimę', emoji: '🧥' },
      { id: 'pro-22-3', word: 'OKNO', hint: 'Przez nie wpada światło do klasy', emoji: '🪟' },
      { id: 'pro-22-4', word: 'ORZEŁ', hint: 'Biały ptak w godle Polski', emoji: '🦅' },
      { id: 'pro-22-5', word: 'FLAGA', hint: 'Biało-czerwona flaga Polski', emoji: '🇵🇱' },
      { id: 'pro-22-6', word: 'GODŁO', hint: 'Symbol narodowy Polski', emoji: '🛡️' },
      { id: 'pro-22-7', word: 'SYRENKA', hint: 'Warszawska Syrenka', emoji: '🧜‍♀️' },
      { id: 'pro-22-8', word: 'ZAMEK', hint: 'Zamek Królewski w Warszawie', emoji: '🏰' },
      { id: 'pro-22-9', word: 'WISŁA', hint: 'Najdłuższa polska rzeka', emoji: '🌊' },
    ],
  },
  {
    id: 'dt-2208-6',
    date: 'Sobota, 22 Sierpnia 2026',
    eventDateStr: 'Sobota, 22 Sierpnia 2026',
    eventIsoDate: '2026-08-22',
    topic: 'Rozpoczęcie Roku Szkolnego i Pierwsze Słówka',
    title: '📖 Odmiana przez Przypadki (Uzupełnij Brakujące Litery)',
    description: 'Wybierz brakujące litery w lukach zdań z Mianownikiem, Dopełniaczem i Biernikiem!',
    type: 'cases',
    starsReward: 15,
    spelling: [
      { id: 'cas-22-0', word: 'TELEFON', hint: 'Gdzie jest mój telefon?' },
      { id: 'cas-22-1', word: 'PRALKA', hint: 'Urządzenie domowe do prania ubrań' },
      { id: 'cas-22-2', word: 'TELEWIZOR', hint: 'Telewizor w salonie' },
      { id: 'cas-22-3', word: 'KOMPUTER', hint: 'Komputer do nauki i pisania' },
      { id: 'cas-22-4', word: 'CZAJNIK', hint: 'Czajnik w kuchni do herbaty' },
      { id: 'cas-22-5', word: 'PARASOL', hint: 'Chroni przed deszczem' },
      { id: 'cas-22-6', word: 'KURTKA', hint: 'Ciepłe ubranie na jesień i zimę' },
      { id: 'cas-22-7', word: 'OKNO', hint: 'Przez nie wpada światło do klasy' },
      { id: 'cas-22-8', word: 'ORZEŁ', hint: 'Biały ptak w godle Polski' },
      { id: 'cas-22-9', word: 'FLAGA', hint: 'Biało-czerwona flaga Polski' },
      { id: 'cas-22-10', word: 'GODŁO', hint: 'Symbol narodowy Polski' },
      { id: 'cas-22-11', word: 'SYRENKA', hint: 'Warszawska Syrenka' },
      { id: 'cas-22-12', word: 'ZAMEK', hint: 'Zamek Królewski w Warszawie' },
      { id: 'cas-22-13', word: 'WISŁA', hint: 'Najdłuższa polska rzeka' },
      { id: 'cas-22-14', word: 'KUCHNIA', hint: 'Pyszne gotowanie w kuchni' },
    ],
  },
  {
    id: 'dt-2208-7',
    date: 'Sobota, 22 Sierpnia 2026',
    eventDateStr: 'Sobota, 22 Sierpnia 2026',
    eventIsoDate: '2026-08-22',
    topic: 'Rozpoczęcie Roku Szkolnego i Pierwsze Słówka',
    title: '🧩 Przeciągnij i Dopasuj: Symbole i Legendy Polski',
    description: 'Przeciągnij opis i upuść go na właściwy symbol, rzekę lub postać z polskiej legendy!',
    type: 'matching',
    starsReward: 15,
    matching: [
      {
        id: 'm-22-1',
        wordPl: 'Orzeł Biały',
        description: 'Godło Polski – dumny biały ptak w złotej koronie na czerwonym tle.',
        emoji: '🦅',
      },
      {
        id: 'm-22-2',
        wordPl: 'Flaga Polski',
        description: 'Biało-czerwone barwy narodowe, biel oznacza czystość, a czerwień odwagę.',
        emoji: '🇵🇱',
      },
      {
        id: 'm-22-3',
        wordPl: 'Syrenka Warszawska',
        description: 'Legendarna postać z mieczem i tarczą, która czuwa i broni Warszawy nad Wisłą.',
        emoji: '🧜‍♀️',
      },
      {
        id: 'm-22-4',
        wordPl: 'Smok Wawelski',
        description: 'Potwór z krakowskiej legendy mieszkający w pieczarze pod Zamkiem na Wawelu.',
        emoji: '🐉',
      },
      {
        id: 'm-22-5',
        wordPl: 'Rzeka Wisła',
        description: 'Królowa polskich rzek, najdłuższa w Polsce, płynąca od gór Tatr do Bałtyku.',
        emoji: '🌊',
      },
      {
        id: 'm-22-6',
        wordPl: 'Zamek Królewski na Wawelu',
        description: 'Słynny zamek w Krakowie, historyczna siedziba dawnych królów polskich.',
        emoji: '🏰',
      },
    ],
  },

  // --- ZJAZD 2: SOBOTA, 29 SIERPNIA 2026 ---
  {
    id: 'dt-2908-1',
    date: 'Sobota, 29 Sierpnia 2026',
    eventDateStr: 'Sobota, 29 Sierpnia 2026',
    eventIsoDate: '2026-08-29',
    topic: 'Alfabet i Wspomnienia z Wakacji: Pisanie i wypowiedzi ustne',
    title: '🔤 Układanie Słów z Liter: Wakacje i Szkoła',
    description: 'Ułóż polskie słówka związane z wakacjami i nowym rokiem szkolnym!',
    type: 'spelling',
    starsReward: 15,
    spelling: [
      { id: 'sp-29-1', word: 'WAKACJE', hint: 'Letni czas odpoczynku od szkoły', emoji: '🏖️' },
      { id: 'sp-29-2', word: 'SŁOŃCE', hint: 'Świeci mocno na letnim niebie', emoji: '☀️' },
      { id: 'sp-29-3', word: 'MORZE', hint: 'Bałtyk pełen fal i muszelek', emoji: '🌊' },
      { id: 'sp-29-4', word: 'GÓRY', hint: 'Wysokie polskie Tatry z pięknymi szlakami', emoji: '⛰️' },
      { id: 'sp-29-5', word: 'ALFABET', hint: 'Wszystkie polskie litery od A do Ż', emoji: '🔤' },
      { id: 'sp-29-6', word: 'SZKOŁA', hint: 'Miejsce, gdzie spotykamy kolegów i panią nauczycielkę', emoji: '🏫' },
    ],
  },
  {
    id: 'dt-2908-2',
    date: 'Sobota, 29 Sierpnia 2026',
    eventDateStr: 'Sobota, 29 Sierpnia 2026',
    eventIsoDate: '2026-08-29',
    topic: 'Alfabet i Wspomnienia z Wakacji: Pisanie i wypowiedzi ustne',
    title: '🎯 Tajne Słowo (Zgadywanka): Nowe Słówka',
    description: 'Zgadnij ukryte litery wakacyjnych i szkolnych słówek z 29 sierpnia!',
    type: 'secret_word',
    starsReward: 15,
    spelling: [
      { id: 'sw-29-1', word: 'PRZYJACIELE', hint: 'Koledzy i koleżanki z polskiej klasy', emoji: '👫' },
      { id: 'sw-29-2', word: 'ZESZYT', hint: 'Piszemy w nim starannie ołówkiem i piórem', emoji: '📓' },
      { id: 'sw-29-3', word: 'PIÓRNIK', hint: 'Mieszkają w nim kredki, gumka i nożyczki', emoji: '✏️' },
      { id: 'sw-29-4', word: 'WAKACJE', hint: 'Wspaniałe wspomnienia z lata', emoji: '🌴' },
      { id: 'sw-29-5', word: 'ALFABET', hint: 'Polskie abecadło', emoji: '🔤' },
    ],
  },
  {
    id: 'dt-2908-3',
    date: 'Sobota, 29 Sierpnia 2026',
    eventDateStr: 'Sobota, 29 Sierpnia 2026',
    eventIsoDate: '2026-08-29',
    topic: 'Alfabet i Wspomnienia z Wakacji: Pisanie i wypowiedzi ustne',
    title: '🧩 Układanka Sylabowa: Wakacje i Alfabet',
    description: 'Połącz sylaby (np. WA-KA-CJE, SŁOŃ-CE) w całe słowa!',
    type: 'syllables',
    starsReward: 15,
    spelling: [
      { id: 'syl-29-1', word: 'WAKACJE', hint: 'Letni wypoczynek', emoji: '🏖️' },
      { id: 'syl-29-2', word: 'SŁOŃCE', hint: 'Ciepłe promienie na niebie', emoji: '☀️' },
      { id: 'syl-29-3', word: 'MORZE', hint: 'Słona woda i plaża', emoji: '🌊' },
      { id: 'syl-29-4', word: 'GÓRY', hint: 'Wysokie szczyty i lasy', emoji: '⛰️' },
      { id: 'syl-29-5', word: 'ALFABET', hint: 'Nauka czytania i pisania', emoji: '🔤' },
      { id: 'syl-29-6', word: 'SZKOŁA', hint: 'Nasza polska szkoła', emoji: '🏫' },
      { id: 'syl-29-7', word: 'ZESZYT', hint: 'Zeszyt w kratkę lub linie', emoji: '📓' },
    ],
  },
  {
    id: 'dt-2908-4',
    date: 'Sobota, 29 Sierpnia 2026',
    eventDateStr: 'Sobota, 29 Sierpnia 2026',
    eventIsoDate: '2026-08-29',
    topic: 'Alfabet i Wspomnienia z Wakacji: Pisanie i wypowiedzi ustne',
    title: '🔍 Wykreślanka: Wspomnienia z Wakacji',
    description: 'Odszukaj w siatce liter słówka z lekcji 29 sierpnia!',
    type: 'wordsearch',
    starsReward: 15,
    wordSearch: {
      words: [
        { pl: 'WAKACJE', en: 'Vacation' },
        { pl: 'SŁOŃCE', en: 'Sun' },
        { pl: 'MORZE', en: 'Sea' },
        { pl: 'GÓRY', en: 'Mountains' },
        { pl: 'ALFABET', en: 'Alphabet' },
        { pl: 'SZKOŁA', en: 'School' },
      ],
      gridSize: 8,
    },
  },
  {
    id: 'dt-2908-5',
    date: 'Sobota, 29 Sierpnia 2026',
    eventDateStr: 'Sobota, 29 Sierpnia 2026',
    eventIsoDate: '2026-08-29',
    topic: 'Alfabet i Wspomnienia z Wakacji: Pisanie i wypowiedzi ustne',
    title: 'Ten, Ta czy To? (Zaimki Wskazujące)',
    description: 'Wybierz zaimek TEN, TA lub TO do wakacyjnych i szkolnych słówek!',
    type: 'pronoun',
    starsReward: 15,
    spelling: [
      { id: 'pro-29-1', word: 'SŁOŃCE', hint: 'Świeci mocno na letnim niebie', emoji: '☀️' },
      { id: 'pro-29-2', word: 'MORZE', hint: 'Bałtyk pełen fal i muszelek', emoji: '🌊' },
      { id: 'pro-29-3', word: 'SZKOŁA', hint: 'Nasza polska szkoła', emoji: '🏫' },
      { id: 'pro-29-4', word: 'ZESZYT', hint: 'Piszemy w nim starannie', emoji: '📓' },
      { id: 'pro-29-5', word: 'PIÓRNIK', hint: 'Mieszkają w nim przybory', emoji: '✏️' },
      { id: 'pro-29-6', word: 'GÓRA', hint: 'Wysoki szczyt w Tatrach', emoji: '⛰️' },
      { id: 'pro-29-7', word: 'ALFABET', hint: 'Wszystkie polskie litery', emoji: '🔤' },
      { id: 'pro-29-8', word: 'PLECAK', hint: 'Nosisz w nim książki do szkoły', emoji: '🎒' },
    ],
  },
  {
    id: 'dt-2908-6',
    date: 'Sobota, 29 Sierpnia 2026',
    eventDateStr: 'Sobota, 29 Sierpnia 2026',
    eventIsoDate: '2026-08-29',
    topic: 'Alfabet i Wspomnienia z Wakacji: Pisanie i wypowiedzi ustne',
    title: '📖 Odmiana przez Przypadki (Uzupełnij Brakujące Litery)',
    description: 'Wybierz brakujące litery w lukach zdań z Mianownikiem, Dopełniaczem i Biernikiem!',
    type: 'cases',
    starsReward: 15,
    spelling: [
      { id: 'cas-29-0', word: 'TELEFON', hint: 'Gdzie jest mój telefon?' },
      { id: 'cas-29-1', word: 'PRALKA', hint: 'Urządzenie domowe do prania ubrań' },
      { id: 'cas-29-2', word: 'SZKOŁA', hint: 'Nasza polska szkoła' },
      { id: 'cas-29-3', word: 'KSIĄŻKA', hint: 'Książka do czytania' },
      { id: 'cas-29-4', word: 'SŁOŃCE', hint: 'Ciepłe letnie słońce' },
      { id: 'cas-29-5', word: 'MORZE', hint: 'Polskie Morze Bałtyckie' },
      { id: 'cas-29-6', word: 'PIES', hint: 'Wierny przyjaciel człowieka' },
      { id: 'cas-29-7', word: 'ZESZYT', hint: 'Zeszyt w linie do pisania' },
    ],
  },
  {
    id: 'dt-2908-7',
    date: 'Sobota, 29 Sierpnia 2026',
    eventDateStr: 'Sobota, 29 Sierpnia 2026',
    eventIsoDate: '2026-08-29',
    topic: 'Alfabet i Wspomnienia z Wakacji: Pisanie i wypowiedzi ustne',
    title: '🧩 Przeciągnij i Dopasuj: Szkoła i Wakacje',
    description: 'Dopasuj opisy do wakacyjnych wspomnień oraz przedmiotów i przyborów w klasie!',
    type: 'matching',
    starsReward: 15,
    matching: [
      {
        id: 'm-29-1',
        wordPl: 'Podręcznik',
        description: 'Książka, z której uczymy się czytać i poznajemy polskie słówka.',
        emoji: '📚',
      },
      {
        id: 'm-29-2',
        wordPl: 'Piórnik',
        description: 'Schowek na kredki, ołówki, linijkę i gumkę do ścierania.',
        emoji: '✏️',
      },
      {
        id: 'm-29-3',
        wordPl: 'Morze Bałtyckie',
        description: 'Polskie morze na północy, gdzie zbieramy muszelki i bursztyny.',
        emoji: '🌊',
      },
      {
        id: 'm-29-4',
        wordPl: 'Polskie Tatry',
        description: 'Najwyższe góry w Polsce z malowniczymi szlakami i szczytami.',
        emoji: '⛰️',
      },
      {
        id: 'm-29-5',
        wordPl: 'Alfabet Polski',
        description: 'Zbiór wszystkich polskich liter z wyjątkowymi znakami jak Ą, Ę, Ć, Ł, Ś, Ż, Ź.',
        emoji: '🔤',
      },
    ],
  },
  {
    id: 'dt-2908-8',
    date: 'Sobota, 29 Sierpnia 2026',
    eventDateStr: 'Sobota, 29 Sierpnia 2026',
    eventIsoDate: '2026-08-29',
    topic: 'Alfabet i Wspomnienia z Wakacji: Pisanie i wypowiedzi ustne',
    title: '✍️ Układanie Zdań: Szkoła i Wakacje',
    description: 'Ułóż poprawne polskie zdania z wymieszanych słów!',
    type: 'sentence_builder',
    starsReward: 15,
    sentences: [
      {
        id: 'sb-29-1',
        sentence: 'W sobotę idziemy do naszej polskiej szkoły.',
        hint: 'Co robimy w sobotę?',
      },
      {
        id: 'sb-29-2',
        sentence: 'Latem świeci ciepłe słońce nad polskim morzem.',
        hint: 'Wspomnienia z wakacji',
      },
      {
        id: 'sb-29-3',
        sentence: 'W moim piórniku są kolorowe kredki i ołówek.',
        hint: 'Co mamy w piórniku?',
      },
      {
        id: 'sb-29-4',
        sentence: 'Uczniowie chętnie piszą nowe literki w zeszycie.',
        hint: 'Praca na lekcji',
      },
    ],
  },
];

export const INITIAL_CLASS_SUMMARIES: ClassSummary[] = [
  {
    id: 'sum-1',
    date: 'Sobota, 26 Września 2026',
    topic: 'Syrenka Warszawska, Legenda o Powstaniu Stolicy & Pisownia RZ i Ż',
    topicEn: 'Warsaw Mermaid Legend & Spelling RZ / Ż',
    description: 'Na dzisiejszej lekcji omówiliśmy legendę o Syrence Warszawskiej i Warsie i Sawie. Dzieci pracowały ze słownictwem ortograficznym.',
    skills: [
      'Czytanie ze zrozumieniem legend polskich',
      'Rozróżnianie dwuznaków RZ i litery Ż'
    ],
    activities: [
      'Głośne czytanie tekstu o Syrence Warszawskiej',
      'Wypisywanie do zeszytu słów z RZ i Ż',
      'Wycinanka i rysowanie godła Warszawy'
    ],
    vocabulary: [
      { pl: 'Syrenka', en: 'Mermaid' },
      { pl: 'Warszawa', en: 'Warsaw' },
      { pl: 'Tarcza', en: 'Shield' },
      { pl: 'Miecz', en: 'Sword' },
      { pl: 'Rzeka', en: 'River' },
      { pl: 'Orzeł', en: 'Eagle' }
    ],
    homework: [
      { id: 'hw-1', text: 'Nauczyć się pisowni 6 słówek z lekcji (Syrenka, Warszawa, Tarcza, Miecz, Rzeka, Orzeł)', completed: false },
      { id: 'hw-2', text: 'Zeszyt ćwiczeń str. 14 ćw. 1 i 2', completed: false }
    ]
  },
  {
    id: 'sum-2',
    date: 'Sobota, 19 Września 2026',
    topic: 'Symbole Narodowe Polski: Flaga, Godło i Hymn Państwowy',
    topicEn: 'Polish National Symbols',
    description: 'Uczyliśmy się o barwach państwowych Polski, orle białym w koronie oraz recytowaliśmy wiersz Bełzy.',
    skills: [
      'Znajomość symboli narodowych Polski',
      'Recytacja wiersza Bełzy'
    ],
    activities: [
      'Praca z podręcznikiem i ilustracjami flagi',
      'Recytacja wiersza "Kto ty jesteś? Polak mały"',
      'Ćwiczenia pisemne w zeszycie'
    ],
    vocabulary: [
      { pl: 'Flaga', en: 'Flag' },
      { pl: 'Godło', en: 'Emblem' },
      { pl: 'Orzeł', en: 'Eagle' },
      { pl: 'Hymn', en: 'Anthem' },
      { pl: 'Ojczyzna', en: 'Homeland' }
    ],
    homework: [
      { id: 'hw-3', text: 'Wyrecytuj wiersz "Kto ty jesteś?" wybranej osobie w domu', completed: true }
    ]
  }
];

export const INITIAL_WORKSHEETS: Worksheet[] = [
  {
    id: 'ws-1',
    category: 'polski',
    title: '✏️ Ortografia Klasy 2: Ż czy RZ, Ó czy U',
    description: 'Karta pracy z lukami do uzupełnienia. Zasady pisowni, rymowanki i wesołe rysunki do pokolorowania.',
    estimatedTime: '15 min',
    previewLines: [
      '1. M_j brat kupił r_żowe jabłko. (ó/u)',
      '2. Nad r_eką pływa mała kaczka. (rz/ż)',
      '3. K_ól krakowski nosi złotą koronę. (ó/u)'
    ],
    downloadName: 'Ortografia_Klasa2_ZABAWA.pdf',
    fileName: 'Ortografia_Klasa2_ZABAWA.pdf',
    fileSize: '450 KB'
  },
  {
    id: 'ws-2',
    category: 'lamiglowki',
    title: '📖 Czytanie ze Zrozumieniem: "Księżycowy Piesek"',
    description: 'Ciekawa historyjka z dużą czcionką ułatwiającą czytanie oraz 5 pytań z opcjami odpowiedzi.',
    estimatedTime: '20 min',
    previewLines: [
      'Tekst: Piesek Burek marzył o podróży na Księżyc...',
      'Pytanie 1: Jak miał na imię piesek?',
      'Pytanie 2: Czym Burek poleciał w kosmos?'
    ],
    downloadName: 'Ksiezycowy_Piesek_Czytanka.pdf',
    fileName: 'Ksiezycowy_Piesek_Czytanka.pdf',
    fileSize: '620 KB'
  }
];

export const INITIAL_CLASS_EVENTS: ClassEvent[] = [
  {
    id: 'ev-1',
    dateStr: 'Sobota, 22 Sierpnia 2026',
    dayOfWeek: 'Sobota',
    isoDate: '2026-08-22',
    time: '09:30 - 14:30',
    topic: 'Rozpoczęcie Roku Szkolnego: Powitanie i sprawy organizacyjne',
    room: 'Sala nr 14',
    notes: 'Prosimy o przyniesienie piórnika i zeszytu w linie.'
  },
  {
    id: 'ev-2',
    dateStr: 'Sobota, 29 Sierpnia 2026',
    dayOfWeek: 'Sobota',
    isoDate: '2026-08-29',
    time: '09:30 - 14:30',
    topic: 'Alfabet i Wspomnienia z Wakacji: Pisanie i wypowiedzi ustne',
    room: 'Sala nr 14'
  },
  {
    id: 'ev-3',
    dateStr: 'Sobota, 5 Września 2026',
    dayOfWeek: 'Sobota',
    isoDate: '2026-09-05',
    time: '09:30 - 14:30',
    topic: 'Jesień w Lesie: Poznawanie darów przyrody i ortografia (rz / ż)',
    room: 'Sala nr 14'
  },
  {
    id: 'ev-4',
    dateStr: 'Sobota, 12 Września 2026',
    dayOfWeek: 'Sobota',
    isoDate: '2026-09-12',
    time: '09:30 - 14:30',
    topic: 'Legenda o Smoku Wawelskim i Krakowie',
    room: 'Sala nr 14'
  },
  {
    id: 'ev-5',
    dateStr: 'Sobota, 19 Września 2026',
    dayOfWeek: 'Sobota',
    isoDate: '2026-09-19',
    time: '09:30 - 14:30',
    topic: 'Symbole Narodowe: Flaga, Godło i Hymn Polski',
    room: 'Sala nr 14'
  },
  {
    id: 'ev-6',
    dateStr: 'Sobota, 26 Września 2026',
    dayOfWeek: 'Sobota',
    isoDate: '2026-09-26',
    time: '09:30 - 14:30',
    topic: 'Syrenka Warszawska i Święto Warszawy',
    room: 'Sala nr 14'
  },
  {
    id: 'ev-7',
    dateStr: 'Sobota, 3 Października 2026',
    dayOfWeek: 'Sobota',
    isoDate: '2026-10-03',
    time: '09:30 - 14:30',
    topic: 'Czytanie ze Zrozumieniem: Lektury polskie dla dzieci',
    room: 'Sala nr 14'
  },
  {
    id: 'ev-8',
    dateStr: 'Sobota, 10 Października 2026',
    dayOfWeek: 'Sobota',
    isoDate: '2026-10-10',
    time: '09:30 - 14:30',
    topic: 'Dzień Edukacji Narodowej - Warsztaty Plastyczne',
    room: 'Sala nr 14'
  },
  {
    id: 'ev-9',
    dateStr: 'Sobota, 31 Października 2026',
    dayOfWeek: 'Sobota',
    isoDate: '2026-10-31',
    time: '—',
    topic: 'Święto Zmarłych / Halloween - Dzień wolny od zajęć',
    room: '—',
    isHoliday: true
  }
];

export const INITIAL_STUDENT_PROFILES: StudentProfile[] = [];
export const INITIAL_FEEDBACK_MESSAGES: FeedbackMessage[] = [];
export const MOCK_STUDENTS_LIST = INITIAL_STUDENT_PROFILES;
