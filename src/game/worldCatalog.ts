// Fixed 16:9 art locations. The entrance is shared by briefing and lesson.
// This catalogue is artwork only: mission progression belongs to the learning engine.
export type WorldRoom = { name: string; file: string };
export type WorldDefinition = { id: string; title: string; rooms: readonly WorldRoom[] };

const room = (name: string, file: string): WorldRoom => ({ name, file: file + ".webp" });
export const WORLD_CATALOG: readonly WorldDefinition[] = [
  { id: "supermarket", title: "Supermercato impazzito", rooms: [
    room("Ingresso", "01-ingresso"), room("Ortofrutta", "02-ortofrutta"), room("Scaffali", "03-scaffali"), room("Panetteria", "04-panetteria"), room("Cassa", "05-cassa")
  ] },
  { id: "glass-eyes", title: "Fabbrica di occhi di vetro", rooms: [
    room("Ingresso", "01-ingresso-v2"), room("Smistamento iridi", "02-smistamento"), room("Soffiatura del vetro", "03-soffiatura"), room("Lucidatura", "04-lucidatura"), room("Controllo qualità", "05-collaudo")
  ] },
  { id: "wax-museum", title: "Museo delle cere a Ferragosto", rooms: [
    room("Ingresso", "01-ingresso-v2"), room("Galleria delle statue", "02-galleria"), room("Laboratorio della cera", "03-restauro"), room("Deposito delle statue", "04-deposito"), room("Salone delle celebrità", "05-salone")
  ] },
  { id: "mannequins", title: "Magazzino di manichini difettosi", rooms: [
    room("Ingresso", "01-ingresso-v2"), room("Inventario pezzi", "02-inventario"), room("Riparazioni", "03-riparazioni"), room("Imballaggio", "04-imballaggio"), room("Controllo spedizioni", "05-spedizioni")
  ] },
  { id: "lost-luggage", title: "Ufficio bagagli smarriti", rooms: [
    room("Ingresso", "01-ingresso-v2"), room("Smistamento valigie", "02-smistamento"), room("Archivio oggetti smarriti", "03-archivio"), room("Controllo bagagli", "04-scansione"), room("Ritiro bagagli", "05-ritiro")
  ] },
  { id: "whirlpool", title: "Showroom di vasche idromassaggio", rooms: [
    room("Ingresso", "01-ingresso-v2"), room("Showroom", "02-showroom"), room("Collaudo pompe", "03-collaudo"), room("Terrazza", "04-terrazza"), room("Sala dimostrativa", "05-sala-demo")
  ] },
  { id: "inflatable", title: "Fabbrica di omini gonfiabili", rooms: [
    room("Ingresso", "01-ingresso-v2"), room("Taglio e cucitura", "02-cucitura"), room("Collaudo ventilatori", "03-collaudo"), room("Imballaggio", "04-imballaggio"), room("Arena dimostrativa", "05-arena")
  ] },
  { id: "impound", title: "Deposito giudiziario", rooms: [
    room("Ingresso", "01-ingresso-v2"), room("Cortile dei sequestri", "02-cortile"), room("Inventario reperti", "03-inventario"), room("Rimessa veicoli", "04-rimessa"), room("Varco di restituzione", "05-varco")
  ] }
];
export const WORLD_STEPS = [
  { label: "Briefing", roomIndex: 0 },
  { label: "Lezione", roomIndex: 0 },
  { label: "Verifica", roomIndex: 1 },
  { label: "Laboratorio", roomIndex: 2 },
  { label: "Scrittura codice", roomIndex: 3 },
  { label: "Mini-Boss", roomIndex: 4 }
] as const;
export function worldRoomUrl(world: WorldDefinition, roomIndex: number, baseUrl: string) {
  const selected = world.rooms[roomIndex];
  return selected ? baseUrl + "assets/worlds/" + world.id + "/" + selected.file : null;
}
