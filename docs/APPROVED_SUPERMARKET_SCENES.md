# Scene approvate — Supermercato CODE QUEST 2.0

**Stato:** riferimenti artistici approvati dall'utente il 17/12/2026. Questa scheda è vincolante per l'integrazione.
**Branch di lavoro:** `reboot/clean-foundation`

## Scene ufficiali

### Scena 01 — Ingresso, ortofrutta, ufficio e casse
- File sorgente ricevuto: `1000235962.webp`
- Composizione: visuale laterale panoramica; ingresso e vetrate a sinistra, ortofrutta e scaffali al centro, ufficio e casse a destra, pavimento lucido e basamento inferiore.
- Asset di gioco già presente: `public/assets/worlds/supermarket/supermarket_gameplay.jpg`
- Nota: prima di considerare il file JPG una copia identica del sorgente WEBP, verificarne la corrispondenza visiva. Non sovrascrivere il sorgente approvato.

### Scena 02 — Reparti, segnaletica e carrelli
- File sorgente ricevuto: `1000235960.png`
- Composizione: visuale laterale panoramica con insegne sospese (carrello, frutta, percentuale, scatola), ingresso a sinistra, ortofrutta e scaffali al centro, frigoriferi e ufficio a destra, carrelli e pavimento riflettente.
- Destinazione repository prevista: `public/assets/worlds/supermarket/supermarket_scene_02.png`
- Stato binario: da caricare nel repository; non sostituire né ricreare con primitive.

## Regole di integrazione
1. Entrambe le immagini sono scene approvate e devono essere preservate come asset originali.
2. Non usare fondali generici, forme primitive o immagini sostitutive.
3. Personaggi, indicatori didattici, hitbox, collisioni e interazioni restano livelli separati dal fondale.
4. Le scene devono essere usate come ambientazioni effettive del gioco, non solo come immagini decorative nella documentazione.
5. Il percorso didattico resta guidato e sequenziale; non introdurre movimento libero che consenta di saltare lezioni o verifiche.
6. Il logo CODE QUEST compare solo nell'introduzione, mai nell'interfaccia durante il gioco.
7. Non dichiarare completata l'integrazione finché i due file binari non sono presenti nel branch, caricati dalla scena Phaser e verificati su desktop e smartphone.

## Stato tecnico verificato
- Il branch `reboot/clean-foundation` contiene già `public/assets/worlds/supermarket/supermarket_gameplay.jpg`, caricato da `src/game/SupermarketScene.ts`.
- La seconda immagine ricevuta in questa sessione non risulta ancora presente nel repository: il solo inserimento di questa scheda non equivale al caricamento dell'immagine.
- `main` non deve essere modificato o aggiornato in questa attività.
