// Declension helper for Polish noun cases: Mianownik, Dopełniacz, Biernik
// Specifically tailored for 2nd grade Polish school students (klasa 2)

import { cleanWord } from './wordHelpers';

export type PolishGrammarGender = 'fem' | 'masc_anim' | 'masc_inanim' | 'neut';

export type DeclensionCaseType = 'mianownik' | 'dopelniacz' | 'biernik';

export interface CaseSentenceData {
  caseType: DeclensionCaseType;
  caseName: string; // "Mianownik", "Dopełniacz", "Biernik"
  question: string; // "Kto? Co?", "Kogo? Czego nie ma?", "Kogo? Co widzę?"
  correctForm: string; // e.g. "pralka", "pralki", "pralkę"
  sentencePrefix: string; // e.g. "Tu jest moja", "Nie ma mojej", "Widzę moją"
  sentenceSuffix: string; // e.g. "."
  fullSentence: string; // e.g. "Tu jest moja pralka."
}

export interface WordDeclension {
  baseWord: string; // e.g. "PRALKA"
  displayWord: string; // e.g. "Pralka"
  gender: PolishGrammarGender;
  genderLabel: string; // "rodzaj żeński", "rodzaj męski", "rodzaj nijaki"
  mianownik: CaseSentenceData;
  dopelniacz: CaseSentenceData;
  biernik: CaseSentenceData;
  options: string[]; // Shuffled list of correct forms + 1-2 plausible distractors
}

interface RawDeclensionEntry {
  gender: PolishGrammarGender;
  m: string; // Mianownik (form)
  d: string; // Dopełniacz (form)
  b: string; // Biernik (form)
  distractors: string[]; // Additional forms (e.g. Narzędnik, Miejscownik)
}

