'use strict';
/*
 * Príprava na písomku z prvouky. Úlohy sú len z učiva v „Zápisníku cestovateľov“:
 * kostra, svaly, záchranná zdravotná služba, hasiči, polícia, povolania ľudí.
 *
 * Kým platí EXAM (do dňa `until` vrátane), dá sa učiť len Prvouka a berie úlohy odtiaľto.
 * Ostatné hry sú zamknuté („Pripravuj sa na prvouku“) a Prvouka nemá obmedzenie počtu úloh.
 *
 * type 'text':     vety, chýbajúce slovo je v {zložených zátvorkách}
 * type 'skeleton': obrázok kostry, poradie answers zodpovedá miestam na obrázku
 * type 'cards':    kartičky (ikonka + popis), ku každej sa priradí slovo alebo číslo
 * type 'quiz':     otázky s možnosťami, vždy len jedna správna (a = index správnej možnosti);
 *                  v jednom kole sa dá QUIZ_ROUND otázok, najprv tie, ktoré ešte nevie
 * Pri doplňovačkách je slov presne toľko, koľko je medzier (žiadne chytáky), a v úlohe sa neopakujú.
 */
const EXAM = {
  until: '2026-12-13',            // posledný deň prípravy; 14. 12. 2026 (deň písomky) bol režim zrušený
  dateText: 'V pondelok 14. 12.', // ako sa termín vypíše deťom
  QUIZ_ROUND: 5,
};

