import type { SongLine, SongWord } from "@/types/song";

// Transcript as provided by the school, in the same order. Repeated lines are
// defined once and reused.

const TODO: SongWord = { meaning: "όλο, κάθε", here: "«todo aquel que»: όποιος" };
const AQUEL: SongWord = { meaning: "εκείνος", here: "«todo aquel que»: όποιος" };
const PIENSE: SongWord = { base: "pensar", meaning: "σκέφτομαι, πιστεύω", here: "πιστεύει (υποτακτική)" };
const HAY_QUE: SongWord = { base: "haber", meaning: "υπάρχει", here: "«hay que»: πρέπει να" };
const HAY: SongWord = { base: "haber", meaning: "υπάρχει", here: "υπάρχει" };
const QUE_MUST: SongWord = { meaning: "που, ότι", here: "μέρος του «hay que» / «tiene que»: πρέπει να" };
const SOLO_ALONE: SongWord = { meaning: "μόνος, μόνο", here: "μόνος" };
const SOLO_ONLY: SongWord = { meaning: "μόνος, μόνο", here: "μόνο" };
const AY: SongWord = { meaning: "αχ! (επιφώνημα)" };
const LLORAR: SongWord = { meaning: "κλαίω", here: "να κλαις" };
const CARNAVAL: SongWord = { meaning: "καρναβάλι" };
const VIVIR: SongWord = { meaning: "ζω", here: "να ζεις" };
const CANTANDO: SongWord = { base: "cantar", meaning: "τραγουδώ", here: "τραγουδώντας" };
const OH: SongWord = { meaning: "ω! (επιφώνημα)" };
const CRUEL: SongWord = { meaning: "σκληρός", here: "σκληρή" };
const NUNCA: SongWord = { meaning: "ποτέ" };
const ESTA_IS: SongWord = { base: "estar", meaning: "είμαι, βρίσκομαι", here: "είναι" };

const PARA_FOR: SongWord = { meaning: "για, για να", here: "για" };
const AQUELLOS: SongWord = { base: "aquel", meaning: "εκείνος", here: "«aquellos que»: όσοι" };
const NOS: SongWord = { meaning: "εμάς, μας", here: "μας" };
const WUA: SongWord = { meaning: "επιφώνημα της Celia Cruz" };

const desigual: SongLine = {
  es: "Todo aquel que piense que la vida es desigual",
  el: "Όποιος πιστεύει πως η ζωή είναι άδικη",
  words: {
    todo: TODO,
    aquel: AQUEL,
    piense: PIENSE,
    desigual: { meaning: "άνισος, άδικος", here: "άδικη" },
  },
};

const noEsAsi: SongLine = {
  es: "Tiene que saber que no es así",
  el: "Πρέπει να ξέρει πως δεν είναι έτσι",
  words: {
    tiene: { base: "tener", meaning: "έχω", here: "«tiene que»: πρέπει να" },
    que: { meaning: "που, ότι", here: "«tiene que»: πρέπει να. Το δεύτερο: πως" },
    saber: { meaning: "ξέρω", here: "να ξέρει" },
  },
};

const hermosura: SongLine = {
  es: "Que la vida es una hermosura, hay que vivirla",
  el: "Πως η ζωή είναι μια ομορφιά, πρέπει να τη ζεις",
  words: {
    hermosura: { meaning: "ομορφιά" },
    que: { meaning: "που, ότι", here: "πως. Το δεύτερο, στο «hay que»: πρέπει να" },
    hay: HAY_QUE,
    vivirla: { base: "vivir + la", meaning: "να τη ζεις" },
  },
};

const estaSolo: SongLine = {
  es: "Todo aquel que piense que está solo y que está mal",
  el: "Όποιος πιστεύει πως είναι μόνος και πως δεν πάει καλά",
  words: {
    todo: TODO,
    aquel: AQUEL,
    piense: PIENSE,
    está: ESTA_IS,
    solo: SOLO_ALONE,
    mal: { meaning: "άσχημα", here: "«está mal»: δεν πάει καλά" },
  },
};

const nadieSolo: SongLine = {
  es: "Que en la vida no hay nadie solo, siempre hay alguien",
  el: "Πως στη ζωή κανείς δεν είναι μόνος, πάντα υπάρχει κάποιος",
  words: {
    hay: HAY,
    nadie: { meaning: "κανείς" },
    solo: SOLO_ALONE,
    alguien: { meaning: "κάποιος" },
  },
};

