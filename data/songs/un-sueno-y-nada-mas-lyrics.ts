import type { SongLine, SongWord } from "@/types/song";
import { A_OBJECT } from "./common-words";

// Transcript as provided by the school. Only spelling was fixed ("encuentres",
// "aguantará", "tu corazón"). The video sings the last section a second time, so
// those lines are listed twice. Repeated lines are defined once and reused.

const SE_KNOW: SongWord = { base: "saber", meaning: "ξέρω" };
const YA: SongWord = { meaning: "ήδη, πια", here: "«ya no»: όχι πια" };
const ESTAS: SongWord = { base: "estar", meaning: "είμαι, βρίσκομαι", here: "είσαι εδώ" };
const QUISIERA: SongWord = { base: "querer", meaning: "θέλω", here: "θα ήθελα" };
const TU_YOUR: SongWord = { meaning: "σου (κτητικό)" };
const AMOR: SongWord = { meaning: "αγάπη, έρωτας" };
const CORAZON: SongWord = { meaning: "καρδιά" };
const DIA: SongWord = { meaning: "ημέρα", here: "«un día»: κάποια μέρα" };
const PODER: SongWord = { meaning: "μπορώ", here: "να μπορέσω" };
const VOLVERTE: SongWord = { base: "volver + te", meaning: "ξαναγυρίζω σε σένα", here: "«volverte a ver»: να σε ξαναδώ" };
const A_AGAIN: SongWord = { meaning: "σε, προς", here: "μέρος του «volver a», δεν μεταφράζεται" };
const VER: SongWord = { meaning: "βλέπω", here: "να δω" };
const NADA: SongWord = { meaning: "τίποτα" };
const MAS_ELSE: SongWord = { meaning: "πιο, περισσότερο", here: "«nada más»: τίποτα άλλο" };
const SUENO: SongWord = { meaning: "όνειρο, ύπνος", here: "όνειρο" };
const NINEZ: SongWord = { meaning: "παιδική ηλικία", here: "παιδικότητα, αθωότητα" };
const SIEMPRE: SongWord = { meaning: "πάντα" };

const veces: SongLine = {
  es: "A veces tengo ganas de volver a verte",
  el: "Κάποιες φορές θέλω πολύ να σε ξαναδώ",
  words: {
    a: { meaning: "σε, προς", here: "«a veces»: κάποιες φορές. Στο «volver a» δεν μεταφράζεται" },
    veces: { base: "vez", meaning: "φορά", here: "«a veces»: κάποιες φορές" },
    tengo: { base: "tener", meaning: "έχω" },
    ganas: { meaning: "όρεξη, διάθεση", here: "«tengo ganas de»: θέλω πολύ να" },
    volver: { meaning: "επιστρέφω", here: "«volver a» και ρήμα: ξανακάνω κάτι" },
    verte: { base: "ver + te", meaning: "να σε δω" },
  },
};

const imposible: SongLine = {
  es: "Y sé que es imposible porque ya no estás",
  el: "Και ξέρω πως είναι αδύνατο, γιατί δεν είσαι πια εδώ",
  words: {
    sé: SE_KNOW,
    imposible: { meaning: "αδύνατος", here: "αδύνατο" },
    ya: YA,
    estás: ESTAS,
  },
};

const cierto: SongLine = {
  es: "Quisiera que tu amor hubiera sido cierto",
  el: "Μακάρι η αγάπη σου να ήταν αληθινή",
  words: {
    quisiera: { base: "querer", meaning: "θέλω", here: "θα ήθελα, μακάρι" },
    tu: TU_YOUR,
    amor: AMOR,
    hubiera: { base: "haber", meaning: "έχω (βοηθητικό)", here: "«hubiera sido»: να ήταν" },
    sido: { base: "ser", meaning: "είμαι", here: "«hubiera sido»: να ήταν" },
    cierto: { meaning: "βέβαιος, αληθινός", here: "αληθινή" },
  },
};

const perder: SongLine = {
  es: "A veces en la vida hay que perder para ganar",
  el: "Κάποιες φορές στη ζωή πρέπει να χάσεις για να κερδίσεις",
  words: {
    a: { meaning: "σε, προς", here: "«a veces»: κάποιες φορές" },
    veces: { base: "vez", meaning: "φορά", here: "«a veces»: κάποιες φορές" },
    vida: { meaning: "ζωή" },
    hay: { base: "haber", meaning: "υπάρχει", here: "«hay que»: πρέπει να" },
    que: { meaning: "που, ότι", here: "«hay que»: πρέπει να" },
    perder: { meaning: "χάνω", here: "να χάσεις" },
    para: { meaning: "για, για να", here: "για να" },
    ganar: { meaning: "κερδίζω", here: "να κερδίσεις" },
  },
};