// Curated dictionary for elementary Polish vocabulary with verified grammatical forms
const KNOWN_DECLENSIONS: Record<string, RawDeclensionEntry> = {
  // Zawody i osoby (ludzie - męskoosobowy / żywotny)
  'NAUKOWIEC': {
    gender: 'masc_anim',
    m: 'naukowiec',
    d: 'naukowca',
    b: 'naukowca',
    distractors: ['naukowcem', 'naukowcowi'],
  },
  'PIŁKARZ': {
    gender: 'masc_anim',
    m: 'piłkarz',
    d: 'piłkarza',
    b: 'piłkarza',
    distractors: ['piłkarzem', 'piłkarzowi'],
  },
  'PILKARZ': {
    gender: 'masc_anim',
    m: 'piłkarz',
    d: 'piłkarza',
    b: 'piłkarza',
    distractors: ['piłkarzem', 'piłkarzowi'],
  },
  'ASTRONOM': {
    gender: 'masc_anim',
    m: 'astronom',
    d: 'astronoma',
    b: 'astronoma',
    distractors: ['astronomem', 'astronomowi'],
  },
  'LEKARZ': {
    gender: 'masc_anim',
    m: 'lekarz',
    d: 'lekarza',
    b: 'lekarza',
    distractors: ['lekarzem', 'lekarzowi'],
  },
  'NAUCZYCIEL': {
    gender: 'masc_anim',
    m: 'nauczyciel',
    d: 'nauczyciela',
    b: 'nauczyciela',
    distractors: ['nauczycielem', 'nauczycielowi'],
  },
  'STRAŻAK': {
    gender: 'masc_anim',
    m: 'strażak',
    d: 'strażaka',
    b: 'strażaka',
    distractors: ['strażakiem', 'strażakowi'],
  },
  'STRAZAK': {
    gender: 'masc_anim',
    m: 'strażak',
    d: 'strażaka',
    b: 'strażaka',
    distractors: ['strażakiem', 'strażakowi'],
  },
  'POLICJANT': {
    gender: 'masc_anim',
    m: 'policjant',
    d: 'policjanta',
    b: 'policjanta',
    distractors: ['policjantem', 'policjantowi'],
  },
  'KIEROWCA': {
    gender: 'masc_anim',
    m: 'kierowca',
    d: 'kierowcy',
    b: 'kierowcę',
    distractors: ['kierowcą', 'kierowcy'],
  },
  'ARTYSTA': {
    gender: 'masc_anim',
    m: 'artysta',
    d: 'artysty',
    b: 'artystę',
    distractors: ['artystą', 'artyście'],
  },
  'MALARZ': {
    gender: 'masc_anim',
    m: 'malarz',
    d: 'malarza',
    b: 'malarza',
    distractors: ['malarzem', 'malarzowi'],
  },
  'PISARZ': {
    gender: 'masc_anim',
    m: 'pisarz',
    d: 'pisarza',
    b: 'pisarza',
    distractors: ['pisarzem', 'pisarzowi'],
  },
  'MUZYK': {
    gender: 'masc_anim',
    m: 'muzyk',
    d: 'muzyka',
    b: 'muzyka',
    distractors: ['muzykiem', 'muzykowi'],
  },
  'AKTOR': {
    gender: 'masc_anim',
    m: 'aktor',
    d: 'aktora',
    b: 'aktora',
    distractors: ['aktorem', 'aktorowi'],
  },
  'KUCHARZ': {
    gender: 'masc_anim',
    m: 'kucharz',
    d: 'kucharza',
    b: 'kucharza',
    distractors: ['kucharzem', 'kucharzowi'],
  },
  'SPORTOWIEC': {
    gender: 'masc_anim',
    m: 'sportowiec',
    d: 'sportowca',
    b: 'sportowca',
    distractors: ['sportowcem', 'sportowcowi'],
  },
  'BRAMKARZ': {
    gender: 'masc_anim',
    m: 'bramkarz',
    d: 'bramkarza',
    b: 'bramkarza',
    distractors: ['bramkarzem', 'bramkarzowi'],
  },
  'CHŁOPIEC': {
    gender: 'masc_anim',
    m: 'chłopiec',
    d: 'chłopca',
    b: 'chłopca',
    distractors: ['chłopcem', 'chłopcu'],
  },
  'CHLOPIEC': {
    gender: 'masc_anim',
    m: 'chłopiec',
    d: 'chłopca',
    b: 'chłopca',
    distractors: ['chłopcem', 'chłopcu'],
  },
  // Słowo podane w poleceniu użytkownika
  'TELEFON': {
    gender: 'masc_inanim',
    m: 'telefon',
    d: 'telefonu',
    b: 'telefon',
    distractors: ['telefonem', 'telefonie'],
  },
  'PRALKA': {
    gender: 'fem',
    m: 'pralka',
    d: 'pralki',
    b: 'pralkę',
    distractors: ['pralką', 'pralce'],
  },
  'KUCHNIA': {
    gender: 'fem',
    m: 'kuchnia',
    d: 'kuchni',
    b: 'kuchnię',
    distractors: ['kuchnią', 'kuchnie', 'kuchce'],
  },
  'ŁAZIENKA': {
    gender: 'fem',
    m: 'łazienka',
    d: 'łazienki',
    b: 'łazienkę',
    distractors: ['łazienką', 'łazience'],
  },
  'LAZIENKA': {
    gender: 'fem',
    m: 'łazienka',
    d: 'łazienki',
    b: 'łazienkę',
    distractors: ['łazienką', 'łazience'],
  },
  'SYPIALNIA': {
    gender: 'fem',
    m: 'sypialnia',
    d: 'sypialni',
    b: 'sypialnię',
    distractors: ['sypialnią', 'sypialnie'],
  },
  'JADALNIA': {
    gender: 'fem',
    m: 'jadalnia',
    d: 'jadalni',
    b: 'jadalnię',
    distractors: ['jadalnią', 'jadalnie'],
  },
  'BABCIA': {
    gender: 'fem',
    m: 'babcia',
    d: 'babci',
    b: 'babcię',
    distractors: ['babcią', 'babcie'],
  },
  'CIOCIA': {
    gender: 'fem',
    m: 'ciocia',
    d: 'cioci',
    b: 'ciocię',
    distractors: ['ciocią', 'ciocie'],
  },
  'ZIEMIA': {
    gender: 'fem',
    m: 'ziemia',
    d: 'ziemi',
    b: 'ziemię',
    distractors: ['ziemią', 'ziemie'],
  },
  'DYNIA': {
    gender: 'fem',
    m: 'dynia',
    d: 'dyni',
    b: 'dynię',
    distractors: ['dynią', 'dynie'],
  },

  // Sprzęty AGD i elektronika (Dopełniacz na -a: telewizora, komputera, czajnika itp.)
  'TELEWIZOR': {
    gender: 'masc_inanim',
    m: 'telewizor',
    d: 'telewizora',
    b: 'telewizor',
    distractors: ['telewizorem', 'telewizorze'],
  },
  'KOMPUTER': {
    gender: 'masc_inanim',
    m: 'komputer',
    d: 'komputera',
    b: 'komputer',
    distractors: ['komputerem', 'komputerze'],
  },
  'CZAJNIK': {
    gender: 'masc_inanim',
    m: 'czajnik',
    d: 'czajnika',
    b: 'czajnik',
    distractors: ['czajnikiem', 'czajniku'],
  },
  'LAPTOP': {
    gender: 'masc_inanim',
    m: 'laptop',
    d: 'laptopa',
    b: 'laptop',
    distractors: ['laptopem', 'laptopie'],
  },
  'SMARTFON': {
    gender: 'masc_inanim',
    m: 'smartfon',
    d: 'smartfona',
    b: 'smartfon',
    distractors: ['smartfonem', 'smartfonie'],
  },
  'TABLET': {
    gender: 'masc_inanim',
    m: 'tablet',
    d: 'tableta',
    b: 'tablet',
    distractors: ['tabletem', 'tablecie'],
  },
  'TOSTER': {
    gender: 'masc_inanim',
    m: 'toster',
    d: 'tostera',
    b: 'toster',
    distractors: ['tosterem', 'tosterze'],
  },
  'MIKSER': {
    gender: 'masc_inanim',
    m: 'mikser',
    d: 'miksera',
    b: 'mikser',
    distractors: ['mikserem', 'mikserze'],
  },
  'ODKURZACZ': {
    gender: 'masc_inanim',
    m: 'odkurzacz',
    d: 'odkurzacza',
    b: 'odkurzacz',
    distractors: ['odkurzaczem', 'odkurzaczu'],
  },

  // Słówka z 22 sierpnia (rozpoczęcie roku)
  'PARASOL': {
    gender: 'masc_inanim',
    m: 'parasol',
    d: 'parasola',
    b: 'parasol',
    distractors: ['parasolu', 'parasolem'],
  },
  'KURTKA': {
    gender: 'fem',
    m: 'kurtka',
    d: 'kurtki',
    b: 'kurtkę',
    distractors: ['kurtką', 'kurtce'],
  },
  'OKNO': {
    gender: 'neut',
    m: 'okno',
    d: 'okna',
    b: 'okno',
    distractors: ['oknem', 'oknie'],
  },
  'ORZEŁ': {
    gender: 'masc_anim',
    m: 'orzeł',
    d: 'orła',
    b: 'orła',
    distractors: ['orłem', 'orłowi'],
  },
  'ORZEL': {
    gender: 'masc_anim',
    m: 'orzeł',
    d: 'orła',
    b: 'orła',
    distractors: ['orłem', 'orłowi'],
  },
  'FLAGA': {
    gender: 'fem',
    m: 'flaga',
    d: 'flagi',
    b: 'flagę',
    distractors: ['flagą', 'fladze'],
  },
  'GODŁO': {
    gender: 'neut',
    m: 'godło',
    d: 'godła',
    b: 'godło',
    distractors: ['godłem', 'godle'],
  },
  'GODLO': {
    gender: 'neut',
    m: 'godło',
    d: 'godła',
    b: 'godło',
    distractors: ['godłem', 'godle'],
  },
  'SYRENKA': {
    gender: 'fem',
    m: 'syrenka',
    d: 'syrenki',
    b: 'syrenkę',
    distractors: ['syrenką', 'syrence'],
  },
  'ZAMEK': {
    gender: 'masc_inanim',
    m: 'zamek',
    d: 'zamku',
    b: 'zamek',
    distractors: ['zamkiem', 'zamkowi'],
  },
  'WISŁA': {
    gender: 'fem',
    m: 'Wisła',
    d: 'Wisły',
    b: 'Wisłę',
    distractors: ['Wisłą', 'Wiśle'],
  },
  'WISLA': {
    gender: 'fem',
    m: 'Wisła',
    d: 'Wisły',
    b: 'Wisłę',
    distractors: ['Wisłą', 'Wiśle'],
  },
  'WARSZAWA': {
    gender: 'fem',
    m: 'Warszawa',
    d: 'Warszawy',
    b: 'Warszawę',
    distractors: ['Warszawą', 'Warszawie'],
  },
  'KRAKÓW': {
    gender: 'masc_inanim',
    m: 'Kraków',
    d: 'Krakowa',
    b: 'Kraków',
    distractors: ['Krakowem', 'Krakowie'],
  },
  'KRAKOW': {
    gender: 'masc_inanim',
    m: 'Kraków',
    d: 'Krakowa',
    b: 'Kraków',
    distractors: ['Krakowem', 'Krakowie'],
  },
  'GDAŃSK': {
    gender: 'masc_inanim',
    m: 'Gdańsk',
    d: 'Gdańska',
    b: 'Gdańsk',
    distractors: ['Gdańskiem', 'Gdańsku'],
  },
  'GDANSK': {
    gender: 'masc_inanim',
    m: 'Gdańsk',
    d: 'Gdańska',
    b: 'Gdańsk',
    distractors: ['Gdańskiem', 'Gdańsku'],
  },

  // Słówka z 29 sierpnia i szkolne
  'SZKOŁA': {
    gender: 'fem',
    m: 'szkoła',
    d: 'szkoły',
    b: 'szkołę',
    distractors: ['szkołą', 'szkole'],
  },
  'SZKOLA': {
    gender: 'fem',
    m: 'szkoła',
    d: 'szkoły',
    b: 'szkołę',
    distractors: ['szkołą', 'szkole'],
  },
  'KSIĄŻKA': {
    gender: 'fem',
    m: 'książka',
    d: 'książki',
    b: 'książkę',
    distractors: ['książką', 'książce'],
  },
  'KSIAZKA': {
    gender: 'fem',
    m: 'książka',
    d: 'książki',
    b: 'książkę',
    distractors: ['książką', 'książce'],
  },
  'SŁOŃCE': {
    gender: 'neut',
    m: 'słońce',
    d: 'słońca',
    b: 'słońce',
    distractors: ['słońcem', 'słońcu'],
  },
  'SLONCE': {
    gender: 'neut',
    m: 'słońce',
    d: 'słońca',
    b: 'słońce',
    distractors: ['słońcem', 'słońcu'],
  },
  'MORZE': {
    gender: 'neut',
    m: 'morze',
    d: 'morza',
    b: 'morze',
    distractors: ['morzem', 'morzu'],
  },
  'PIES': {
    gender: 'masc_anim',
    m: 'pies',
    d: 'psa',
    b: 'psa',
    distractors: ['psem', 'psu'],
  },
  'KOT': {
    gender: 'masc_anim',
    m: 'kot',
    d: 'kota',
    b: 'kota',
    distractors: ['kotem', 'kotu'],
  },
  'ZESZYT': {
    gender: 'masc_inanim',
    m: 'zeszyt',
    d: 'zeszytu',
    b: 'zeszyt',
    distractors: ['zeszytem', 'zeszycie'],
  },
  'PIÓRNIK': {
    gender: 'masc_inanim',
    m: 'piórnik',
    d: 'piórnika',
    b: 'piórnik',
    distractors: ['piórnikiem', 'piórniku'],
  },
  'PIORNIK': {
    gender: 'masc_inanim',
    m: 'piórnik',
    d: 'piórnika',
    b: 'piórnik',
    distractors: ['piórnikiem', 'piórniku'],
  },
  'PLECAK': {
    gender: 'masc_inanim',
    m: 'plecak',
    d: 'plecaka',
    b: 'plecak',
    distractors: ['plecakiem', 'plecaku'],
  },
  'JABŁKO': {
    gender: 'neut',
    m: 'jabłko',
    d: 'jabłka',
    b: 'jabłko',
    distractors: ['jabłkiem', 'jabłku'],
  },
  'JABLKO': {
    gender: 'neut',
    m: 'jabłko',
    d: 'jabłka',
    b: 'jabłko',
    distractors: ['jabłkiem', 'jabłku'],
  },
  'DOM': {
    gender: 'masc_inanim',
    m: 'dom',
    d: 'domu',
    b: 'dom',
    distractors: ['domem', 'domowi'],
  },
  'SAMOCHÓD': {
    gender: 'masc_inanim',
    m: 'samochód',
    d: 'samochodu',
    b: 'samochód',
    distractors: ['samochodem', 'samochodzie'],
  },
  'SAMOCHOD': {
    gender: 'masc_inanim',
    m: 'samochód',
    d: 'samochodu',
    b: 'samochód',
    distractors: ['samochodem', 'samochodzie'],
  },
  'ROWER': {
    gender: 'masc_inanim',
    m: 'rower',
    d: 'roweru',
    b: 'rower',
    distractors: ['rowerem', 'rowerze'],
  },
  'DRZEWO': {
    gender: 'neut',
    m: 'drzewo',
    d: 'drzewa',
    b: 'drzewo',
    distractors: ['drzewem', 'drzewie'],
  },
  'KWIAT': {
    gender: 'masc_inanim',
    m: 'kwiat',
    d: 'kwiatu',
    b: 'kwiat',
    distractors: ['kwiatem', 'kwiecie'],
  },
  'CZAPKA': {
    gender: 'fem',
    m: 'czapka',
    d: 'czapki',
    b: 'czapkę',
    distractors: ['czapką', 'czapce'],
  },
  'SZALIK': {
    gender: 'masc_inanim',
    m: 'szalik',
    d: 'szalika',
    b: 'szalik',
    distractors: ['szalikiem', 'szaliku'],
  },
  'BLUZA': {
    gender: 'fem',
    m: 'bluza',
    d: 'bluzy',
    b: 'bluzę',
    distractors: ['bluzą', 'bluzie'],
  },
  'OŁÓWEK': {
    gender: 'masc_inanim',
    m: 'ołówek',
    d: 'ołówka',
    b: 'ołówek',
    distractors: ['ołówkiem', 'ołówku'],
  },
  'OLOWEK': {
    gender: 'masc_inanim',
    m: 'ołówek',
    d: 'ołówka',
    b: 'ołówek',
    distractors: ['ołówkiem', 'ołówku'],
  },
  'DŁUGOPIS': {
    gender: 'masc_inanim',
    m: 'długopis',
    d: 'długopisu',
    b: 'długopis',
    distractors: ['długopisem', 'długopisie'],
  },
  'DLUGOPIS': {
    gender: 'masc_inanim',
    m: 'długopis',
    d: 'długopisu',
    b: 'długopis',
    distractors: ['długopisem', 'długopisie'],
  },
  'GUMKA': {
    gender: 'fem',
    m: 'gumka',
    d: 'gumki',
    b: 'gumkę',
    distractors: ['gumką', 'gumce'],
  },
  'LINIJKA': {
    gender: 'fem',
    m: 'linijka',
    d: 'linijki',
    b: 'linijkę',
    distractors: ['linijką', 'linijce'],
  },
  'SMOK': {
    gender: 'masc_anim',
    m: 'smok',
    d: 'smoka',
    b: 'smoka',
    distractors: ['smokiem', 'smoku'],
  },
  'PTAK': {
    gender: 'masc_anim',
    m: 'ptak',
    d: 'ptaka',
    b: 'ptaka',
    distractors: ['ptakiem', 'ptaku'],
  },
  'KRZESŁO': {
    gender: 'neut',
    m: 'krzesło',
    d: 'krzesła',
    b: 'krzesło',
    distractors: ['krzesłem', 'krześle'],
  },
  'KRZESLO': {
    gender: 'neut',
    m: 'krzesło',
    d: 'krzesła',
    b: 'krzesło',
    distractors: ['krzesłem', 'krześle'],
  },
  'BIURKO': {
    gender: 'neut',
    m: 'biurko',
    d: 'biurka',
    b: 'biurko',
    distractors: ['biurkiem', 'biurku'],
  },
  'PODRĘCZNIK': {
    gender: 'masc_inanim',
    m: 'podręcznik',
    d: 'podręcznika',
    b: 'podręcznik',
    distractors: ['podręcznikiem', 'podręczniku'],
  },
  'PODRECZNIK': {
    gender: 'masc_inanim',
    m: 'podręcznik',
    d: 'podręcznika',
    b: 'podręcznik',
    distractors: ['podręcznikiem', 'podręczniku'],
  },
  'ALFABET': {
    gender: 'masc_inanim',
    m: 'alfabet',
    d: 'alfabetu',
    b: 'alfabet',
    distractors: ['alfabetem', 'alfabecie'],
  },
  'SOBOTA': {
    gender: 'fem',
    m: 'sobota',
    d: 'soboty',
    b: 'sobotę',
    distractors: ['sobotą', 'sobocie'],
  },

  // Zima, Boże Narodzenie, Mikołajki i słówka domowe
  'KOMIN': {
    gender: 'masc_inanim',
    m: 'komin',
    d: 'komina',
    b: 'komin',
    distractors: ['kominem', 'kominie'],
  },
  'KOMINEK': {
    gender: 'masc_inanim',
    m: 'kominek',
    d: 'kominka',
    b: 'kominek',
    distractors: ['kominkiem', 'kominku'],
  },
  'KOMINIARZ': {
    gender: 'masc_anim',
    m: 'kominiarz',
    d: 'kominiarza',
    b: 'kominiarza',
    distractors: ['kominiarzem', 'kominiarzowi'],
  },
  'MIKOŁAJ': {
    gender: 'masc_anim',
    m: 'Mikołaj',
    d: 'Mikołaja',
    b: 'Mikołaja',
    distractors: ['Mikołajem', 'Mikołajowi'],
  },
  'MIKOLAJ': {
    gender: 'masc_anim',
    m: 'Mikołaj',
    d: 'Mikołaja',
    b: 'Mikołaja',
    distractors: ['Mikołajem', 'Mikołajowi'],
  },
  'ŚWIĘTYMIKOŁAJ': {
    gender: 'masc_anim',
    m: 'Święty Mikołaj',
    d: 'Świętego Mikołaja',
    b: 'Świętego Mikołaja',
    distractors: ['Świętym Mikołajem', 'Świętemu Mikołajowi'],
  },
  'SWIETYMIKOLAJ': {
    gender: 'masc_anim',
    m: 'Święty Mikołaj',
    d: 'Świętego Mikołaja',
    b: 'Świętego Mikołaja',
    distractors: ['Świętym Mikołajem', 'Świętemu Mikołajowi'],
  },
  'PREZENT': {
    gender: 'masc_inanim',
    m: 'prezent',
    d: 'prezentu',
    b: 'prezent',
    distractors: ['prezentem', 'prezencie'],
  },
  'CHOINKA': {
    gender: 'fem',
    m: 'choinka',
    d: 'choinki',
    b: 'choinkę',
    distractors: ['choinką', 'choince'],
  },
  'RENIFER': {
    gender: 'masc_anim',
    m: 'renifer',
    d: 'renifera',
    b: 'renifera',
    distractors: ['reniferem', 'reniferowi'],
  },
  'ELF': {
    gender: 'masc_anim',
    m: 'elf',
    d: 'elfa',
    b: 'elfa',
    distractors: ['elfem', 'elfowi'],
  },
  'BAŁWAN': {
    gender: 'masc_anim',
    m: 'bałwan',
    d: 'bałwana',
    b: 'bałwana',
    distractors: ['bałwanem', 'bałwanku'],
  },
  'BALWAN': {
    gender: 'masc_anim',
    m: 'bałwan',
    d: 'bałwana',
    b: 'bałwana',
    distractors: ['bałwanem', 'bałwanku'],
  },
  'BAŁWANEK': {
    gender: 'masc_anim',
    m: 'bałwanek',
    d: 'bałwanka',
    b: 'bałwanka',
    distractors: ['bałwankiem', 'bałwankowi'],
  },
  'BALWANEK': {
    gender: 'masc_anim',
    m: 'bałwanek',
    d: 'bałwanka',
    b: 'bałwanka',
    distractors: ['bałwankiem', 'bałwankowi'],
  },
  'ANIOŁ': {
    gender: 'masc_anim',
    m: 'anioł',
    d: 'anioła',
    b: 'anioła',
    distractors: ['aniołem', 'aniołowi'],
  },
  'ANIOL': {
    gender: 'masc_anim',
    m: 'anioł',
    d: 'anioła',
    b: 'anioła',
    distractors: ['aniołem', 'aniołowi'],
  },
  'ANIOŁEK': {
    gender: 'masc_anim',
    m: 'aniołek',
    d: 'aniołka',
    b: 'aniołka',
    distractors: ['aniołkiem', 'aniołkowi'],
  },
  'ANIOLEK': {
    gender: 'masc_anim',
    m: 'aniołek',
    d: 'aniołka',
    b: 'aniołka',
    distractors: ['aniołkiem', 'aniołkowi'],
  },
  'KRASNAL': {
    gender: 'masc_anim',
    m: 'krasnal',
    d: 'krasnala',
    b: 'krasnala',
    distractors: ['krasnalem', 'krasnalowi'],
  },
  'SKRZAT': {
    gender: 'masc_anim',
    m: 'skrzat',
    d: 'skrzata',
    b: 'skrzata',
    distractors: ['skrzatem', 'skrzatowi'],
  },
  'ŚNIEG': {
    gender: 'masc_inanim',
    m: 'śnieg',
    d: 'śniegu',
    b: 'śnieg',
    distractors: ['śniegiem', 'śniegowi'],
  },
  'SNIEG': {
    gender: 'masc_inanim',
    m: 'śnieg',
    d: 'śniegu',
    b: 'śnieg',
    distractors: ['śniegiem', 'śniegowi'],
  },
  'ŚNIEŻKA': {
    gender: 'fem',
    m: 'śnieżka',
    d: 'śnieżki',
    b: 'śnieżkę',
    distractors: ['śnieżką', 'śnieżce'],
  },
  'SNIEZKA': {
    gender: 'fem',
    m: 'śnieżka',
    d: 'śnieżki',
    b: 'śnieżkę',
    distractors: ['śnieżką', 'śnieżce'],
  },
  'ZIMA': {
    gender: 'fem',
    m: 'zima',
    d: 'zimy',
    b: 'zimę',
    distractors: ['zimą', 'zimie'],
  },
  'MRÓZ': {
    gender: 'masc_inanim',
    m: 'mróz',
    d: 'mrozu',
    b: 'mróz',
    distractors: ['mrozem', 'mrozie'],
  },
  'MROZ': {
    gender: 'masc_inanim',
    m: 'mróz',
    d: 'mrozu',
    b: 'mróz',
    distractors: ['mrozem', 'mrozie'],
  },
  'LÓD': {
    gender: 'masc_inanim',
    m: 'lód',
    d: 'lodu',
    b: 'lód',
    distractors: ['lodem', 'lodzie'],
  },
  'LOD': {
    gender: 'masc_inanim',
    m: 'lód',
    d: 'lodu',
    b: 'lód',
    distractors: ['lodem', 'lodzie'],
  },
  'SOPEL': {
    gender: 'masc_inanim',
    m: 'sopel',
    d: 'sopla',
    b: 'sopel',
    distractors: ['soplem', 'soplu'],
  },
  'DZWONEK': {
    gender: 'masc_inanim',
    m: 'dzwonek',
    d: 'dzwonka',
    b: 'dzwonek',
    distractors: ['dzwonkiem', 'dzwonku'],
  },
  'PIERNIK': {
    gender: 'masc_inanim',
    m: 'piernik',
    d: 'piernika',
    b: 'piernik',
    distractors: ['piernikiem', 'pierniku'],
  },
  'PIERNICZEK': {
    gender: 'masc_inanim',
    m: 'pierniczek',
    d: 'pierniczka',
    b: 'pierniczek',
    distractors: ['pierniczkiem', 'pierniczku'],
  },
  'GWIAZDA': {
    gender: 'fem',
    m: 'gwiazda',
    d: 'gwiazdy',
    b: 'gwiazdę',
    distractors: ['gwiazdą', 'gwieździe'],
  },
  'GWIAZDKA': {
    gender: 'fem',
    m: 'gwiazdka',
    d: 'gwiazdki',
    b: 'gwiazdkę',
    distractors: ['gwiazdką', 'gwiazdce'],
  },
  'SKARPETA': {
    gender: 'fem',
    m: 'skarpeta',
    d: 'skarpety',
    b: 'skarpetę',
    distractors: ['skarpetą', 'skarpiecie'],
  },
  'WOREK': {
    gender: 'masc_inanim',
    m: 'worek',
    d: 'worka',
    b: 'worek',
    distractors: ['workiem', 'worku'],
  },
  'LIST': {
    gender: 'masc_inanim',
    m: 'list',
    d: 'listu',
    b: 'list',
    distractors: ['listem', 'liście'],
  },
  'KOLĘDA': {
    gender: 'fem',
    m: 'kolęda',
    d: 'kolędy',
    b: 'kolędę',
    distractors: ['kolędą', 'kolędzie'],
  },
  'KOLEDA': {
    gender: 'fem',
    m: 'kolęda',
    d: 'kolędy',
    b: 'kolędę',
    distractors: ['kolędą', 'kolędzie'],
  },
  'WIGILIA': {
    gender: 'fem',
    m: 'Wigilia',
    d: 'Wigilii',
    b: 'Wigilię',
    distractors: ['Wigilią', 'Wigilie'],
  },
  'OPŁATEK': {
    gender: 'masc_inanim',
    m: 'opłatek',
    d: 'opłatka',
    b: 'opłatek',
    distractors: ['opłatkiem', 'opłatku'],
  },
  'OPLATEK': {
    gender: 'masc_inanim',
    m: 'opłatek',
    d: 'opłatka',
    b: 'opłatek',
    distractors: ['opłatkiem', 'opłatku'],
  },
  'BARSZCZ': {
    gender: 'masc_inanim',
    m: 'barszcz',
    d: 'barszczu',
    b: 'barszcz',
    distractors: ['barszczem', 'barszczowi'],
  },
  'KARP': {
    gender: 'masc_anim',
    m: 'karp',
    d: 'karpia',
    b: 'karpia',
    distractors: ['karpiem', 'karpiowi'],
  },
  'STÓŁ': {
    gender: 'masc_inanim',
    m: 'stół',
    d: 'stołu',
    b: 'stół',
    distractors: ['stołem', 'stole'],
  },
  'STOL': {
    gender: 'masc_inanim',
    m: 'stół',
    d: 'stołu',
    b: 'stół',
    distractors: ['stołem', 'stole'],
  },
  'ŚWIECZKA': {
    gender: 'fem',
    m: 'świeczka',
    d: 'świeczki',
    b: 'świeczkę',
    distractors: ['świeczką', 'świeczce'],
  },
  'SWIECZKA': {
    gender: 'fem',
    m: 'świeczka',
    d: 'świeczki',
    b: 'świeczkę',
    distractors: ['świeczką', 'świeczce'],
  },
  'BOMBKA': {
    gender: 'fem',
    m: 'bombka',
    d: 'bombki',
    b: 'bombkę',
    distractors: ['bombką', 'bombce'],
  },
  'ŁAŃCUCH': {
    gender: 'masc_inanim',
    m: 'łańcuch',
    d: 'łańcucha',
    b: 'łańcuch',
    distractors: ['łańcuchem', 'łańcuchu'],
  },
  'LANCUCH': {
    gender: 'masc_inanim',
    m: 'łańcuch',
    d: 'łańcucha',
    b: 'łańcuch',
    distractors: ['łańcuchem', 'łańcuchu'],
  },
  'RĘKAWICZKA': {
    gender: 'fem',
    m: 'rękawiczka',
    d: 'rękawiczki',
    b: 'rękawiczkę',
    distractors: ['rękawiczką', 'rękawiczce'],
  },
  'REKAWICZKA': {
    gender: 'fem',
    m: 'rękawiczka',
    d: 'rękawiczki',
    b: 'rękawiczkę',
    distractors: ['rękawiczką', 'rękawiczce'],
  },
  'SWETER': {
    gender: 'masc_inanim',
    m: 'sweter',
    d: 'swetra',
    b: 'sweter',
    distractors: ['swetrem', 'swetrze'],
  },
  'SANKI': {
    gender: 'neut',
    m: 'sanki',
    d: 'sanek',
    b: 'sanki',
    distractors: ['sankami', 'sankach'],
  },
  'SANIE': {
    gender: 'neut',
    m: 'sanie',
    d: 'sań',
    b: 'sanie',
    distractors: ['saniami', 'saniach'],
  },
  'DACH': {
    gender: 'masc_inanim',
    m: 'dach',
    d: 'dachu',
    b: 'dach',
    distractors: ['dachem', 'dachu'],
  },
  'LAS': {
    gender: 'masc_inanim',
    m: 'las',
    d: 'lasu',
    b: 'las',
    distractors: ['lasem', 'lesie'],
  },
  'ŚWIERK': {
    gender: 'masc_inanim',
    m: 'świerk',
    d: 'świerka',
    b: 'świerk',
    distractors: ['świerkiem', 'świerku'],
  },
  'SWIERK': {
    gender: 'masc_inanim',
    m: 'świerk',
    d: 'świerka',
    b: 'świerk',
    distractors: ['świerkiem', 'świerku'],
  },
  'LIŚĆ': {
    gender: 'masc_inanim',
    m: 'liść',
    d: 'liścia',
    b: 'liść',
    distractors: ['liściem', 'liściu'],
  },
  'LISC': {
    gender: 'masc_inanim',
    m: 'liść',
    d: 'liścia',
    b: 'liść',
    distractors: ['liściem', 'liściu'],
  },
  'SŁOŃ': {
    gender: 'masc_anim',
    m: 'słoń',
    d: 'słonia',
    b: 'słonia',
    distractors: ['słoniem', 'słoniowi'],
  },
  'SLON': {
    gender: 'masc_anim',
    m: 'słoń',
    d: 'słonia',
    b: 'słonia',
    distractors: ['słoniem', 'słoniowi'],
  },
  'KOŃ': {
    gender: 'masc_anim',
    m: 'koń',
    d: 'konia',
    b: 'konia',
    distractors: ['koniem', 'koniowi'],
  },
  'KON': {
    gender: 'masc_anim',
    m: 'koń',
    d: 'konia',
    b: 'konia',
    distractors: ['koniem', 'koniowi'],
  },
  'JEŻ': {
    gender: 'masc_anim',
    m: 'jeż',
    d: 'jeża',
    b: 'jeża',
    distractors: ['jeżem', 'jeżowi'],
  },
  'JEZ': {
    gender: 'masc_anim',
    m: 'jeż',
    d: 'jeża',
    b: 'jeża',
    distractors: ['jeżem', 'jeżowi'],
  },
  'NIEDŹWIEDŹ': {
    gender: 'masc_anim',
    m: 'niedźwiedź',
    d: 'niedźwiedzia',
    b: 'niedźwiedzia',
    distractors: ['niedźwiedziem', 'niedźwiedziowi'],
  },
  'NIEDZWIEDZ': {
    gender: 'masc_anim',
    m: 'niedźwiedź',
    d: 'niedźwiedzia',
    b: 'niedźwiedzia',
    distractors: ['niedźwiedziem', 'niedźwiedziowi'],
  },
  'PINGWIN': {
    gender: 'masc_anim',
    m: 'pingwin',
    d: 'pingwina',
    b: 'pingwina',
    distractors: ['pingwinem', 'pingwinowi'],
  },
  'DZIADEK': {
    gender: 'masc_anim',
    m: 'dziadek',
    d: 'dziadka',
    b: 'dziadka',
    distractors: ['dziadkiem', 'dziadkowi'],
  },
  'PRZYJACIEL': {
    gender: 'masc_anim',
    m: 'przyjaciel',
    d: 'przyjaciela',
    b: 'przyjaciela',
    distractors: ['przyjacielem', 'przyjacielowi'],
  },
  'KOLEGA': {
    gender: 'masc_anim',
    m: 'kolega',
    d: 'kolegi',
    b: 'kolegę',
    distractors: ['kolegą', 'koledze'],
  },
  'TATA': {
    gender: 'masc_anim',
    m: 'tata',
    d: 'taty',
    b: 'tatę',
    distractors: ['tatą', 'tacie'],
  },
  'MAMA': {
    gender: 'fem',
    m: 'mama',
    d: 'mamy',
    b: 'mamę',
    distractors: ['mamą', 'mamie'],
  },
  'UCZEŃ': {
    gender: 'masc_anim',
    m: 'uczeń',
    d: 'ucznia',
    b: 'ucznia',
    distractors: ['uczniem', 'uczniowi'],
  },
  'UCZEN': {
    gender: 'masc_anim',
    m: 'uczeń',
    d: 'ucznia',
    b: 'ucznia',
    distractors: ['uczniem', 'uczniowi'],
  },
  'MŁYN': {
    gender: 'masc_inanim',
    m: 'młyn',
    d: 'młyna',
    b: 'młyn',
    distractors: ['młynem', 'młynie'],
  },
  'MLYN': {
    gender: 'masc_inanim',
    m: 'młyn',
    d: 'młyna',
    b: 'młyn',
    distractors: ['młynem', 'młynie'],
  },
};

const MASCULINE_A_PERSON_SET = new Set([
  'tata', 'kolega', 'mężczyzna', 'mezczyzna', 'kierowca', 'artysta', 'poeta', 'turysta',
  'dentysta', 'programista', 'kosmonauta', 'astronauta', 'sprzedawca', 'sędzia', 'sedzia',
  'doradca', 'wykonawca', 'dowódca', 'dowodca', 'obrońca', 'obronca', 'zwycięzca', 'zwyciezca',
]);

const MASCULINE_ANIMAL_REGEX =
  /^(pies|piesek|kot|kotek|orzel|orzeł|ptak|ptaszek|smok|wilk|wilczek|kon|koń|konik|kucyk|lew|tygrys|slon|słoń|niedzwiedz|niedźwiedź|niedzwiedziątko|zubr|żubr|bocian|bociek|jez|jeż|lis|zajac|zając|waz|wąż|delfin|rekin|wieloryb|zuraw|żuraw|wrobel|wróbel|wrobelek|wróbelek|golab|gołąb|kogut|kogucik|kaczor|indyk|chomik|chomiczek|krolik|królik|kroliczek|króliczek|zolw|żółw|zolwik|żółwik|bobr|bóbr|kret|dzik|borsuk|hipopotam|nosorozec|nosorożec|strus|struś|renifer|pingwin|labedz|łabędź|karp|sledz|śledź|losos|łosoś|szczupak|motyl|zuk|żuk|pajak|pająk|slimak|ślimak|zrebak|źrebak|baran|koziol|kozioł|byk|osiol|osioł|wielblad|wielbłąd|kangur|mis|miś|misiek|robak|komar|bak|bąk|trzmiel|paw|sep|sęp|sokol|sokół|jastrzab|jastrząb|kruk|gawron|szpak|dzieciol|dzięcioł|skowronek|slowik|słowik|pelikan|flaming|jelen|jeleń|los|łoś)$/i;