const noLlorar: SongLine = {
  es: "Ay, no hay que llorar (no hay que llorar)",
  el: "Αχ, δεν πρέπει να κλαις (δεν πρέπει να κλαις)",
  words: { ay: AY, hay: HAY_QUE, que: QUE_MUST, llorar: LLORAR },
};

const noLlorarOh: SongLine = {
  es: "Oh-oh-oh, ay, no hay que llorar (no hay que llorar)",
  el: "Ω-ω-ω, αχ, δεν πρέπει να κλαις (δεν πρέπει να κλαις)",
  words: { oh: OH, ay: AY, hay: HAY_QUE, que: QUE_MUST, llorar: LLORAR },
};

const unCarnaval: SongLine = {
  es: "Que la vida es un carnaval",
  el: "Γιατί η ζωή είναι ένα καρναβάλι",
  words: {
    que: { meaning: "που, ότι", here: "γιατί" },
    carnaval: CARNAVAL,
  },
};

const masBello: SongLine = {
  es: "Y es más bello vivir cantando",
  el: "Και είναι πιο όμορφο να ζεις τραγουδώντας",
  words: {
    más: { meaning: "πιο, περισσότερο", here: "πιο" },
    bello: { meaning: "όμορφος", here: "όμορφο" },
    vivir: VIVIR,
    cantando: CANTANDO,
  },
};

const penas: SongLine = {
  es: "Y las penas se van cantando",
  el: "Και οι στεναχώριες φεύγουν με τραγούδι",
  words: {
    las: { meaning: "οι (άρθρο θηλυκού, πληθυντικός)" },
    penas: { base: "pena", meaning: "στεναχώρια, καημός", here: "στεναχώριες" },
    se: { meaning: "τον εαυτό του (αυτοπαθής αντωνυμία)", here: "«se van»: φεύγουν" },
    van: { base: "irse", meaning: "φεύγω", here: "«se van»: φεύγουν" },
    cantando: CANTANDO,
  },
};

const cruel: SongLine = {
  es: "Todo aquel que piense que la vida siempre es cruel",
  el: "Όποιος πιστεύει πως η ζωή είναι πάντα σκληρή",
  words: {
    todo: TODO,
    aquel: AQUEL,
    piense: PIENSE,
    cruel: CRUEL,
  },
};

const momentos: SongLine = {
  es: "Que tan solo hay momentos malos y todo pasa",
  el: "Πως υπάρχουν απλώς κακές στιγμές, και όλα περνάνε",
  words: {
    tan: { meaning: "τόσο", here: "«tan solo»: απλώς, μόνο" },
    solo: { meaning: "μόνος, μόνο", here: "«tan solo»: απλώς, μόνο" },
    hay: HAY,
    momentos: { base: "momento", meaning: "στιγμή", here: "στιγμές" },
    malos: { base: "malo", meaning: "κακός", here: "κακές" },
    todo: { meaning: "όλο, όλα", here: "όλα" },
    pasa: { base: "pasar", meaning: "περνάω, συμβαίνω", here: "περνάνε" },
  },
};

const cambiar: SongLine = {
  es: "Todo aquel que piense que esto nunca va a cambiar",
  el: "Όποιος πιστεύει πως αυτό δεν θα αλλάξει ποτέ",
  words: {
    todo: TODO,
    aquel: AQUEL,
    piense: PIENSE,
    esto: { meaning: "αυτό" },
    nunca: NUNCA,
    va: { base: "ir", meaning: "πηγαίνω", here: "«va a»: θα" },
    a: { meaning: "σε, προς", here: "«va a»: θα" },
    cambiar: { meaning: "αλλάζω", here: "αλλάξει" },
  },
};

const buenaCara: SongLine = {
  es: "Y al mal tiempo, buena cara, y todo cambia",
  el: "Στις αναποδιές, χαμόγελο, και όλα αλλάζουν",
  words: {
    al: { base: "a + el", meaning: "στον, προς τον" },
    mal: { base: "malo", meaning: "κακός", here: "«al mal tiempo, buena cara»: στις αναποδιές, χαμόγελο" },
    tiempo: { meaning: "χρόνος, καιρός", here: "καιρός" },
    buena: { base: "bueno", meaning: "καλός", here: "καλή" },
    cara: { meaning: "πρόσωπο, όψη", here: "διάθεση, μούτρα" },
    todo: { meaning: "όλο, όλα", here: "όλα" },
    cambia: { base: "cambiar", meaning: "αλλάζω", here: "αλλάζουν" },
  },
};