const yaNoEstas: SongLine = {
  es: "Sé que ya no estás",
  el: "Ξέρω πως δεν είσαι πια εδώ",
  words: { sé: SE_KNOW, ya: YA, estás: ESTAS },
};

const aquelAmor: SongLine = {
  es: "Que ya no existe más aquel amor",
  el: "Πως εκείνη η αγάπη δεν υπάρχει πια",
  words: {
    ya: YA,
    existe: { base: "existir", meaning: "υπάρχω", here: "υπάρχει" },
    más: { meaning: "πιο, περισσότερο", here: "«ya no ... más»: ποτέ ξανά, πια" },
    aquel: { meaning: "εκείνος", here: "εκείνη (η αγάπη)" },
    amor: AMOR,
  },
};

const jamas: SongLine = {
  es: "Que ya no volverá jamás",
  el: "Πως δεν θα γυρίσει ποτέ πια",
  words: {
    ya: YA,
    volverá: { base: "volver", meaning: "επιστρέφω", here: "θα επιστρέψει" },
    jamás: { meaning: "ποτέ" },
  },
};

const felicidad: SongLine = {
  es: "Y espero que donde tú estés encuentres la felicidad",
  el: "Κι ελπίζω, όπου κι αν είσαι, να βρεις την ευτυχία",
  words: {
    espero: { base: "esperar", meaning: "ελπίζω, περιμένω", here: "ελπίζω" },
    donde: { meaning: "όπου" },
    estés: { base: "estar", meaning: "είμαι, βρίσκομαι", here: "να βρίσκεσαι (υποτακτική)" },
    encuentres: { base: "encontrar", meaning: "βρίσκω", here: "να βρεις" },
    felicidad: { meaning: "ευτυχία" },
  },
};

const aguantara: SongLine = {
  es: "Y creo que mi corazón no aguantará",
  el: "Και νομίζω πως η καρδιά μου δεν θα αντέξει",
  words: {
    creo: { base: "creer", meaning: "πιστεύω, νομίζω", here: "νομίζω" },
    corazón: CORAZON,
    aguantará: { base: "aguantar", meaning: "αντέχω", here: "θα αντέξει" },
  },
};

const volverteAVer: SongLine = {
  es: "Pero quisiera un día poder, poder volverte a ver",
  el: "Όμως θα ήθελα μια μέρα να μπορέσω να σε ξαναδώ",
  words: {
    pero: { meaning: "αλλά, όμως" },
    quisiera: QUISIERA,
    día: DIA,
    poder: PODER,
    volverte: VOLVERTE,
    a: A_AGAIN,
    ver: VER,
  },
};

const instante: SongLine = {
  es: "Aunque un instante fuera y nada más",
  el: "Έστω για μια στιγμή και τίποτα άλλο",
  words: {
    aunque: { meaning: "αν και, έστω κι αν", here: "έστω κι αν" },
    instante: { meaning: "στιγμή" },
    fuera: { base: "ser", meaning: "είμαι", here: "«aunque fuera»: έστω κι αν ήταν" },
    nada: NADA,
    más: MAS_ELSE,
  },
};

const piel: SongLine = {
  es: "Acariciar tu piel, perderme en tu niñez",
  el: "Να χαϊδέψω το δέρμα σου, να χαθώ στην παιδικότητά σου",
  words: {
    acariciar: { meaning: "χαϊδεύω", here: "να χαϊδέψω" },
    tu: TU_YOUR,
    piel: { meaning: "δέρμα, επιδερμίδα" },
    perderme: { base: "perder + me", meaning: "να χαθώ" },
    niñez: NINEZ,
  },
};

const unSueno: SongLine = {
  es: "Que todo fuera un sueño y nada más",
  el: "Ας ήταν όλα ένα όνειρο και τίποτα άλλο",
  words: {
    que: { meaning: "που, ότι", here: "εδώ εκφράζει ευχή: ας" },
    todo: { meaning: "όλο, όλα", here: "όλα" },
    fuera: { base: "ser", meaning: "είμαι", here: "να ήταν" },
    sueño: SUENO,
    nada: NADA,
    más: MAS_ELSE,
  },
};

