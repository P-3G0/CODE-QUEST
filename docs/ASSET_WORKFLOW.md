# Procedura di gestione degli asset

Questa procedura è obbligatoria per ogni caricamento di immagini, audio, video, documenti e altri asset di CODE QUEST.

## Metodo di trasferimento

1. **PNG e altri file piccoli:** trasferimento diretto tramite Git Blob API.
2. **Pacchetti con molti asset:** compressione e trasferimento organizzato, mantenendo una struttura di cartelle chiara.
3. **File grandi:** Git locale e push tramite GitHub; usare Git LFS quando dimensioni e frequenza degli aggiornamenti lo rendono necessario.
4. **Dopo ogni caricamento:** verificare presenza, percorso, dimensione e integrità dei file; creare il commit; eseguire i test pertinenti e controllare il risultato della CI.

## Regole di verifica

- Non dichiarare un asset caricato finché non è stato riletto dal repository e verificato.
- Non considerare un concept, una tavola illustrata o un atlas preliminare come sprite definitivo pronto per la produzione.
- Verificare anche trasparenza, dimensioni, griglia, ritaglio dei frame e corrispondenza con il relativo manifest, quando applicabile.
- Non procedere alla fase successiva se i controlli obbligatori falliscono: correggere la causa e ripetere i test pertinenti.
- Evitare commit parziali o duplicati; mantenere percorsi e nomi coerenti.

## Attività finale obbligatoria

**Quando tutti gli asset dei personaggi e delle ambientazioni saranno stati caricati e verificati**, ricordare di creare il pacchetto completo ad alta risoluzione, organizzato per personaggio, animazione e ambientazione. Il pacchetto finale dovrà essere verificato prima di essere considerato consegnato.

## Nota sui personaggi

Il personaggio precedentemente indicato come “La Mente Brillante” si chiama ufficialmente **La Secchiona**. Usare questo nome in documentazione, interfaccia e riferimenti futuri.
