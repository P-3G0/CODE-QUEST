# Procedura operativa per gli asset di CODE QUEST

Questa procedura è obbligatoria per sprite, loghi, immagini, audio, video, documenti e altri asset. È coerente con la sezione 21 della [Project Bible](./PROJECT_BIBLE.md).

## Specifica di animazione dei personaggi

Ogni protagonista deve mantenere la stessa identità visiva, proporzioni, dimensioni dei frame e punto di ancoraggio in tutte le animazioni. Il set previsto comprende:
- idle: 4 frame;
- camminata: 4 frame;
- corsa: 4 frame;
- salto;
- atterraggio;
- accovacciamento.

Consegnare sia i frame PNG individuali sia lo sprite sheet/atlas PNG e un manifest JSON che descriva nomi, frame, ordine, velocità e animazioni. Il numero e la disposizione dei frame devono corrispondere al manifest. Gli asset devono avere trasparenza reale e non devono includere fondali opachi. Un concept o una tavola di pose non è uno sprite sheet pronto per l'integrazione.

## Metodo di trasferimento

1. **PNG e altri file piccoli:** trasferimento diretto tramite Git Blob API.
2. **Pacchetti con molti asset:** compressione e trasferimento organizzato, mantenendo percorsi e cartelle coerenti.
3. **File grandi:** Git locale e push tramite GitHub; valutare Git LFS quando dimensioni, frequenza di modifica o limiti del repository lo rendono necessario.
4. **Dopo ogni caricamento:** verificare i file, creare il commit e svolgere i test pertinenti.

## Verifiche obbligatorie dopo ogni caricamento

- presenza di ogni file nel percorso previsto;
- nome, estensione e dimensione;
- integrità tramite SHA/blob o confronto con il file sorgente;
- apertura effettiva del file e formato valido;
- per PNG: dimensioni, canale alpha/trasparenza e assenza di artefatti;
- per sprite sheet: griglia, dimensioni dei frame, margini, ritagli e coerenza con il manifest delle animazioni;
- assenza di duplicati non intenzionali;
- commit riferibile al batch caricato;
- test automatici o controlli visuali pertinenti;
- esito CI, quando sono disponibili workflow di verifica.

Un asset non è dichiarato caricato/verificato finché i controlli applicabili non sono stati completati. Un concept o una tavola di riferimento non equivale automaticamente a uno sprite pronto per il gioco.

## Pacchetto completo ad alta risoluzione — attività differita

**Da eseguire soltanto quando tutti gli sprite, loghi e asset previsti sono stati creati, caricati e verificati.**

Il pacchetto dovrà:
- includere gli originali alla massima risoluzione disponibile, senza ricampionamenti distruttivi;
- essere organizzato per personaggio, evoluzione, animazione, oggetto e ambientazione;
- includere sprite sheet, frame sorgente e manifest/metadati quando disponibili;
- mantenere trasparenze e profili colore;
- includere una distinta dei file con percorso, formato, dimensioni e hash;
- essere compresso in un archivio completo e sottoposto a verifica di integrità dopo la creazione.

**Promemoria di progetto:** non anticipare questo pacchetto mentre il set degli asset è ancora in lavorazione. Quando l'inventario risulterà completo, aprire la fase dedicata alla creazione e verifica del pacchetto ad alta risoluzione.
