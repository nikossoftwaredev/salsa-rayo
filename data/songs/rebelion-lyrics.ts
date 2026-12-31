import type { SongLine, SongWord } from "@/types/song";

// Transcript as provided by the school, in the same order. Only spelling was
// fixed (accents, "rebela"). Repeated lines are defined once and reused.

const NEGRA: SongWord = {
  base: "negro",
  meaning: "μαύρος, μαύρη. Το «mi negra» λέγεται και χαϊδευτικά",
  here: "μαύρη",
};
const NEGRO: SongWord = { meaning: "μαύρος" };
const PRIETA: SongWord = {
  base: "prieto",
  meaning: "σκουρόχρωμος, μελαχρινός",
  here: "μελαχρινή, μαύρη",
};
const PEGUE: SongWord = {
  base: "pegar",
  meaning: "χτυπάω, κολλάω",
  here: "με το no: μη χτυπάτε (προστακτική ευγενείας)",
};
const LE_HER: SongWord = {
  meaning: "του, της, σας",
  here: "την (προαναγγέλλει ποια δέχεται την πράξη)",
};
const A_OBJECT: SongWord = {
  meaning: "σε, προς",
  here: "δείχνει ποιον αφορά η πράξη, δεν μεταφράζεται",
};
const LA_ACC: SongWord = { meaning: "η (άρθρο θηλυκού)", here: "τη" };
const EL_ALMA: SongWord = {
  meaning: "ο (άρθρο αρσενικού)",
  here: "η (το alma είναι θηλυκό αλλά παίρνει el)",
};
const ALMA: SongWord = { meaning: "ψυχή" };
const ESCUCHA: SongWord = { base: "escuchar", meaning: "ακούω", here: "με το se: ακούγεται" };
const VERJA: SongWord = { meaning: "κάγκελα, φράχτης", here: "φράχτη" };
const EN_AT: SongWord = { meaning: "σε, μέσα σε", here: "στον, στην" };
const CARTAGENA: SongWord = { meaning: "Καρταχένα, πόλη-λιμάνι της Κολομβίας" };
const HISTORIA: SongWord = { meaning: "ιστορία" };

const uh: SongLine = { es: "Uh", el: "Ου!", words: {} };
const eh: SongLine = { es: "Eh", el: "Ε!", words: {} };
const oye: SongLine = { es: "Oye", el: "Άκου!", words: {} };

const esclavitudPerpetua: SongLine = {
  es: "Esclavitud perpetua",
  el: "Ισόβια δουλεία",
  words: {
    esclavitud: { meaning: "δουλεία, σκλαβιά", here: "δουλεία" },
    perpetua: { base: "perpetuo", meaning: "αιώνιος, ισόβιος", here: "ισόβια" },
  },
};

const yAunSeEscucha: SongLine = {
  es: "Y aún se escucha en la verja",
  el: "Και ακόμα ακούγεται στον φράχτη",
  words: { escucha: ESCUCHA, en: EN_AT, la: { meaning: "η (άρθρο θηλυκού)", here: "στον" }, verja: VERJA },
};

const noLePegueAMiNegra: SongLine = {
  es: "No le pegue a mi negra",
  el: "Μη χτυπάτε τη μαύρη μου",
  words: { le: LE_HER, pegue: PEGUE, a: A_OBJECT, negra: NEGRA },
};

const noLePegueALaNegra: SongLine = {
  es: "No le pegue a la negra",
  el: "Μη χτυπάτε τη μαύρη",
  words: { le: LE_HER, pegue: PEGUE, a: A_OBJECT, la: LA_ACC, negra: NEGRA },
};

const sevenNos: SongLine = {
  es: "No no no no no no no",
  el: "Όχι όχι όχι όχι όχι όχι όχι",
  words: {},
};

const chambalaquete: SongLine = {
  es: "Chambalaquete",
  el: "Chambalaquete",
  words: { chambalaquete: { meaning: "επιφώνημα του ρυθμού, χωρίς καθαρή σημασία" } },
};

