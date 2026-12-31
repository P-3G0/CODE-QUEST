# Sincronizzazione CODE QUEST — fase tecnica sperimentale

Non è ancora abilitata nella versione pubblicata. Questa branch integra il motore di riconciliazione, il commit condizionale, l'adattatore Firestore, le regole di isolamento e l'interfaccia nel menu principale e nelle impostazioni. Il salvataggio locale esistente è intatto; nessun dato è stato caricato.

## Configurazione e collaudo prima del rilascio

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

Il limite applicativo di 750 kB sullo snapshot deve essere validato anche con una carriera completa; oltre soglia si interrompe la sincronizzazione senza troncare dati. Per archivi più grandi progettare shard versionati. Il backend non assegna XP: carica salvataggi privati, non una classifica pubblica. Il meccanismo è collegato alle schermate e non ha ancora effettuato accessi Google reali. I 22 test unitari del motore, della preparazione/commit e dell'isolamento locale sono passati; il flusso completo deve superare la CI e il collaudo reale.

## Implementazione 31/12/2026

- Firebase Spark, progetto dedicato `code-quest-f54ba`, Firestore Milano, Google Authentication e dominio GitHub Pages configurati; regole pubblicate e tre scenari di lettura simulati. Nessun dato di gioco reale migrato.
- Accesso facoltativo, confronto prima del primo caricamento, copie locali e journal per recupero, profilo ospite separato, esportazione JSON locale, revisione condizionale e upload automatico delle modifiche (controllo ogni cinque secondi). Il gioco non riceve modifiche remote mentre è in corso: al cambio dispositivo ricaricare la pagina o usare Sincronizza ora prima di proseguire. Attendere lo stato Sincronizzato prima di cambiare dispositivo. Nessuna garanzia di upload nell'istante di chiusura del browser.
- L'accesso Google con popup, recupero account, esportazione/importazione completa, cancellazione dal cloud, utilizzo su itch.io e scenari di concorrenza reale sono ancora da collaudare/completare. Non avviare il rilascio pubblico prima di tali controlli. La modalità ospite resta disponibile senza credenziali.


## Ripristino backup (ramo feature/backup-restore)

L'export locale esistente è uno snapshot JSON schema 1. Il ripristino viene aperto solo dal pannello con il gioco smontato. File massimo 8 MB (limite dello snapshot invariato: 750 kB), namespace di salvataggio e versione verificati, anteprima con confronto numerico, conferma esplicita, controllo di concorrenza locale e copia precedente separata per identità. Il ripristino sostituisce l'intero snapshot locale, non aggiunge XP. Una copia precedente è recuperabile dal pannello; ripristinarla conserva a sua volta la versione appena sostituita. Il file non è firmato, né contiene una prova dell'identità: usare soltanto esportazioni proprie e non condividere salvataggi privati. Se il profilo è collegato, il normale motore di confronto cloud si occupa delle revisioni e dei conflitti, anche durante l'upload automatico. Non cancellare i dati dei browser durante il collaudo.

Collaudo richiesto: in profilo ospite esportare A, modificare una missione, importare A, annullare una volta e verificare invariato, confermare e verificare ripresa di A, recuperare la copia precedente, provare un JSON errato. Ripetere con profilo Google di test, sincronizzare e confrontare due dispositivi; verificare che un aggiornamento remoto concorrente non sia sovrascritto senza confronto. Non usare il profilo reale del proprietario per prove distruttive.

## Stato e procedura antiabuso prima del rilascio pubblico

- Al 31/12/2026 il cloud è online nel canale di preview e il proprietario ha mostrato il profilo sincronizzato da smartphone. Il proprietario ha confermato il 31/12/2026 che la sincronizzazione dei progressi reali sul PC funziona. Nessun servizio a pagamento attivato. La chiave Web Firebase ristretta è un identificatore client, non una credenziale amministrativa. Il relativo alert GitHub è ancora aperto; ogni segnalazione va verificata singolarmente.
- Aprire [Firebase App Check](https://console.firebase.google.com/project/code-quest-f54ba/appcheck) e la [console delle API](https://console.cloud.google.com/apis/dashboard?project=code-quest-f54ba). Controllare metriche di richieste Firestore e Authentication, errori, quote e anomalie. Non dichiarare assenza di abuso senza osservazioni.
- Preparare reCAPTCHA Enterprise con chiave **web score-based** sul dominio effettivo, registrare l'app Web e integrare il provider SDK prima di qualunque enforcement. Verificare che i servizi necessari (inclusa Firebase App Check API) siano consentiti dalla chiave web se richiesti dal provider. Restare su Spark, non collegare fatturazione. Non attivare enforcement durante il collaudo delle attuali sessioni.
- Osservare metriche App Check (richieste verificate, non verificate, sconosciute), confrontare PC, Android, PWA e rinnovo sessione; verificare quote e limiti. Solo dopo un periodo osservato con traffico legittimo e un piano di rollback, valutare enforcement Firestore. Separare le prove itch.io, con domini/iframe e login esplicitamente autorizzati.
- Fonti ufficiali: https://firebase.google.com/docs/projects/api-keys ; https://firebase.google.com/docs/app-check/web/recaptcha-enterprise-provider ; https://firebase.google.com/docs/app-check/monitor-metrics .
- Restano da sviluppare/exportare i dati account oltre allo snapshot, procedura di cancellazione con conferma e gestione autenticazione/ripristino, informativa adeguata e indirizzo di assistenza dedicato. Itch.io è un rilascio separato e resta in attesa di collaudo, verifica privacy, sicurezza e autorizzazione alla pubblicazione.

## Semplificazione pannello cloud

Per profilo già collegato: riconciliazione all'avvio e un solo pulsante Sincronizza ora; senza conflitti il confronto e l'applicazione avvengono automaticamente. Conferma sempre necessaria per prima importazione e scelta conflitti. Backup/ripristino/disconnessione nelle impostazioni avanzate. L'ora mostrata si riferisce all'ultima conferma effettiva durante la sessione, non a tutte le scritture locali. Test UI isolato `scripts/check-cloud-panel.mjs` in CI (mobile e desktop, nessun accesso Firebase).