const EXAM_TASKS = [
  // ---------- Kostra ----------
  {
    id: 'x-kostra', title: 'Kostra – opora tela', icon: '🦴', type: 'text',
    items: [
      'Kostra je {oporou} nášho tela.',
      'Kostra človeka je zložená z {kostí}.',
      'Kosti sú navzájom pospájané {kĺbmi}.',
      'Kĺb je miesto spojenia kostí, ktoré umožňuje {pohyb} človeka.',
      'Kosti rastú spolu s človekom až do {dospelosti}.',
    ],
  },
  {
    id: 'x-kostra2', title: 'Časti kostry a zlomenina', icon: '🩻', type: 'text',
    items: [
      'Chrbtica je zložená zo {stavcov}.',
      'Medzi časti kostry patrí lebka, chrbtica, {rebrá}, ramenná a stehenná kosť.',
      'Kosti sa môžu {zlomiť}.',
      'Zlomená kosť sa volá {zlomenina}.',
      'Zlomená kosť sa späť {zrastie}.',
    ],
  },
  {
    id: 'x-kostra-obr', title: 'Pomenuj časti kostry', icon: '💀', type: 'skeleton',
    answers: ['lebka', 'rebrá', 'chrbtica', 'ramenná kosť', 'stehenná kosť'],
  },
  // ---------- Svaly ----------
  {
    id: 'x-svaly', title: 'Svaly', icon: '💪', type: 'text',
    items: [
      'Svaly sa upínajú na {kosti}.',
      'Od svalov závisí každý {pohyb} nášho tela.',
      'Chôdzu, úsmev, hryzenie a hovorenie vieme ovládať {vôľou}.',
      'Pohyb {srdca} a pohyb čriev ovládať nevieme.',
      'Svaly rastú, vyvíjajú sa a {silnejú} tak, ako človek rastie.',
    ],
  },
  {
    id: 'x-svaly2', title: 'Zdravé svaly a kosti', icon: '🏃', type: 'text',
    items: [
      'Aby sa svaly aj kostra dobre vyvíjali, treba pravidelne {cvičiť}.',
      'Treba sa tiež {zdravo} stravovať.',
      'Pohyb {čriev} neovládame vôľou.',
      'Medzi pohyby, ktoré ovládame vôľou, patrí aj {úsmev}.',
    ],
  },
  // ---------- Kto nám pomáha ----------
  {
    id: 'x-zachranka', title: 'Záchranná zdravotná služba', icon: '🚑', type: 'text',
    items: [
      'Úlohou záchrannej zdravotnej služby je poskytnúť ľuďom okamžitú zdravotnú {starostlivosť}.',
      'Záchranku voláme, keď sme {svedkom} vážnej udalosti.',
      'Napríklad keď je v ohrození ľudský {život}, pri vážnom úraze alebo nehode.',
      'Telefónne číslo záchrannej zdravotnej služby je {155}.',
      'Jednotné európske číslo tiesňovej linky je {112}.',
    ],
  },
  {
    id: 'x-hasici', title: 'Hasiči', icon: '🚒', type: 'text',
    items: [
      'Hlavnou úlohou hasičov je hasenie {požiarov}.',
      'Hasiči pomáhajú aj pri dopravných nehodách a pri {záplavách}.',
      'Pomáhajú aj vtedy, keď unikajú nebezpečné {látky}.',
      'Hasiči spolupracujú s policajtmi, záchranármi, vojakmi a {dobrovoľníkmi}.',
      'Telefónne číslo na hasičov je {150}.',
    ],
  },
  {
    id: 'x-policia', title: 'Polícia', icon: '🚓', type: 'text',
    items: [
      'Úlohou polície je udržiavať {poriadok} a bezpečnosť v štáte.',
      'Polícia rieši {krádeže}, napadnutia a únosy.',
      'Polícia rieši aj dopravné {nehody}.',
      'Telefónne číslo na políciu je {158}.',
    ],
  },
  {
    id: 'x-cisla', title: 'Tiesňové čísla', icon: '☎️', type: 'cards',
    cards: [
      { icon: '🚑', label: 'Záchranná služba', a: '155' },
      { icon: '🚒', label: 'Hasiči', a: '150' },
      { icon: '🚓', label: 'Polícia', a: '158' },
      { icon: '🆘', label: 'Tiesňová linka v celej Európe', a: '112' },
    ],
  },
  {
    id: 'x-kto', title: 'Kto pomôže?', icon: '🦸', type: 'cards',
    cards: [
      { icon: '🔥', label: 'Horí dom', a: 'hasiči' },
      { icon: '🤕', label: 'Niekto sa vážne zranil', a: 'záchranka' },
      { icon: '👜', label: 'Niekto ukradol tašku', a: 'polícia' },
    ],
  },
  // ---------- Povolania ----------
  {
    id: 'x-povolania', title: 'Povolania ľudí', icon: '👩‍⚕️', type: 'text',
    items: [
      'Povolanie je {činnosť}, ktorú človek vykonáva ako zamestnanie.',
      'Zamestnanie je práca, ktorú človek robí pre seba aj pre {druhých}.',
      'Za prácu dostáva peňažnú alebo inú {odmenu}.',
      'Na povolanie sa človek pripravuje učením alebo {štúdiom}.',
      'Povolaní je veľmi {veľa}.',
    ],
  },
  // ---------- Kvízy ----------
  {
    id: 'q-telo', title: 'Kvíz: kostra a svaly', icon: '🧠', type: 'quiz',
    questions: [
      { q: 'Čo je oporou nášho tela?', o: ['kostra', 'svaly', 'koža'], a: 0 },
      { q: 'Z čoho je zložená kostra?', o: ['z kostí', 'zo svalov', 'z kĺbov'], a: 0 },
      { q: 'Z čoho je zložená chrbtica?', o: ['zo stavcov', 'z rebier', 'z lebky'], a: 0 },
      { q: 'Ako sa volá miesto, kde sa spájajú kosti?', o: ['kĺb', 'stavec', 'sval'], a: 0 },
      { q: 'Dokedy rastú kosti?', o: ['až do dospelosti', 'len do 6 rokov', 'celý život'], a: 0 },
      { q: 'Ako sa volá zlomená kosť?', o: ['zlomenina', 'modrina', 'odrenina'], a: 0 },
      { q: 'Na čo sa upínajú svaly?', o: ['na kosti', 'na kožu', 'na vlasy'], a: 0 },
      { q: 'Od čoho závisí každý pohyb nášho tela?', o: ['od svalov', 'od vlasov', 'od zubov'], a: 0 },
      { q: 'Ktorý pohyb NEVIEME ovládať vôľou?', o: ['pohyb srdca', 'chôdza', 'úsmev'], a: 0 },
      { q: 'Ktorý pohyb VIEME ovládať vôľou?', o: ['hovorenie', 'pohyb srdca', 'pohyb čriev'], a: 0 },
      { q: 'Čo pomáha, aby sa svaly a kostra dobre vyvíjali?', o: ['cvičiť a zdravo jesť', 'celý deň sedieť', 'jesť veľa sladkostí'], a: 0 },
      { q: 'Ktorá kosť je v nohe?', o: ['stehenná kosť', 'ramenná kosť', 'lebka'], a: 0 },
      { q: 'Ktorá kosť je v ruke?', o: ['ramenná kosť', 'stehenná kosť', 'chrbtica'], a: 0 },
    ],
  },
  {
    id: 'q-pomoc', title: 'Kvíz: kto nám pomáha', icon: '🚨', type: 'quiz',
    questions: [
      { q: 'Aké číslo má záchranná zdravotná služba?', o: ['155', '150', '158'], a: 0 },
      { q: 'Aké číslo majú hasiči?', o: ['150', '155', '158'], a: 0 },
      { q: 'Aké číslo má polícia?', o: ['158', '150', '155'], a: 0 },
      { q: 'Aké je jednotné európske číslo tiesňovej linky?', o: ['112', '911', '155'], a: 0 },
      { q: 'Čo je hlavnou úlohou hasičov?', o: ['hasenie požiarov', 'chytanie zlodejov', 'liečenie chorých'], a: 0 },
      { q: 'Čo je úlohou polície?', o: ['udržiavať poriadok a bezpečnosť', 'hasiť požiare', 'vyučovať v škole'], a: 0 },
      { q: 'Čo poskytuje záchranná zdravotná služba?', o: ['okamžitú zdravotnú starostlivosť', 'hasenie požiarov', 'opravu áut'], a: 0 },
      { q: 'Kedy voláme záchranku?', o: ['pri vážnom úraze', 'keď sa nudíme', 'keď prší'], a: 0 },
      { q: 'Kto rieši krádeže, napadnutia a únosy?', o: ['polícia', 'hasiči', 'záchranka'], a: 0 },
      { q: 'Kto pomáha pri záplavách a pri úniku nebezpečných látok?', o: ['hasiči', 'polícia', 'záchranka'], a: 0 },
      { q: 'S kým spolupracujú hasiči?', o: ['s policajtmi, záchranármi, vojakmi a dobrovoľníkmi', 's nikým', 'len s kuchármi'], a: 0 },
    ],
  },
  {
    id: 'q-povolania', title: 'Kvíz: povolania', icon: '👷', type: 'quiz',
    questions: [
      { q: 'Čo je povolanie?', o: ['činnosť, ktorú človek robí ako zamestnanie', 'hra cez prestávku', 'sviatok'], a: 0 },
      { q: 'Za čo človek pracuje v zamestnaní?', o: ['za peňažnú alebo inú odmenu', 'za známky v škole', 'za nič'], a: 0 },
      { q: 'Ako sa človek pripravuje na povolanie?', o: ['učením alebo štúdiom', 'spánkom', 'pozeraním rozprávok'], a: 0 },
      { q: 'Koľko povolaní existuje?', o: ['veľmi veľa', 'len tri', 'žiadne'], a: 0 },
      { q: 'Pre koho robí človek prácu v zamestnaní?', o: ['pre seba aj pre druhých', 'len pre zvieratá', 'pre nikoho'], a: 0 },
    ],
  },
  {
    id: 'q-pn', title: 'Pravda alebo nepravda?', icon: '✅', type: 'quiz', keep: true,
    questions: [
      { q: 'Kostra je zložená z kostí.', o: ['Pravda', 'Nepravda'], a: 0 },
      { q: 'Kosti rastú celý život, aj u dospelých.', o: ['Pravda', 'Nepravda'], a: 1 },
      { q: 'Zlomená kosť sa nikdy nezrastie.', o: ['Pravda', 'Nepravda'], a: 1 },
      { q: 'Kĺb umožňuje pohyb človeka.', o: ['Pravda', 'Nepravda'], a: 0 },
      { q: 'Pohyb srdca vieme ovládať vôľou.', o: ['Pravda', 'Nepravda'], a: 1 },
      { q: 'Úsmev vieme ovládať vôľou.', o: ['Pravda', 'Nepravda'], a: 0 },
      { q: 'Svaly sa upínajú na kosti.', o: ['Pravda', 'Nepravda'], a: 0 },
      { q: 'Chrbtica je zložená z rebier.', o: ['Pravda', 'Nepravda'], a: 1 },
      { q: 'Číslo na hasičov je 150.', o: ['Pravda', 'Nepravda'], a: 0 },
      { q: 'Číslo na políciu je 155.', o: ['Pravda', 'Nepravda'], a: 1 },
      { q: 'Číslo 112 je jednotné európske číslo tiesňovej linky.', o: ['Pravda', 'Nepravda'], a: 0 },
      { q: 'Hasiči pomáhajú aj pri dopravných nehodách.', o: ['Pravda', 'Nepravda'], a: 0 },
      { q: 'Polícia hasí požiare.', o: ['Pravda', 'Nepravda'], a: 1 },
      { q: 'Na povolanie sa človek pripravuje učením alebo štúdiom.', o: ['Pravda', 'Nepravda'], a: 0 },
    ],
  },
];

// kontrola: v doplňovačke sa slovo nesmie opakovať a pri kvíze musí existovať správna odpoveď
for (const ex of EXAM_TASKS) {
  const words = ex.type === 'text' ? ex.items.flatMap(s => [...s.matchAll(/\{([^}]+)\}/g)].map(m => m[1]))
    : ex.type === 'cards' ? ex.cards.map(c => c.a) : ex.type === 'skeleton' ? ex.answers : [];
  if (new Set(words).size !== words.length) console.warn('Písomka: opakujúce sa slovo v úlohe', ex.id);
  if (ex.type === 'quiz') for (const q of ex.questions) if (!q.o[q.a]) console.warn('Písomka: zlá odpoveď', ex.id, q.q);
}
