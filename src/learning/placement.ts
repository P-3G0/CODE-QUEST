import type { QuizExample } from "./missionLogic";
export type PlacementTier = "medium" | "basic";
export type PlacementQuestion = { question: string; code?: string; options: readonly string[]; correct: number; explanation: string; example?: QuizExample };
export const PLACEMENT_PASS = 9;
export const PLACEMENT_KEY = "code-quest:python-placement:v1";
export const TIER_NAMES = { medium: "Modalità provvisoria", basic: "Spegni e riavvia" } as const;

export const PLACEMENT_QUESTIONS: Record<PlacementTier, readonly PlacementQuestion[]> = {
  medium: [
    { question: "Qual è il valore stampato?", code: "totale = 0\nfor n in [2, 4, 6]:\n    if n > 2:\n        totale += n\nprint(totale)", options: ["12", "10", "6"], correct: 1, explanation: "Solo 4 e 6 superano la condizione `n > 2`.\nLa somma è 10.", example: { expression: "4 + 6", result: "10" } },
    { question: "Che cosa restituisce la funzione?", code: "def sconto(prezzo):\n    return prezzo * 0.8\nprint(sconto(50))", options: ["40.0", "10.0", "50"], correct: 0, explanation: "Restituire l'80% di 50 significa calcolare 50 × 0,8 = 40.", example: { expression: "50 * 0.8", result: "40.0" } },
    { question: "Quale valore viene stampato?", code: "merce = {'mele': 3, 'pere': 5}\nmerce['mele'] += 2\nprint(merce['mele'])", options: ["3", "7", "5"], correct: 2, explanation: "La chiave mele passa da 3 a 5." },
    { question: "Obiettivo: calcolare il costo complessivo moltiplicando il prezzo numerico per la quantità.\n\nQuale problema presenta il codice riportato qui sotto?", code: "prezzo = '12'\nquantita = 3\nprint(prezzo * quantita)", options: ["Stampa 36", "Ripete il testo 121212 anziché calcolare 36", "Genera sempre un errore"], correct: 1, explanation: "Moltiplicare una stringa (`str`) per un intero la ripete.\nUsa `int(prezzo)` per convertire il testo in numero.", example: { expression: "'12' * 3", result: "'121212'" } },
    { question: "Quale risultato produce il filtro?", code: "prezzi = [3, 10, 4, 12]\nprint([p for p in prezzi if p >= 10])", options: ["[10, 12]", "[3, 4]", "[12]"], correct: 0, explanation: "Il filtro conserva i valori maggiori o uguali a 10." },
    { question: "Quante volte viene eseguito print?", code: "for i in range(1, 7, 2):\n    print(i)", options: ["6", "4", "3"], correct: 2, explanation: "`range(1, 7, 2)` genera 1, 3, 5.\nIl limite 7 è escluso.", example: { expression: "list(range(1, 7, 2))", result: "[1, 3, 5]" } },
    { question: "Come si gestisce una conversione non valida senza interrompere il programma?", code: "int('mela')", options: ["if int == False", "try / except ValueError", "for / break"], correct: 1, explanation: "int('mela') solleva ValueError, che si può intercettare con try/except." },
    { question: "Quale valore contiene a dopo queste istruzioni?", code: "a = [1, 2]\nb = a\nb.append(3)\nprint(a)", options: ["[1, 2, 3]", "[1, 2]", "[3]"], correct: 0, explanation: "`a` e `b` riferiscono la stessa lista.\n`append()` modifica la lista condivisa." },
    { question: "Quale condizione accetta quantità positive e al massimo 10?", options: ["q > 0 or q <= 10", "q < 0 and q > 10", "0 < q <= 10"], correct: 2, explanation: "Il confronto concatenato impone contemporaneamente entrambe le condizioni." },
    { question: "Che cosa stampa il programma?", code: "def calcola(x):\n    return x + 2\nx = 5\ncalcola(x)\nprint(x)", options: ["7", "5", "2"], correct: 1, explanation: "Il risultato restituito da calcola non viene assegnato a x, che rimane 5." }
  ],
  basic: [
    { question: "Quale istruzione assegna il numero 8 a una variabile?", options: ["8 = quantita", "quantita = 8", "quantita == 8"], correct: 1, explanation: "Il nome va a sinistra di `=`.\n`==` serve a confrontare." },
    { question: "Quale valore viene stampato?", code: "x = 4\nx = x + 3\nprint(x)", options: ["7", "4", "3"], correct: 0, explanation: "La seconda assegnazione sostituisce 4 con il risultato di 4 + 3.", example: { expression: "4 + 3", result: "7" } },
    { question: "Qual è il tipo di dato della variabile prezzo?", code: "prezzo = 2.75", options: ["str", "int", "float"], correct: 2, explanation: "`float` indica un numero decimale." },
    { question: "Quale istruzione scrive un messaggio nella console?", options: ["input('Ciao')", "print('Ciao')", "return 'Ciao'"], correct: 1, explanation: "print visualizza un valore nella console." },
    { question: "Quanto vale il totale?", code: "prezzo = 4\nquantita = 3\ntotale = prezzo * quantita", options: ["12", "7", "1"], correct: 0, explanation: "L'operatore * moltiplica 4 per 3.", example: { expression: "4 * 3", result: "12" } },
    { question: "Quale nome di variabile è valido?", options: ["2prezzi", "prezzo totale", "prezzo_totale"], correct: 2, explanation: "Un nome non può iniziare con una cifra o contenere spazi." },
    { question: "Che cosa restituisce questo confronto?", code: "5 > 3", options: ["False", "True", "8"], correct: 1, explanation: "5 è maggiore di 3.\nIl risultato è `True` (tipo `bool`).", example: { expression: "5 > 3", result: "True" } },
    { question: "Quale valore viene stampato nella console?", code: "print(2 + 3 * 4)", options: ["14", "20", "9"], correct: 0, explanation: "Prima esegui la moltiplicazione: 3 × 4 = 12.\nPoi l'addizione: 2 + 12 = 14.", example: { expression: "2 + 3 * 4", result: "14" } },
    { question: "Quale valore è una stringa?", options: ["12", "12.0", "'12'"], correct: 2, explanation: "`str` è un testo tra virgolette.\nAnche le cifre tra virgolette sono testo." },
    { question: "Quale messaggio viene stampato nella console?", code: "q = 0\nif q > 0:\n    print('Disponibile')\nelse:\n    print('Esaurito')", options: ["Disponibile", "Esaurito", "Entrambe"], correct: 1, explanation: "Zero non è maggiore di zero, quindi viene eseguito else." }
  ]
};

export type PlacementResult = { mediumScore: number; basicScore: number | null; recommended: PlacementTier };
export function placementScore(tier: PlacementTier, answers: readonly number[]) {
  return PLACEMENT_QUESTIONS[tier].reduce((score, q, i) => score + Number(answers[i] === q.correct), 0);
}
export function placementResult(mediumScore: number, basicScore: number | null): PlacementResult | null {
  const valid = (score: number) => Number.isInteger(score) && score >= 0 && score <= 10;
  if (!valid(mediumScore)) return null;
  if (mediumScore >= PLACEMENT_PASS) return { mediumScore, basicScore: null, recommended: "medium" };
  if (basicScore === null || !valid(basicScore)) return null;
  return { mediumScore, basicScore, recommended: "basic" };
}
export function readPlacement(): PlacementResult | null {
  try {
    const raw = localStorage.getItem(PLACEMENT_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as PlacementResult;
    return placementResult(saved.mediumScore, saved.basicScore);
  } catch { return null; }
}