export function isPersonOrProfession(rawWordInput: string): boolean {
  const clean = cleanWord(rawWordInput).toLowerCase().trim();
  if (!clean) return false;
  if (MASCULINE_A_PERSON_SET.has(clean)) return true;

  const isKnownMascPerson =
    /^(naukowiec|pilkarz|piłkarz|astronom|lekarz|nauczyciel|malarz|pisarz|muzyk|strazak|strażak|policjant|sportowiec|bramkarz|aktor|kucharz|piekarz|murarz|marynarz|rycerz|zolnierz|żołnierz|uczen|uczeń|brat|syn|chlopiec|chłopiec|pan|krol|król|krolewicz|królewicz|ksiaze|książę|prezydent|student|dyrektor|profesor|doktor|trener|fryzjer|kelner|inzynier|inżynier|autor|bohater|lider|kapitan|pilot|plywak|pływak|biegacz|tancerz|piosenkarz|dziennikarz|fotograf|ogrodnik|rolnik|gornik|górnik|mechanik|informatyk|matematyk|chemik|fizyk|biolog|geograf|historyk|adwokat|aptekarz|weterynarz|lesnik|leśnik|straznik|strażnik|prawnik|architekt|czlowiek|człowiek|sasiad|sąsiad|gosc|gość|dziadek|wujek|przyjaciel|mikolaj|mikołaj|swietymikołaj|świętymikołaj|elf|krasnal|krasnoludek|skrzat|aniol|anioł|aniolek|aniołek|diabel|diabeł|balwan|bałwan|balwanek|bałwanek|duch|potwor|potwór|troll|olbrzym|czarodziej|magik|pirat|kowboj|indianin|kominiarz|listonosz|krawiec|szewc|stolarz|slusarz|ślusarz|hutnik|rybak|mysliwy|myśliwy|harcerz|zuch|przewodnik|ratownik)$/i.test(clean);

  if (isKnownMascPerson) return true;

  // Strictly unambiguous masculine person suffixes (won't falsely match prezent, piernik, sweter, kalendarz, etc.)
  return /(ista|ysta|olog|zof|mistrz|człowiek|czlowiek)$/i.test(clean);
}

function getSentencePrefixes(gender: PolishGrammarGender, rawWord?: string): {
  mianownikPrefix: string;
  dopelniaczPrefix: string;
  biernikPrefix: string;
} {
  const clean = rawWord ? cleanWord(rawWord).toLowerCase().trim() : '';
  const isPerson = clean ? isPersonOrProfession(clean) : false;

  if (isPerson) {
    return {
      mianownikPrefix: 'Na tej ilustracji pojawia się',
      dopelniaczPrefix: 'W tej scenie nie ma jeszcze',
      biernikPrefix: 'Z uśmiechem witam',
    };
  }

  switch (gender) {
    case 'fem':
      return {
        mianownikPrefix: 'Na kolorowym obrazku widnieje',
        dopelniaczPrefix: 'Na drugim rysunku nie ma',
        biernikPrefix: 'W zeszycie starannie rysuję',
      };
    case 'masc_inanim':
      return {
        mianownikPrefix: 'Na ładnej ilustracji znajduje się',
        dopelniaczPrefix: 'Na pustej kartce jeszcze nie ma',
        biernikPrefix: 'Z ciekawością oglądam',
      };
    case 'masc_anim':
      return {
        mianownikPrefix: 'W tej wesołej opowieści pojawia się',
        dopelniaczPrefix: 'Dzisiaj na rysunku nigdzie nie ma',
        biernikPrefix: 'Na leśnej polanie lub obrazku widzę',
      };
    case 'neut':
      return {
        mianownikPrefix: 'Na środku obrazka widnieje',
        dopelniaczPrefix: 'W tej części historyjki nie ma',
        biernikPrefix: 'W książeczce z obrazkami oglądam',
      };
  }
}

function getGenderLabel(gender: PolishGrammarGender): string {
  switch (gender) {
    case 'fem':
      return 'rodzaj żeński (ta)';
    case 'masc_anim':
      return 'rodzaj męski żywotny (ten)';
    case 'masc_inanim':
      return 'rodzaj męski nieżywotny (ten)';
    case 'neut':
      return 'rodzaj nijaki (to)';
  }
}

/**
 * Helper to soften trailing Polish hard-spelled soft consonants when adding vowel endings (-a / -u)
 */
function softenMasculineStem(clean: string): string {
  // Fleeting -ień / -eń ONLY for calendar months and dzień/tydzień
  if (/^(dzień|dzien|tydzień|tydzien|styczeń|styczen|kwiecień|kwiecien|sierpień|sierpien|wrzesień|wrzesien|grudzień|grudzien)$/i.test(clean)) {
    if (clean === 'dzień' || clean === 'dzien') return 'dni';
    if (clean === 'tydzień' || clean === 'tydzien') return 'tygodni';
    return clean.slice(0, -3) + 'ni';
  }
  // Regular nouns in -ń (kamień -> kamieni-, korzeń -> korzeni-, grzebień -> grzebieni-, koń -> koni-, słoń -> słoni-)
  if (clean.endsWith('ń')) return clean.slice(0, -1) + 'ni';
  if (clean.endsWith('ć')) return clean.slice(0, -1) + 'ci';
  if (clean.endsWith('ś')) return clean.slice(0, -1) + 'si';
  if (clean.endsWith('ź')) return clean.slice(0, -1) + 'zi';
  if (clean.endsWith('dź')) return clean.slice(0, -2) + 'dzi';
  return clean;
}

/**
 * Algorithmic generator for any custom Polish noun added by teacher
 */
function generateAlgorithmicDeclension(rawWord: string): RawDeclensionEntry {
  const clean = cleanWord(rawWord).toLowerCase();
  const lastChar = clean.slice(-1);
  const isPerson = isPersonOrProfession(clean);

  // Masculine personal nouns ending in -a (tata, kolega, kierowca, artysta, kosmonauta, dentysta, poeta)
  if (lastChar === 'a' && (isPerson || MASCULINE_A_PERSON_SET.has(clean))) {
    const stem = clean.slice(0, -1);
    const stemLast = stem.slice(-1);
    const dEnding = stemLast === 'k' || stemLast === 'g' || stemLast === 'l' ? 'i' : 'y';
    return {
      gender: 'masc_anim',
      m: clean,
      d: stem + dEnding,
      b: stem + 'ę',
      distractors: [stem + 'ą', stem + 'e'],
    };
  }

  // Feminine in -a (e.g. pralka, kurtka, flaga, kuchnia, sypialnia, babcia)
  if (lastChar === 'a') {
    // Feminine ending in -ia (e.g. kuchnia, sypialnia, babcia, ciocia, ziemia, lilia, armia)
    if (clean.endsWith('ia')) {
      const stemWithoutIa = clean.slice(0, -2);
      const takesDoubleI =
        /(ria|lia|fii|gii)$/i.test(clean) ||
        /(armia|lilia|historia|geografia|filharmonia|dania|francja|grecja|wigilia)/i.test(clean);
      const dEnding = takesDoubleI ? 'ii' : 'i';
      return {
        gender: 'fem',
        m: clean,
        d: stemWithoutIa + dEnding,
        b: stemWithoutIa + 'ię',
        distractors: [stemWithoutIa + 'ią', stemWithoutIa + 'ie'],
      };
    }

    // Feminine ending in -ja (e.g. lekcja, stacja, szyja, żmija, nadzieja)
    if (clean.endsWith('ja')) {
      if (/[aeiouy]ja$/i.test(clean)) {
        const stemWithoutJa = clean.slice(0, -2);
        return {
          gender: 'fem',
          m: clean,
          d: stemWithoutJa + 'i',
          b: stemWithoutJa + 'ję',
          distractors: [stemWithoutJa + 'ją', clean],
        };
      } else {
        const stemWithoutA = clean.slice(0, -1);
        return {
          gender: 'fem',
          m: clean,
          d: stemWithoutA + 'i',
          b: stemWithoutA + 'ę',
          distractors: [stemWithoutA + 'ą', stemWithoutA + 'e'],
        };
      }
    }

    // Regular feminine in -a: pralka, kurtka, flaga, szkoła, woda, sobota, choinka
    const stem = clean.slice(0, -1);
    const stemLast = stem.slice(-1);
    const dEnding = stemLast === 'k' || stemLast === 'g' || stemLast === 'l' ? 'i' : 'y';
    return {
      gender: 'fem',
      m: clean,
      d: stem + dEnding,
      b: stem + 'ę',
      distractors: [stem + 'ą', stem + 'e'],
    };
  }

  // Neuter in -o, -e, -ę, or -um
  if (lastChar === 'o' || lastChar === 'e' || lastChar === 'ę') {
    const stem = clean.slice(0, -1);
    return {
      gender: 'neut',
      m: clean,
      d: stem + 'a',
      b: clean,
      distractors: [stem + 'em', stem + 'u'],
    };
  }
  if (clean.endsWith('um') && clean.length > 3) {
    return {
      gender: 'neut',
      m: clean,
      d: clean,
      b: clean,
      distractors: [clean + 'em', clean + 'a'],
    };
  }

  // Masculine words (consonant endings)
  const isAnimal = MASCULINE_ANIMAL_REGEX.test(clean);
  const isLikelyAnim = isPerson || isAnimal;
  const gender: PolishGrammarGender = isLikelyAnim ? 'masc_anim' : 'masc_inanim';

  // Concrete countable masculine nouns & diminutives that take -a in Dopełniacz
  const takesAInDopelniacz =
    isLikelyAnim ||
    /(ik|yk|ak|acz|fon|top|let|ot|ek|iec|nik|arz|eń|ień|czek|szek|łek|lek|nek|rek|dek|tek|bek|pek|gek|żek|zek|cek|dżek)$/i.test(clean) ||
    /^(komin|kominek|młyn|mlyn|dzban|banan|kasztan|tulipan|melon|ogon|piernik|dzwonek|worek|klucz|nóż|noz|widelec|talerz|garnek|kubek|fotel|telewizor|komputer|czajnik|laptop|smartfon|tablet|pilot|toster|mikser|blender|odkurzacz|zegar|zegarek|parasol|dolar|funt|złoty|zloty|świerk|swierk|krzak|kwiatek|listek|pączek|paczek|cukierek|lizak|batonik|ogórek|ogorek|pomidor|ziemniak|burak|grzyb|orzech|guzik|koralik|klocek|szalik|but|sweter|płaszcz|plaszcz|kapelusz|kalosz|palec|nos|ząb|zab|liść|lisc|sopel|opłatek|oplatek|łańcuch|lancuch|traktor)/i.test(clean);

  // Abstract / uncountable / place nouns ending in -ek or -or/-er that take -u instead of -a
  const prefersUInDopelniacz =
    /(unek|kolor|humor|honor|deser|papier|numer|motor|rower|wieczór|wieczor|dwór|dwor|chór|chor|bór|bor|zamek|statek|budynek|rynek|przystanek|skutek|wyjątek|wyjatek|początek|poczatek|porządek|porzadek|rozsądek|rozsadek|majątek|majatek|wysiłek|wysilek|zabytek|użytek|pożytek|prezent|list|śnieg|snieg|mróz|mroz|lód|lod|las|dach|stół|stol|dom|zeszyt|długopis|dlugopis|alfabet|telefon)$/i.test(clean);

  const softened = softenMasculineStem(clean);

  let dForm: string;
  if (clean.endsWith('iec') && clean.length > 4) {
    // Suffix -iec: fleeting 'e' drops out (naukowiec -> naukowca, chłopiec -> chłopca, makowiec -> makowca)
    const baseStem = clean.slice(0, -3);
    dForm = baseStem + 'ca';
  } else if (clean.endsWith('unek') && clean.length > 5) {
    // -unek drops fleeting 'e' and takes -u (rysunek -> rysunku, pakunek -> pakunku, upominek -> upominku)
    dForm = clean.slice(0, -2) + 'ku';
  } else if (prefersUInDopelniacz && clean.endsWith('ek') && clean.length > 4) {
    // zamek -> zamku, statek -> statku, budynek -> budynku, rynek -> rynku
    dForm = clean.slice(0, -2) + 'ku';
  } else if (/[^aeiouyąęó]ek$/i.test(clean) && clean.length >= 5 && !clean.endsWith('wiek')) {
    // Fleeting 'e' in -ek (ołówek -> ołówka, kominek -> kominka, bałwanek -> bałwanka, dziadek -> dziadka)
    dForm = clean.slice(0, -2) + 'ka';
  } else if (clean.endsWith('eł') && clean.length >= 4 && clean !== 'anioł') {
    // Fleeting 'e' in -eł (orzeł -> orła, osioł -> osła? wait osioł is oł)
    dForm = clean.slice(0, -2) + 'ła';
  } else if (clean === 'wujek' || clean === 'piesek' || clean === 'kotek') {
    dForm = clean.slice(0, -2) + 'ka';
  } else if (takesAInDopelniacz && !prefersUInDopelniacz) {
    dForm = softened + 'a';
  } else {
    dForm = softened + 'u';
  }

  // Biernik: For ALL animate & personal masculine nouns -> Biernik = Dopełniacz (-a);
  // For inanimate masculine nouns -> Biernik = Mianownik
  const bForm = isLikelyAnim ? dForm : clean;

  const distractors: string[] = [softened + 'em'];
  if (isLikelyAnim) {
    distractors.push(softened + 'owi');
  } else {
    const alt = dForm.endsWith('u') ? softened + 'a' : softened + 'u';
    if (alt !== dForm) distractors.push(alt);
  }

  return {
    gender,
    m: clean,
    d: dForm,
    b: bForm,
    distractors,
  };
}

/**
 * Fisher-Yates array shuffle helper
 */
function shuffle<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Primary function to build complete declension data for a word.
 */
export function getDeclensionForWord(rawWord: string): WordDeclension {
  const clean = cleanWord(rawWord);
  const upper = clean.toUpperCase();

  const entry: RawDeclensionEntry = KNOWN_DECLENSIONS[upper] || generateAlgorithmicDeclension(rawWord);

  const prefixes = getSentencePrefixes(entry.gender, rawWord);
  const genderLabel = getGenderLabel(entry.gender);

  const mianownik: CaseSentenceData = {
    caseType: 'mianownik',
    caseName: 'Mianownik',
    question: 'Kto? Co?',
    correctForm: entry.m,
    sentencePrefix: prefixes.mianownikPrefix,
    sentenceSuffix: '.',
    fullSentence: `${prefixes.mianownikPrefix} ${entry.m}.`,
  };

  const dopelniacz: CaseSentenceData = {
    caseType: 'dopelniacz',
    caseName: 'Dopełniacz',
    question: 'Kogo? Czego nie ma?',
    correctForm: entry.d,
    sentencePrefix: prefixes.dopelniaczPrefix,
    sentenceSuffix: '.',
    fullSentence: `${prefixes.dopelniaczPrefix} ${entry.d}.`,
  };

  const biernik: CaseSentenceData = {
    caseType: 'biernik',
    caseName: 'Biernik',
    question: 'Kogo? Co widzę?',
    correctForm: entry.b,
    sentencePrefix: prefixes.biernikPrefix,
    sentenceSuffix: '.',
    fullSentence: `${prefixes.biernikPrefix} ${entry.b}.`,
  };

  // Collect unique options (correct answers + distractors)
  const optionsSet = new Set<string>();
  optionsSet.add(entry.m);
  optionsSet.add(entry.d);
  optionsSet.add(entry.b);

  if (entry.distractors && entry.distractors.length > 0) {
    entry.distractors.forEach((dist) => optionsSet.add(dist));
  }

  // Capitalize first letter of display word nicely
  const displayWord = clean.charAt(0).toUpperCase() + clean.slice(1).toLowerCase();

  return {
    baseWord: upper,
    displayWord,
    gender: entry.gender,
    genderLabel,
    mianownik,
    dopelniacz,
    biernik,
    options: shuffle(Array.from(optionsSet)),
  };
}

export interface DeclensionLetterChallenge {
  id: string;
  baseWord: string;
  caseType: DeclensionCaseType;
  caseName: string;
  caseQuestion: string;
  sentencePrefix: string;
  wordStem: string;
  missingLetters: string; // e.g. "on", "a", "i", "ę"
  sentenceSuffix: string;
  fullWord: string;
  fullSentence: string;
  hint?: string;
  letterChoices: string[]; // Shuffled array of uppercase letters (correct + distractors)
}

interface RawCaseChallenge {
  prefix: string;
  stem: string;
  missing: string;
  suffix: string;
  fullWord: string;
  fullSentence: string;
}

const CURATED_CASE_CHALLENGES: Record<
  string,
  {
    mianownik: RawCaseChallenge;
    dopelniacz: RawCaseChallenge;
    biernik: RawCaseChallenge;
  }
