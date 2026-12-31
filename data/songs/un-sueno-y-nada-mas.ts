import type { Song } from "@/types/song";
import { unSuenoLyrics } from "./un-sueno-y-nada-mas-lyrics";
import { unSuenoStarts } from "./un-sueno-y-nada-mas-timing";

export const unSuenoYNadaMas: Song = {
  slug: "un-sueno-y-nada-mas",
  title: "Un sueño y nada más",
  artist: "Grupo Polo Montañez",
  year: 2006,
  youtubeId: "lPFZ3sKWqTU",
  starts: unSuenoStarts,
  story: [
    "Το «Un sueño y nada más», δηλαδή «ένα όνειρο και τίποτα άλλο», μιλάει για έναν χαμένο έρωτα. Ο τραγουδιστής ξέρει ότι ο άνθρωπος που αγάπησε δεν θα γυρίσει και του εύχεται να βρει την ευτυχία όπου κι αν βρίσκεται. Όμως θα ήθελε να τον ξαναδεί έστω για μια στιγμή, να τον αγγίξει και να τον φιλήσει. Μέχρι τότε, όλο αυτό μένει ένα μεγάλο όνειρο.",
    "Το έγραψε ο Κουβανός Polo Montañez, κατά κόσμον Fernando Borrego Linares (1955-2002). Γεννήθηκε σε ένα αγρόκτημα στη Sierra del Rosario, στη δυτική Κούβα, και από μικρός δούλεψε σκληρά: οδηγούσε τρακτέρ, άρμεγε αγελάδες, έφτιαχνε ξυλοκάρβουνο και έκοβε ξύλα. Έμαθε μόνος του τούμπα και κιθάρα και τραγουδούσε σε σπίτια και τοπικά γλέντια.",
    "Η αναγνώριση ήρθε αργά. Το 1999 υπέγραψε με τη γαλλική δισκογραφική Lusafrica και το 2000 βγήκε ο δίσκος «Guajiro Natural», με το «Un montón de estrellas». Έγινε τεράστια επιτυχία στην Κούβα και στην Κολομβία, και ο ίδιος έμεινε γνωστός ως «El Guajiro Natural», ο αυθεντικός χωριάτης.",
    "Το 2002, στα 47 του, πέθανε μετά από τροχαίο. Η εκτέλεση που ακούς είναι του Grupo Polo Montañez, του συγκροτήματος που φέρει το όνομά του, από τον δίσκο «Un sueño y nada más» του 2006.",
  ],
  lyrics: unSuenoLyrics,
};
