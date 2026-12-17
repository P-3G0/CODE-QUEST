export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export const VARIABLES_QUIZ: QuizQuestion[] = [
  { question: "A cosa serve una variabile?", options: ["A conservare un valore con un nome", "A colorare lo schermo", "A ripetere un'istruzione", "A chiudere Python"], correctIndex: 0, explanation: "Una variabile associa un nome a un valore." },
  { question: "Quale assegnazione è valida in Python?", options: ["prezzo == 2.5", "2.5 = prezzo", "prezzo = 2.5", "let prezzo: 2.5"], correctIndex: 2, explanation: "Con un solo = assegniamo un valore a una variabile." },
  { question: "Qual è il tipo del valore 12?", options: ["str", "int", "float", "bool"], correctIndex: 1, explanation: "12 è un numero intero: int." },
  { question: "Qual è il tipo del valore 2.50?", options: ["int", "str", "float", "bool"], correctIndex: 2, explanation: "Un numero con la parte decimale è un float." },
  { question: "Che cosa stampa print(prezzo) se prezzo = 3?", options: ["prezzo", "print", "3", "Niente"], correctIndex: 2, explanation: "print mostra il valore contenuto nella variabile." },
  { question: "Come si assegna il testo Mela alla variabile prodotto?", options: ['prodotto = "Mela"', "prodotto = Mela", 'prodotto == "Mela"', '"Mela" = prodotto'], correctIndex: 0, explanation: "Le stringhe di testo si scrivono tra virgolette." },
  { question: "Se quantita = 3 e prezzo = 2, quanto vale prezzo * quantita?", options: ["5", "6", "23", "1"], correctIndex: 1, explanation: "L'operatore * moltiplica i due valori: 2 × 3 = 6." },
  { question: "Quale nome è valido per una variabile?", options: ["2prezzo", "prezzo prodotto", "prezzo_prodotto", "prezzo-prodotto"], correctIndex: 2, explanation: "Un nome può contenere lettere, numeri (non all'inizio) e underscore." },
  { question: "Che cosa succede con quantita = quantita + 1?", options: ["La quantità aumenta di uno", "La quantità diventa zero", "Si crea un errore sempre", "La variabile viene cancellata"], correctIndex: 0, explanation: "Python calcola il valore a destra e lo riassegna alla variabile." },
  { question: "Quale istruzione mostra il totale calcolato?", options: ["show(totale)", "echo totale", "print(totale)", "display = totale"], correctIndex: 2, explanation: "La funzione print() mostra il valore nella console." }
];

export function scoreQuiz(answers: number[]): number {
  return answers.reduce((score, answer, index) =>
    score + (answer === VARIABLES_QUIZ[index]?.correctIndex ? 1 : 0), 0);
}

export function passedVariablesQuiz(answers: number[]): boolean {
  return answers.length === VARIABLES_QUIZ.length && scoreQuiz(answers) >= 9;
}

export function isExpectedOutput(output: string, expected: string): boolean {
  return output.trim().replace(/\r/g, "") === expected;
}