> = {
  NAUKOWIEC: {
    mianownik: {
      prefix: 'Gdzie jest nasz mądry ',
      stem: 'naukow',
      missing: 'iec',
      suffix: '?',
      fullWord: 'naukowiec',
      fullSentence: 'Gdzie jest nasz mądry naukowiec?',
    },
    dopelniacz: {
      prefix: 'W laboratorium dzisiaj nie ma ',
      stem: 'naukow',
      missing: 'ca',
      suffix: '!',
      fullWord: 'naukowca',
      fullSentence: 'W laboratorium dzisiaj nie ma naukowca!',
    },
    biernik: {
      prefix: 'W telewizji z dumą oglądamy znanego ',
      stem: 'naukow',
      missing: 'ca',
      suffix: '.',
      fullWord: 'naukowca',
      fullSentence: 'W telewizji z dumą oglądamy znanego naukowca.',
    },
  },
  PIŁKARZ: {
    mianownik: {
      prefix: 'Gdzie jest nasz najlepszy ',
      stem: 'piłk',
      missing: 'arz',
      suffix: '?',
      fullWord: 'piłkarz',
      fullSentence: 'Gdzie jest nasz najlepszy piłkarz?',
    },
    dopelniacz: {
      prefix: 'Na dzisiejszym treningu nie ma ',
      stem: 'piłk',
      missing: 'arza',
      suffix: '!',
      fullWord: 'piłkarza',
      fullSentence: 'Na dzisiejszym treningu nie ma piłkarza!',
    },
    biernik: {
      prefix: 'Na boisku z radością widzę ',
      stem: 'piłk',
      missing: 'arza',
      suffix: '.',
      fullWord: 'piłkarza',
      fullSentence: 'Na boisku z radością widzę piłkarza.',
    },
  },
  PILKARZ: {
    mianownik: {
      prefix: 'Gdzie jest nasz najlepszy ',
      stem: 'piłk',
      missing: 'arz',
      suffix: '?',
      fullWord: 'piłkarz',
      fullSentence: 'Gdzie jest nasz najlepszy piłkarz?',
    },
    dopelniacz: {
      prefix: 'Na dzisiejszym treningu nie ma ',
      stem: 'piłk',
      missing: 'arza',
      suffix: '!',
      fullWord: 'piłkarza',
      fullSentence: 'Na dzisiejszym treningu nie ma piłkarza!',
    },
    biernik: {
      prefix: 'Na boisku z radością widzę ',
      stem: 'piłk',
      missing: 'arza',
      suffix: '.',
      fullWord: 'piłkarza',
      fullSentence: 'Na boisku z radością widzę piłkarza.',
    },
  },
  ASTRONOM: {
    mianownik: {
      prefix: 'Gdzie jest nasz wybitny ',
      stem: 'astron',
      missing: 'om',
      suffix: '?',
      fullWord: 'astronom',
      fullSentence: 'Gdzie jest nasz wybitny astronom?',
    },
    dopelniacz: {
      prefix: 'W ciemnym obserwatorium nie ma ',
      stem: 'astron',
      missing: 'oma',
      suffix: '!',
      fullWord: 'astronoma',
      fullSentence: 'W ciemnym obserwatorium nie ma astronoma!',
    },
    biernik: {
      prefix: 'Na ciekawym wykładzie o kosmosie widzę ',
      stem: 'astron',
      missing: 'oma',
      suffix: '.',
      fullWord: 'astronoma',
      fullSentence: 'Na ciekawym wykładzie o kosmosie widzę astronoma.',
    },
  },
  LEKARZ: {
    mianownik: {
      prefix: 'Gdzie jest nasz troskliwy ',
      stem: 'lek',
      missing: 'arz',
      suffix: '?',
      fullWord: 'lekarz',
      fullSentence: 'Gdzie jest nasz troskliwy lekarz?',
    },
    dopelniacz: {
      prefix: 'W przychodni zdrowia nie ma ',
      stem: 'lek',
      missing: 'arza',
      suffix: '!',
      fullWord: 'lekarza',
      fullSentence: 'W przychodni zdrowia nie ma lekarza!',
    },
    biernik: {
      prefix: 'W gabinecie lekarskim widzę ',
      stem: 'lek',
      missing: 'arza',
      suffix: '.',
      fullWord: 'lekarza',
      fullSentence: 'W gabinecie lekarskim widzę lekarza.',
    },
  },
  NAUCZYCIEL: {
    mianownik: {
      prefix: 'Gdzie jest nasz ulubiony ',
      stem: 'nauczyc',
      missing: 'iel',
      suffix: '?',
      fullWord: 'nauczyciel',
      fullSentence: 'Gdzie jest nasz ulubiony nauczyciel?',
    },
    dopelniacz: {
      prefix: 'W klasie szkolnej dzisiaj nie ma ',
      stem: 'nauczyc',
      missing: 'iela',
      suffix: '!',
      fullWord: 'nauczyciela',
      fullSentence: 'W klasie szkolnej dzisiaj nie ma nauczyciela!',
    },
    biernik: {
      prefix: 'Przy szkolnej tablicy widzę ',
      stem: 'nauczyc',
      missing: 'iela',
      suffix: '.',
      fullWord: 'nauczyciela',
      fullSentence: 'Przy szkolnej tablicy widzę nauczyciela.',
    },
  },
  STRAŻAK: {
    mianownik: {
      prefix: 'Gdzie jest nasz odważny ',
      stem: 'straż',
      missing: 'ak',
      suffix: '?',
      fullWord: 'strażak',
      fullSentence: 'Gdzie jest nasz odważny strażak?',
    },
    dopelniacz: {
      prefix: 'W remizie strażackiej nie ma ',
      stem: 'straż',
      missing: 'aka',
      suffix: '!',
      fullWord: 'strażaka',
      fullSentence: 'W remizie strażackiej nie ma strażaka!',
    },
    biernik: {
      prefix: 'W czerwonym wozie z syreną widzę ',
      stem: 'straż',
      missing: 'aka',
      suffix: '.',
      fullWord: 'strażaka',
      fullSentence: 'W czerwonym wozie z syreną widzę strażaka.',
    },
  },
  STRAZAK: {
    mianownik: {
      prefix: 'Gdzie jest nasz odważny ',
      stem: 'straż',
      missing: 'ak',
      suffix: '?',
      fullWord: 'strażak',
      fullSentence: 'Gdzie jest nasz odważny strażak?',
    },
    dopelniacz: {
      prefix: 'W remizie strażackiej nie ma ',
      stem: 'straż',
      missing: 'aka',
      suffix: '!',
      fullWord: 'strażaka',
      fullSentence: 'W remizie strażackiej nie ma strażaka!',
    },
    biernik: {
      prefix: 'W czerwonym wozie z syreną widzę ',
      stem: 'straż',
      missing: 'aka',
      suffix: '.',
      fullWord: 'strażaka',
      fullSentence: 'W czerwonym wozie z syreną widzę strażaka.',
    },
  },
  POLICJANT: {
    mianownik: {
      prefix: 'Gdzie jest nasz dzielny ',
      stem: 'policj',
      missing: 'ant',
      suffix: '?',
      fullWord: 'policjant',
      fullSentence: 'Gdzie jest nasz dzielny policjant?',
    },
    dopelniacz: {
      prefix: 'Na ruchliwym skrzyżowaniu nie ma ',
      stem: 'policj',
      missing: 'anta',
      suffix: '!',
      fullWord: 'policjanta',
      fullSentence: 'Na ruchliwym skrzyżowaniu nie ma policjanta!',
    },
    biernik: {
      prefix: 'Na bezpiecznym przejściu dla pieszych widzę ',
      stem: 'policj',
      missing: 'anta',
      suffix: '.',
      fullWord: 'policjanta',
      fullSentence: 'Na bezpiecznym przejściu dla pieszych widzę policjanta.',
    },
  },
  KIEROWCA: {
    mianownik: {
      prefix: 'Gdzie jest nasz punktualny ',
      stem: 'kierow',
      missing: 'ca',
      suffix: '?',
      fullWord: 'kierowca',
      fullSentence: 'Gdzie jest nasz punktualny kierowca?',
    },
    dopelniacz: {
      prefix: 'W żółtym autobusie szkolnym nie ma ',
      stem: 'kierow',
      missing: 'cy',
      suffix: '!',
      fullWord: 'kierowcy',
      fullSentence: 'W żółtym autobusie szkolnym nie ma kierowcy!',
    },
    biernik: {
      prefix: 'Za bezpieczną kierownicą widzę ',
      stem: 'kierow',
      missing: 'cę',
      suffix: '.',
      fullWord: 'kierowcę',
      fullSentence: 'Za bezpieczną kierownicą widzę kierowcę.',
    },
  },
  ARTYSTA: {
    mianownik: {
      prefix: 'Gdzie jest nasz utalentowany ',
      stem: 'artys',
      missing: 'ta',
      suffix: '?',
      fullWord: 'artysta',
      fullSentence: 'Gdzie jest nasz utalentowany artysta?',
    },
    dopelniacz: {
      prefix: 'W pięknej galerii sztuki nie ma ',
      stem: 'artys',
      missing: 'ty',
      suffix: '!',
      fullWord: 'artysty',
      fullSentence: 'W pięknej galerii sztuki nie ma artysty!',
    },
    biernik: {
      prefix: 'Przy kolorowej sztaludze widzę ',
      stem: 'artys',
      missing: 'tę',
      suffix: '.',
      fullWord: 'artystę',
      fullSentence: 'Przy kolorowej sztaludze widzę artystę.',
    },
  },
  MALARZ: {
    mianownik: {
      prefix: 'Gdzie jest nasz wspaniały ',
      stem: 'mal',
      missing: 'arz',
      suffix: '?',
      fullWord: 'malarz',
      fullSentence: 'Gdzie jest nasz wspaniały malarz?',
    },
    dopelniacz: {
      prefix: 'W jasnej pracowni dzisiaj nie ma ',
      stem: 'mal',
      missing: 'arza',
      suffix: '!',
      fullWord: 'malarza',
      fullSentence: 'W jasnej pracowni dzisiaj nie ma malarza!',
    },
    biernik: {
      prefix: 'Z pędzlem i farbami widzę ',
      stem: 'mal',
      missing: 'arza',
      suffix: '.',
      fullWord: 'malarza',
      fullSentence: 'Z pędzlem i farbami widzę malarza.',
    },
  },
  PISARZ: {
    mianownik: {
      prefix: 'Gdzie jest nasz słynny ',
      stem: 'pis',
      missing: 'arz',
      suffix: '?',
      fullWord: 'pisarz',
      fullSentence: 'Gdzie jest nasz słynny pisarz?',
    },
    dopelniacz: {
      prefix: 'W szkolnej bibliotece nie ma ',
      stem: 'pis',
      missing: 'arza',
      suffix: '!',
      fullWord: 'pisarza',
      fullSentence: 'W szkolnej bibliotece nie ma pisarza!',
    },
    biernik: {
      prefix: 'Na spotkaniu autorskim z radością widzę ',
      stem: 'pis',
      missing: 'arza',
      suffix: '.',
      fullWord: 'pisarza',
      fullSentence: 'Na spotkaniu autorskim z radością widzę pisarza.',
    },
  },
  MUZYK: {
    mianownik: {
      prefix: 'Gdzie jest nasz zdolny ',
      stem: 'muz',
      missing: 'yk',
      suffix: '?',
      fullWord: 'muzyk',
      fullSentence: 'Gdzie jest nasz zdolny muzyk?',
    },
    dopelniacz: {
      prefix: 'W wielkiej sali koncertowej nie ma ',
      stem: 'muz',
      missing: 'yka',
      suffix: '!',
      fullWord: 'muzyka',
      fullSentence: 'W wielkiej sali koncertowej nie ma muzyka!',
    },
    biernik: {
      prefix: 'Z gitarą na scenie widzę ',
      stem: 'muz',
      missing: 'yka',
      suffix: '.',
      fullWord: 'muzyka',
      fullSentence: 'Z gitarą na scenie widzę muzyka.',
    },
  },
  AKTOR: {
    mianownik: {
      prefix: 'Gdzie jest nasz znakomity ',
      stem: 'akt',
      missing: 'or',
      suffix: '?',
      fullWord: 'aktor',
      fullSentence: 'Gdzie jest nasz znakomity aktor?',
    },
    dopelniacz: {
      prefix: 'Na deskach teatru dzisiaj nie ma ',
      stem: 'akt',
      missing: 'ora',
      suffix: '!',
      fullWord: 'aktora',
      fullSentence: 'Na deskach teatru dzisiaj nie ma aktora!',
    },
    biernik: {
      prefix: 'W ciekawym przedstawieniu widzę ',
      stem: 'akt',
      missing: 'ora',
      suffix: '.',
      fullWord: 'aktora',
      fullSentence: 'W ciekawym przedstawieniu widzę aktora.',
    },
  },
  KUCHARZ: {
    mianownik: {
      prefix: 'Gdzie jest nasz mistrzowski ',
      stem: 'kuch',
      missing: 'arz',
      suffix: '?',
      fullWord: 'kucharz',
      fullSentence: 'Gdzie jest nasz mistrzowski kucharz?',
    },
    dopelniacz: {
      prefix: 'W szkolnej stołówce dzisiaj nie ma ',
      stem: 'kuch',
      missing: 'arza',
      suffix: '!',
      fullWord: 'kucharza',
      fullSentence: 'W szkolnej stołówce dzisiaj nie ma kucharza!',
    },
    biernik: {
      prefix: 'W czapce kucharskiej z uśmiechem widzę ',
      stem: 'kuch',
      missing: 'arza',
      suffix: '.',
      fullWord: 'kucharza',
      fullSentence: 'W czapce kucharskiej z uśmiechem widzę kucharza.',
    },
  },
  TELEFON: {
    mianownik: {
      prefix: 'Gdzie jest mój ',
      stem: 'telef',
      missing: 'on',
      suffix: '?',
      fullWord: 'telefon',
      fullSentence: 'Gdzie jest mój telefon?',
    },
    dopelniacz: {
      prefix: 'W mojej kieszeni nie ma ',
      stem: 'telef',
      missing: 'onu',
      suffix: '!',
      fullWord: 'telefonu',
      fullSentence: 'W mojej kieszeni nie ma telefonu!',
    },
    biernik: {
      prefix: 'Na biurku w pokoju widzę ',
      stem: 'telef',
      missing: 'on',
      suffix: '.',
      fullWord: 'telefon',
      fullSentence: 'Na biurku w pokoju widzę telefon.',
    },
  },
  PRALKA: {
    mianownik: {
      prefix: 'Tu stoi moja nowa ',
      stem: 'pralk',
      missing: 'a',
      suffix: '.',
      fullWord: 'pralka',
      fullSentence: 'Tu stoi moja nowa pralka.',
    },
    dopelniacz: {
      prefix: 'W nowym mieszkaniu nie ma ',
      stem: 'pralk',
      missing: 'i',
      suffix: '!',
      fullWord: 'pralki',
      fullSentence: 'W nowym mieszkaniu nie ma pralki!',
    },
    biernik: {
      prefix: 'W sklepie z mamą oglądam ',
      stem: 'pralk',
      missing: 'ę',
      suffix: '.',
      fullWord: 'pralkę',
      fullSentence: 'W sklepie z mamą oglądam pralkę.',
    },
  },
  KUCHNIA: {
    mianownik: {
      prefix: 'W naszym domu jest piękna ',
      stem: 'kuchn',
      missing: 'ia',
      suffix: '.',
      fullWord: 'kuchnia',
      fullSentence: 'W naszym domu jest piękna kuchnia.',
    },
    dopelniacz: {
      prefix: 'W starej drewnianej chatce nie ma jeszcze ',
      stem: 'kuchn',
      missing: 'i',
      suffix: '!',
      fullWord: 'kuchni',
      fullSentence: 'W starej drewnianej chatce nie ma jeszcze kuchni!',
    },
    biernik: {
      prefix: 'Przez otwarte drzwi oglądam jasną ',
      stem: 'kuchn',
      missing: 'ię',
      suffix: '.',
      fullWord: 'kuchnię',
      fullSentence: 'Przez otwarte drzwi oglądam jasną kuchnię.',
    },
  },
  TELEWIZOR: {
    mianownik: {
      prefix: 'W naszym salonie stoi nowoczesny ',
      stem: 'telewiz',
      missing: 'or',
      suffix: '.',
      fullWord: 'telewizor',
      fullSentence: 'W naszym salonie stoi nowoczesny telewizor.',
    },
    dopelniacz: {
      prefix: 'W pokoju dziecięcym nie ma ',
      stem: 'telewiz',
      missing: 'ora',
      suffix: '!',
      fullWord: 'telewizora',
      fullSentence: 'W pokoju dziecięcym nie ma telewizora!',
    },
    biernik: {
      prefix: 'Wieczorem z całą rodziną włączamy ',
      stem: 'telewiz',
      missing: 'or',
      suffix: '.',
      fullWord: 'telewizor',
      fullSentence: 'Wieczorem z całą rodziną włączamy telewizor.',
    },
  },
  KOMPUTER: {
    mianownik: {
      prefix: 'Na biurku ucznia stoi szybki ',
      stem: 'komput',
      missing: 'er',
      suffix: '.',
      fullWord: 'komputer',
      fullSentence: 'Na biurku ucznia stoi szybki komputer.',
    },
    dopelniacz: {
      prefix: 'W sali gimnastycznej nie ma ',
      stem: 'komput',
      missing: 'era',
      suffix: '!',
      fullWord: 'komputera',
      fullSentence: 'W sali gimnastycznej nie ma komputera!',
    },
    biernik: {
      prefix: 'Do nauki i ciekawych zadań włączam ',
      stem: 'komput',
      missing: 'er',
      suffix: '.',
      fullWord: 'komputer',
      fullSentence: 'Do nauki i ciekawych zadań włączam komputer.',
    },
  },
  CZAJNIK: {
    mianownik: {
      prefix: 'W kuchni na kuchence stoi gorący ',
      stem: 'czajn',
      missing: 'ik',
      suffix: '.',
      fullWord: 'czajnik',
      fullSentence: 'W kuchni na kuchence stoi gorący czajnik.',
    },
    dopelniacz: {
      prefix: 'Na wycieczce w namiocie nie mamy ',
      stem: 'czajn',
      missing: 'ika',
      suffix: '!',
      fullWord: 'czajnika',
      fullSentence: 'Na wycieczce w namiocie nie mamy czajnika!',
    },
    biernik: {
      prefix: 'Przed zrobieniem herbaty napełniam ',
      stem: 'czajn',
      missing: 'ik',
      suffix: '.',
      fullWord: 'czajnik',
      fullSentence: 'Przed zrobieniem herbaty napełniam czajnik.',
    },
  },
  LAPTOP: {
    mianownik: {
      prefix: 'Na stoliku leży nowoczesny ',
      stem: 'lapt',
      missing: 'op',
      suffix: '.',
      fullWord: 'laptop',
      fullSentence: 'Na stoliku leży nowoczesny laptop.',
    },
    dopelniacz: {
      prefix: 'W plecaku podróżnym nie ma ',
      stem: 'lapt',
      missing: 'opa',
      suffix: '!',
      fullWord: 'laptopa',
      fullSentence: 'W plecaku podróżnym nie ma laptopa!',
    },
    biernik: {
      prefix: 'Do nauki i pisania otwieram ',
      stem: 'lapt',
      missing: 'op',
      suffix: '.',
      fullWord: 'laptop',
      fullSentence: 'Do nauki i pisania otwieram laptop.',
    },
  },
  KURTKA: {
    mianownik: {
      prefix: 'Gdzie wisi moja ciepła ',
      stem: 'kurtk',
      missing: 'a',
      suffix: '?',
      fullWord: 'kurtka',
      fullSentence: 'Gdzie wisi moja ciepła kurtka?',
    },
    dopelniacz: {
      prefix: 'W szafie nie ma mojej ',
      stem: 'kurtk',
      missing: 'i',
      suffix: '!',
      fullWord: 'kurtki',
      fullSentence: 'W szafie nie ma mojej kurtki!',
    },
    biernik: {
      prefix: 'Na spacer do parku wkładam ',
      stem: 'kurtk',
      missing: 'ę',
      suffix: '.',
      fullWord: 'kurtkę',
      fullSentence: 'Na spacer do parku wkładam kurtkę.',
    },
  },
  PARASOL: {
    mianownik: {
      prefix: 'W przedpokoju leży duży ',
      stem: 'paras',
      missing: 'ol',
      suffix: '.',
      fullWord: 'parasol',
      fullSentence: 'W przedpokoju leży duży parasol.',
    },
    dopelniacz: {
      prefix: 'Gdy mocno pada deszcz, nie mam ',
      stem: 'paras',
      missing: 'ola',
      suffix: '!',
      fullWord: 'parasola',
      fullSentence: 'Gdy mocno pada deszcz, nie mam parasola!',
    },
    biernik: {
      prefix: 'W deszczowy dzień biorę ze sobą ',
      stem: 'paras',
      missing: 'ol',
      suffix: '.',
      fullWord: 'parasol',
      fullSentence: 'W deszczowy dzień biorę ze sobą parasol.',
    },
  },
  OKNO: {
    mianownik: {
      prefix: 'W naszej klasie jest duże ',
      stem: 'okn',
      missing: 'o',
      suffix: '.',
      fullWord: 'okno',
      fullSentence: 'W naszej klasie jest duże okno.',
    },
    dopelniacz: {
      prefix: 'W ciemnej piwnicy nie ma żadnego ',
      stem: 'okn',
      missing: 'a',
      suffix: '!',
      fullWord: 'okna',
      fullSentence: 'W ciemnej piwnicy nie ma żadnego okna!',
    },
    biernik: {
      prefix: 'W ciepły poranek otwieram ',
      stem: 'okn',
      missing: 'o',
      suffix: '.',
      fullWord: 'okno',
      fullSentence: 'W ciepły poranek otwieram okno.',
    },
  },
  OŁÓWEK: {
    mianownik: {
      prefix: 'Gdzie leży mój ostry ',
      stem: 'ołów',
      missing: 'ek',
      suffix: '?',
      fullWord: 'ołówek',
      fullSentence: 'Gdzie leży mój ostry ołówek?',
    },
    dopelniacz: {
      prefix: 'W piórniku nie ma czerwonego ',
      stem: 'ołów',
      missing: 'ka',
      suffix: '!',
      fullWord: 'ołówka',
      fullSentence: 'W piórniku nie ma czerwonego ołówka!',
    },
    biernik: {
      prefix: 'Do rysowania zamku wybieram ',
      stem: 'ołów',
      missing: 'ek',
      suffix: '.',
      fullWord: 'ołówek',
      fullSentence: 'Do rysowania zamku wybieram ołówek.',
    },
  },
  OLOWEK: {
    mianownik: {
      prefix: 'Gdzie leży mój ostry ',
      stem: 'ołów',
      missing: 'ek',
      suffix: '?',
      fullWord: 'ołówek',
      fullSentence: 'Gdzie leży mój ostry ołówek?',
    },
    dopelniacz: {
      prefix: 'W piórniku nie ma czerwonego ',
      stem: 'ołów',
      missing: 'ka',
      suffix: '!',
      fullWord: 'ołówka',
      fullSentence: 'W piórniku nie ma czerwonego ołówka!',
    },
    biernik: {
      prefix: 'Do rysowania zamku wybieram ',
      stem: 'ołów',
      missing: 'ek',
      suffix: '.',
      fullWord: 'ołówek',
      fullSentence: 'Do rysowania zamku wybieram ołówek.',
    },
  },
  ZESZYT: {
    mianownik: {
      prefix: 'Na szkolnej ławce leży czysty ',
      stem: 'zeszy',
      missing: 't',
      suffix: '.',
      fullWord: 'zeszyt',
      fullSentence: 'Na szkolnej ławce leży czysty zeszyt.',
    },
    dopelniacz: {
      prefix: 'W plecaku Julka nie ma dziś ',
      stem: 'zeszy',
      missing: 'tu',
      suffix: '!',
      fullWord: 'zeszytu',
      fullSentence: 'W plecaku Julka nie ma dziś zeszytu!',
    },
    biernik: {
      prefix: 'Do polskiej szkoły pakuję nowy ',
      stem: 'zeszy',
      missing: 't',
      suffix: '.',
      fullWord: 'zeszyt',
      fullSentence: 'Do polskiej szkoły pakuję nowy zeszyt.',
    },
  },
  FLAGA: {
    mianownik: {
      prefix: 'Na wietrze powiewa biało-czerwona ',
      stem: 'flag',
      missing: 'a',
      suffix: '.',
      fullWord: 'flaga',
      fullSentence: 'Na wietrze powiewa biało-czerwona flaga.',
    },
    dopelniacz: {
      prefix: 'Na dachu tego budynku nie ma ',
      stem: 'flag',
      missing: 'i',
      suffix: '!',
      fullWord: 'flagi',
      fullSentence: 'Na dachu tego budynku nie ma flagi!',
    },
    biernik: {
      prefix: 'Podczas uroczystości dumnie niosę ',
      stem: 'flag',
      missing: 'ę',
      suffix: '.',
      fullWord: 'flagę',
      fullSentence: 'Podczas uroczystości dumnie niosę flagę.',
    },
  },
  PIES: {
    mianownik: {
      prefix: 'W ogrodzie biega mały, wesoły ',
      stem: 'pi',
      missing: 'es',
      suffix: '.',
      fullWord: 'pies',
      fullSentence: 'W ogrodzie biega mały, wesoły pies.',
    },
    dopelniacz: {
      prefix: 'Dzisiaj na podwórku nie ma ',
      stem: 'ps',
      missing: 'a',
      suffix: '!',
      fullWord: 'psa',
      fullSentence: 'Dzisiaj na podwórku nie ma psa!',
    },
    biernik: {
      prefix: 'Przez otwarte okno radośnie wołam ',
      stem: 'ps',
      missing: 'a',
      suffix: '.',
      fullWord: 'psa',
      fullSentence: 'Przez otwarte okno radośnie wołam psa.',
    },
  },
  KSIĄŻKA: {
    mianownik: {
      prefix: 'Na drewnianej półce leży gruba ',
      stem: 'książk',
      missing: 'a',
      suffix: '.',
      fullWord: 'książka',
      fullSentence: 'Na drewnianej półce leży gruba książka.',
    },
    dopelniacz: {
      prefix: 'W szkolnej bibliotece nie ma już tej ',
      stem: 'książk',
      missing: 'i',
      suffix: '!',
      fullWord: 'książki',
      fullSentence: 'W szkolnej bibliotece nie ma już tej książki!',
    },
    biernik: {
      prefix: 'Wieczorem przed snem czytam ',
      stem: 'książk',
      missing: 'ę',
      suffix: '.',
      fullWord: 'książkę',
      fullSentence: 'Wieczorem przed snem czytam książkę.',
    },
  },
  KSIAZKA: {
    mianownik: {
      prefix: 'Na drewnianej półce leży gruba ',
      stem: 'książk',
      missing: 'a',
      suffix: '.',
      fullWord: 'książka',
      fullSentence: 'Na drewnianej półce leży gruba książka.',
    },
    dopelniacz: {
      prefix: 'W szkolnej bibliotece nie ma już tej ',
      stem: 'książk',
      missing: 'i',
      suffix: '!',
      fullWord: 'książki',
      fullSentence: 'W szkolnej bibliotece nie ma już tej książki!',
    },
    biernik: {
      prefix: 'Wieczorem przed snem czytam ',
      stem: 'książk',
      missing: 'ę',
      suffix: '.',
      fullWord: 'książkę',
      fullSentence: 'Wieczorem przed snem czytam książkę.',
    },
  },
  SZKOŁA: {
    mianownik: {
      prefix: 'W każdą sobotę czeka na nas polska ',
      stem: 'szkoł',
      missing: 'a',
      suffix: '.',
      fullWord: 'szkoła',
      fullSentence: 'W każdą sobotę czeka na nas polska szkoła.',
    },
    dopelniacz: {
      prefix: 'W czasie wakacji w budynku nie ma ',
      stem: 'szkoł',
      missing: 'y',
      suffix: '!',
      fullWord: 'szkoły',
      fullSentence: 'W czasie wakacji w budynku nie ma szkoły!',
    },
    biernik: {
      prefix: 'Wszyscy bardzo lubimy naszą ',
      stem: 'szkoł',
      missing: 'ę',
      suffix: '.',
      fullWord: 'szkołę',
      fullSentence: 'Wszyscy bardzo lubimy naszą szkołę.',
    },
  },
  SZKOLA: {
    mianownik: {
      prefix: 'W każdą sobotę czeka na nas polska ',
      stem: 'szkoł',
      missing: 'a',
      suffix: '.',
      fullWord: 'szkoła',
      fullSentence: 'W każdą sobotę czeka na nas polska szkoła.',
    },
    dopelniacz: {
      prefix: 'W czasie wakacji w budynku nie ma ',
      stem: 'szkoł',
      missing: 'y',
      suffix: '!',
      fullWord: 'szkoły',
      fullSentence: 'W czasie wakacji w budynku nie ma szkoły!',
    },
    biernik: {
      prefix: 'Wszyscy bardzo lubimy naszą ',
      stem: 'szkoł',
      missing: 'ę',
      suffix: '.',
      fullWord: 'szkołę',
      fullSentence: 'Wszyscy bardzo lubimy naszą szkołę.',
    },
  },
  PIÓRNIK: {
    mianownik: {
      prefix: 'Gdzie leży mój ulubiony ',
      stem: 'piórn',
      missing: 'ik',
      suffix: '?',
      fullWord: 'piórnik',
      fullSentence: 'Gdzie leży mój ulubiony piórnik?',
    },
    dopelniacz: {
      prefix: 'Na biurku nie ma szkolnego ',
      stem: 'piórn',
      missing: 'ika',
      suffix: '!',
      fullWord: 'piórnika',
      fullSentence: 'Na biurku nie ma szkolnego piórnika!',
    },
    biernik: {
      prefix: 'Do szkolnego plecaka chętnie pakuję ',
      stem: 'piórn',
      missing: 'ik',
      suffix: '.',
      fullWord: 'piórnik',
      fullSentence: 'Do szkolnego plecaka chętnie pakuję piórnik.',
    },
  },
  PIORNIK: {
    mianownik: {
      prefix: 'Gdzie leży mój ulubiony ',
      stem: 'piórn',
      missing: 'ik',
      suffix: '?',
      fullWord: 'piórnik',
      fullSentence: 'Gdzie leży mój ulubiony piórnik?',
    },
    dopelniacz: {
      prefix: 'Na biurku nie ma szkolnego ',
      stem: 'piórn',
      missing: 'ika',
      suffix: '!',
      fullWord: 'piórnika',
      fullSentence: 'Na biurku nie ma szkolnego piórnika!',
    },
    biernik: {
      prefix: 'Do szkolnego plecaka chętnie pakuję ',
      stem: 'piórn',
      missing: 'ik',
      suffix: '.',
      fullWord: 'piórnik',
      fullSentence: 'Do szkolnego plecaka chętnie pakuję piórnik.',
    },
  },
  SŁOŃCE: {
    mianownik: {
      prefix: 'Na niebie świeci gorące ',
      stem: 'słońc',
      missing: 'e',
      suffix: '.',
      fullWord: 'słońce',
      fullSentence: 'Na niebie świeci gorące słońce.',
    },
    dopelniacz: {
      prefix: 'Gdy niebo zasnują chmury, nie ma ',
      stem: 'słońc',
      missing: 'a',
      suffix: '!',
      fullWord: 'słońca',
      fullSentence: 'Gdy niebo zasnują chmury, nie ma słońca!',
    },
    biernik: {
      prefix: 'Przez okno klasy z uśmiechem witam ',
      stem: 'słońc',
      missing: 'e',
      suffix: '.',
      fullWord: 'słońce',
      fullSentence: 'Przez okno klasy z uśmiechem witam słońce.',
    },
  },
  SLONCE: {
    mianownik: {
      prefix: 'Na niebie świeci gorące ',
      stem: 'słońc',
      missing: 'e',
      suffix: '.',
      fullWord: 'słońce',
      fullSentence: 'Na niebie świeci gorące słońce.',
    },
    dopelniacz: {
      prefix: 'Gdy niebo zasnują chmury, nie ma ',
      stem: 'słońc',
      missing: 'a',
      suffix: '!',
      fullWord: 'słońca',
      fullSentence: 'Gdy niebo zasnują chmury, nie ma słońca!',
    },
    biernik: {
      prefix: 'Przez okno klasy z uśmiechem witam ',
      stem: 'słońc',
      missing: 'e',
      suffix: '.',
      fullWord: 'słońce',
      fullSentence: 'Przez okno klasy z uśmiechem witam słońce.',
    },
  },
  MORZE: {
    mianownik: {
      prefix: 'W oddali szumi polskie ',
      stem: 'morz',
      missing: 'e',
      suffix: '.',
      fullWord: 'morze',
      fullSentence: 'W oddali szumi polskie morze.',
    },
    dopelniacz: {
      prefix: 'Wysoko w górach niestety nie ma ',
      stem: 'morz',
      missing: 'a',
      suffix: '!',
      fullWord: 'morza',
      fullSentence: 'Wysoko w górach niestety nie ma morza!',
    },
    biernik: {
      prefix: 'W czasie wakacji chętnie odwiedzam ',
      stem: 'morz',
      missing: 'e',
      suffix: '.',
      fullWord: 'morze',
      fullSentence: 'W czasie wakacji chętnie odwiedzam morze.',
    },
  },
  ORZEŁ: {
    mianownik: {
      prefix: 'W polskim godle dumnie widnieje biały ',
      stem: 'orz',
      missing: 'eł',
      suffix: '.',
      fullWord: 'orzeł',
      fullSentence: 'W polskim godle dumnie widnieje biały orzeł.',
    },
    dopelniacz: {
      prefix: 'Na tej monecie nie ma wizerunku ',
      stem: 'orł',
      missing: 'a',
      suffix: '!',
      fullWord: 'orła',
      fullSentence: 'Na tej monecie nie ma wizerunku orła!',
    },
    biernik: {
      prefix: 'W herbie Polski z dumą podziwiam białego ',
      stem: 'orł',
      missing: 'a',
      suffix: '.',
      fullWord: 'orła',
      fullSentence: 'W herbie Polski z dumą podziwiam białego orła.',
    },
  },
  ORZEL: {
    mianownik: {
      prefix: 'W polskim godle dumnie widnieje biały ',
      stem: 'orz',
      missing: 'eł',
      suffix: '.',
      fullWord: 'orzeł',
      fullSentence: 'W polskim godle dumnie widnieje biały orzeł.',
    },
    dopelniacz: {
      prefix: 'Na tej monecie nie ma wizerunku ',
      stem: 'orł',
      missing: 'a',
      suffix: '!',
      fullWord: 'orła',
      fullSentence: 'Na tej monecie nie ma wizerunku orła!',
    },
    biernik: {
      prefix: 'W herbie Polski z dumą podziwiam białego ',
      stem: 'orł',
      missing: 'a',
      suffix: '.',
      fullWord: 'orła',
      fullSentence: 'W herbie Polski z dumą podziwiam białego orła.',
    },
  },
  SYRENKA: {
    mianownik: {
      prefix: 'Nad brzegiem rzeki stoi warszawska ',
      stem: 'syrenk',
      missing: 'a',
      suffix: '.',
      fullWord: 'syrenka',
      fullSentence: 'Nad brzegiem rzeki stoi warszawska syrenka.',
    },
    dopelniacz: {
      prefix: 'W żadnym innym mieście nie ma takiej ',
      stem: 'syrenk',
      missing: 'i',
      suffix: '!',
      fullWord: 'syrenki',
      fullSentence: 'W żadnym innym mieście nie ma takiej syrenki!',
    },
    biernik: {
      prefix: 'Na herbie Warszawy widzę dzielną ',
      stem: 'syrenk',
      missing: 'ę',
      suffix: '.',
      fullWord: 'syrenkę',
      fullSentence: 'Na herbie Warszawy widzę dzielną syrenkę.',
    },
  },
  ZAMEK: {
    mianownik: {
      prefix: 'W Warszawie wznosi się Królewski ',
      stem: 'zam',
      missing: 'ek',
      suffix: '.',
      fullWord: 'zamek',
      fullSentence: 'W Warszawie wznosi się Królewski zamek.',
    },
    dopelniacz: {
      prefix: 'W tej małej wiosce nie ma żadnego ',
      stem: 'zam',
      missing: 'ku',
      suffix: '!',
      fullWord: 'zamku',
      fullSentence: 'W tej małej wiosce nie ma żadnego zamku!',
    },
    biernik: {
      prefix: 'Podczas wycieczki do stolicy zwiedzam ',
      stem: 'zam',
      missing: 'ek',
      suffix: '.',
      fullWord: 'zamek',
      fullSentence: 'Podczas wycieczki do stolicy zwiedzam zamek.',
    },
  },
  WISŁA: {
    mianownik: {
      prefix: 'Przez całą Polskę płynie piękna rzeka ',
      stem: 'Wisł',
      missing: 'a',
      suffix: '.',
      fullWord: 'Wisła',
      fullSentence: 'Przez całą Polskę płynie piękna rzeka Wisła.',
    },
    dopelniacz: {
      prefix: 'W Krakowie nie ma mostu bez widoku ',
      stem: 'Wisł',
      missing: 'y',
      suffix: '!',
      fullWord: 'Wisły',
      fullSentence: 'W Krakowie nie ma mostu bez widoku Wisły!',
    },
    biernik: {
      prefix: 'Podczas rejsu statkiem przepływamy szeroką ',
      stem: 'Wisł',
      missing: 'ę',
      suffix: '.',
      fullWord: 'Wisłę',
      fullSentence: 'Podczas rejsu statkiem przepływamy szeroką Wisłę.',
    },
  },
  WISLA: {
    mianownik: {
      prefix: 'Przez całą Polskę płynie piękna rzeka ',
      stem: 'Wisł',
      missing: 'a',
      suffix: '.',
      fullWord: 'Wisła',
      fullSentence: 'Przez całą Polskę płynie piękna rzeka Wisła.',
    },
    dopelniacz: {
      prefix: 'W Krakowie nie ma mostu bez widoku ',
      stem: 'Wisł',
      missing: 'y',
      suffix: '!',
      fullWord: 'Wisły',
      fullSentence: 'W Krakowie nie ma mostu bez widoku Wisły!',
    },
    biernik: {
      prefix: 'Podczas rejsu statkiem przepływamy szeroką ',
      stem: 'Wisł',
      missing: 'ę',
      suffix: '.',
      fullWord: 'Wisłę',
      fullSentence: 'Podczas rejsu statkiem przepływamy szeroką Wisłę.',
    },
  },
  KOT: {
    mianownik: {
      prefix: 'Na parapecie smacznie śpi bury ',
      stem: 'ko',
      missing: 't',
      suffix: '.',
      fullWord: 'kot',
      fullSentence: 'Na parapecie smacznie śpi bury kot.',
    },
    dopelniacz: {
      prefix: 'W kuchni przy misce nie ma małego ',
      stem: 'ko',
      missing: 'ta',
      suffix: '!',
      fullWord: 'kota',
      fullSentence: 'W kuchni przy misce nie ma małego kota!',
    },
    biernik: {
      prefix: 'Przez miękkie futerko głaszczę mojego ',
      stem: 'ko',
      missing: 'ta',
      suffix: '.',
      fullWord: 'kota',
      fullSentence: 'Przez miękkie futerko głaszczę mojego kota.',
    },
  },
  PLECAK: {
    mianownik: {
      prefix: 'Gdzie stoi mój nowy, szkolny ',
      stem: 'plec',
      missing: 'ak',
      suffix: '?',
      fullWord: 'plecak',
      fullSentence: 'Gdzie stoi mój nowy, szkolny plecak?',
    },
    dopelniacz: {
      prefix: 'W przedpokoju nie ma mojego ',
      stem: 'plec',
      missing: 'aka',
      suffix: '!',
      fullWord: 'plecaka',
      fullSentence: 'W przedpokoju nie ma mojego plecaka!',
    },
    biernik: {
      prefix: 'Do polskiej szkoły dumnie niosę ',
      stem: 'plec',
      missing: 'ak',
      suffix: '.',
      fullWord: 'plecak',
      fullSentence: 'Do polskiej szkoły dumnie niosę plecak.',
    },
  },
  DRZEWO: {
    mianownik: {
      prefix: 'Przed szkołą rośnie wysokie, zielone ',
      stem: 'drzew',
      missing: 'o',
      suffix: '.',
      fullWord: 'drzewo',
      fullSentence: 'Przed szkołą rośnie wysokie, zielone drzewo.',
    },
    dopelniacz: {
      prefix: 'Na środku boiska nie ma żadnego ',
      stem: 'drzew',
      missing: 'a',
      suffix: '!',
      fullWord: 'drzewa',
      fullSentence: 'Na środku boiska nie ma żadnego drzewa!',
    },
    biernik: {
      prefix: 'W ogrodzie podlewam młode ',
      stem: 'drzew',
      missing: 'o',
      suffix: '.',
      fullWord: 'drzewo',
      fullSentence: 'W ogrodzie podlewam młode drzewo.',
    },
  },
  CZAPKA: {
    mianownik: {
      prefix: 'Gdzie leży moja ciepła ',
      stem: 'czapk',
      missing: 'a',
      suffix: '?',
      fullWord: 'czapka',
      fullSentence: 'Gdzie leży moja ciepła czapka?',
    },
    dopelniacz: {
      prefix: 'W szufladzie nie ma zimowej ',
      stem: 'czapk',
      missing: 'i',
      suffix: '!',
      fullWord: 'czapki',
      fullSentence: 'W szufladzie nie ma zimowej czapki!',
    },
    biernik: {
      prefix: 'Na mroźny dzień wkładam ',
      stem: 'czapk',
      missing: 'ę',
      suffix: '.',
      fullWord: 'czapkę',
      fullSentence: 'Na mroźny dzień wkładam czapkę.',
    },
  },
  GODŁO: {
    mianownik: {
      prefix: 'W klasie wisi polskie narodowe ',
      stem: 'godł',
      missing: 'o',
      suffix: '.',
      fullWord: 'godło',
      fullSentence: 'W klasie wisi polskie narodowe godło.',
    },
    dopelniacz: {
      prefix: 'Na tym rysunku nie ma jeszcze ',
      stem: 'godł',
      missing: 'a',
      suffix: '!',
      fullWord: 'godła',
      fullSentence: 'Na tym rysunku nie ma jeszcze godła!',
    },
    biernik: {
      prefix: 'Na ścianie z szacunkiem oglądamy ',
      stem: 'godł',
      missing: 'o',
      suffix: '.',
      fullWord: 'godło',
      fullSentence: 'Na ścianie z szacunkiem oglądamy godło.',
    },
  },
  GODLO: {
    mianownik: {
      prefix: 'W klasie wisi polskie narodowe ',
      stem: 'godł',
      missing: 'o',
      suffix: '.',
      fullWord: 'godło',
      fullSentence: 'W klasie wisi polskie narodowe godło.',
    },
    dopelniacz: {
      prefix: 'Na tym rysunku nie ma jeszcze ',
      stem: 'godł',
      missing: 'a',
      suffix: '!',
      fullWord: 'godła',
      fullSentence: 'Na tym rysunku nie ma jeszcze godła!',
    },
    biernik: {
      prefix: 'Na ścianie z szacunkiem oglądamy ',
      stem: 'godł',
      missing: 'o',
      suffix: '.',
      fullWord: 'godło',
      fullSentence: 'Na ścianie z szacunkiem oglądamy godło.',
    },
  },
  KOMIN: {
    mianownik: {
      prefix: 'Na ceglanym dachu domu stoi wysoki ',
      stem: 'kom',
      missing: 'in',
      suffix: '.',
      fullWord: 'komin',
      fullSentence: 'Na ceglanym dachu domu stoi wysoki komin.',
    },
    dopelniacz: {
      prefix: 'W nowym namiocie w lesie wcale nie ma ',
      stem: 'kom',
      missing: 'ina',
      suffix: '!',
      fullWord: 'komina',
      fullSentence: 'W nowym namiocie w lesie wcale nie ma komina!',
    },
    biernik: {
      prefix: 'Przez okno w zimowy poranek widzę zaśnieżony ',
      stem: 'kom',
      missing: 'in',
      suffix: '.',
      fullWord: 'komin',
      fullSentence: 'Przez okno w zimowy poranek widzę zaśnieżony komin.',
    },
  },
  KOMINEK: {
    mianownik: {
      prefix: 'W przytulnym salonie przyjemnie grzeje ',
      stem: 'kom',
      missing: 'inek',
      suffix: '.',
      fullWord: 'kominek',
      fullSentence: 'W przytulnym salonie przyjemnie grzeje kominek.',
    },
    dopelniacz: {
      prefix: 'W letnim domku nad morzem nie ma ',
      stem: 'kom',
      missing: 'inka',
      suffix: '!',
      fullWord: 'kominka',
      fullSentence: 'W letnim domku nad morzem nie ma kominka!',
    },
    biernik: {
      prefix: 'W mroźny wieczór chętnie rozpalamy ',
      stem: 'kom',
      missing: 'inek',
      suffix: '.',
      fullWord: 'kominek',
      fullSentence: 'W mroźny wieczór chętnie rozpalamy kominek.',
    },
  },
  KOMINIARZ: {
    mianownik: {
      prefix: 'Po wysokim dachu ostrożnie chodzi wesoły ',
      stem: 'komini',
      missing: 'arz',
      suffix: '.',
      fullWord: 'kominiarz',
      fullSentence: 'Po wysokim dachu ostrożnie chodzi wesoły kominiarz.',
    },
    dopelniacz: {
      prefix: 'Dzisiaj na naszej ulicy jeszcze nie ma ',
      stem: 'komini',
      missing: 'arza',
      suffix: '!',
      fullWord: 'kominiarza',
      fullSentence: 'Dzisiaj na naszej ulicy jeszcze nie ma kominiarza!',
    },
    biernik: {
      prefix: 'Na szczęście łapiemy za guzik, gdy spotykamy ',
      stem: 'komini',
      missing: 'arza',
      suffix: '.',
      fullWord: 'kominiarza',
      fullSentence: 'Na szczęście łapiemy za guzik, gdy spotykamy kominiarza.',
    },
  },
  MIKOŁAJ: {
    mianownik: {
      prefix: 'Z workiem pełnym prezentów przybywa Święty ',
      stem: 'Mikoł',
      missing: 'aj',
      suffix: '.',
      fullWord: 'Mikołaj',
      fullSentence: 'Z workiem pełnym prezentów przybywa Święty Mikołaj.',
    },
    dopelniacz: {
      prefix: 'W listopadzie w klasie jeszcze nie ma ',
      stem: 'Mikoł',
      missing: 'aja',
      suffix: '!',
      fullWord: 'Mikołaja',
      fullSentence: 'W listopadzie w klasie jeszcze nie ma Mikołaja!',
    },
    biernik: {
      prefix: 'W grudniowy wieczór z radością witamy ',
      stem: 'Mikoł',
      missing: 'aja',
      suffix: '.',
      fullWord: 'Mikołaja',
      fullSentence: 'W grudniowy wieczór z radością witamy Mikołaja.',
    },
  },
  MIKOLAJ: {
    mianownik: {
      prefix: 'Z workiem pełnym prezentów przybywa Święty ',
      stem: 'Mikoł',
      missing: 'aj',
      suffix: '.',
      fullWord: 'Mikołaj',
      fullSentence: 'Z workiem pełnym prezentów przybywa Święty Mikołaj.',
    },
    dopelniacz: {
      prefix: 'W listopadzie w klasie jeszcze nie ma ',
      stem: 'Mikoł',
      missing: 'aja',
      suffix: '!',
      fullWord: 'Mikołaja',
      fullSentence: 'W listopadzie w klasie jeszcze nie ma Mikołaja!',
    },
    biernik: {
      prefix: 'W grudniowy wieczór z radością witamy ',
      stem: 'Mikoł',
      missing: 'aja',
      suffix: '.',
      fullWord: 'Mikołaja',
      fullSentence: 'W grudniowy wieczór z radością witamy Mikołaja.',
    },
  },
  PREZENT: {
    mianownik: {
      prefix: 'Pod świąteczną choinką błyszczy kolorowy ',
      stem: 'prez',
      missing: 'ent',
      suffix: '.',
      fullWord: 'prezent',
      fullSentence: 'Pod świąteczną choinką błyszczy kolorowy prezent.',
    },
    dopelniacz: {
      prefix: 'W pustej świątecznej skarpecie jeszcze nie ma ',
      stem: 'prez',
      missing: 'entu',
      suffix: '!',
      fullWord: 'prezentu',
      fullSentence: 'W pustej świątecznej skarpecie jeszcze nie ma prezentu!',
    },
    biernik: {
      prefix: 'Dla młodszego brata starannie pakuję ',
      stem: 'prez',
      missing: 'ent',
      suffix: '.',
      fullWord: 'prezent',
      fullSentence: 'Dla młodszego brata starannie pakuję prezent.',
    },
  },
  CHOINKA: {
    mianownik: {
      prefix: 'W rogu pokoju pięknie pachnie zielona ',
      stem: 'choink',
      missing: 'a',
      suffix: '.',
      fullWord: 'choinka',
      fullSentence: 'W rogu pokoju pięknie pachnie zielona choinka.',
    },
    dopelniacz: {
      prefix: 'Latem na środku naszego salonu nie ma ',
      stem: 'choink',
      missing: 'i',
      suffix: '!',
      fullWord: 'choinki',
      fullSentence: 'Latem na środku naszego salonu nie ma choinki!',
    },
    biernik: {
      prefix: 'Przed świętami cała rodzina ubiera ',
      stem: 'choink',
      missing: 'ę',
      suffix: '.',
      fullWord: 'choinkę',
      fullSentence: 'Przed świętami cała rodzina ubiera choinkę.',
    },
  },
  RENIFER: {
    mianownik: {
      prefix: 'Czerwony nos ma najszybszy w zaprzęgu ',
      stem: 'renif',
      missing: 'er',
      suffix: '.',
      fullWord: 'renifer',
      fullSentence: 'Czerwony nos ma najszybszy w zaprzęgu renifer.',
    },
    dopelniacz: {
      prefix: 'W miejskim zoo obok domu nie ma ',
      stem: 'renif',
      missing: 'era',
      suffix: '!',
      fullWord: 'renifera',
      fullSentence: 'W miejskim zoo obok domu nie ma renifera!',
    },
    biernik: {
      prefix: 'Na zimowej kartce pocztowej rysuję wesołego ',
      stem: 'renif',
      missing: 'era',
      suffix: '.',
      fullWord: 'renifera',
      fullSentence: 'Na zimowej kartce pocztowej rysuję wesołego renifera.',
    },
  },
  ELF: {
    mianownik: {
      prefix: 'W fabryce zabawek pilnie pracuje mały ',
      stem: 'el',
      missing: 'f',
      suffix: '.',
      fullWord: 'elf',
      fullSentence: 'W fabryce zabawek pilnie pracuje mały elf.',
    },
    dopelniacz: {
      prefix: 'W naszej szkolnej klasie nie ma prawdziwego ',
      stem: 'elf',
      missing: 'a',
      suffix: '!',
      fullWord: 'elfa',
      fullSentence: 'W naszej szkolnej klasie nie ma prawdziwego elfa!',
    },
    biernik: {
      prefix: 'W zimowej bajce poznajemy bardzo pracowitego ',
      stem: 'elf',
      missing: 'a',
      suffix: '.',
      fullWord: 'elfa',
      fullSentence: 'W zimowej bajce poznajemy bardzo pracowitego elfa.',
    },
  },
  BAŁWAN: {
    mianownik: {
      prefix: 'Z marchewkowym nosem stoi na podwórku ',
      stem: 'bałw',
      missing: 'an',
      suffix: '.',
      fullWord: 'bałwan',
      fullSentence: 'Z marchewkowym nosem stoi na podwórku bałwan.',
    },
    dopelniacz: {
      prefix: 'Gdy przychodzi ciepła wiosna, nie ma już ',
      stem: 'bałw',
      missing: 'ana',
      suffix: '!',
      fullWord: 'bałwana',
      fullSentence: 'Gdy przychodzi ciepła wiosna, nie ma już bałwana!',
    },
    biernik: {
      prefix: 'Ze świeżego białego śniegu lepimy wesołego ',
      stem: 'bałw',
      missing: 'ana',
      suffix: '.',
      fullWord: 'bałwana',
      fullSentence: 'Ze świeżego białego śniegu lepimy wesołego bałwana.',
    },
  },
  BALWAN: {
    mianownik: {
      prefix: 'Z marchewkowym nosem stoi na podwórku ',
      stem: 'bałw',
      missing: 'an',
      suffix: '.',
      fullWord: 'bałwan',
      fullSentence: 'Z marchewkowym nosem stoi na podwórku bałwan.',
    },
    dopelniacz: {
      prefix: 'Gdy przychodzi ciepła wiosna, nie ma już ',
      stem: 'bałw',
      missing: 'ana',
      suffix: '!',
      fullWord: 'bałwana',
      fullSentence: 'Gdy przychodzi ciepła wiosna, nie ma już bałwana!',
    },
    biernik: {
      prefix: 'Ze świeżego białego śniegu lepimy wesołego ',
      stem: 'bałw',
      missing: 'ana',
      suffix: '.',
      fullWord: 'bałwana',
      fullSentence: 'Ze świeżego białego śniegu lepimy wesołego bałwana.',
    },
  },
  ANIOŁ: {
    mianownik: {
      prefix: 'Na samym czubku choinki błyszczy złoty ',
      stem: 'ani',
      missing: 'oł',
      suffix: '.',
      fullWord: 'anioł',
      fullSentence: 'Na samym czubku choinki błyszczy złoty anioł.',
    },
    dopelniacz: {
      prefix: 'Na tej gałązce brakuje jeszcze papierowego ',
      stem: 'anioł',
      missing: 'a',
      suffix: '!',
      fullWord: 'anioła',
      fullSentence: 'Na tej gałązce brakuje jeszcze papierowego anioła!',
    },
    biernik: {
      prefix: 'Podczas jasełek z uwagą oglądamy skrzydlatego ',
      stem: 'anioł',
      missing: 'a',
      suffix: '.',
      fullWord: 'anioła',
      fullSentence: 'Podczas jasełek z uwagą oglądamy skrzydlatego anioła.',
    },
  },
  ANIOL: {
    mianownik: {
      prefix: 'Na samym czubku choinki błyszczy złoty ',
      stem: 'ani',
      missing: 'oł',
      suffix: '.',
      fullWord: 'anioł',
      fullSentence: 'Na samym czubku choinki błyszczy złoty anioł.',
    },
    dopelniacz: {
      prefix: 'Na tej gałązce brakuje jeszcze papierowego ',
      stem: 'anioł',
      missing: 'a',
      suffix: '!',
      fullWord: 'anioła',
      fullSentence: 'Na tej gałązce brakuje jeszcze papierowego anioła!',
    },
    biernik: {
      prefix: 'Podczas jasełek z uwagą oglądamy skrzydlatego ',
      stem: 'anioł',
      missing: 'a',
      suffix: '.',
      fullWord: 'anioła',
      fullSentence: 'Podczas jasełek z uwagą oglądamy skrzydlatego anioła.',
    },
  },
  ŚNIEG: {
    mianownik: {
      prefix: 'Z zimowego nieba cicho prószy biały ',
      stem: 'śnie',
      missing: 'g',
      suffix: '.',
      fullWord: 'śnieg',
      fullSentence: 'Z zimowego nieba cicho prószy biały śnieg.',
    },
    dopelniacz: {
      prefix: 'Na słonecznej plaży w Kalifornii nie ma ',
      stem: 'śnie',
      missing: 'gu',
      suffix: '!',
      fullWord: 'śniegu',
      fullSentence: 'Na słonecznej plaży w Kalifornii nie ma śniegu!',
    },
    biernik: {
      prefix: 'Przez okno w górach podziwiamy puszysty ',
      stem: 'śnie',
      missing: 'g',
      suffix: '.',
      fullWord: 'śnieg',
      fullSentence: 'Przez okno w górach podziwiamy puszysty śnieg.',
    },
  },
  SNIEG: {
    mianownik: {
      prefix: 'Z zimowego nieba cicho prószy biały ',
      stem: 'śnie',
      missing: 'g',
      suffix: '.',
      fullWord: 'śnieg',
      fullSentence: 'Z zimowego nieba cicho prószy biały śnieg.',
    },
    dopelniacz: {
      prefix: 'Na słonecznej plaży w Kalifornii nie ma ',
      stem: 'śnie',
      missing: 'gu',
      suffix: '!',
      fullWord: 'śniegu',
      fullSentence: 'Na słonecznej plaży w Kalifornii nie ma śniegu!',
    },
    biernik: {
      prefix: 'Przez okno w górach podziwiamy puszysty ',
      stem: 'śnie',
      missing: 'g',
      suffix: '.',
      fullWord: 'śnieg',
      fullSentence: 'Przez okno w górach podziwiamy puszysty śnieg.',
    },
  },
  PIERNIK: {
    mianownik: {
      prefix: 'W kuchni pysznie pachnie korzenny ',
      stem: 'piern',
      missing: 'ik',
      suffix: '.',
      fullWord: 'piernik',
      fullSentence: 'W kuchni pysznie pachnie korzenny piernik.',
    },
    dopelniacz: {
      prefix: 'Na pustym talerzyku nie ma już ani kawałka ',
      stem: 'piern',
      missing: 'ika',
      suffix: '!',
      fullWord: 'piernika',
      fullSentence: 'Na pustym talerzyku nie ma już ani kawałka piernika!',
    },
    biernik: {
      prefix: 'Lukrem i posypką ozdabiamy upieczony ',
      stem: 'piern',
      missing: 'ik',
      suffix: '.',
      fullWord: 'piernik',
      fullSentence: 'Lukrem i posypką ozdabiamy upieczony piernik.',
    },
  },
  DZWONEK: {
    mianownik: {
      prefix: 'Na saniach wesoło dźwięczy srebrny ',
      stem: 'dzwon',
      missing: 'ek',
      suffix: '.',
      fullWord: 'dzwonek',
      fullSentence: 'Na saniach wesoło dźwięczy srebrny dzwonek.',
    },
    dopelniacz: {
      prefix: 'Na przerwie w klasie nie słychać szkolnego ',
      stem: 'dzwon',
      missing: 'ka',
      suffix: '!',
      fullWord: 'dzwonka',
      fullSentence: 'Na przerwie w klasie nie słychać szkolnego dzwonka!',
    },
    biernik: {
      prefix: 'Na gałązce choinki zawieszamy błyszczący ',
      stem: 'dzwon',
      missing: 'ek',
      suffix: '.',
      fullWord: 'dzwonek',
      fullSentence: 'Na gałązce choinki zawieszamy błyszczący dzwonek.',
    },
  },
  WOREK: {
    mianownik: {
      prefix: 'Przy kominku leży ciężki czerwony ',
      stem: 'wor',
      missing: 'ek',
      suffix: '.',
      fullWord: 'worek',
      fullSentence: 'Przy kominku leży ciężki czerwony worek.',
    },
    dopelniacz: {
      prefix: 'Bez dużego, pojemnego ',
      stem: 'wor',
      missing: 'ka',
      suffix: ' trudno zanieść zabawki!',
      fullWord: 'worka',
      fullSentence: 'Bez dużego, pojemnego worka trudno zanieść zabawki!',
    },
    biernik: {
      prefix: 'Po zajęciach sportowych zabieram ze sobą ',
      stem: 'wor',
      missing: 'ek',
      suffix: '.',
      fullWord: 'worek',
      fullSentence: 'Po zajęciach sportowych zabieram ze sobą worek.',
    },
  },
  LIST: {
    mianownik: {
      prefix: 'Na biurku leży starannie napisany ',
      stem: 'lis',
      missing: 't',
      suffix: '.',
      fullWord: 'list',
      fullSentence: 'Na biurku leży starannie napisany list.',
    },
    dopelniacz: {
      prefix: 'W skrzynce pocztowej dzisiaj nie ma ',
      stem: 'lis',
      missing: 'tu',
      suffix: '!',
      fullWord: 'listu',
      fullSentence: 'W skrzynce pocztowej dzisiaj nie ma listu!',
    },
    biernik: {
      prefix: 'Przed świętami z życzeniami wysyłam ',
      stem: 'lis',
      missing: 't',
      suffix: '.',
      fullWord: 'list',
      fullSentence: 'Przed świętami z życzeniami wysyłam list.',
    },
  },
  GWIAZDA: {
    mianownik: {
      prefix: 'Na nocnym niebie jasno świeci pierwsza ',
      stem: 'gwiazd',
      missing: 'a',
      suffix: '.',
      fullWord: 'gwiazda',
      fullSentence: 'Na nocnym niebie jasno świeci pierwsza gwiazda.',
    },
    dopelniacz: {
      prefix: 'W pochmurną noc na niebie nie widać żadnej ',
      stem: 'gwiazd',
      missing: 'y',
      suffix: '!',
      fullWord: 'gwiazdy',
      fullSentence: 'W pochmurną noc na niebie nie widać żadnej gwiazdy!',
    },
    biernik: {
      prefix: 'Wieczorem na niebie z zachwytem podziwiamy złotą ',
      stem: 'gwiazd',
      missing: 'ę',
      suffix: '.',
      fullWord: 'gwiazdę',
      fullSentence: 'Wieczorem na niebie z zachwytem podziwiamy złotą gwiazdę.',
    },
  },
  GWIAZDKA: {
    mianownik: {
      prefix: 'Ze złotego papieru wycięta jest piękna ',
      stem: 'gwiazdk',
      missing: 'a',
      suffix: '.',
      fullWord: 'gwiazdka',
      fullSentence: 'Ze złotego papieru wycięta jest piękna gwiazdka.',
    },
    dopelniacz: {
      prefix: 'Na czubku tej małej choinki brakuje ',
      stem: 'gwiazdk',
      missing: 'i',
      suffix: '!',
      fullWord: 'gwiazdki',
      fullSentence: 'Na czubku tej małej choinki brakuje gwiazdki!',
    },
    biernik: {
      prefix: 'Na rysunku zimowego nieba dorysowuję ',
      stem: 'gwiazdk',
      missing: 'ę',
      suffix: '.',
      fullWord: 'gwiazdkę',
      fullSentence: 'Na rysunku zimowego nieba dorysowuję gwiazdkę.',
    },
  },
  SKARPETA: {
    mianownik: {
      prefix: 'Nad ciepłym kominkiem wisi pasiasta ',
      stem: 'skarpet',
      missing: 'a',
      suffix: '.',
      fullWord: 'skarpeta',
      fullSentence: 'Nad ciepłym kominkiem wisi pasiasta skarpeta.',
    },
    dopelniacz: {
      prefix: 'W szufladzie brakuje jednej ciepłej ',
      stem: 'skarpet',
      missing: 'y',
      suffix: '!',
      fullWord: 'skarpety',
      fullSentence: 'W szufladzie brakuje jednej ciepłej skarpety!',
    },
    biernik: {
      prefix: 'Wieczorem przed kominkiem zawieszam wełnianą ',
      stem: 'skarpet',
      missing: 'ę',
      suffix: '.',
      fullWord: 'skarpetę',
      fullSentence: 'Wieczorem przed kominkiem zawieszam wełnianą skarpetę.',
    },
  },
  ZIMA: {
    mianownik: {
      prefix: 'Po kolorowej jesieni przychodzi mroźna ',
      stem: 'zim',
      missing: 'a',
      suffix: '.',
      fullWord: 'zima',
      fullSentence: 'Po kolorowej jesieni przychodzi mroźna zima.',
    },
    dopelniacz: {
      prefix: 'W gorącym lipcu wcale nie ma ',
      stem: 'zim',
      missing: 'y',
      suffix: '!',
      fullWord: 'zimy',
      fullSentence: 'W gorącym lipcu wcale nie ma zimy!',
    },
    biernik: {
      prefix: 'Za narty, sanki i łyżwy dzieci lubią ',
      stem: 'zim',
      missing: 'ę',
      suffix: '.',
      fullWord: 'zimę',
      fullSentence: 'Za narty, sanki i łyżwy dzieci lubią zimę.',
    },
  },
  BOMBKA: {
    mianownik: {
      prefix: 'Na zielonej gałązce wisi szklana ',
      stem: 'bombk',
      missing: 'a',
      suffix: '.',
      fullWord: 'bombka',
      fullSentence: 'Na zielonej gałązce wisi szklana bombka.',
    },
    dopelniacz: {
      prefix: 'W tym pudełku nie ma już niebieskiej ',
      stem: 'bombk',
      missing: 'i',
      suffix: '!',
      fullWord: 'bombki',
      fullSentence: 'W tym pudełku nie ma już niebieskiej bombki!',
    },
    biernik: {
      prefix: 'Ostrożnie zawieszam na choince błyszczącą ',
      stem: 'bombk',
      missing: 'ę',
      suffix: '.',
      fullWord: 'bombkę',
      fullSentence: 'Ostrożnie zawieszam na choince błyszczącą bombkę.',
    },
  },
  STÓŁ: {
    mianownik: {
      prefix: 'Na środku jadalni stoi duży dębowy ',
      stem: 'st',
      missing: 'ół',
      suffix: '.',
      fullWord: 'stół',
      fullSentence: 'Na środku jadalni stoi duży dębowy stół.',
    },
    dopelniacz: {
      prefix: 'W małym pokoiku zabaw nie ma dużego ',
      stem: 'sto',
      missing: 'łu',
      suffix: '!',
      fullWord: 'stołu',
      fullSentence: 'W małym pokoiku zabaw nie ma dużego stołu!',
    },
    biernik: {
      prefix: 'Przed rodzinnym obiadem nakrywamy ',
      stem: 'st',
      missing: 'ół',
      suffix: '.',
      fullWord: 'stół',
      fullSentence: 'Przed rodzinnym obiadem nakrywamy stół.',
    },
  },
  STOL: {
    mianownik: {
      prefix: 'Na środku jadalni stoi duży dębowy ',
      stem: 'st',
      missing: 'ół',
      suffix: '.',
      fullWord: 'stół',
      fullSentence: 'Na środku jadalni stoi duży dębowy stół.',
    },
    dopelniacz: {
      prefix: 'W małym pokoiku zabaw nie ma dużego ',
      stem: 'sto',
      missing: 'łu',
      suffix: '!',
      fullWord: 'stołu',
      fullSentence: 'W małym pokoiku zabaw nie ma dużego stołu!',
    },
    biernik: {
      prefix: 'Przed rodzinnym obiadem nakrywamy ',
      stem: 'st',
      missing: 'ół',
      suffix: '.',
      fullWord: 'stół',
      fullSentence: 'Przed rodzinnym obiadem nakrywamy stół.',
    },
  },
  SANKI: {
    mianownik: {
      prefix: 'Na zaśnieżonej górce stoją drewniane ',
      stem: 'sank',
      missing: 'i',
      suffix: '.',
      fullWord: 'sanki',
      fullSentence: 'Na zaśnieżonej górce stoją drewniane sanki.',
    },
    dopelniacz: {
      prefix: 'Gdy śnieg stopnieje, dzieci nie wyciągają ',
      stem: 'san',
      missing: 'ek',
      suffix: '!',
      fullWord: 'sanek',
      fullSentence: 'Gdy śnieg stopnieje, dzieci nie wyciągają sanek!',
    },
    biernik: {
      prefix: 'Po białym śniegu wesoło ciągniemy ',
      stem: 'sank',
      missing: 'i',
      suffix: '.',
      fullWord: 'sanki',
      fullSentence: 'Po białym śniegu wesoło ciągniemy sanki.',
    },
  },
  LAS: {
    mianownik: {
      prefix: 'Za naszą wioską szumi stary, sosnowy ',
      stem: 'la',
      missing: 's',
      suffix: '.',
      fullWord: 'las',
      fullSentence: 'Za naszą wioską szumi stary, sosnowy las.',
    },
    dopelniacz: {
      prefix: 'Na bezkresnej pustyni nigdzie nie ma ',
      stem: 'la',
      missing: 'su',
      suffix: '!',
      fullWord: 'lasu',
      fullSentence: 'Na bezkresnej pustyni nigdzie nie ma lasu!',
    },
    biernik: {
      prefix: 'Z okna pociągu podziwiamy zielony ',
      stem: 'la',
      missing: 's',
      suffix: '.',
      fullWord: 'las',
      fullSentence: 'Z okna pociągu podziwiamy zielony las.',
    },
  },
  WARSZAWA: {
    mianownik: {
      prefix: 'Nad rzeką Wisłą leży piękna ',
      stem: 'Warszaw',
      missing: 'a',
      suffix: '.',
      fullWord: 'Warszawa',
      fullSentence: 'Nad rzeką Wisłą leży piękna Warszawa.',
    },
    dopelniacz: {
      prefix: 'Na mapie Polski nie da się pomylić ',
      stem: 'Warszaw',
      missing: 'y',
      suffix: '!',
      fullWord: 'Warszawy',
      fullSentence: 'Na mapie Polski nie da się pomylić Warszawy!',
    },
    biernik: {
      prefix: 'Latem z klasą chętnie zwiedzamy ',
      stem: 'Warszaw',
      missing: 'ę',
      suffix: '.',
      fullWord: 'Warszawę',
      fullSentence: 'Latem z klasą chętnie zwiedzamy Warszawę.',
    },
  },
  KRAKÓW: {
    mianownik: {
      prefix: 'Słynnym miastem ze Smokiem Wawelskim jest ',
      stem: 'Krak',
      missing: 'ów',
      suffix: '.',
      fullWord: 'Kraków',
      fullSentence: 'Słynnym miastem ze Smokiem Wawelskim jest Kraków.',
    },
    dopelniacz: {
      prefix: 'Turyści z całego świata nie omijają ',
      stem: 'Krak',
      missing: 'owa',
      suffix: '!',
      fullWord: 'Krakowa',
      fullSentence: 'Turyści z całego świata nie omijają Krakowa!',
    },
    biernik: {
      prefix: 'Podczas szkolnej wycieczki odwiedzamy ',
      stem: 'Krak',
      missing: 'ów',
      suffix: '.',
      fullWord: 'Kraków',
      fullSentence: 'Podczas szkolnej wycieczki odwiedzamy Kraków.',
    },
  },
  KRAKOW: {
    mianownik: {
      prefix: 'Słynnym miastem ze Smokiem Wawelskim jest ',
      stem: 'Krak',
      missing: 'ów',
      suffix: '.',
      fullWord: 'Kraków',
      fullSentence: 'Słynnym miastem ze Smokiem Wawelskim jest Kraków.',
    },
    dopelniacz: {
      prefix: 'Turyści z całego świata nie omijają ',
      stem: 'Krak',
      missing: 'owa',
      suffix: '!',
      fullWord: 'Krakowa',
      fullSentence: 'Turyści z całego świata nie omijają Krakowa!',
    },
    biernik: {
      prefix: 'Podczas szkolnej wycieczki odwiedzamy ',
      stem: 'Krak',
      missing: 'ów',
      suffix: '.',
      fullWord: 'Kraków',
      fullSentence: 'Podczas szkolnej wycieczki odwiedzamy Kraków.',
    },
  },
  KOLĘDA: {
    mianownik: {
      prefix: 'W świąteczny wieczór rozbrzmiewa piękna ',
      stem: 'kolęd',
      missing: 'a',
      suffix: '.',
      fullWord: 'kolęda',
      fullSentence: 'W świąteczny wieczór rozbrzmiewa piękna kolęda.',
    },
    dopelniacz: {
      prefix: 'W środku lata na koncercie nie śpiewa się ',
      stem: 'kolęd',
      missing: 'y',
      suffix: '!',
      fullWord: 'kolędy',
      fullSentence: 'W środku lata na koncercie nie śpiewa się kolędy!',
    },
    biernik: {
      prefix: 'Przy ubranej choince wspólnie śpiewamy ',
      stem: 'kolęd',
      missing: 'ę',
      suffix: '.',
      fullWord: 'kolędę',
      fullSentence: 'Przy ubranej choince wspólnie śpiewamy kolędę.',
    },
  },
  KOLEDA: {
    mianownik: {
      prefix: 'W świąteczny wieczór rozbrzmiewa piękna ',
      stem: 'kolęd',
      missing: 'a',
      suffix: '.',
      fullWord: 'kolęda',
      fullSentence: 'W świąteczny wieczór rozbrzmiewa piękna kolęda.',
    },
    dopelniacz: {
      prefix: 'W środku lata na koncercie nie śpiewa się ',
      stem: 'kolęd',
      missing: 'y',
      suffix: '!',
      fullWord: 'kolędy',
      fullSentence: 'W środku lata na koncercie nie śpiewa się kolędy!',
    },
    biernik: {
      prefix: 'Przy ubranej choince wspólnie śpiewamy ',
      stem: 'kolęd',
      missing: 'ę',
      suffix: '.',
      fullWord: 'kolędę',
      fullSentence: 'Przy ubranej choince wspólnie śpiewamy kolędę.',
    },
  },
  WIGILIA: {
    mianownik: {
      prefix: 'Dwudziestego czwartego grudnia obchodzona jest ',
      stem: 'Wigil',
      missing: 'ia',
      suffix: '.',
      fullWord: 'Wigilia',
      fullSentence: 'Dwudziestego czwartego grudnia obchodzona jest Wigilia.',
    },
    dopelniacz: {
      prefix: 'W listopadzie nie świętujemy jeszcze ',
      stem: 'Wigil',
      missing: 'ii',
      suffix: '!',
      fullWord: 'Wigilii',
      fullSentence: 'W listopadzie nie świętujemy jeszcze Wigilii!',
    },
    biernik: {
      prefix: 'Z całą rodziną przy stole przeżywamy ',
      stem: 'Wigil',
      missing: 'ię',
      suffix: '.',
      fullWord: 'Wigilię',
      fullSentence: 'Z całą rodziną przy stole przeżywamy Wigilię.',
    },
  },
  OPŁATEK: {
    mianownik: {
      prefix: 'Na białym obrusie wigilijnym leży ',
      stem: 'opłat',
      missing: 'ek',
      suffix: '.',
      fullWord: 'opłatek',
      fullSentence: 'Na białym obrusie wigilijnym leży opłatek.',
    },
    dopelniacz: {
      prefix: 'Bez życzliwego podzielenia ',
      stem: 'opłat',
      missing: 'ka',
      suffix: ' trudno zacząć wieczerzę!',
      fullWord: 'opłatka',
      fullSentence: 'Bez życzliwego podzielenia opłatka trudno zacząć wieczerzę!',
    },
    biernik: {
      prefix: 'Składając najlepsze życzenia, trzymamy w dłoni ',
      stem: 'opłat',
      missing: 'ek',
      suffix: '.',
      fullWord: 'opłatek',
      fullSentence: 'Składając najlepsze życzenia, trzymamy w dłoni opłatek.',
    },
  },
  OPLATEK: {
    mianownik: {
      prefix: 'Na białym obrusie wigilijnym leży ',
      stem: 'opłat',
      missing: 'ek',
      suffix: '.',
      fullWord: 'opłatek',
      fullSentence: 'Na białym obrusie wigilijnym leży opłatek.',
    },
    dopelniacz: {
      prefix: 'Bez życzliwego podzielenia ',
      stem: 'opłat',
      missing: 'ka',
      suffix: ' trudno zacząć wieczerzę!',
      fullWord: 'opłatka',
      fullSentence: 'Bez życzliwego podzielenia opłatka trudno zacząć wieczerzę!',
    },
    biernik: {
      prefix: 'Składając najlepsze życzenia, trzymamy w dłoni ',
      stem: 'opłat',
      missing: 'ek',
      suffix: '.',
      fullWord: 'opłatek',
      fullSentence: 'Składając najlepsze życzenia, trzymamy w dłoni opłatek.',
    },
  },
  BARSZCZ: {
    mianownik: {
      prefix: 'W wazie na stole paruje czerwony ',
      stem: 'barsz',
      missing: 'cz',
      suffix: '.',
      fullWord: 'barszcz',
      fullSentence: 'W wazie na stole paruje czerwony barszcz.',
    },
    dopelniacz: {
      prefix: 'W tym garnku nie ma jeszcze ciepłego ',
      stem: 'barsz',
      missing: 'czu',
      suffix: '!',
      fullWord: 'barszczu',
      fullSentence: 'W tym garnku nie ma jeszcze ciepłego barszczu!',
    },
    biernik: {
      prefix: 'Z małymi uszkami chętnie jemy ',
      stem: 'barsz',
      missing: 'cz',
      suffix: '.',
      fullWord: 'barszcz',
      fullSentence: 'Z małymi uszkami chętnie jemy barszcz.',
    },
  },
  KARP: {
    mianownik: {
      prefix: 'W stawie spokojnie pływa srebrny ',
      stem: 'kar',
      missing: 'p',
      suffix: '.',
      fullWord: 'karp',
      fullSentence: 'W stawie spokojnie pływa srebrny karp.',
    },
    dopelniacz: {
      prefix: 'Na pustym talerzu nie ma jeszcze ',
      stem: 'karp',
      missing: 'ia',
      suffix: '!',
      fullWord: 'karpia',
      fullSentence: 'Na pustym talerzu nie ma jeszcze karpia!',
    },
    biernik: {
      prefix: 'W przejrzystej wodzie stawu zauważam ',
      stem: 'karp',
      missing: 'ia',
      suffix: '.',
      fullWord: 'karpia',
      fullSentence: 'W przejrzystej wodzie stawu zauważam karpia.',
    },
  },
  RĘKAWICZKA: {
    mianownik: {
      prefix: 'Na sankach zgubiła się wełniana ',
      stem: 'rękawiczk',
      missing: 'a',
      suffix: '.',
      fullWord: 'rękawiczka',
      fullSentence: 'Na sankach zgubiła się wełniana rękawiczka.',
    },
    dopelniacz: {
      prefix: 'W kieszeni kurtki brakuje drugiej ',
      stem: 'rękawiczk',
      missing: 'i',
      suffix: '!',
      fullWord: 'rękawiczki',
      fullSentence: 'W kieszeni kurtki brakuje drugiej rękawiczki!',
    },
    biernik: {
      prefix: 'Zanim wyjdę na śnieg, wkładam ciepłą ',
      stem: 'rękawiczk',
      missing: 'ę',
      suffix: '.',
      fullWord: 'rękawiczkę',
      fullSentence: 'Zanim wyjdę na śnieg, wkładam ciepłą rękawiczkę.',
    },
  },
  REKAWICZKA: {
    mianownik: {
      prefix: 'Na sankach zgubiła się wełniana ',
      stem: 'rękawiczk',
      missing: 'a',
      suffix: '.',
      fullWord: 'rękawiczka',
      fullSentence: 'Na sankach zgubiła się wełniana rękawiczka.',
    },
    dopelniacz: {
      prefix: 'W kieszeni kurtki brakuje drugiej ',
      stem: 'rękawiczk',
      missing: 'i',
      suffix: '!',
      fullWord: 'rękawiczki',
      fullSentence: 'W kieszeni kurtki brakuje drugiej rękawiczki!',
    },
    biernik: {
      prefix: 'Zanim wyjdę na śnieg, wkładam ciepłą ',
      stem: 'rękawiczk',
      missing: 'ę',
      suffix: '.',
      fullWord: 'rękawiczkę',
      fullSentence: 'Zanim wyjdę na śnieg, wkładam ciepłą rękawiczkę.',
    },
  },
  SWETER: {
    mianownik: {
      prefix: 'W szafie wisi miękki, zimowy ',
      stem: 'swet',
      missing: 'er',
      suffix: '.',
      fullWord: 'sweter',
      fullSentence: 'W szafie wisi miękki, zimowy sweter.',
    },
    dopelniacz: {
      prefix: 'W letniej walizce nad morze nie ma grubego ',
      stem: 'swet',
      missing: 'ra',
      suffix: '!',
      fullWord: 'swetra',
      fullSentence: 'W letniej walizce nad morze nie ma grubego swetra!',
    },
    biernik: {
      prefix: 'W chłodny poranek wkładam ciepły ',
      stem: 'swet',
      missing: 'er',
      suffix: '.',
      fullWord: 'sweter',
      fullSentence: 'W chłodny poranek wkładam ciepły sweter.',
    },
  },
  ŁAŃCUCH: {
    mianownik: {
      prefix: 'Wokół choinki wije się długi papierowy ',
      stem: 'łańcu',
      missing: 'ch',
      suffix: '.',
      fullWord: 'łańcuch',
      fullSentence: 'Wokół choinki wije się długi papierowy łańcuch.',
    },
    dopelniacz: {
      prefix: 'Na tej gałązce brakuje złotego ',
      stem: 'łańcu',
      missing: 'cha',
      suffix: '!',
      fullWord: 'łańcucha',
      fullSentence: 'Na tej gałązce brakuje złotego łańcucha!',
    },
    biernik: {
      prefix: 'Na lekcji plastyki sklejamy kolorowy ',
      stem: 'łańcu',
      missing: 'ch',
      suffix: '.',
      fullWord: 'łańcuch',
      fullSentence: 'Na lekcji plastyki sklejamy kolorowy łańcuch.',
    },
  },
  LANCUCH: {
    mianownik: {
      prefix: 'Wokół choinki wije się długi papierowy ',
      stem: 'łańcu',
      missing: 'ch',
      suffix: '.',
      fullWord: 'łańcuch',
      fullSentence: 'Wokół choinki wije się długi papierowy łańcuch.',
    },
    dopelniacz: {
      prefix: 'Na tej gałązce brakuje złotego ',
      stem: 'łańcu',
      missing: 'cha',
      suffix: '!',
      fullWord: 'łańcucha',
      fullSentence: 'Na tej gałązce brakuje złotego łańcucha!',
    },
    biernik: {
      prefix: 'Na lekcji plastyki sklejamy kolorowy ',
      stem: 'łańcu',
      missing: 'ch',
      suffix: '.',
      fullWord: 'łańcuch',
      fullSentence: 'Na lekcji plastyki sklejamy kolorowy łańcuch.',
    },
  },
  ŚWIECZKA: {
    mianownik: {
      prefix: 'Na świątecznym stole jasno płonie ',
      stem: 'świeczk',
      missing: 'a',
      suffix: '.',
      fullWord: 'świeczka',
      fullSentence: 'Na świątecznym stole jasno płonie świeczka.',
    },
    dopelniacz: {
      prefix: 'Na urodzinowym torcie nie ma jeszcze jednej ',
      stem: 'świeczk',
      missing: 'i',
      suffix: '!',
      fullWord: 'świeczki',
      fullSentence: 'Na urodzinowym torcie nie ma jeszcze jednej świeczki!',
    },
    biernik: {
      prefix: 'Do lampionu ostrożnie wkładamy ',
      stem: 'świeczk',
      missing: 'ę',
      suffix: '.',
      fullWord: 'świeczkę',
      fullSentence: 'Do lampionu ostrożnie wkładamy świeczkę.',
    },
  },
  SWIECZKA: {
    mianownik: {
      prefix: 'Na świątecznym stole jasno płonie ',
      stem: 'świeczk',
      missing: 'a',
      suffix: '.',
      fullWord: 'świeczka',
      fullSentence: 'Na świątecznym stole jasno płonie świeczka.',
    },
    dopelniacz: {
      prefix: 'Na urodzinowym torcie nie ma jeszcze jednej ',
      stem: 'świeczk',
      missing: 'i',
      suffix: '!',
      fullWord: 'świeczki',
      fullSentence: 'Na urodzinowym torcie nie ma jeszcze jednej świeczki!',
    },
    biernik: {
      prefix: 'Do lampionu ostrożnie wkładamy ',
      stem: 'świeczk',
      missing: 'ę',
      suffix: '.',
      fullWord: 'świeczkę',
      fullSentence: 'Do lampionu ostrożnie wkładamy świeczkę.',
    },
  },
  GDAŃSK: {
    mianownik: {
      prefix: 'Nad Morzem Bałtyckim leży portowy ',
      stem: 'Gdań',
      missing: 'sk',
      suffix: '.',
      fullWord: 'Gdańsk',
      fullSentence: 'Nad Morzem Bałtyckim leży portowy Gdańsk.',
    },
    dopelniacz: {
      prefix: 'Na mapie polskiego wybrzeża nie mogłoby zabraknąć ',
      stem: 'Gdań',
      missing: 'ska',
      suffix: '!',
      fullWord: 'Gdańska',
      fullSentence: 'Na mapie polskiego wybrzeża nie mogłoby zabraknąć Gdańska!',
    },
    biernik: {
      prefix: 'W czasie letnich wakacji odwiedzamy ',
      stem: 'Gdań',
      missing: 'sk',
      suffix: '.',
      fullWord: 'Gdańsk',
      fullSentence: 'W czasie letnich wakacji odwiedzamy Gdańsk.',
    },
  },
  GDANSK: {
    mianownik: {
      prefix: 'Nad Morzem Bałtyckim leży portowy ',
      stem: 'Gdań',
      missing: 'sk',
      suffix: '.',
      fullWord: 'Gdańsk',
      fullSentence: 'Nad Morzem Bałtyckim leży portowy Gdańsk.',
    },
    dopelniacz: {
      prefix: 'Na mapie polskiego wybrzeża nie mogłoby zabraknąć ',
      stem: 'Gdań',
      missing: 'ska',
      suffix: '!',
      fullWord: 'Gdańska',
      fullSentence: 'Na mapie polskiego wybrzeża nie mogłoby zabraknąć Gdańska!',
    },
    biernik: {
      prefix: 'W czasie letnich wakacji odwiedzamy ',
      stem: 'Gdań',
      missing: 'sk',
      suffix: '.',
      fullWord: 'Gdańsk',
      fullSentence: 'W czasie letnich wakacji odwiedzamy Gdańsk.',
    },
  },
};

