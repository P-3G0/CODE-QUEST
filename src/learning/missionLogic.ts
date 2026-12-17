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

export const VARIABLES_QUIZ_VARIANT_B: QuizQuestion[] = [
  { question: "Se assegno nome = \"Pera\", quale valore contiene nome?", options: ["Pera", "nome", "Una variabile vuota", "Un numero"], correctIndex: 0, explanation: "Dopo l'assegnazione, nome contiene la stringa Pera." },
  { question: "Quale simbolo si usa per assegnare un valore?", options: ["==", "=", "!=", ":"], correctIndex: 1, explanation: "Il singolo = assegna il valore alla variabile." },
  { question: "Quale valore è di tipo int?", options: ['"8"', "8.0", "8", "True"], correctIndex: 2, explanation: "8 senza parte decimale è un numero intero." },
  { question: "Quale valore è di tipo str?", options: ["3.4", "False", '"Latte"', "12"], correctIndex: 2, explanation: "Il testo tra virgolette è una stringa." },
  { question: "Con prezzo = 4.5, che cosa mostra print(prezzo)?", options: ["prezzo", "4.5", "print(prezzo)", "Nessun valore"], correctIndex: 1, explanation: "print() mostra il contenuto della variabile." },
  { question: "Quale nome di variabile è scritto correttamente?", options: ["nome-prodotto", "_nome_prodotto", "nome prodotto", "3nome"], correctIndex: 1, explanation: "Un nome può iniziare con una lettera o underscore e non contiene spazi o trattini." },
  { question: "Se prezzo = 1.5 e quantita = 4, quanto vale prezzo * quantita?", options: ["5.5", "6.0", "1.5", "4.5"], correctIndex: 1, explanation: "1.5 moltiplicato per 4 dà 6.0." },
  { question: "Che cosa accade con scorta = 10; scorta = scorta - 2?", options: ["Scorta diventa 12", "Scorta resta 10", "Scorta diventa 8", "La variabile scompare"], correctIndex: 2, explanation: "Il nuovo valore viene calcolato e assegnato alla stessa variabile." },
  { question: "Quale istruzione assegna il numero 7 alla variabile quantita?", options: ["quantita == 7", "7 = quantita", "quantita = 7", "quantita: 7 ="], correctIndex: 2, explanation: "La forma corretta è nome_variabile = valore." },
  { question: "Quale istruzione visualizza il contenuto della variabile totale?", options: ["print(totale)", "input(totale)", "totale()", "show = totale"], correctIndex: 0, explanation: "print(totale) visualizza il valore contenuto nella variabile." }
];

export function scoreQuiz(answers: number[], questions: QuizQuestion[] = VARIABLES_QUIZ): number {
  return answers.reduce((score, answer, index) =>
    score + (answer === questions[index]?.correctIndex ? 1 : 0), 0);
}

export function passedVariablesQuiz(answers: number[], questions: QuizQuestion[] = VARIABLES_QUIZ): boolean {
  return answers.length === questions.length && scoreQuiz(answers, questions) >= 9;
}

export function isExpectedOutput(output: string, expected: string): boolean {
  return output.trim().replace(/\r/g, "") === expected;
}

export function hasRequiredCodeStructure(code: string, minimumAssignments: number, operators: string[]): boolean {
  const withoutComments = code.split(/\r?\n/).map((line) => line.replace(/#.*$/, "")).join("\n");
  const assignments = withoutComments.split("\n").filter((line) =>
    /^\s*[A-Za-z_]\w*\s*=(?!=)/.test(line)
  ).length;
  return assignments >= minimumAssignments &&
    /\bprint\s*\(/.test(withoutComments) &&
    operators.every((operator) => withoutComments.includes(operator));
}