const reir: SongLine = {
  es: "Carnaval, es para reír",
  el: "Καρναβάλι, είναι για να γελάς",
  words: { carnaval: CARNAVAL, reír: { meaning: "γελάω", here: "να γελάς" } },
};

const gozar: SongLine = {
  es: "No hay que llorar, para gozar",
  el: "Δεν πρέπει να κλαις, είναι για να χαίρεσαι",
  words: {
    hay: HAY_QUE,
    que: QUE_MUST,
    llorar: LLORAR,
    gozar: { meaning: "χαίρομαι, απολαμβάνω", here: "να χαίρεσαι" },
  },
};

const disfrutar: SongLine = {
  es: "Carnaval, para disfrutar",
  el: "Καρναβάλι, για να το απολαμβάνεις",
  words: { carnaval: CARNAVAL, disfrutar: { meaning: "απολαμβάνω", here: "να απολαμβάνεις" } },
};

const vivirCantando: SongLine = {
  es: "Hay que vivir cantando",
  el: "Πρέπει να ζεις τραγουδώντας",
  words: { hay: HAY_QUE, que: QUE_MUST, vivir: VIVIR, cantando: CANTANDO },
};

const laVida: SongLine = {
  es: "Carnaval, la vida es un carnaval",
  el: "Καρναβάλι, η ζωή είναι ένα καρναβάλι",
  words: { carnaval: CARNAVAL },
};

const todosCantar: SongLine = {
  es: "No hay que llorar, todos podemos cantar",
  el: "Δεν πρέπει να κλαις, όλοι μπορούμε να τραγουδήσουμε",
  words: {
    hay: HAY_QUE,
    que: QUE_MUST,
    llorar: LLORAR,
    todos: { meaning: "όλοι" },
    podemos: { base: "poder", meaning: "μπορώ", here: "μπορούμε" },
    cantar: { meaning: "τραγουδώ", here: "να τραγουδήσουμε" },
  },
};

const senores: SongLine = {
  es: "Carnaval, ay, señores",
  el: "Καρναβάλι, αχ, κύριοι",
  words: {
    carnaval: CARNAVAL,
    ay: AY,
    señores: { base: "señor", meaning: "κύριος", here: "κύριοι" },
  },
};

const aquelQuePiense: SongLine = {
  es: "Carnaval, todo aquel que piense",
  el: "Καρναβάλι, όποιος πιστεύει",
  words: { carnaval: CARNAVAL, todo: TODO, aquel: AQUEL, piense: PIENSE },
};

const vidaCruel: SongLine = {
  es: "No hay que llorar, que la vida es cruel",
  el: "Δεν πρέπει να κλαις, (όποιος πιστεύει) πως η ζωή είναι σκληρή",
  words: {
    hay: HAY_QUE,
    llorar: LLORAR,
    que: { meaning: "που, ότι", here: "«hay que»: πρέπει να. Το δεύτερο: πως" },
    cruel: CRUEL,
  },
};

const nuncaSolo: SongLine = {
  es: "Carnaval, nunca estará solo",
  el: "Καρναβάλι, ποτέ δεν θα είναι μόνος",
  words: {
    carnaval: CARNAVAL,
    nunca: NUNCA,
    estará: { base: "estar", meaning: "είμαι, βρίσκομαι", here: "θα είναι" },
    solo: SOLO_ALONE,
  },
};

const diosEsta: SongLine = {
  es: "Hay que vivir cantando, Dios está con él",
  el: "Πρέπει να ζεις τραγουδώντας, ο Θεός είναι μαζί του",
  words: {
    hay: HAY_QUE,
    que: QUE_MUST,
    vivir: VIVIR,
    cantando: CANTANDO,
    dios: { meaning: "Θεός" },
    está: ESTA_IS,
    él: { meaning: "αυτός", here: "«con él»: μαζί του" },
  },
};

const quejan: SongLine = {
  es: "Para aquellos que se quejan tanto (¡wua!)",
  el: "Για όσους παραπονιούνται τόσο πολύ (¡wua!)",
  words: {
    para: PARA_FOR,
    aquellos: AQUELLOS,
    se: { meaning: "τον εαυτό του (αυτοπαθής αντωνυμία)", here: "μέρος του «quejarse»: παραπονιέμαι" },
    quejan: { base: "quejarse", meaning: "παραπονιέμαι", here: "παραπονιούνται" },
    tanto: { meaning: "τόσο", here: "τόσο πολύ" },
    wua: WUA,
  },
};

