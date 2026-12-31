# CODE QUEST — App Check (monitoraggio, non enforcement)

Stato 31/12/2026: il collaudo dei salvataggi reali PC/smartphone è stato confermato dal proprietario. La configurazione App Check è **predisposta nel codice ma non attiva**. Nessuna modifica al progetto cloud, nessuna fatturazione, nessuna attivazione dell'enforcement.

## Configurazione del proprietario, progetto code-quest-f54ba

1. Aprire https://console.cloud.google.com/security/recaptcha?project=code-quest-f54ba e verificare il progetto. Creare una chiave sito Web score-based, nome CODE QUEST Web, dominio p-3g0.github.io. Non selezionare la casella di verifica interattiva; non disabilitare il controllo dei domini; non aggiungere localhost o domini futuri non in uso. Se richiesto abilitare l'API reCAPTCHA Enterprise solo nel progetto previsto; fermarsi se è richiesto un upgrade o fatturazione. Il proprietario deve verificare ed eventualmente accettare i termini applicabili.
2. In https://console.firebase.google.com/project/code-quest-f54ba/appcheck/apps registrare CODE QUEST Web mediante Fraud Defense/reCAPTCHA Enterprise usando la chiave sito (non la chiave API backend, né credenziali amministrative). Mantenere TTL predefinito e soglia consigliata. Non attivare enforcement.
3. Nelle restrizioni della Browser key esistente aggiungere soltanto Firebase App Check API (firebaseappcheck.googleapis.com) oltre ai servizi già approvati e mantenere le restrizioni origine. Non autorizzare Gemini o altre API.
4. Impostare la variabile pubblica GitHub Actions `VITE_FIREBASE_APP_CHECK_SITE_KEY` in Settings > Secrets and variables > Actions > Variables. La chiave sito è pubblica per progettazione, da incorporare nel client: non utilizzare secret key, token debug o chiavi amministrative. La workflow di preview passa questa variabile al build. Senza variabile, il provider non viene inizializzato né effettuate richieste App Check.
5. Il codice inizializza il provider prima di Firebase Authentication e Firestore, con refresh automatico dei token. Nessun debug token o bypass incluso. Pubblicare solo dopo CI e controllo dei prerequisiti; verificare accesso, lettura, scrittura, rinnovo sessione e quote su smartphone, PC e PWA. Usare le metriche Firebase App Check per distinguere traffico verificato e non verificato, senza deduzioni basate sul solo volume.
6. Solo dopo un periodo di monitoraggio adeguato valutare enforcement Firestore con autorizzazione del proprietario e piano di rollback. Non abilitarlo per altri servizi non collaudati; una chiave non valida o un browser incompatibile potrebbe bloccare le richieste legittime. Per rollback in monitoraggio eliminare la variabile pubblica e ripubblicare; se fosse stato attivato enforcement, il proprietario deve decidere la procedura di rollback prima della modifica. Non estendere i domini per itch.io prima del collaudo separato.

## Verifiche

- Moduli app-check e integrazione: 3 test unitari dedicati (nessuna inizializzazione senza chiave; provider e refresh configurati; errore non nascosto). Suite locale con il ramo backup: 32 test superati; type-check mirato superato.
- I test non simulano né dimostrano l'effettiva attestazione Google: questa dipende dalla configurazione e dal monitoraggio reale.
- Nessuna cancellazione di dati, nessun servizio a pagamento attivato, nessuna chiusura dell'alert GitHub.

Fonti: https://firebase.google.com/docs/app-check/web/recaptcha-enterprise-provider?hl=it ; https://firebase.google.com/docs/projects/api-keys ; https://firebase.google.com/docs/app-check/monitor-metrics .
