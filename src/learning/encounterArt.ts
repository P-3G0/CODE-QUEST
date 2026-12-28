import type { Topic } from "./conditions";

// 27/12/2026 — full encounter identity pass. Every topic has a dedicated
// presenter and boss; there is deliberately no cross-mission fallback.
// Approved v2 villains remain pixel-for-pixel identical; their dialogue is sharper.
type ArtRevision={ presenter:string; boss:string; taunt:string; bossFrameBaselines?:readonly [number,number,number,number] };
const npc=(topic:Topic,file:string)=>`npc/${topic}/${file}.webp`;
const art=(topic:Topic,taunt:string,presenter="presenter",boss="boss-v3"):ArtRevision=>({presenter:npc(topic,presenter),boss:npc(topic,boss),taunt});
const approved=(topic:Topic,taunt:string,presenter="presenter"):ArtRevision=>art(topic,taunt,presenter,"boss-v2");
export const NPC_ART_REVISIONS:Record<Topic,ArtRevision>={
 variables:{...art("variables","Sconto? MAI! Ti farò pagare anche l'aria nel carrello. Vediamo se sai fare i conti!"),presenter:"customer/lucia_sprite_atlas.png"},
 conditions:art("conditions","Non ho la testa e non la userò! I miei sconti obbediscono soltanto al CAOS!"),
 cycles:art("cycles","Queste piante non moriranno mai. Nemmeno il mio famigerato ciclo infinito!"),
 io:art("io","TIMBRO NEGATO! Un modulo per ogni modulo: benvenuto nell'inferno della burocrazia!"),
 arithmetic:approved("arithmetic","I tuoi centesimi? CONFISCATI! Nel mio caveau ogni errore diventa una commissione!"),
 "while-loops":approved("while-loops","Io comando il regno strisciante! Il mio ciclo non finirà fino all'ultimo lombrico!"),
 strings:art("strings","Confonderò ogni parrucca con la sua etichetta. Il mio groviglio di stringhe è invincibile!"),
 lists:art("lists","NESSUN BAGAGLIO IN ORDINE! Nasconderò le tue valigie in fondo alla lista!"),
 collections:art("collections","RICICLAGGIO DEL CAOS! Classificherò persino i tuoi errori nel bidone sbagliato!"),
 functions:art("functions","Produco soltanto BUCHI! La tua funzione finirà nel mio vuoto zuccherato!"),
 exceptions:art("exceptions","Ogni errore è un giro gratis sul mio autoscontro del caos! Sai gestire le eccezioni?"),
 files:art("files","CANCELLERÒ I REGISTRI! Nessuno ritroverà più nulla nel mio magazzino di magazzini!","presenter-v2"),
 modules:approved("modules","I tuoi errori saranno il mio fertilizzante! Nessun modulo sfuggirà alle mie fauci!","presenter-v3"),
 objects:{...art("objects","VENDUTE! Anche le auto senza ruote! Ti ingannerò con ogni istanza del mio catalogo!"),presenter:"npc/objects/boss.webp"},
 project:art("project","VIETATO DORMIRE! Il mio collaudo infinito terrà sveglio persino il tuo codice!"),
 comprehensions:art("comprehensions","Testa lucida, mente malvagia! Raderò al suolo ogni lista di prenotazioni sbagliata!"),
 functional:art("functional","Il mio frizzante non invecchia: ESPLODE! Filtra le bollicine prima che io invada la cantina!"),
 json:approved("json","Dottoressa Porcellana in servizio! Ogni cartella sbagliata finirà nella mia inquietante collezione!","presenter-v3"),
 regex:approved("regex","Il mio ombelico produce lanuggine infinita! Ti avvolgerò in un groviglio di filamenti e errori!","presenter-v3"),
 datetime:approved("datetime","CHECK-OUT PROIBITO! Trasformerò il tuo calendario in vacanze eterne a pagamento!","presenter-v3"),
 "oop-advanced":art("oop-advanced","Il mio trono è intoccabile! Ogni mobile del catalogo obbedisce alle mie classi malvagie!"),
 inheritance:approved("inheritance","Sono l'Autoscontro Mutante! Ruberò ogni ruota e ogni volante al tuo codice!","presenter-v3"),
 logging:art("logging","Pressione ZERO, fumo MILLE! Stamperò errori finché il tuo registro non implorerà pietà!"),
 testing:approved("testing","NESSUN TEST PUÒ CONTRADDIRE IL MIO SORRISO! Mordo ogni asserzione fallita!","presenter-v3"),
 "http-api":approved("http-api","HO-HO-ERRORE 500! A Ferragosto ti regalo solo timeout e ordini impossibili!","presenter-v3"),
 sqlite:art("sqlite","SCARICO TOTALE! Risucchierò il tuo inventario nelle mie tabelle senza fondo!"),
 environments:approved("environments","Il Nulla comanda! Distruggerò ogni dipendenza e metterò all'asta il tuo ambiente vuoto!","presenter-v3"),
 iterators:art("iterators","MATTONI INFINITI! Il mio nastro non si fermerà mai: prova a battere il mio generatore!"),
 decorators:{...approved("decorators","GELA, PROGRAMMATORE! Congelerò ogni ricetta difettosa e decorerò il tuo gelato con gli errori!","presenter-v3"),bossFrameBaselines:[312,312,312,296]},
 typing:approved("typing","Il mio MISCELATORE DEL CAOS trasformerà ogni numero in un'etichetta sbagliata!","presenter-v3"),
 async:approved("async","OTTO TENTACOLI, INFINITE CODE! Nessun ordine sfuggirà al mio terrificante sushi asincrono!")
};