const otraVez: SongLine = {
  es: "Quisiera un día poder amarte, besarte otra vez",
  el: "Θα ήθελα μια μέρα να μπορέσω να σε αγαπήσω, να σε φιλήσω ξανά",
  words: {
    quisiera: QUISIERA,
    día: DIA,
    poder: PODER,
    amarte: { base: "amar + te", meaning: "να σε αγαπήσω" },
    besarte: { base: "besar + te", meaning: "να σε φιλήσω" },
    otra: { meaning: "άλλη", here: "«otra vez»: ξανά" },
    vez: { meaning: "φορά", here: "«otra vez»: ξανά" },
  },
};

const granSueno: SongLine = {
  es: "Quisiera un día volverte a ver porque hasta ahora solo eres un gran sueño y nada más",
  el: "Θα ήθελα μια μέρα να σε ξαναδώ, γιατί ως τώρα είσαι μόνο ένα μεγάλο όνειρο και τίποτα άλλο",
  words: {
    quisiera: QUISIERA,
    día: DIA,
    volverte: VOLVERTE,
    a: A_AGAIN,
    ver: VER,
    hasta: { meaning: "μέχρι" },
    ahora: { meaning: "τώρα" },
    solo: { meaning: "μόνο" },
    eres: { base: "ser", meaning: "είμαι", here: "είσαι" },
    gran: { base: "grande", meaning: "μεγάλος", here: "μεγάλο" },
    sueño: SUENO,
    nada: NADA,
    más: MAS_ELSE,
  },
};

const ilusion: SongLine = {
  es: "Porque eres tú siempre tú quien se roba mi ilusión",
  el: "Γιατί εσύ είσαι, πάντα εσύ, που μου κλέβεις τη λαχτάρα",
  words: {
    eres: { base: "ser", meaning: "είμαι", here: "είσαι" },
    siempre: SIEMPRE,
    quien: { meaning: "ποιος, αυτός που", here: "αυτός που" },
    se: { meaning: "τον εαυτό του (αυτοπαθής αντωνυμία)", here: "μέρος του «robarse»: κλέβει για τον εαυτό του" },
    roba: { base: "robar", meaning: "κλέβω", here: "κλέβει" },
    ilusión: { meaning: "ελπίδα, λαχτάρα, αυταπάτη", here: "λαχτάρα" },
  },
};

const hablarte: SongLine = {
  es: "Yo solo quiero hablarte, quiero por fin besarte, perderme en tu niñez",
  el: "Θέλω μόνο να σου μιλήσω, θέλω επιτέλους να σε φιλήσω, να χαθώ στην παιδικότητά σου",
  words: {
    yo: { meaning: "εγώ" },
    solo: { meaning: "μόνο" },
    hablarte: { base: "hablar + te", meaning: "να σου μιλήσω" },
    por: { meaning: "για, από", here: "«por fin»: επιτέλους" },
    fin: { meaning: "τέλος", here: "«por fin»: επιτέλους" },
    besarte: { base: "besar + te", meaning: "να σε φιλήσω" },
    perderme: { base: "perder + me", meaning: "να χαθώ" },
    tu: TU_YOUR,
    niñez: NINEZ,
  },
};

const robar: SongLine = {
  es: "Y amarte a ti, siempre a ti y robar tu corazón",
  el: "Και να αγαπήσω εσένα, πάντα εσένα, και να κλέψω την καρδιά σου",
  words: {
    amarte: { base: "amar + te", meaning: "να σε αγαπήσω" },
    a: A_OBJECT,
    ti: { meaning: "εσένα" },
    siempre: SIEMPRE,
    robar: { meaning: "κλέβω", here: "να κλέψω" },
    tu: TU_YOUR,
    corazón: CORAZON,
  },
};

const volverte: SongLine = {
  es: "Quisiera un día volverte a ver",
  el: "Θα ήθελα μια μέρα να σε ξαναδώ",
  words: { quisiera: QUISIERA, día: DIA, volverte: VOLVERTE, a: A_AGAIN, ver: VER },
};

const CHORUS = [yaNoEstas, aquelAmor, jamas, felicidad, aguantara];
// Each call is answered by "Quisiera un día poder amarte"
const ANSWERS = [granSueno, otraVez, ilusion, otraVez, hablarte, otraVez, robar, otraVez];

export const unSuenoLyrics: SongLine[] = [
  veces,
  imposible,
  cierto,
  perder,
  ...CHORUS,
  ...CHORUS,
  volverteAVer,
  instante,
  piel,
  unSueno,
  ...CHORUS,
  otraVez,
  ...ANSWERS,
  ...ANSWERS,
  volverte,
  otraVez,
  volverte,
  volverte,
];
