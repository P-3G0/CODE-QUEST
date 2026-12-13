# CODE-QUEST

**CODE-QUEST** è una piattaforma modulare per imparare programmazione e Data Analytics attraverso lezioni interattive, visualizzazioni, esercizi pratici e codice eseguibile.

## Obiettivo

Costruire un'esperienza di apprendimento utilizzabile da Android e browser desktop, con funzionamento online-first, gestione esplicita delle interruzioni di rete e progressi attualmente salvati localmente.

## Percorso formativo

La prima materia sarà **Python**. L'architettura è progettata per accogliere in seguito corsi indipendenti di SQL, VBA, Excel, Tableau e Data Analytics.

## Principi di progetto

- **Didattica attiva:** capire, provare, sbagliare e correggersi.
- **Visualizzazione:** rendere visibili i passaggi dei programmi e delle query.
- **Pratica reale:** esercizi progressivi e ambienti di esecuzione didattici.
- **Online first:** la connessione Internet è necessaria per l'esperienza; le interruzioni di rete devono essere gestite senza perdere i progressi già salvati.
- **Modularità:** motore didattico separato dai pacchetti dei corsi.
- **Accessibilità d'uso:** sessioni brevi, adatte anche allo smartphone.

## Stato

Prima versione interattiva in sviluppo: include una missione introduttiva e un laboratorio Python basato su Pyodide. Il runtime viene eseguito in un Web Worker; il supporto offline completo non è un requisito di prodotto e non deve essere promesso.

## Android\n\nLa pipeline prepara anche un APK Android di debug tramite Capacitor, dopo il superamento dei test web. I dettagli sono in [Build Android](docs/ANDROID_BUILD.md).\n\n## Documentazione

- [Architettura](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)

## Nota

Le simulazioni didattiche di strumenti desktop (ad esempio VBA/Excel e Tableau) saranno chiaramente distinte dalle funzionalità delle applicazioni originali.
