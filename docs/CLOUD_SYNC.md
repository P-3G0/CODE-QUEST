# Sincronizzazione CODE QUEST — fase tecnica sperimentale

Non è ancora abilitata nella versione pubblicata. Questa branch prepara il motore di riconciliazione, la preparazione e il commit condizionale, l'adattatore Firestore e le regole di isolamento. Il salvataggio locale esistente è intatto; nessun dato è stato caricato.

## Attivazione (solo dopo configurazione e test)

1. Creare un progetto Firebase dedicato a CODE QUEST, senza attivare servizi a pagamento. Scegliere una regione UE per Firestore; predisporre un ambiente di test separato.
2. Registrare la Web App, attivare provider Google in Authentication, autorizzare il dominio GitHub Pages effettivo. Il login usa solo l'identità di base. Non richiedere scope Gmail o Drive. Conservare la configurazione pubblica del client in variabili di build; mai chiavi amministrative o token nel repository.
3. Testare `firestore.rules` nell'emulatore con due UID distinti, richieste anonime e revisioni non valide; distribuire esclusivamente le regole validate sul progetto dedicato. Il documento `codequestSaves/{uid}` è privato; nessun elenco pubblico.
4. Integrare l'interfaccia nella modalità ospite e nel menu impostazioni: consenso all'importazione, riepilogo di progressi e conflitti, backup separati per UID, stato effettivo della sincronizzazione. Il login da solo non carica dati. Il motore conserva gruppi di salvataggio completi (progressi/draft/scena Python, progressi SQL), mai unendo quiz o sommando XP. Per i conflitti chiedere quale tentativo conservare; mantenere entrambe le versioni esportabili. Non rimuovere i dati degli ospiti durante l'accesso e non esporre i dati di un account a un altro dopo il logout.
5. Aggiungere orchestrazione con confronto a tre versioni (ultima revisione confermata, locale e cloud), salvataggio condizionale e nuovo confronto in caso di revisione rifiutata. Scrivere il locale solo quando il gioco è in un punto sicuro senza componenti attivi con stato vecchio; riavviare la vista dal salvataggio appena applicato. Conservare l'avanzamento locale se offline. Non usare solo `storage` event (non scatta per le scritture nella stessa scheda). Nessuna sincronizzazione di allenamenti provvisori. Implementare export/cancellazione e gestione sessioni.
6. Collaudare PC e smartphone reali, quiz e bozze, conflitti, modalità ospite, perdita di connessione, account diversi, regole di sicurezza, ripetizioni e nessun doppio XP. Verificare anche popup Google su Android/PWA. Non pubblicare prima dei controlli.

## Fonti tecniche ufficiali

- https://firebase.google.com/docs/auth/web/google-signin
- https://firebase.google.com/docs/firestore/security/rules-conditions
- https://firebase.google.com/docs/firestore/manage-data/transactions

## Limiti attuali

Il limite applicativo di 750 kB sullo snapshot deve essere validato anche con una carriera completa; oltre soglia si interrompe la sincronizzazione senza troncare dati. Per archivi più grandi progettare shard versionati. Il backend non assegna XP: carica salvataggi privati, non una classifica pubblica. Il meccanismo non è ancora collegato alle schermate e non ha ancora effettuato accessi Google reali. La riconciliazione pura è testata, ma l'adattatore Firebase, le regole Firestore e il flusso completo necessitano collaudo con SDK/emulatore e progetto configurato.
