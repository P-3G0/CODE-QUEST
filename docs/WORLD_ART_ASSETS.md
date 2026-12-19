# CODEQUEST — Ambientazioni, 19/12/2026

Set grafico delle sette ambientazioni della Bibbia: fabbrica di occhi di vetro, museo delle cere a Ferragosto, magazzino di manichini difettosi, ufficio bagagli smarriti, showroom di vasche idromassaggio, fabbrica di omini gonfiabili e deposito giudiziario.

- 35 fondali dei sette mondi: 7 ingressi v2 già presenti, 28 nuovi reparti. I cinque fondali del supermercato restano invariati.
- Background statici originali 16-bit pixel art, vista laterale 16:9. Cinque reparti, sei tappe: briefing e lezione condividono ingresso, poi verifica, laboratorio, scrittura codice, mini-boss.
- Nuovi reparti generati in griglie 2×2 per ambiente, ritagliati separatamente (risoluzione sorgente circa 836×470 ciascuno) e impacchettati in WebP 1280×720 con ridimensionamento a pixel netti. Gli originali di generazione restano archiviati.
- Posizione del protagonista in anteprima coerente con il supermercato: x20%, piedi y81%, sprite separato. Gli NPC specifici, i passaggi animati e i contenuti didattici delle nuove missioni non fanno parte di questa consegna.
- Dal menu corsi: **ESPLORA LE AMBIENTAZIONI**. La galleria consente di scegliere ambiente e tappa senza modificare salvataggi, XP o sblocchi.
- Catalogo: `src/game/worldCatalog.ts`. Verificati 40 fondali distinti nella raccolta, 28 nuovi blob confrontati con SHA locali.

## Nuovi file
| File | Byte | Git blob SHA |
|---|---:|---|
| `public/assets/worlds/glass-eyes/02-smistamento.webp` | 416740 | `ab6242f1d4f5dff5b391bf87e28f01aa66af0ab7` |
| `public/assets/worlds/glass-eyes/03-soffiatura.webp` | 388176 | `f23c8ea97de48de0949d832f166158cdf36ba754` |
| `public/assets/worlds/glass-eyes/04-lucidatura.webp` | 400404 | `fba844a1e658b71ce2eed530a9c3f1dcfea79aab` |
| `public/assets/worlds/glass-eyes/05-collaudo.webp` | 414862 | `c2720eca3532a6cc551fd4cd47838d854963590b` |
| `public/assets/worlds/impound/02-cortile.webp` | 397534 | `fc238ff5018fa31b162d7f210736fc729a5dbe78` |
| `public/assets/worlds/impound/03-inventario.webp` | 360570 | `3515e21e1c69b32f04bb7ceda05ec3fc6b5dd14a` |
| `public/assets/worlds/impound/04-rimessa.webp` | 356218 | `d1ba76a1015a63a17eb1d5351d6fed191a62def7` |
| `public/assets/worlds/impound/05-varco.webp` | 366468 | `7fb6d2342d5b9860b6f2063c9a83ed0bb2fda313` |
| `public/assets/worlds/inflatable/02-cucitura.webp` | 367674 | `07e10417af866cdf3e380626283b557802eb3222` |
| `public/assets/worlds/inflatable/03-collaudo.webp` | 399582 | `bc269175565890c44edfcdfe9b651786fbef9837` |
| `public/assets/worlds/inflatable/04-imballaggio.webp` | 401766 | `44ee7bcac1f09cbacfdb6d85eb1f86564a077ba7` |
| `public/assets/worlds/inflatable/05-arena.webp` | 373378 | `6635beb91d39c0503fd018fba12831d0e82fdf21` |
| `public/assets/worlds/lost-luggage/02-smistamento.webp` | 265726 | `8ec40a48f833da8b8d5b159aa2ffeec1aaaeae6f` |
| `public/assets/worlds/lost-luggage/03-archivio.webp` | 240482 | `1ff42a59eb2fccd809dff3f5e324d35b67195746` |
| `public/assets/worlds/lost-luggage/04-scansione.webp` | 231862 | `e836d7677a1968372abb7d735df6fad07ac3e7f9` |
| `public/assets/worlds/lost-luggage/05-ritiro.webp` | 265030 | `07b72492b0ae0d6df9fe6f0e75258f853d2394f7` |
| `public/assets/worlds/mannequins/02-inventario.webp` | 316118 | `f1962079bc9782c37e8016cf64bb22835f510c5e` |
| `public/assets/worlds/mannequins/03-riparazioni.webp` | 320002 | `917f8cea0cc1dfb5af7400db95db656bbd1cf1d4` |
| `public/assets/worlds/mannequins/04-imballaggio.webp` | 287924 | `a9abb99770ad282f78f36a9fc5addd684e7f00ee` |
| `public/assets/worlds/mannequins/05-spedizioni.webp` | 308198 | `4259771bcc6d6a83f8f6e1b57c48a8982a62f7e7` |
| `public/assets/worlds/wax-museum/02-galleria.webp` | 404638 | `1b70dde6e0106b06984389d4968a8623b0ac3375` |
| `public/assets/worlds/wax-museum/03-restauro.webp` | 389190 | `b26e883456510f686e6aa9ed5534398a4043a083` |
| `public/assets/worlds/wax-museum/04-deposito.webp` | 363024 | `ff1bf062f982507804719caa03460c3f6a0fc305` |
| `public/assets/worlds/wax-museum/05-salone.webp` | 409674 | `870962917acd39ad9e53ef24c21e14acf861a5d1` |
| `public/assets/worlds/whirlpool/02-showroom.webp` | 488284 | `536ab5556833fe451ce3bd84241853185958f856` |
| `public/assets/worlds/whirlpool/03-collaudo.webp` | 455264 | `bdfd016c59eafd838319a11fbfae46217780d300` |
| `public/assets/worlds/whirlpool/04-terrazza.webp` | 478696 | `59784385eebfb33100530cf92dfd6f665d0e1518` |
| `public/assets/worlds/whirlpool/05-sala-demo.webp` | 491810 | `af4a9e6489184968dc5512ac4c26d345d59566cf` |
