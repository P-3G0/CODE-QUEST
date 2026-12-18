# Direzione grafica e gameplay — CODE QUEST 2.0

**Revisione approvata del 18/12/2026.** Si applicano [la Bibbia, §25](PROJECT_BIBLE.md) e il [contratto del supermercato](SUPERMARKET_WORLD_DESIGN.md).

## Direzione artistica
Visuale laterale 2D, pixel art 16-bit dettagliata; protagonista grande in primo piano a sinistra, interlocutore e problema a destra. Fondali fissi, profondità e prospettiva coerenti, pavimento riflettente, scaffali ricchi, luce calda, palette vivace. L'immagine fornita il 18 dicembre è il riferimento di qualità, scala e composizione. Il Nerd approvato non va sostituito con il protagonista dell'immagine.

Palette di prodotto: ciano #00E5F5, blu #087BFA, viola #5427E8, magenta #D000E8.

## Struttura
Un ambiente può contenere più scene collegate. Il supermercato è **un unico negozio** con cinque reparti contigui: Ingresso (briefing, lezione, laboratorio), Ortofrutta (10 esercizi, almeno 9 corretti), Scaffali (metodo), Panetteria (codice autonomo), Cassa (mini-Boss). Si avanza solo superando l'attività precedente. I reparti devono mantenere prospettiva, pavimento, architettura, palette e illuminazione coerenti.

Non introdurre movimento libero, fondali animati o animazioni idle continue. Il Nerd cammina al cambio di scena; NPC e mini-Boss, quando disponibili, sono sprite indipendenti. Il contenuto didattico resta a destra senza nascondere il protagonista; su schermi stretti è sotto la scena. Il Boss finale di livello è distinto dai mini-Boss delle missioni.

## Asset e verifica
Preservare sprite, loghi, immagini di riferimento originali. Il logo compare solo nell'introduzione. Non usare primitive e non adottare immagini rifiutate come fondali finali. I cinque fondali coordinati e il Nerd dettagliato erano stati approvati dal committente il 18/12/2026 e sono ora collegati al renderer. Il direttore è uno sprite separato. La resa deve essere verificata nel contesto reale su desktop e touch. Il logo originale LUCIDEAS è collegato solo all'introduzione.