const COMMON_DISTRACTOR_LETTERS = ['A', 'E', 'I', 'O', 'U', 'Y', 'Ę', 'Ą', 'K', 'T', 'L', 'M', 'N', 'S', 'P', 'R', 'D'];

/**
 * Creates letter choices for a challenge: the correct missing letters + 4-5 distractors
 */
function createLetterChoices(missingLetters: string): string[] {
  const letters = missingLetters.toUpperCase().split('');
  const neededLetters = [...letters];

  // Pick 4-5 distractor letters not duplicating too much
  const distractors: string[] = [];
  const shuffledCommon = shuffle([...COMMON_DISTRACTOR_LETTERS]);

  for (const cand of shuffledCommon) {
    if (distractors.length >= 5) break;
    if (!neededLetters.includes(cand) || distractors.filter((d) => d === cand).length === 0) {
      distractors.push(cand);
    }
  }

  return shuffle([...neededLetters, ...distractors]);
}

function hashWordIndex(word: string, poolLength: number): number {
  let hash = 0;
  for (let i = 0; i < word.length; i++) {
    hash = (hash * 31 + word.charCodeAt(i)) >>> 0;
  }
  return hash % poolLength;
}

/**
 * Algorithmic generator for any custom word not in the curated dictionary.
 * Uses varied, vivid, grammatically natural sentence templates instead of mechanical "mojego ...".
 */
