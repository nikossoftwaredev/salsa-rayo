import type { Song } from "@/types/song";
import { carnavalLyrics } from "./la-vida-es-un-carnaval-lyrics";
import { carnavalStarts } from "./la-vida-es-un-carnaval-timing";

export const laVidaEsUnCarnaval: Song = {
  slug: "la-vida-es-un-carnaval",
  title: "La vida es un carnaval",
  artist: "Celia Cruz",
  year: 1998,
  youtubeId: "0nBFWzpWXuM",
  starts: carnavalStarts,
  story: [
    "Το «La vida es un carnaval», δηλαδή «η ζωή είναι ένα καρναβάλι», είναι ένα τραγούδι αισιοδοξίας. Λέει σε όποιον πιστεύει ότι η ζωή είναι άδικη και σκληρή, ή ότι είναι μόνος του, πως δεν είναι έτσι. Οι κακές στιγμές περνάνε, πάντα υπάρχει κάποιος δίπλα σου, και οι στεναχώριες φεύγουν με τραγούδι.",
    "Στο τέλος το τραγούδι στρέφεται σε όσους παραπονιούνται συνέχεια, μόνο κατακρίνουν, πιάνουν όπλα, μολύνουν, κάνουν πολέμους ή κακομεταχειρίζονται τους άλλους, έναν έναν, με ένα «¡wua!» της Celia μετά από τον καθένα.",
    "Το έγραψε ο Víctor Daniel και το ηχογράφησε η Celia Cruz στον δίσκο «Mi vida es cantar» (1998), με παραγωγή και ενορχήστρωση του Isidro Infante. Ακούστηκε στη μεξικάνικη ταινία «Amores perros» (2000), βραβεύτηκε ως τραγούδι της χρονιάς στην tropical μουσική στα Premios Lo Nuestro το 2003, και το 2021 το περιοδικό Rolling Stone το έβαλε στα 500 καλύτερα τραγούδια όλων των εποχών.",
    "Η Celia Cruz (1925-2003), η «Βασίλισσα της Salsa», γεννήθηκε στην Αβάνα και έγινε γνωστή με το συγκρότημα Sonora Matancera. Το 1960 έφυγε από την Κούβα, έζησε στις Ηνωμένες Πολιτείες και έγινε σύμβολο της κουβανικής διασποράς. Τη δεκαετία του 1970 πρωταγωνίστησε στην έκρηξη της salsa, μαζί με τους Fania All Stars.",
  ],
  lyrics: carnavalLyrics,
};