const critican: SongLine = {
  es: "Para aquellos que solo critican (¡wua!)",
  el: "Για όσους μόνο κατακρίνουν (¡wua!)",
  words: {
    para: PARA_FOR,
    aquellos: AQUELLOS,
    solo: SOLO_ONLY,
    critican: { base: "criticar", meaning: "κατακρίνω", here: "κατακρίνουν" },
    wua: WUA,
  },
};

const armas: SongLine = {
  es: "Para aquellos que usan las armas (¡wua!)",
  el: "Για όσους πιάνουν τα όπλα (¡wua!)",
  words: {
    para: PARA_FOR,
    aquellos: AQUELLOS,
    usan: { base: "usar", meaning: "χρησιμοποιώ", here: "χρησιμοποιούν" },
    las: { meaning: "οι (άρθρο θηλυκού, πληθυντικός)", here: "τα" },
    armas: { base: "arma", meaning: "όπλο", here: "όπλα" },
    wua: WUA,
  },
};

const contaminen: SongLine = {
  es: "Para aquellos que nos contaminen (¡wua!)",
  el: "Για όσους μας μολύνουν (¡wua!)",
  words: {
    para: PARA_FOR,
    aquellos: AQUELLOS,
    nos: NOS,
    contaminen: { base: "contaminar", meaning: "μολύνω", here: "μολύνουν" },
    wua: WUA,
  },
};

const guerra: SongLine = {
  es: "Para aquellos que hacen la guerra (¡wua!)",
  el: "Για όσους κάνουν πόλεμο (¡wua!)",
  words: {
    para: PARA_FOR,
    aquellos: AQUELLOS,
    hacen: { base: "hacer", meaning: "κάνω", here: "κάνουν" },
    guerra: { meaning: "πόλεμος", here: "πόλεμο" },
    wua: WUA,
  },
};

const pecando: SongLine = {
  es: "Para aquellos que viven pecando (¡wua!)",
  el: "Για όσους ζουν μέσα στην αμαρτία (¡wua!)",
  words: {
    para: PARA_FOR,
    aquellos: AQUELLOS,
    viven: { base: "vivir", meaning: "ζω", here: "ζουν" },
    pecando: { base: "pecar", meaning: "αμαρτάνω", here: "αμαρτάνοντας" },
    wua: WUA,
  },
};

const maltratan: SongLine = {
  es: "Para aquellos que nos maltratan (¡wua!)",
  el: "Για όσους μας κακομεταχειρίζονται (¡wua!)",
  words: {
    para: PARA_FOR,
    aquellos: AQUELLOS,
    nos: NOS,
    maltratan: { base: "maltratar", meaning: "κακομεταχειρίζομαι", here: "κακομεταχειρίζονται" },
    wua: WUA,
  },
};

const contagian: SongLine = {
  es: "Para aquellos que nos contagian (¡wua!)",
  el: "Για όσους μας κολλάνε αρρώστιες (¡wua!)",
  words: {
    para: PARA_FOR,
    aquellos: AQUELLOS,
    nos: NOS,
    contagian: { base: "contagiar", meaning: "μεταδίδω (αρρώστια)", here: "μεταδίδουν" },
    wua: WUA,
  },
};

const CHORUS = [
  noLlorar,
  unCarnaval,
  masBello,
  noLlorarOh,
  unCarnaval,
  penas,
  noLlorarOh,
  unCarnaval,
  masBello,
  noLlorarOh,
  unCarnaval,
  penas,
];

export const carnavalLyrics: SongLine[] = [
  desigual,
  noEsAsi,
  hermosura,
  estaSolo,
  noEsAsi,
  nadieSolo,
  ...CHORUS,
  cruel,
  noEsAsi,
  momentos,
  cambiar,
  noEsAsi,
  buenaCara,
  ...CHORUS,
  reir,
  gozar,
  disfrutar,
  vivirCantando,
  laVida,
  todosCantar,
  senores,
  vivirCantando,
  aquelQuePiense,
  vidaCruel,
  nuncaSolo,
  diosEsta,
  quejan,
  critican,
  armas,
  contaminen,
  guerra,
  pecando,
  maltratan,
  contagian,
];