function generateFallbackChallenges(rawWord: string): {
  mianownik: RawCaseChallenge;
  dopelniacz: RawCaseChallenge;
  biernik: RawCaseChallenge;
} {
  const clean = cleanWord(rawWord).toLowerCase();
  const upper = clean.toUpperCase();
  const entry: RawDeclensionEntry = KNOWN_DECLENSIONS[upper] || generateAlgorithmicDeclension(rawWord);
  const isPerson = isPersonOrProfession(clean);

  // Compute common stem (preserving proper-noun uppercase if entry.m starts uppercase)
  const displayBase = entry.m;
  let stem = displayBase;
  const lowerBase = displayBase.toLowerCase();
  if (lowerBase.endsWith('iec') && lowerBase.length > 4) {
    stem = displayBase.slice(0, -3);
  } else if (lowerBase.endsWith('eł') && lowerBase.length > 4) {
    stem = displayBase.slice(0, -2);
  } else if (lowerBase.length > 3) {
    if (lowerBase.endsWith('ia') || lowerBase.endsWith('ja')) {
      stem = displayBase.slice(0, -2);
    } else if (lowerBase.endsWith('a') || lowerBase.endsWith('o') || lowerBase.endsWith('e')) {
      stem = displayBase.slice(0, -1);
    } else if (/[ńćśź]$/.test(lowerBase)) {
      stem = displayBase.slice(0, -1);
    } else {
      stem = displayBase.slice(0, -2);
    }
  } else if (lowerBase.length > 2) {
    stem = displayBase.slice(0, -1);
  }

  const buildChallenge = (
    form: string,
    prefix: string,
    suffix: string,
    defaultFallbackChar: string
  ): RawCaseChallenge => {
    const lowerForm = form.toLowerCase();
    const lowerStem = stem.toLowerCase();
    let caseStem = '';
    let missing = '';

    // Match case-insensitively so proper-noun initial capital in `form` is preserved on `caseStem`
    if (lowerForm.startsWith(lowerStem) && form.length > stem.length) {
      caseStem = form.slice(0, stem.length);
      missing = form.slice(stem.length);
    } else {
      const splitIdx = Math.max(1, form.length - (form.length > 4 ? 2 : 1));
      caseStem = form.slice(0, splitIdx);
      missing = form.slice(splitIdx) || defaultFallbackChar;
    }

    return {
      prefix,
      stem: caseStem,
      missing,
      suffix,
      fullWord: form,
      fullSentence: `${prefix}${form}${suffix}`,
    };
  };

  // Creative, context-safe template pools per gender & animacy (no gender-clashing pronouns)
  const idx = hashWordIndex(upper, 4);

  let mianTemplates: { prefix: string; suffix: string }[];
  let dopTemplates: { prefix: string; suffix: string }[];
  let bierTemplates: { prefix: string; suffix: string }[];

  if (isPerson) {
    mianTemplates = [
      { prefix: 'W naszej dzisiejszej opowieści pojawia się ', suffix: '.' },
      { prefix: 'Na kolorowej ilustracji w książce stoi ', suffix: '.' },
      { prefix: 'Do naszej klasy z niespodzianką przyszedł ', suffix: '!' },
      { prefix: 'W sobotniej czytance ważną postacią jest ', suffix: '.' },
    ];
    dopTemplates = [
      { prefix: 'Dzisiaj w tej scenie jeszcze nie ma ', suffix: '!' },
      { prefix: 'Rozglądamy się uważnie, ale nigdzie nie widać ', suffix: '!' },
      { prefix: 'Na początku tej bajki brakuje jeszcze ', suffix: '!' },
      { prefix: 'Przez chwilę na obrazku nie było ', suffix: '!' },
    ];
    bierTemplates = [
      { prefix: 'Na wielkim obrazku z uśmiechem witam ', suffix: '.' },
      { prefix: 'W ciekawej historyjce od razu rozpoznaję ', suffix: '.' },
      { prefix: 'W zimowym lub szkolnym opowiadaniu spotykamy ', suffix: '.' },
      { prefix: 'W szkolnym przedstawieniu podziwiamy ', suffix: '.' },
    ];
  } else if (entry.gender === 'masc_anim') {
    mianTemplates = [
      { prefix: 'Na leśnej polanie lub w bajce pojawia się ', suffix: '.' },
      { prefix: 'Na pięknej ilustracji w książce siedzi ', suffix: '.' },
      { prefix: 'W naszym dzisiejszym opowiadaniu występuje ', suffix: '.' },
      { prefix: 'Spójrz uważnie na ten rysunek — oto ', suffix: '!' },
    ];
    dopTemplates = [
      { prefix: 'Na pustym podwórku dzisiaj nie ma ', suffix: '!' },
      { prefix: 'W tej części bajki nigdzie nie widać ', suffix: '!' },
      { prefix: 'Na sąsiednim obrazku tym razem brakuje ', suffix: '!' },
      { prefix: 'Gdy słońce zaszło, na polanie nie było już ', suffix: '!' },
    ];
    bierTemplates = [
      { prefix: 'Z dużym zainteresowaniem obserwuję ', suffix: '.' },
      { prefix: 'W kolorowej książeczce o przyrodzie widzę ', suffix: '.' },
      { prefix: 'Na leśnym obrazku z uśmiechem oglądam ', suffix: '.' },
      { prefix: 'Podczas wycieczki z ciekawością spotykamy ', suffix: '.' },
    ];
  } else if (entry.gender === 'fem') {
    mianTemplates = [
      { prefix: 'Na pięknej ilustracji w książce widnieje ', suffix: '.' },
      { prefix: 'W sobotniej czytance ważną rolę odgrywa ', suffix: '.' },
      { prefix: 'Na tym kolorowym obrazku znajduje się ', suffix: '.' },
      { prefix: 'Przed nami na rysunku pojawia się ', suffix: '.' },
    ];
    dopTemplates = [
      { prefix: 'Na sąsiednim rysunku tym razem nie ma ', suffix: '!' },
      { prefix: 'Na pustej kartce papieru jeszcze brakuje ', suffix: '!' },
      { prefix: 'W tej części opowiadania nigdzie nie widać ', suffix: '!' },
      { prefix: 'Gdy patrzymy na drugie zdjęcie, nie ma tam ', suffix: '!' },
    ];
    bierTemplates = [
      { prefix: 'Kredkami w zeszycie starannie rysuję ', suffix: '.' },
      { prefix: 'Na barwnym obrazku od razu zauważam ', suffix: '.' },
      { prefix: 'Podczas zajęć z polskiego opisujemy ', suffix: '.' },
      { prefix: 'W nowej książce z obrazkami oglądam ', suffix: '.' },
    ];
  } else if (entry.gender === 'neut') {
    mianTemplates = [
      { prefix: 'Na środku kolorowego obrazka widnieje ', suffix: '.' },
      { prefix: 'W dzisiejszej czytance na lekcji pojawia się ', suffix: '.' },
      { prefix: 'Na pięknej fotografii w podręczniku jest ', suffix: '.' },
      { prefix: 'Na pierwszym planie rysunku znajduje się ', suffix: '.' },
    ];
    dopTemplates = [
      { prefix: 'Na tym drugim rysunku wcale nie ma ', suffix: '!' },
      { prefix: 'W tej części naszej historyjki brakuje ', suffix: '!' },
      { prefix: 'Na pustej kartce obok jeszcze nie widać ', suffix: '!' },
      { prefix: 'Gdy zasłonimy obrazek, nie ma na nim ', suffix: '!' },
    ];
    bierTemplates = [
      { prefix: 'Na ładnej ilustracji z ciekawością oglądam ', suffix: '.' },
      { prefix: 'W szkolnym zeszycie kolorowo rysuję ', suffix: '.' },
      { prefix: 'Na początku opowiadania uczniowie opisują ', suffix: '.' },
      { prefix: 'Na kolorowym zdjęciu od razu dostrzegam ', suffix: '.' },
    ];
  } else {
    // masc_inanim
    mianTemplates = [
      { prefix: 'Na kolorowej ilustracji w książce widnieje ', suffix: '.' },
      { prefix: 'W dzisiejszej czytance szkolnej pojawia się ', suffix: '.' },
      { prefix: 'Na tym dużym zdjęciu znajduje się ', suffix: '.' },
      { prefix: 'W naszej sobotniej zagadce ukrył się ', suffix: '.' },
    ];
    dopTemplates = [
      { prefix: 'Na tej drugiej stronie wcale nie ma ', suffix: '!' },
      { prefix: 'Na pustej kartce papieru jeszcze brakuje ', suffix: '!' },
      { prefix: 'Rozglądam się po obrazku, ale nie widać ', suffix: '!' },
      { prefix: 'W tej krótkiej historyjce dzisiaj nie ma ', suffix: '!' },
    ];
    bierTemplates = [
      { prefix: 'Na kolorowym zdjęciu od razu widzę ', suffix: '.' },
      { prefix: 'W pracy plastycznej starannie maluję ', suffix: '.' },
      { prefix: 'W książeczce z obrazkami oglądam dzisiaj ', suffix: '.' },
      { prefix: 'Podczas opowiadania historii uczniowie opisują ', suffix: '.' },
    ];
  }

  const mian = mianTemplates[idx];
  const dop = dopTemplates[(idx + 1) % dopTemplates.length];
  const bier = bierTemplates[(idx + 2) % bierTemplates.length];

  return {
    mianownik: buildChallenge(entry.m, mian.prefix, mian.suffix, 'a'),
    dopelniacz: buildChallenge(entry.d, dop.prefix, dop.suffix, 'i'),
    biernik: buildChallenge(entry.b, bier.prefix, bier.suffix, 'ę'),
  };
}