const noLoEnvenena: SongLine = {
  es: "No lo envenena",
  el: "Δεν τον δηλητηριάζει",
  words: {
    lo: { meaning: "τον, το" },
    envenena: { base: "envenenar", meaning: "δηλητηριάζω", here: "δηλητηριάζει" },
  },
};

const noLePegueALa: SongLine = {
  es: "No le pegue a la",
  el: "Μη χτυπάτε τη...",
  words: { le: LE_HER, pegue: PEGUE, a: A_OBJECT, la: LA_ACC },
};

const queElAlma: SongLine = {
  es: "Que el alma",
  el: "Που η ψυχή",
  words: { que: { meaning: "που, ότι", here: "που" }, el: EL_ALMA, alma: ALMA },
};

export const rebelionLyrics: SongLine[] = [
  {
    es: "Quiero contarle mi hermano un pedacito de la historia negra",
    el: "Θέλω να σου πω, αδερφέ μου, ένα κομματάκι της μαύρης ιστορίας",
    words: {
      quiero: { base: "querer", meaning: "θέλω, αγαπώ", here: "θέλω" },
      contarle: { base: "contar + le", meaning: "διηγούμαι σε κάποιον", here: "να σου διηγηθώ" },
      hermano: { meaning: "αδερφός", here: "αδερφέ" },
      pedacito: { base: "pedazo", meaning: "κομμάτι (-ito: υποκοριστικό)", here: "κομματάκι" },
      de: { meaning: "από, του / της", here: "της" },
      la: { meaning: "η (άρθρο θηλυκού)", here: "της" },
      historia: HISTORIA,
      negra: { ...NEGRA, here: "μαύρης" },
    },
  },
  {
    es: "De la historia nuestra caballero",
    el: "Της δικής μας ιστορίας, κύριε",
    words: {
      de: { meaning: "από, του / της", here: "της" },
      la: { meaning: "η (άρθρο θηλυκού)", here: "της" },
      historia: HISTORIA,
      nuestra: { base: "nuestro", meaning: "δικός μας", here: "δικής μας" },
      caballero: { meaning: "κύριος, ιππότης", here: "κύριε (προς τον ακροατή)" },
    },
  },
  {
    es: "Y dice así",
    el: "Και λέει έτσι",
    words: {
      dice: { base: "decir", meaning: "λέω", here: "λέει" },
      así: { meaning: "έτσι" },
    },
  },
  uh,
  {
    es: "Dice",
    el: "Λέει",
    words: { dice: { base: "decir", meaning: "λέω", here: "λέει" } },
  },
  {
    es: "En los años mil seiscientos",
    el: "Στα χρόνια του χίλια εξακόσια",
    words: {
      en: { meaning: "σε, μέσα σε", here: "στα" },
      los: { meaning: "οι (άρθρο αρσενικού πληθυντικού)", here: "τα" },
      años: { base: "año", meaning: "χρόνος, έτος", here: "χρόνια" },
      mil: { meaning: "χίλια" },
      seiscientos: { meaning: "εξακόσια" },
    },
  },
  {
    es: "Cuando el tirano mandó",
    el: "Όταν κυβερνούσε ο τύραννος",
    words: {
      tirano: { meaning: "τύραννος" },
      mandó: { base: "mandar", meaning: "διατάζω, στέλνω", here: "κυβέρνησε, διέταζε" },
    },
  },
  {
    es: "Las calles de Cartagena aquella historia vivió",
    el: "Οι δρόμοι της Καρταχένα έζησαν εκείνη την ιστορία",
    words: {
      las: { meaning: "οι (άρθρο θηλυκού πληθυντικού)", here: "οι" },
      calles: { base: "calle", meaning: "δρόμος", here: "δρόμοι" },
      de: { meaning: "από, του / της", here: "της" },
      cartagena: CARTAGENA,
      aquella: { base: "aquel", meaning: "εκείνος", here: "εκείνη" },
      historia: HISTORIA,
      vivió: { base: "vivir", meaning: "ζω", here: "έζησε" },
    },
  },
  {
    es: "Cuando aquí llegaban esos negreros",
    el: "Όταν έφταναν εδώ εκείνοι οι δουλέμποροι",
    words: {
      aquí: { meaning: "εδώ" },
      llegaban: { base: "llegar", meaning: "φτάνω", here: "έφταναν" },
      esos: { base: "ese", meaning: "αυτός εκεί", here: "εκείνοι" },
      negreros: { base: "negrero", meaning: "δουλέμπορος", here: "δουλέμποροι" },
    },
  },
  {
    es: "Africanos en cadenas besaban mi tierra",
    el: "Αφρικανοί με αλυσίδες φιλούσαν τη γη μου",
    words: {
      africanos: { base: "africano", meaning: "Αφρικανός", here: "Αφρικανοί" },
      en: { meaning: "σε, μέσα σε", here: "με, μέσα σε" },
      cadenas: { base: "cadena", meaning: "αλυσίδα", here: "αλυσίδες" },
      besaban: { base: "besar", meaning: "φιλάω", here: "φιλούσαν" },
      tierra: { meaning: "γη, χώμα, πατρίδα", here: "γη" },
    },
  },
  esclavitudPerpetua,
  esclavitudPerpetua,
  esclavitudPerpetua,
  {
    es: "Que lo diga Salomé",
    el: "Ας το πει η Salomé",
    words: {
      que: { meaning: "που, ότι", here: "ας (εκφράζει ευχή ή παρότρυνση)" },
      lo: { meaning: "τον, το", here: "το" },
      diga: { base: "decir", meaning: "λέω", here: "πει" },
      salomé: { meaning: "Salomé (όνομα)" },
    },
  },
  {
    es: "Y que te dé",
    el: "Και να σου δώσει",
    words: {
      que: { meaning: "που, ότι", here: "να" },
      te: { meaning: "σε, σου", here: "σου" },
      dé: { base: "dar", meaning: "δίνω", here: "δώσει" },
    },
  },
  eh,
  {
    es: "Llego, llego, llego, llego",
    el: "Φτάνω, φτάνω, φτάνω, φτάνω",
    words: { llego: { base: "llegar", meaning: "φτάνω" } },
  },
  {
    es: "Un matrimonio africano",
    el: "Ένα ζευγάρι Αφρικανών",
    words: {
      un: { meaning: "ένας", here: "ένα" },
      matrimonio: { meaning: "γάμος", here: "παντρεμένο ζευγάρι" },
      africano: { meaning: "Αφρικανός, αφρικανικός", here: "Αφρικανών" },
    },
  },
  {
    es: "Esclavos de un español",
    el: "Σκλάβοι ενός Ισπανού",
    words: {
      esclavos: { base: "esclavo", meaning: "σκλάβος", here: "σκλάβοι" },
      de: { meaning: "από, του / της", here: "δείχνει γενική" },
      un: { meaning: "ένας", here: "ενός" },
      español: { meaning: "Ισπανός, ισπανικός", here: "Ισπανού" },
    },
  },
  {
    es: "Él les daba muy mal trato y a su negra le pegó",
    el: "Εκείνος τους φερόταν πολύ άσχημα και χτύπησε τη μαύρη του",
    words: {
      él: { meaning: "αυτός, εκείνος" },
      les: { meaning: "τους, σας", here: "τους" },
      daba: { base: "dar", meaning: "δίνω", here: "με το mal trato: φερόταν άσχημα" },
      muy: { meaning: "πολύ" },
      mal: { meaning: "κακός, άσχημα", here: "κακή" },
      trato: { meaning: "μεταχείριση, συμφωνία", here: "μεταχείριση" },
      a: A_OBJECT,
      su: { meaning: "του, της, τους (κτητικό)", here: "του" },
      negra: NEGRA,
      le: LE_HER,
      pegó: { base: "pegar", meaning: "χτυπάω, κολλάω", here: "χτύπησε" },
    },
  },
  {
    es: "Y fue allí se rebeló el negro guapo",
    el: "Και τότε ήταν που ξεσηκώθηκε ο γενναίος μαύρος",
    words: {
      fue: { base: "ser", meaning: "είμαι", here: "ήταν" },
      allí: { meaning: "εκεί", here: "εκεί, τότε" },
      se: { meaning: "τον εαυτό του (αυτοπαθής αντωνυμία)", here: "πάει μαζί με το rebeló" },
      rebeló: { base: "rebelarse", meaning: "επαναστατώ", here: "ξεσηκώθηκε" },
      el: { meaning: "ο (άρθρο αρσενικού)", here: "ο" },
      negro: NEGRO,
      guapo: { meaning: "όμορφος", here: "γενναίος, λεβέντης (χρήση της Καραϊβικής)" },
    },
  },
  {
    es: "Tomó venganza por su amor",
    el: "Πήρε εκδίκηση για την αγάπη του",
    words: {
      tomó: { base: "tomar", meaning: "παίρνω, πίνω", here: "πήρε" },
      venganza: { meaning: "εκδίκηση" },
      por: { meaning: "από, για, εξαιτίας", here: "για" },
      su: { meaning: "του, της, τους (κτητικό)", here: "του" },
      amor: { meaning: "αγάπη, έρωτας", here: "αγάπη" },
    },
  },
  yAunSeEscucha,
  noLePegueAMiNegra,
  noLePegueALaNegra,
  noLePegueALaNegra,
  {
    es: "Oye man",
    el: "Άκου, φίλε",
    words: { man: { meaning: "φίλε (από το αγγλικό man)" } },
  },
  noLePegueALaNegra,
  sevenNos,
  sevenNos,
  oye,
  {
    es: "Esa negra se me respeta",
    el: "Αυτή τη μαύρη να μου τη σέβεστε",
    words: {
      esa: { base: "ese", meaning: "αυτός εκεί", here: "αυτή" },
      negra: NEGRA,
      se: { meaning: "τον εαυτό του (αυτοπαθής αντωνυμία)", here: "απρόσωπο: να τη σέβονται" },
      me: { meaning: "με, μου", here: "μου (δείχνει ότι με νοιάζει προσωπικά)" },
      respeta: { base: "respetar", meaning: "σέβομαι", here: "σέβεται" },
    },
  },
  {
    es: "Eh que aún se escucha",
    el: "Ε, που ακόμα ακούγεται",
    words: { que: { meaning: "που, ότι", here: "που" }, escucha: ESCUCHA },
  },
  {
    es: "Se escucha en la verja",
    el: "Ακούγεται στον φράχτη",
    words: { escucha: ESCUCHA, en: EN_AT, la: { meaning: "η (άρθρο θηλυκού)", here: "στον" }, verja: VERJA },
  },
  sevenNos,
  sevenNos,
  noLePegueALaNegra,
  {
    es: "Negra que me dice bebé",
    el: "Μαύρη που με λες μωρό μου",
    words: {
      negra: NEGRA,
      que: { meaning: "που, ότι", here: "που" },
      me: { meaning: "με, μου", here: "με" },
      dice: { base: "decir", meaning: "λέω", here: "λέει" },
      bebé: { meaning: "μωρό" },
    },
  },
  chambalaquete,
  chambalaquete,
  yAunSeEscucha,
  {
    es: "Español con el alma negra",
    el: "Ισπανέ με τη μαύρη ψυχή",
    words: {
      español: { meaning: "Ισπανός, ισπανικός", here: "Ισπανέ" },
      el: EL_ALMA,
      alma: ALMA,
      negra: { ...NEGRA, here: "μαύρη (με κακή σημασία: σκοτεινή ψυχή)" },
    },
  },
  noLoEnvenena,
  noLoEnvenena,
  noLePegueALa,
  noLePegueALa,
  oye,
  {
    es: "Porque el negro se te rebela",
    el: "Γιατί ο μαύρος σού ξεσηκώνεται",
    words: {
      el: { meaning: "ο (άρθρο αρσενικού)", here: "ο" },
      negro: NEGRO,
      se: { meaning: "τον εαυτό του (αυτοπαθής αντωνυμία)", here: "πάει μαζί με το rebela" },
      te: { meaning: "σε, σου", here: "σου (εναντίον σου)" },
      rebela: { base: "rebelarse", meaning: "επαναστατώ", here: "ξεσηκώνεται" },
    },
  },
  {
    es: "Ya me pongo el alma prieta",
    el: "Τώρα μαυρίζει η ψυχή μου",
    words: {
      ya: { meaning: "ήδη, πια, τώρα", here: "τώρα" },
      me: { meaning: "με, μου", here: "μου" },
      pongo: { base: "poner(se)", meaning: "βάζω, γίνομαι", here: "γίνεται" },
      el: EL_ALMA,
      alma: ALMA,
      prieta: { ...PRIETA, here: "σκοτεινή" },
    },
  },
  sevenNos,
  { es: "No no no", el: "Όχι όχι όχι", words: {} },
  {
    es: "No le pegue a",
    el: "Μη χτυπάτε τη...",
    words: { le: LE_HER, pegue: PEGUE, a: A_OBJECT },
  },
  {
    es: "Habla mucho y no apretando",
    el: "Μιλάει πολύ και δεν σφίγγει",
    words: {
      habla: { base: "hablar", meaning: "μιλάω", here: "μιλάει" },
      mucho: { meaning: "πολύ" },
      apretando: { base: "apretar", meaning: "σφίγγω, πιέζω", here: "σφίγγοντας" },
    },
  },
  {
    es: "Aprieta",
    el: "Σφίξε!",
    words: { aprieta: { base: "apretar", meaning: "σφίγγω, πιέζω", here: "σφίξε, δώσε ένταση" } },
  },
  {
    es: "No le pegue a la prieta",
    el: "Μη χτυπάτε τη μελαχρινή",
    words: { le: LE_HER, pegue: PEGUE, a: A_OBJECT, la: LA_ACC, prieta: PRIETA },
  },
  {
    es: "Porque a la negra se le respeta",
    el: "Γιατί τη μαύρη τη σέβονται",
    words: {
      a: A_OBJECT,
      la: LA_ACC,
      negra: NEGRA,
      se: { meaning: "τον εαυτό του (αυτοπαθής αντωνυμία)", here: "απρόσωπο: τη σέβονται" },
      le: LE_HER,
      respeta: { base: "respetar", meaning: "σέβομαι", here: "σέβεται" },
    },
  },
  noLePegueALaNegra,
  noLePegueALaNegra,
  {
    es: "No le pegue",
    el: "Μη χτυπάτε",
    words: { le: LE_HER, pegue: PEGUE },
  },
  {
    es: "Y con ustedes",
    el: "Και μαζί σας",
    words: {
      con: { meaning: "με", here: "μαζί" },
      ustedes: { base: "usted", meaning: "εσείς", here: "σας" },
    },
  },
  {
    es: "Chelito de Castro",
    el: "Ο Chelito de Castro",
    words: {
      chelito: { meaning: "Chelito (όνομα μουσικού)" },
      de: { meaning: "από, του / της", here: "μέρος του ονόματος" },
      castro: { meaning: "Castro (επώνυμο)" },
    },
  },
  {
    es: "Vamos a ver que le pegue a jeva",
    el: "Για να δούμε, που χτυπάει την κοπέλα",
    words: {
      vamos: { base: "ir", meaning: "πηγαίνω", here: "πάμε, για να" },
      a: { meaning: "σε, προς", here: "να / την" },
      ver: { meaning: "βλέπω", here: "δούμε" },
      le: LE_HER,
      pegue: { ...PEGUE, here: "χτυπήσει" },
      jeva: { meaning: "κοπέλα, γκόμενα (αργκό της Καραϊβικής)", here: "κοπέλα" },
    },
  },
  {
    es: "Porque el alma",
    el: "Γιατί η ψυχή",
    words: { el: EL_ALMA, alma: ALMA },
  },
  queElAlma,
  queElAlma,
  queElAlma,
  queElAlma,
  {
    es: "Que el alma se me revienta",
    el: "Που σπάει η ψυχή μου",
    words: {
      que: { meaning: "που, ότι", here: "που" },
      el: EL_ALMA,
      alma: ALMA,
      se: { meaning: "τον εαυτό του (αυτοπαθής αντωνυμία)", here: "πάει μαζί με το revienta" },
      me: { meaning: "με, μου", here: "μου" },
      revienta: { base: "reventar", meaning: "σκάω, σπάω", here: "σπάει" },
    },
  },
  {
    es: "Eh no no no no no",
    el: "Ε, όχι όχι όχι όχι όχι",
    words: {},
  },
  {
    es: "No le pegue a mi negra no",
    el: "Μη χτυπάτε τη μαύρη μου, όχι",
    words: { le: LE_HER, pegue: PEGUE, a: A_OBJECT, negra: NEGRA },
  },
  {
    es: "Porque el alma se me agita",
    el: "Γιατί ταράζεται η ψυχή μου",
    words: {
      el: EL_ALMA,
      alma: ALMA,
      se: { meaning: "τον εαυτό του (αυτοπαθής αντωνυμία)", here: "πάει μαζί με το agita" },
      me: { meaning: "με, μου", here: "μου" },
      agita: { base: "agitar", meaning: "ανακινώ, αναστατώνω", here: "ταράζεται" },
    },
  },
  {
    es: "Mi prieta",
    el: "Μελαχρινή μου",
    words: { prieta: { ...PRIETA, here: "μελαχρινή" } },
  },
  {
    es: "Hay lamento en la playa negra",
    el: "Υπάρχει θρήνος στη μαύρη παραλία",
    words: {
      hay: { base: "haber", meaning: "υπάρχει" },
      lamento: { meaning: "θρήνος, μοιρολόι" },
      en: EN_AT,
      la: { meaning: "η (άρθρο θηλυκού)", here: "τη" },
      playa: { meaning: "παραλία" },
      negra: { ...NEGRA, here: "μαύρη" },
    },
  },
  {
    es: "En la playa de Cartagena",
    el: "Στην παραλία της Καρταχένα",
    words: {
      en: EN_AT,
      la: { meaning: "η (άρθρο θηλυκού)", here: "την" },
      playa: { meaning: "παραλία" },
      de: { meaning: "από, του / της", here: "της" },
      cartagena: CARTAGENA,
    },
  },
  {
    es: "No no no no no no no no de Marbella, bella",
    el: "Όχι όχι όχι όχι όχι όχι όχι όχι, της Marbella, όμορφη",
    words: {
      de: { meaning: "από, του / της", here: "της" },
      marbella: { meaning: "Marbella, παραλία της Καρταχένα" },
      bella: { base: "bello", meaning: "όμορφος", here: "όμορφη" },
    },
  },
  {
    es: "El alma negra que cante y que llora",
    el: "Η μαύρη ψυχή που τραγουδά και κλαίει",
    words: {
      el: EL_ALMA,
      alma: ALMA,
      negra: NEGRA,
      que: { meaning: "που, ότι", here: "που" },
      cante: { base: "cantar", meaning: "τραγουδάω", here: "τραγουδά" },
      llora: { base: "llorar", meaning: "κλαίω", here: "κλαίει" },
    },
  },
  {
    es: "Porque entonces el negro se venga",
    el: "Γιατί τότε ο μαύρος εκδικείται",
    words: {
      entonces: { meaning: "τότε, λοιπόν", here: "τότε" },
      el: { meaning: "ο (άρθρο αρσενικού)", here: "ο" },
      negro: NEGRO,
      se: { meaning: "τον εαυτό του (αυτοπαθής αντωνυμία)", here: "πάει μαζί με το venga" },
      venga: { base: "vengar(se)", meaning: "εκδικούμαι (αλλά και «έλα» από το venir)", here: "εκδικείται" },
    },
  },
  {
    es: "El Chombo lo sabe",
    el: "Ο Chombo το ξέρει",
    words: {
      chombo: { meaning: "Chombo (παρατσούκλι)" },
      lo: { meaning: "τον, το", here: "το" },
      sabe: { base: "saber", meaning: "ξέρω", here: "ξέρει" },
    },
  },
  {
    es: "Y tú también",
    el: "Κι εσύ το ίδιο",
    words: { tú: { meaning: "εσύ" }, también: { meaning: "επίσης, κι αυτός", here: "επίσης" } },
  },
  uh,
  noLePegueALaNegra,
];