/**
 * Generates an array of individual, shuffled sentence challenges for the "Cases" game.
 * Each challenge asks the child to fill in the missing letters for a word stem in a sentence.
 *
 * Words and grammatical cases (Mianownik, Dopełniacz, Biernik) are mixed and shuffled!
 */
export function generateDeclensionLetterChallenges(
  inputWords: { word: string; hint?: string }[] | string[]
): DeclensionLetterChallenge[] {
  // Normalized word list
  const wordEntries: { word: string; hint?: string }[] = (inputWords || []).map((item) => {
    if (typeof item === 'string') {
      return { word: item };
    }
    return item;
  });

  const words = wordEntries.length > 0 ? wordEntries : [{ word: 'TELEFON' }, { word: 'PRALKA' }, { word: 'KURTKA' }];

  const allChallenges: DeclensionLetterChallenge[] = [];
  const cases: DeclensionCaseType[] = ['mianownik', 'dopelniacz', 'biernik'];

  const caseMeta: Record<DeclensionCaseType, { name: string; question: string }> = {
    mianownik: { name: 'Mianownik', question: 'Kto? Co?' },
    dopelniacz: { name: 'Dopełniacz', question: 'Kogo? Czego nie ma?' },
    biernik: { name: 'Biernik', question: 'Kogo? Co widzę?' },
  };

  words.forEach((entry, wordIndex) => {
    const upper = cleanWord(entry.word).toUpperCase();
    const challengeSet = CURATED_CASE_CHALLENGES[upper] || generateFallbackChallenges(entry.word);

    cases.forEach((cType) => {
      const cData = challengeSet[cType];
      if (cData && cData.missing.length > 0) {
        allChallenges.push({
          id: `case-ch-${upper}-${cType}-${wordIndex}`,
          baseWord: upper,
          caseType: cType,
          caseName: caseMeta[cType].name,
          caseQuestion: caseMeta[cType].question,
          sentencePrefix: cData.prefix,
          wordStem: cData.stem,
          missingLetters: cData.missing,
          sentenceSuffix: cData.suffix,
          fullWord: cData.fullWord,
          fullSentence: cData.fullSentence,
          hint: entry.hint,
          letterChoices: createLetterChoices(cData.missing),
        });
      }
    });
  });

  // Shuffle the challenges thoroughly so words and cases are mixed!
  const shuffledChallenges = shuffle(allChallenges);

  // Pick up to 10-12 diverse challenges per round (or all if <= 10)
  const maxChallenges = Math.min(shuffledChallenges.length, Math.max(8, words.length * 2));
  return shuffledChallenges.slice(0, maxChallenges);
}

