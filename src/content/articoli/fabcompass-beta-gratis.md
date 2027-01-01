---
title: "FabCompass (ex OrcaForge): stampa 3D, CNC e laser in un programma"
description: "FabCompass (prima OrcaForge), stampa 3D, CNC e laser gratis e guidati: con la 0.17.0-beta dividi un progetto fra più stampanti."
categoria: stampa-3d
tipo: progetto
pubDate: 2026-12-03
updatedDate: 2027-01-01
cover: ../../assets/fabcompass-beta-rilascio.jpg
coverAlt: "Copertina: FabCompass beta 0.4.0, ex OrcaForge, gratis per sempre, stampa 3D, CNC e laser, con il logo arancione"
tags:
  - "fabcompass"
  - "orcaforge"
  - "software"
  - "open source"
  - "stampa 3d"
  - "cnc"
  - "laser"
draft: false
---

**FabCompass** è il programma che sto scrivendo da mesi per chi ha una stampante 3D, una piccola CNC
o un laser e vuole *fare delle cose*, non imparare cinque programmi diversi. È gratuito, lo resterà
per sempre, e il codice è aperto a tutti. La prima beta pubblica è uscita il 3 dicembre.

> **Nuovo nome.** Fino alla 0.3.0-beta il programma si chiamava **OrcaForge**: dalla 0.4.0-beta si
> chiama **FabCompass**. È lo stesso progetto, e impostazioni, calibrazioni e lavori salvati restano
> dove sono.

> **È gratis, per sempre.** Niente abbonamenti, niente pubblicità, niente versione a pagamento.
> Ti chiedo solo una cosa: **[iscriviti al canale YouTube Walter Maker Labs](https://www.youtube.com/@waltermakerlabs)**,
> dove provo le macchine che uso davvero e racconto come va avanti il programma.

[**Scarica FabCompass 0.17.0-beta per Windows, Linux e Mac**](https://github.com/walter-esposito/fabcompass/releases/tag/v0.17.0-beta)
&middot; [Codice sorgente su GitHub](https://github.com/walter-esposito/fabcompass)
&middot; [Guarda FabCompass in nove immagini](#fabcompass-in-nove-immagini)

**Aggiornamenti**

- [1 gennaio 2027: versione 0.17.0-beta, un progetto su più stampanti](#versione-0170-beta-un-progetto-su-più-stampanti)
- [1 gennaio 2027: versione 0.16.0-beta, il telefono ti avvisa](#versione-0160-beta-il-telefono-ti-avvisa)
- [31 dicembre 2026: versione 0.15.0-beta, scegli i confini su una mappa vera](#versione-0150-beta-scegli-i-confini-della-mappa)
- [28 dicembre 2026: versione 0.14.1-beta, arriva il Mac e «Annulla» annulla davvero](#versione-0141-beta-arriva-il-mac)
- [28 dicembre 2026: versione 0.14.0-beta, calibrazioni e ore di lavoro dal telefono](#versione-0140-beta-calibrazioni-e-ore-dal-telefono)
- [26 dicembre 2026: versione 0.13.0-beta, il tuo oggetto copiato anche in legno](#versione-0130-beta-il-tuo-oggetto-in-legno)
- [26 dicembre 2026: versione 0.12.0-beta, copi un oggetto con un video](#versione-0120-beta-copi-un-oggetto-con-un-video)
- [25 dicembre 2026: versione 0.11.0-beta, le lezioni diventano slide animate](#versione-0110-beta-le-lezioni-si-muovono)
- [25 dicembre 2026: versione 0.10.1-beta, primo pezzo sulla Kobra X vera](#versione-0101-beta-la-kobra-x-stampa-davvero)
- [25 dicembre 2026: versione 0.10.0-beta, grafica per il telefono, code di stampa e Kobra X in rete](#versione-0100-beta-la-grafica-per-il-telefono)
- [23 dicembre 2026: versione 0.9.0-beta, FabCompass sempre acceso e dal telefono](#versione-090-beta-sempre-acceso-e-dal-telefono)
- [20 dicembre 2026: versione 0.8.2-beta, FabCompass anche per Linux e tenda antimosche come le piastrine vere](#versione-082-beta-anche-per-linux)
- [16 dicembre 2026: versione 0.8.1-beta, foto incisa col laser galvo (ComMarker B4) e Monport UV Pro 6W](#versione-081-beta-foto-col-laser-galvo)
- [15 dicembre 2026: versione 0.8.0-beta, moda e tessuti: borsa, vestiti, cinture, scarpe, sneaker e tenda antimosche](#versione-080-beta-moda-e-tessuti)
- [14 dicembre 2026: versione 0.7.7-beta, livellamento e calibrazione del flusso prima di stampare, archi dei DXF](#versione-077-beta-prima-di-stampare)
- [14 dicembre 2026: versione 0.7.6-beta, dadi da 4 a 20 facce con le immagini e case anche nei paesi piccoli](#versione-076-beta-dadi-da-4-a-20-facce)
- [13 dicembre 2026: versione 0.7.5-beta, gli edifici della mappa ora escono anche nell'app installata](#versione-075-beta-correzione-degli-edifici)
- [13 dicembre 2026: versione 0.7.4-beta, la tua città in rilievo con edifici e strade, e mappa della nazione sul PC](#versione-074-beta-la-tua-città-in-rilievo)
- [13 dicembre 2026: versione 0.7.3-beta, calibrazione rapida e bobine calibrate nel Magazzino](#versione-073-beta-calibrazione-rapida)
- [13 dicembre 2026: versione 0.7.2-beta, controlli di ogni macchina e prove dei supporti](#versione-072-beta-i-controlli-di-ogni-macchina)
- [12 dicembre 2026: versione 0.7.1-beta, aggiornamenti automatici e laser via USB](#versione-071-beta-si-aggiorna-da-solo)
- [11 dicembre 2026: versione 0.6.0-beta, colori sul metallo, laser xTool e idee nuove](#versione-060-beta)
- [10 dicembre 2026: versione 0.5.0-beta, supporti corretti e quadro a strati](#versione-050-beta)
- [9 dicembre 2026: versione 0.4.0-beta, nuovo nome FabCompass](#versione-040-beta)
- [8 dicembre 2026: versione 0.3.0-beta](#versione-030-beta)
- [6 dicembre 2026: versione 0.2.0-beta](#versione-020-beta)
- [3 dicembre 2026: versione 0.1.0-beta](#versione-010-beta)

## Perché l'ho fatto

Chi comincia con la stampa 3D si trova davanti uno slicer pieno di parametri. Chi passa alla CNC
scopre che il CAM è un altro mondo, con altre parole. Chi prende un laser deve imparare un terzo
programma. Ogni macchina ha il suo software, il suo modo di collegarsi e i suoi termini.

FabCompass parte dalla domanda opposta: **cosa vuoi ottenere?** Un portachiavi, un'insegna, un pezzo
di ricambio, un'incisione. Rispondi a poche domande e il programma prepara il file e lo manda alla
macchina. Chi arriva dalla stampa 3D trova la CNC spiegata con le stesse parole, e viceversa.

## Cosa fa

**Stampa 3D**

- Prepara le stampe con i profili ufficiali della tua stampante: sotto il cofano usa
  [OrcaSlicer](https://github.com/SoftFever/OrcaSlicer).
- Generatori pronti: targhe e insegne, portachiavi, sottobicchieri, biglietti da visita, QR code in
  3D, foto in rilievo o a colori, mattoncini a incastro e un catalogo di 179 pezzi.
- **Mattoncini da una foto**: la foto diventa un set di piastrine da costruzione, con le istruzioni
  strato per strato e i pezzi da stampare.
- **Un colore per pezzo**: un modello a più colori diviso in pezzi a incastro, uno per colore, da
  stampare senza cambi filamento.
- Un piatto con più oggetti diversi, disposti da soli in base alla stampante.
- **Pupazzetto da foto**: dalla foto di una persona un pupazzetto a colori con la testa grande, con
  capelli, barba, occhiali e vestiti scelti da un kit.
- Stampe multicolore, calibrazioni guidate (temperatura, flusso, retrazione, supporti, anche in due sole stampe) e, sulle stampanti
  collegate in rete, invio, pausa, fotocamera e timelapse.

**CNC**

- Percorsi utensile da disegni DXF e SVG, spianatura, circuiti stampati da KiCad.
- Idee pronte: scritte con la fresa a V, portachiavi, sottobicchieri, taglieri, vassoi, scatole a
  incastro, puzzle.
- Sulla Makera Z1 Pro: controllo manuale, luce, soffio d'aria sul pezzo, ionizzatore e fotocamera.
  Prima di lavorare puoi fare la **prova in aria**, con la fresa alzata e il mandrino spento.
- Anche le Makera Carvera e Carvera Air.

**Laser**

- Incisione e taglio da disegni e foto, scatole a incastro, idee pronte, prova del contorno.
- Foto dentro il cristallo K9 e collegamento diretto ai laser galvo, senza EZCAD.

In tutto la pagina *Cosa vuoi fare?* raccoglie 38 strumenti guidati.

## FabCompass in nove immagini

Cosa puoi fare con la stampante 3D, il laser e la CNC, come funzionano le guide passo passo e i
quiz dell'Accademia e della guida ai materiali. Le schermate e le anteprime vengono dal programma
vero. Clicca su un'immagine per vederla grande.

<div class="galleria">

![Copertina: OrcaForge 0.3.0-beta, stampa 3D, CNC e laser in un solo programma, gratis per sempre](../../assets/orcaforge-galleria/01.png)

![Stampa 3D: idee pronte senza saper disegnare, come portachiavi col nome, lampada dalla foto, insegna neon, vasi, formine, barattolo a vite, targa, medaglietta e foto a colori](../../assets/orcaforge-galleria/02.png)

![Laser: foto incisa, portachiavi in legno, segnalibro, sottobicchieri, scatola a incastro, targhetta, stencil, disegno a mano e prova del materiale](../../assets/orcaforge-galleria/03.png)

![CNC: insegna con la fresa a V, tagliere, puzzle dalla foto, vassoio, scatola a incastro, portachiavi, pannello porta-attrezzi, basetta elettronica e rilievo da foto](../../assets/orcaforge-galleria/04.png)

![Guidato passo passo: la schermata del portachiavi laser con l'anteprima; 34 strumenti guidati per 3 macchine](../../assets/orcaforge-galleria/05.png)

![Novità della 0.3.0: dividi in pezzi, perni, viti o coda di rondine, più colori che testine, più oggetti sullo stesso foglio](../../assets/orcaforge-galleria/06.png)

![Accademia: 36 lezioni in 4 percorsi e 88 domande di quiz spiegate, con la schermata di un quiz](../../assets/orcaforge-galleria/07.png)

![Guida ai materiali: 27 materiali, adatti o da evitare per CNC, laser e stampa 3D, e il test da 8 domande](../../assets/orcaforge-galleria/08.png)

![Gratis per sempre: ti chiedo solo di iscriverti al canale YouTube Walter Maker Labs](../../assets/orcaforge-galleria/09.png)

</div>

## L'intelligenza artificiale gira sul tuo PC

Alcune funzioni usano modelli di intelligenza artificiale: ritagliare il soggetto da una foto,
stimarne la profondità per un rilievo, ricavare un oggetto 3D da una foto. **Girano sul tuo
computer**, si scaricano solo se li usi e le tue foto non escono di casa. Niente abbonamenti, niente
cloud.

## Aggiornamenti

Le novità di ogni versione, dalla più recente.

### Versione 0.17.0-beta: un progetto su più stampanti

Hai un progetto 3MF con più piatti e più di una stampante? Ora puoi dividerlo, anche fra macchine diverse: per esempio
un piatto sulla Snapmaker U1, uno sulla Kobra X e uno sulla A1 mini.

1. Apri il progetto in **Stampa un modello**, dal PC o dal telefono.
2. Scegli stampante e filamento per ogni piatto.
3. Prepara i piatti e avvia quelli pronti: ogni stampa parte solo dopo la tua conferma che il piatto è libero.

Lo stesso piatto può andare anche su più stampanti, per fare più copie. Ogni piatto usa un solo materiale, con più
colori se la stampante li gestisce, e le impostazioni di stampa sono quelle di FabCompass, non quelle del progetto.

Per chi usa la **modalità server** su Windows: quando premi la X, FabCompass chiede se chiudere solo la finestra o anche
il server. Quando riapri la finestra controlla se c'è una versione nuova.

Ho preparato un progetto di prova per le tre stampanti e l'ho avviato su una simulata. Una stampa vera di un progetto
diviso manca ancora: se la fai, raccontami com'è andata.

Tutti i dettagli nella [pagina della 0.17.0-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.17.0-beta).

### Versione 0.16.0-beta: il telefono ti avvisa

Ora le notifiche arrivano sul telefono, anche con FabCompass chiuso e fuori casa:

- **lavoro finito**, per la stampa 3D e per i lavori CNC e laser avviati da FabCompass;
- **problemi e pause**: errori, filo finito, cambio colore, utensile da cambiare;
- **spaghetti**: la fotocamera vede la stampa che si rovina;
- **macchina sparita** dalla rete mentre lavorava.

Per attivarle collega il telefono dalla pagina «Server e telefono», apri FabCompass dall'icona sulla schermata Home,
tocca la campanella e premi **Attiva le notifiche**. Su iPhone serve iOS 16.4 o più recente.

Il **controllo spaghetti** ora può partire da solo a ogni stampa e, se vuoi, metterla anche in pausa. Ha bisogno di
luce ed è un aiuto, non una garanzia. Le foto non escono dal PC e il testo delle notifiche viaggia cifrato.

Finora l'ho provato con una stampante simulata e notifiche consegnate davvero a un browser. Mancano un telefono vero e
una stampa che si rovina sul serio: se succede a te, raccontami com'è andata.

Tutti i dettagli nella [pagina della 0.16.0-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.16.0-beta).

### Versione 0.15.0-beta: scegli i confini della mappa

Prima scrivevi il luogo e scoprivi solo nell'anteprima quale zona era finita nel pezzo. Ora la scegli tu, prima:

1. Scrivi il luogo e premi **Cerca**: compare la mappa con un riquadro sopra.
2. Sposta il riquadro e tira gli angoli. La parte chiara è quella che finirà nel pezzo, anche tonda o a cuore.
3. Premi **Usa questa zona**: arriva l'anteprima, con accanto la zona scelta.

Vale per la mappa in rilievo, con la stampante o la CNC, e per la mappa della città con il laser. Puoi accendere le
montagne in rilievo per inquadrare bene una cima, e funziona anche dal telefono, con le dita.

La zona è sempre quadrata, con dentro il tondo o il cuore. Una mappa scelta così non l'ho ancora stampata, fresata o
incisa davvero: se ne fai una, raccontami com'è venuta.

Tutti i dettagli nella [pagina della 0.15.0-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.15.0-beta).

### Versione 0.14.1-beta: arriva il Mac

- **Da aggiornare subito.** Nel programma installato, alla domanda «Sicuro?» il comando partiva anche con «Annulla»,
  per esempio avviando o fermando una stampa. Era un mio errore, presente dalla 0.7.0. Ora «Annulla» lo ferma davvero.
  Nel browser e sul telefono il problema non c'era.
- **OrcaSlicer 2.5.** Con l'ultimo OrcaSlicer appena scaricato le stampe non si preparavano, perché è cambiato il
  formato dei profili delle stampanti. Ora i profili ufficiali sono dentro FabCompass.
- **FabCompass per Mac.** Funziona sui Mac con chip Apple (M1 o successivo) e macOS 14 o più recente. Come si installa
  è spiegato [più sotto](#come-installarlo).

L'ho provato su un Mac virtuale, dove si installa, si apre e prepara le stampe. Con una stampante, una CNC o un laser
veri collegati a un Mac non l'ho ancora provato: se lo fai tu, raccontami com'è andata.

Tutti i dettagli nella [pagina della 0.14.1-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.14.1-beta).

### Versione 0.14.0-beta: calibrazioni e ore dal telefono

- **Quanto ha lavorato ogni macchina.** Sotto la telecamera vedi ore di stampa, kg di filamento e bobine caricate. Per
  CNC e laser vedi ore, numero di lavori, controlli fatti e, se la macchina lo comunica, l'utensile montato.
- **Le calibrazioni.** Un ingranaggio accanto allo stato della stampante: scegli la bobina, prepari la prova, la avvii.
  A stampa finita scegli il pezzo migliore e il valore resta salvato.
- **CNC e laser.** L'ingranaggio apre i controlli da fare, con la guida di ognuno.

Le stampanti con Klipper e la Snapmaker U1 danno i totali veri. Bambu Lab e Anycubic non li mandano sulla rete di casa:
li conta FabCompass, e tu puoi scrivere una volta le ore che leggi sul display.

Ho aperto queste pagine con le mie macchine vere, ma non ho ancora stampato una prova di calibrazione avviata dal
telefono.

Tutti i dettagli nella [pagina della 0.14.0-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.14.0-beta).

### Versione 0.13.0-beta: il tuo oggetto in legno

- **Con la CNC.** L'oggetto copiato dal video si scolpisce: un lato in rilievo, oppure tutto intero in due metà da
  incollare. Se la tavola è troppo sottile, il pezzo si rimpicciolisce da solo e il programma lo dice.
- **Con il laser.** L'oggetto diventa fette numerate da incollare. Su ognuna è inciso il contorno di quella che va
  sopra, e due fori per gli stecchini tengono tutto in fila.
- **Il foglio da stampare.** Dall'iPhone ora si stampa, si invia o si salva in Foto. Sul PC il pulsante lo apre nel
  browser: prima, nel programma installato, non faceva niente.
- **Laser, tutte le idee.** Ne comparivano solo sette: ora ci sono anche ingranaggi, orologio, mappa della città,
  quadro a strati e puzzle col nome.
- **Rilievi CNC in circa metà tempo.** La fresa scende veloce dove il legno è già stato tolto.
- **Accademia.** Due lezioni nuove con slide animate, una per la CNC e una per il laser.

Percorsi e misure sono controllati dai test e in simulazione. Su una CNC o un laser veri non li ho ancora provati: la
prima volta usa un legno di scarto e resta vicino alla macchina.

Tutti i dettagli nella [pagina della 0.13.0-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.13.0-beta).

### Versione 0.12.0-beta: copi un oggetto con un video

- **«Copia un oggetto».** Giri intorno a un oggetto con il telefono, carichi il video e ottieni un pezzo 3D chiuso,
  pronto da stampare. Sono tre passi e non c'è niente da impostare.
- **Misure vere.** Stampi un foglio e ci appoggi sopra l'oggetto: il disegno dice al programma quanto è grande.
  Senza stampante usi un giornale e alla fine scrivi l'altezza.
- **Lisci e lucidi.** Sono i più difficili, perché non c'è niente da riconoscere. Con due puntini di pennarello
  lavabile o un velo di talco vengono bene; altrimenti la forma, più semplice, viene dal contorno.
- **Sul tuo PC.** Lavorano COLMAP e OpenMVS, due programmi liberi che si scaricano la prima volta (46 MB su Windows,
  204 MB su Linux). Non serve una scheda NVIDIA. Di solito ci vogliono 10-20 minuti.
- **Accademia.** Nuova lezione con slide animate, e le lezioni si aprono subito sotto il blocco che scegli.

L'ho provata con video simulati di pezzi noti (errore tipico 0,15-0,3 mm, 0,6-1 mm per gli oggetti lisci) e con 47 foto
vere di una serie pubblica. Un video vero del telefono manca ancora: se la provi, dimmi com'è andata.

Tutti i dettagli nella [pagina della 0.12.0-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.12.0-beta).

### Versione 0.11.0-beta: le lezioni si muovono

- **Accademia con slide animate.** Tutte le 62 lezioni si aprono con disegni che si muovono e poche parole:
  la fresa che gira fuori dalla linea, il raggio che va a fuoco, i supporti che si staccano. Partono da
  sole, un tocco le mette in pausa. Il testo completo c'è ancora, sotto «Leggi tutti i dettagli».
- **Un consiglio corretto.** La lezione CNC 8 diceva di rallentare se il bordo del pezzo è bruciato: è il
  contrario. Bisogna avanzare più svelti o abbassare i giri.
- **Luce della stampante.** Il pulsante si aggiorna da solo, anche se la luce si accende in un altro modo. L'ho provato
  con una stampante simulata, non ancora sulla mia Kobra X.
- **iPhone.** Toccando un campo la pagina non si ingrandisce più.

Tutti i dettagli nella [pagina della 0.11.0-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.11.0-beta).

### Versione 0.10.1-beta: la Kobra X stampa davvero

- **Kobra X provata su una stampante vera.** Nella 0.10.0 l'invio dei file e la telecamera non
  funzionavano: corretti. Ho stampato il primo pezzo da FabCompass, con pausa e ripresa. Mancano ancora la
  prova dello stop e delle stampe a più colori.
- **Preparazione più chiara.** Vedi se la stampante si scalda o livella il piatto, non una percentuale finta.
- **Telefono.** I cinque pulsanti ci sono su ogni pagina, e dopo un aggiornamento del PC la pagina si
  ricarica da sola.

Tutti i dettagli nella [pagina della 0.10.1-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.10.1-beta).

### Versione 0.10.0-beta: la grafica per il telefono

- **Una vista fatta per il telefono.** Pulsanti grandi e cinque sezioni in basso: Macchine (telecamera,
  percentuale, ora di fine, pausa e stop), Code, Stampa, Magazzino e Altro. Dalla sezione Stampa carichi
  un file o cerchi un modello, scegli materiale e qualità e avvii. Sul PC resta tutto com'era.
- **Code di stampa.** Una pagina sola con tutte le stampanti: cosa stanno facendo, quanto manca e cosa
  viene dopo. Prima di avviare un lavoro controlli la bobina per ogni colore.
- **Anycubic Kobra X in rete, senza plugin.** Invio, avvio, pausa, stop, bobine, luce e telecamera. Sul
  display accendi *Impostazioni → Rete → Modalità LAN*, poi in FabCompass *Profili → Cerca in rete*.
  Finché è accesa, l'app Anycubic non vede la stampante. Sul PC serve anche Anycubic Slicer Next.
- **Claude Code.** Dopo averlo installato, «Controlla di nuovo» lo trova subito.

Per la Kobra X usa la 0.10.1-beta, che corregge invio e telecamera. Tutti i dettagli
nella [pagina della 0.10.0-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.10.0-beta).

### Versione 0.9.0-beta: sempre acceso e dal telefono

- **Dal telefono, anche fuori casa.** La nuova pagina «Server e telefono» ti guida in cinque passi con
  [Tailscale](https://tailscale.com), una rete privata gratuita per uso personale: niente router da
  configurare, inquadri un codice QR e metti FabCompass fra le app. Entra solo il tuo account.
- **Modalità server (Windows).** Su un PC sempre acceso FabCompass parte con Windows e resta accanto
  all'orologio, anche con la finestra chiusa e lo schermo spento. Dopo un riavvio riparte quando fai
  l'accesso a Windows.
- **Laser e CNC solo se sei lì.** Dal telefono partono solo se confermi di essere davanti alla macchina;
  pausa e stop funzionano sempre. Per un'emergenza vale il pulsante sulla macchina.

Le pagine si adattano allo schermo del telefono, ma sono ancora quelle del PC: le schermate fatte apposta
arriveranno. **Non ho ancora provato l'accesso con un telefono vero.** Tutti i dettagli nella
[pagina della 0.9.0-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.9.0-beta).

### Versione 0.8.2-beta: anche per Linux

Uscita il **20 dicembre 2026**. Chi ha la 0.7.0 o successiva su Windows la riceve da solo.

- **FabCompass c'è anche per Linux.** Accanto all'installatore per Windows trovi l'**AppImage**, che va
  su qualsiasi distribuzione e si aggiorna da solo, e il pacchetto **.deb** per Debian, Ubuntu e Mint.
  È la prima versione: su GitHub controllo che il motore parta e mostri la pagina, ma su un PC Linux
  vero non l'ho ancora provata. Le istruzioni sono in [Come installarlo](#come-installarlo).
- **Tenda antimosche rifatta come le piastrine vere.** Ogni piastrina è una striscia sola con una
  cerniera sottile in mezzo e una fessura a buco di serratura in ogni metà: la pieghi in due, ne infili
  una metà di taglio nella fessura della piastrina di sopra, fai scendere la cerniera nel foro tondo e
  la giri piatta. Resta agganciata senza colla e senza perni. I fianchi sono dritti, così tra le file
  non passano le mosche. La versione di prima, con le file già unite, non era come le tende vere.

Anche la tenda non è ancora stata stampata: comincia dalla «Prova», un attacco e due piastrine in PETG.
Note complete nella
[pagina della 0.8.2-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.8.2-beta).

### Versione 0.8.1-beta: foto col laser galvo

Uscita il **16 dicembre 2026**. Chi ha la 0.7.0 o successiva la riceve da solo.

- **Foto incisa anche con i laser galvo a fibra**, come il ComMarker B4 MOPA. Nella scheda «Foto» scegli
  «Galvo a fibra»: la foto diventa puntini su righe fitte (da 0,04 a 0,08 mm) e va al laser con il cavo
  USB, dopo la verifica della lente con la luce rossa e le conferme di sicurezza. Ci sono valori di
  partenza per inox, alluminio anodizzato, ardesia e ottone; sui materiali dove il laser fa un segno
  chiaro FabCompass incide le parti chiare, così la foto non esce in negativo.
- **Monport UV Pro 6W** (serie GM UV): laser UV a 355 nm da 6 W con campo di 150 mm, per il cristallo e
  le marcature fini. Ha una scheda BSL, non JCZ: FabCompass prepara i file (anche i puntini per il
  cristallo) e il lavoro parte da BSLAppSimple o da LightBurn.
- **Aggiornamenti con la barra**: dopo «Aggiorna ora» si apre una finestrella con la percentuale e i
  MB scaricati. Prima non si vedeva niente e sembrava che il clic non avesse fatto nulla.

Come per i colori sul metallo, l'invio diretto al B4 l'ho provato solo con il laser simulato: la prima
volta incidi una foto piccola su un ritaglio. Note complete nella
[pagina della 0.8.1-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.8.1-beta).

### Versione 0.8.0-beta: moda e tessuti

Uscita il **15 dicembre 2026**. Chi ha la 0.7.0 o successiva la riceve da solo.

C'è un gruppo nuovo, **Moda e tessuti**, con cose da indossare e da usare in casa. Quasi tutte escono
dalla stampante già unite, senza supporti, e c'è sempre una prova piccola da fare prima.

- **Tessuto a maglie**: maglie già agganciate stampate in un pezzo solo, che si piegano come una stoffa.
- **Stampa sul tulle**: la stampante si ferma da sola dopo due strati, tu stendi il tulle e lei continua
  sopra (squame, esagoni, stelle, cuori, fiori…).
- **Borsa montabile**: pannelli piatti uniti da cerniere con un pezzo di filamento come perno, con
  manici, coperchio e calamite.
- **Pannelli per vestiti**: gonna a teli, top o pannello libero in tessuto a maglie sulle tue misure,
  divisi in piatti numerati.
- **Cintura a maglie**: con i perni di filamento oppure **arrotolata e stampata in un pezzo solo**, in
  piedi, con le cerniere già una dentro l'altra. Esce unita e regge meglio la trazione.
- **Scarpe in TPU sul tuo numero**: ciabatte, infradito, sandali, una scarpa chiusa tipo mocassino e
  **sneaker traforate**, con i lacci o senza, tipo calzino. La forma nasce da quella del piede, e la
  rete di rombi la fa piegare e respirare.
- **Tenda antimosche a piastrine**: le piastrine a due rombi escono già unite in file, sulla misura
  della tua porta (un disegno mio dello stesso genere di quelle di una volta).
- **Descrivilo e lo disegna l'IA**: ora funziona anche con un'IA sul tuo PC (Ollama, LM Studio, vLLM),
  senza Claude.
- Se un pezzo non sta sul piatto, FabCompass lo dice in chiaro prima di preparare la stampa. Sulle
  Bambu Lab ora funzionano anche le pause e i cambi filamento a mano.

Ogni idea ha la sua lezione con il quiz in Accademia. Le ho preparate tutte con OrcaSlicer, ma **non le
ho ancora stampate**: se le provi, raccontami com'è andata. Le note complete sono nella
[pagina della 0.8.0-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.8.0-beta).

### Versione 0.7.7-beta: prima di stampare

Uscita il **14 dicembre 2026**. Chi ha la 0.7.0 o successiva la riceve da solo.

- **Prima di stampare**: accanto ad «Avvia stampa» ci sono delle caselle facoltative per il
  livellamento del piatto, la calibrazione del flusso e, sulle Bambu Lab, il controllo delle
  vibrazioni. Ogni casella spiega cosa fa e quanto tempo aggiunge, e le scelte restano salvate per
  ogni stampante.
- **Snapmaker U1**: finora, avviata da FabCompass, riusava il livellamento vecchio, perché il firmware
  lo azzera dopo ogni stampa e va chiesto all'avvio. Ora lo rifà prima di ogni stampa.
- **Spurgo**: nella pagina Stampa 3D, quando scegli più colori, puoi scegliere anche dove spurgare al
  cambio colore.
- **CNC e laser**: nei file DXF gli archi dentro le linee, come gli angoli arrotondati disegnati col
  CAD, ora diventano curve vere. Prima uscivano tagliati di sbieco.
- La pagina del progetto su GitHub ora è prima in inglese e poi in italiano.

Le scelte prima della stampa non le ho ancora provate sulle mie stampanti. Le note complete sono
nella [pagina della 0.7.7-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.7-beta).

### Versione 0.7.6-beta: dadi da 4 a 20 facce

Uscita il **14 dicembre 2026**. Chi ha la 0.7.0 o successiva la riceve da solo.

- **Dado da gioco**: ora con 4, 6, 8, 10, 12 o 20 facce. Le facce opposte sommano sempre uguale, come
  nei dadi veri, e il 6 e il 9 hanno la lineetta sotto. Sulle facce puoi mettere numeri, parole tue o
  **piccole immagini** (cuore, stella, luna, casetta… o un tuo disegno), stampate in un secondo colore.
  Il dado a 6 facce resta come prima.
- **Mappa in rilievo**: nei paesi dove OpenStreetMap ha solo le strade si aggiungono gli edifici
  riconosciuti da Microsoft nelle foto satellitari, solo dove mancano. Casalincontrada, vicino a
  Chieti, passa da 26 a 302 edifici. Si può sempre scegliere «Solo OpenStreetMap».
- **Case piccole**: quelle più piccole dell'ugello vengono allargate quanto basta per stamparle,
  invece di sparire.

I dadi nuovi e le nuove mappe non li ho ancora stampati. Le note complete sono nella
[pagina della 0.7.6-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.6-beta).

### Versione 0.7.5-beta: correzione degli edifici

Uscita il **13 dicembre 2026**, qualche ora dopo la 0.7.4. Nell'app installata la mappa in rilievo dava
«HTTP 500» appena sceglievi gli edifici: durante la preparazione dell'installatore era entrata una
versione nuova di una libreria per la geometria 3D che funziona in modo diverso. Lo stesso errore
poteva fermare anche dividere i modelli grandi, un colore per pezzo, kit card e quadro a strati.
Ora l'installatore usa la versione giusta e, se succede di nuovo, si ferma prima di arrivare a te.
Chi ha la 0.7.0 o successiva la riceve da solo.

Le note complete sono nella [pagina della 0.7.5-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.5-beta).

### Versione 0.7.4-beta: la tua città in rilievo

Uscita il **13 dicembre 2026**. Chi ha la 0.7.0 o successiva la riceve da solo; chi ha già la 0.7.3
vede l'elenco delle novità direttamente nella domanda «Aggiorna ora».

**Mappa in rilievo con strade, acqua ed edifici**: sopra il terreno puoi mettere le strade, l'acqua
e gli **edifici** di OpenStreetMap, ognuno come pezzo a parte nel suo colore. Gli edifici hanno
l'altezza vera quando OpenStreetMap la conosce (o i piani), altrimenti un'altezza tipica. Con gli
edifici la zona va da 0,5 a 3 km: da più lontano le case sarebbero più sottili dell'ugello. La vista
dall'alto ora è ombreggiata come una carta topografica (prima veniva a righe), e cercando una città
come «Chieti» non finisce più al centro della provincia, in campagna.

**OpenStreetMap più affidabile**: strade ed edifici si chiedono a quattro server, chi è occupato viene
saltato, e tutto quello già scaricato resta salvato sul PC.

**Mappa della nazione sul PC (facoltativa)**: scarichi una volta da Geofabrik la mappa della tua
nazione o della tua regione (l'Italia è divisa in cinque) e da lì in poi edifici, strade, acqua e
ricerca del luogo funzionano senza i server di OpenStreetMap. Per l'Italia del Sud: 426 MB da
scaricare, circa 12 minuti, 800 MB sul PC.

**Decorazione di Natale**: nel cuore, nella stella e nell'alberello il nome usciva dal bordo ed era
tagliato; ora entra tutto.

**Accademia**: la lezione sulle mappe ha due domande nuove. In tutto 54 lezioni, 153 domande e 101
strumenti.

**Cosa è provato.** Chieti con 1112 edifici, vista nell'app in 3D e dall'alto, e la mappa del Sud
Italia preparata sul PC (3,17 milioni di edifici); non l'ho ancora stampata. Passano tutti i 1764
test automatici.

Le note complete sono nella
[pagina della 0.7.4-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.4-beta).

### Versione 0.7.3-beta: calibrazione rapida

Uscita il **13 dicembre 2026**, poche ore dopo la 0.7.2. Chi ha la 0.7.0 o successiva la riceve da
solo: all'avvio FabCompass chiede «Aggiorna ora» o «Più tardi».

**Calibrazione rapida di un filamento nuovo**: due stampe invece di cinque. Prima la torre della
temperatura, da sola, perché la temperatura vale per tutto il piatto. Poi un piatto con 5 blocchetti
per il flusso, 5 mensoline per i supporti e la torre della retrazione: circa 25 g di filamento e
un'ora sulla Snapmaker U1. Ogni blocchetto ha il suo flusso, impostato pezzo per pezzo nello slicer;
alla fine scegli i migliori e salvi tutto insieme. Il pressure advance resta una prova a parte.

**Calibrazioni legate al filamento vero**

- Dopo ogni calibrazione scegli **marca, tipo e colore** del filamento fra le bobine del Magazzino;
  se la bobina non c'è la aggiungi da lì.
- Nel **Magazzino** ogni bobina mostra se è calibrata su ogni stampante. Stessa marca e stesso tipo
  valgono per tutti i colori.
- Due marche sullo stesso profilo di OrcaSlicer non si cancellano più a vicenda: «Usa queste
  calibrazioni» rimette i valori di quella che stai usando.

**Novità a ogni aggiornamento**: da questa versione la finestra «Aggiorna ora» mostra l'elenco delle
novità, in italiano o in inglese secondo la lingua di Windows, e dopo l'aggiornamento FabCompass le
fa vedere una volta. Per chi passa dalla 0.7.2 si vedono dopo l'aggiornamento; dentro la domanda
compariranno dalla prossima versione.

**Accademia**: la lezione sull'ordine delle calibrazioni spiega la prova rapida e il Magazzino, con
tre domande nuove. In tutto 54 lezioni, 151 domande e 101 strumenti.

**Cosa è provato.** Ho misurato nel G-code della U1 e dell'A1 mini che il flusso pezzo per pezzo
esce esatto (0,90, 0,95, 1,00, 1,05 e 1,10), ma il piatto non l'ho ancora stampato. Passano tutti i
1753 test automatici.

Le note complete sono nella
[pagina della 0.7.3-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.3-beta).

### Versione 0.7.2-beta: i controlli di ogni macchina

Uscita il **13 dicembre 2026**. Chi ha la 0.7.0 o la 0.7.1 la riceve da solo: all'avvio FabCompass
chiede «Aggiorna ora» o «Più tardi».

**Controlli prima di usare la macchina**

- Su ogni macchina, in *Profili*, delle icone dicono subito cosa è fatto e cosa manca: ✓ verde
  fatto, ! giallo da fare, ○ grigio facoltativo, – non serve per quella macchina.
- **Stampa 3D**: collegamento, poi temperatura, flusso, pressure advance, retrazione e supporti. Le
  calibrazioni valgono per stampante *e* filamento: con un filamento nuovo le icone tornano gialle.
- **Laser**: collegamento, occhiali giusti per il tuo laser, impostazioni della macchina, fuoco e
  prova del materiale. **CNC**: sicurezza, collegamento, prime mosse con la prova in aria, taglio
  di prova su uno scarto.
- Quello che FabCompass sa da solo diventa verde da solo; gli altri li segni tu con «Fatto», e con
  «da rifare» se cambi testa, lente o materiale. Se stampi con i supporti senza aver fatto la prova
  per quel filamento, te lo ricorda.

**Supporti: tre prove nuove**

- Serie **«Fine»**, con distanze da 0 a 0,16 mm, per i filamenti che si staccano bene già con la
  distanza più piccola.
- **Interfaccia in un altro filamento**: solo gli strati che toccano il pezzo nel secondo filamento
  (per esempio PETG sotto il PLA), il resto del supporto nel filamento del pezzo. La distanza resta
  0 e la prova sceglie quanto è fitta l'interfaccia; il valore si salva a parte.
- **Prova dell'interfaccia**, con un filamento solo: righe rade si staccano facilmente, interfaccia
  piena lascia il sotto liscio.
- Ho misurato una cosa che vale la pena sapere: con un filamento solo le distanze escono esatte,
  nelle stampe a più colori con la torre di spurgo OrcaSlicer le porta a 0 o a uno strato intero.

**Accademia**: le risposte dei quiz ora sono mescolate (prima la giusta era quasi sempre la prima),
una lezione nuova sui controlli e qualche testo corretto. In tutto 54 lezioni e 148 domande.

**Cosa è provato.** Le nuove prove dei supporti le ho controllate nello slicer sulla Snapmaker U1,
ma non le ho ancora stampate. L'aggiornamento invece l'ho provato davvero, questa volta con la finestra «Aggiorna ora»: dalla 0.7.1 alla 0.7.2 in circa 35 secondi. Passano tutti i 1751 test automatici.

Le note complete sono nella
[pagina della 0.7.2-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.2-beta).

### Versione 0.7.1-beta: si aggiorna da solo

Uscita il **12 dicembre 2026**, insieme alla 0.7.0-beta. **Dalla 0.7.0 FabCompass si aggiorna da
solo**: all'avvio controlla se c'è una versione nuova e chiede «Aggiorna ora» o «Più tardi». Se
scegli di aggiornare scarica la versione nuova, controlla la firma, si chiude, installa e si riapre.
Impostazioni, calibrazioni e lavori salvati restano dove sono. Se una macchina sta lavorando,
scegli «Più tardi». La 0.7.1 è servita proprio a provarlo: la 0.7.0 installata su un PC Windows 11
si è aggiornata da sola in meno di un minuto.

**Laser e CNC via USB**

- Scheda nuova **«Collega il laser»**, per i laser a diodo via USB (Ortur, Atomstack, Sculpfun,
  Creality Falcon, Longer, Mecpow…): scegli la porta USB e FabCompass legge le impostazioni della
  macchina, senza muoverla e senza accendere il laser. Poi ti dice cosa sistemare:
  - **$32, modalità laser**: se è spenta il laser lascia punti bruciati negli angoli. FabCompass la
    accende sulla macchina, solo se glielo chiedi.
  - **$30, potenza massima**: macchina e FabCompass devono usare lo stesso valore, altrimenti le
    incisioni vengono troppo scure o troppo chiare.
  - **Area e velocità massime**: le misure vere della tua macchina prendono il posto di quelle dei
    siti dei produttori.
- **Correzione importante**: fino alla 0.6 la porta USB non si poteva scegliere dall'app, quindi
  l'invio diretto ai laser e alle CNC Grbl via USB non partiva. Ora la porta si sceglie nel passo
  «Prima di avviare il lavoro» o nella scheda nuova. Vale anche per le CNC Grbl come la 3018.

**«Com'è andata?»**: alla fine di ogni lavoro puoi segnare se è andata bene, così così o male, con
una nota. Resta sul tuo PC e, se vuoi, con un clic apri una segnalazione su GitHub già compilata.

**Accademia**: una lezione nuova con quiz sul collegamento USB dei laser. In tutto 53 lezioni e 143
domande.

**Cosa è provato.** L'aggiornamento automatico l'ho provato davvero. Il collegamento USB solo con una
scheda Grbl simulata: non ho ancora un laser a diodo. Passano tutti i 1746 test automatici.

Le note complete sono nelle pagine della
[0.7.1-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.1-beta) e della
[0.7.0-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.0-beta).

### Versione 0.6.0-beta

Uscita l'**11 dicembre 2026**. Si installa sopra la versione di prima: impostazioni, calibrazioni e
lavori salvati restano dove sono.

**Idee nuove da fare**

- **Stampa 3D**: ingranaggi che ingranano davvero, orologio da parete, dado da gioco, campionario
  dei filamenti, decorazioni di Natale, cassettini Gridfinity, scatola per l'elettronica, paralume
  traforato, animale snodato e mappa in rilievo di un luogo (serve internet).
- **Laser**: ingranaggi, orologio, decorazioni di Natale, puzzle con il nome, scatola con la
  cerniera flessibile e la mappa della tua città da OpenStreetMap.
- **CNC**: ingranaggi, orologio, intarsio (una sagoma di legno scuro incastrata in una tavola
  chiara) e mappa in rilievo.
- **Quadrante per orologio da polso**, in stampa 3D, al laser e con la CNC: 28,5 mm per i movimenti
  più usati nei «mod» (NH35/NH36), con indici, scritte, finestra della data e uno sfondo a raggi,
  cerchi, onde, quadretti, righe o una tua immagine. Al laser si incide su un quadrante di alluminio
  anodizzato; con la CNC si ricava da un foglio di alluminio o ottone.
- **Decorazioni di Natale a testa in giù**: il nome, o un tuo disegno, si stampa sul piatto, a
  filo e liscio nell'altro colore, come già si fa con i QR code. Nel cuore e nel fiocco di neve
  l'occhiello per il nastrino ora è attaccato alla forma.
- **Decorazione di Natale anche con la CNC**, in legno, con il nome o un disegno inciso con la fresa a V.
- **Colori misti e sfumature per ogni colore** delle idee da stampare: sulle stampanti a più testine
  (come la Snapmaker U1) ogni colore può essere pieno, un misto di due filamenti (ne esce un colore
  nuovo) o una sfumatura dal basso verso l'alto. Con l'AMS non si propone: a ogni strato cambierebbe
  filamento, con tanto scarto.
- **Colori sul metallo con il laser**: immagini e loghi a colori sull'acciaio inox o sul
  titanio. Si parte da una griglia di prova, perché i colori cambiano con la macchina e con
  l'acciaio; i quadretti riusciti diventano la tua tavolozza. Funziona con i laser MOPA e anche
  con i laser a diodo potenti, da 20 W in su (colori per ricottura, più lenti e meno numerosi).
  Le macchine che cambiano modulo, come il Mecpow X5 Pro, chiedono quale testa è montata e
  tengono i colori di ogni testa. Col B4 c'è l'invio diretto via USB: prima la luce rossa
  disegna un quadrato di 50 mm da misurare, per controllare che la lente sia quella giusta. Ci
  sono anche i file per LightBurn ed EZCAD.
- **Guida al fuoco del laser**: i passi per i laser a diodo e per i galvo, più una prova «a
  rampa» incisa su un ritaglio inclinato che dice di quanto alzare o abbassare la testa.
- **Laser xTool**: ci sono i profili di D1, D1 Pro, S1, F1, F1 Ultra e P2, con le loro teste. D1 e
  D1 Pro si comandano in Wi‑Fi: riquadro con la croce rossa, invio, pausa e stop. Gli altri per ora
  ricevono il file da aprire in xTool Creative Space o LightBurn. Non ho una xTool: il collegamento
  è scritto dalle note di progetti open source e provato solo con una macchina simulata.
- **I laser più diffusi**: Ortur Laser Master 3 e 2 Pro S2, Atomstack A10 Pro, A20 Pro e S20 Pro,
  Sculpfun S9, S10 e S30 Pro Max, Creality Falcon e Falcon2, Longer Ray5 e Snapmaker Ray, con le
  loro teste. Ci sono anche i laser a fibra e MOPA con scheda EZCAD2, che si collegano diretti come
  il B4. I CO2 con scheda Ruida e il K40 ricevono il file per LightBurn, RDWorks o MeerK40t. Le
  misure vengono dai siti dei produttori, che spesso non vanno d'accordo fra loro: FabCompass ti dice
  come controllarle sulla tua macchina.
- Le idee da stampare hanno un gruppo nuovo, **«Arredo e luci»**.

**Kit card**: ogni pezzo ha il suo colore, al posto del colore sfumato.

**Accademia**: dieci lezioni nuove con quiz sulle idee nuove, comprese quelle sui colori sul metallo
e sul fuoco del laser. In tutto 52 lezioni e 140 domande.

**Cosa è provato.** Niente di questo l'ho ancora stampato, inciso o fresato. Misure del foro e della
data del quadrante da polso sono stime: prima fai una prova. Il laser non l'ho ancora provato su una
macchina vera. Passano tutti i 1725 test automatici.

Il changelog completo è nella
[pagina del rilascio](https://github.com/walter-esposito/fabcompass/releases/tag/v0.6.0-beta).

### Versione 0.5.0-beta

Uscita il **10 dicembre 2026**. Si installa sopra la versione di prima: impostazioni, calibrazioni e
lavori salvati restano dove sono.

**Correzione importante: i supporti.** Fino alla 0.4.0, scegliendo «Supporti: sì» non veniva
generato nessun supporto: allo slicer arrivava il tipo «solo dove li hai dipinti a mano». Ora i
supporti escono davvero. Se hai stampato con i supporti accesi da FabCompass, quelle stampe non li
avevano.

**Stampa 3D**

- **Prova dei supporti** (in Calibra): cinque mensoline, ognuna con una distanza diversa fra
  supporto e pezzo. Scegli quella che si stacca con le dita e lascia il sotto liscio: il valore si
  salva per quella stampante e quel filamento.
- **Supporto in un altro filamento**: sulle stampanti con più filamenti gli strati che toccano il
  pezzo si possono fare in un materiale che non si attacca (per esempio PETG sotto il PLA). Il
  supporto si stacca da solo.
- **Quadro a strati con la luce**: un'immagine divisa per toni in 2–5 lastre, una dietro l'altra,
  infilate in una base con una striscia LED USB. Puoi stampare lastre e base, oppure stampare solo
  la base e fare le lastre di plexiglass al laser.
- **Kit card fatte da te**: da un'immagine, un disegno, un testo (anche con l'IA) o da un tuo modello
  3D. Puoi avere una sagoma a croce, un profilo con le zampe o un modello a fette che si incastrano
  a griglia.
- **Un colore per pezzo, tutti i colori sullo stesso piatto**: sulle stampanti multicolore stampi un
  oggetto alla volta, con un solo cambio di filamento per colore. Sulle stampanti a cambio testina
  si può stampare anche strato per strato.
- **Mattoncini da una foto** più fedeli: fino a 12 colori, lo sfondo non rovina più il viso, e loghi
  e linee sottili vengono meglio. C'è la nuova modalità **«Nitido»**, con piastrelle lisce e la
  figura stampata a colori.

**Laser**

- **Quadro a strati**: lastre di plexiglass trasparente incise, che si illuminano dal bordo (serve
  un laser CO2 o UV), e la base in compensato a strati.
- Se il laser scelto non lavora un materiale, puoi comunque **scaricare l'SVG** e usarlo con un
  altro laser.

**Correzioni.** Sull'A1 mini e in Bambu Handy la miniatura del lavoro ora mostra il pezzo vero. Nelle
kit card gli attacchi alla cornice non cadono più sulle fessure.

**Accademia.** Quattro lezioni nuove con quiz: supporti, ordine delle calibrazioni, kit card e quadro
a strati. In tutto 42 lezioni e 112 domande.

**Cosa è provato.** Supporti, quadro a strati, colori sullo stesso piatto e kit card fatte da te li
ho controllati preparando le stampe con lo slicer per l'A1 mini e la U1, ma **non li ho ancora
stampati**. Prima di un lavoro grande, stampa una prova piccola. Il laser non l'ho ancora provato su
una macchina vera. I 1628 test automatici passano tutti.

Il changelog completo è nella
[pagina del rilascio](https://github.com/walter-esposito/fabcompass/releases/tag/v0.5.0-beta).

### Versione 0.4.0-beta

Uscita il **9 dicembre 2026**. **Il programma cambia nome: da OrcaForge a FabCompass.**

**Come aggiornare.** Installa FabCompass: per Windows è un programma nuovo, quindi OrcaForge resta
installato accanto. Impostazioni, calibrazioni e lavori salvati sono in comune e li ritrovi in
FabCompass. Poi puoi disinstallare OrcaForge da *Impostazioni › App*, ma **lascia senza spunta
«Elimina i dati dell'applicazione»**: quei dati ora li usa FabCompass.

**Stampa 3D**

- **Mattoncini da una foto.** Scegli una foto e FabCompass la trasforma in un set di piastrine da
  costruzione compatibili con i mattoncini più diffusi: un mosaico piatto oppure un rilievo, dove le
  parti in primo piano salgono di qualche strato. Ci sono l'elenco dei pezzi per colore, le
  istruzioni strato per strato (lo schema si può anche stampare su carta) e i piatti da stampare,
  un colore alla volta. Le giunture sono sfalsate come in un muro, così il quadro sta insieme da
  solo.
- **Un colore per pezzo.** Un modello a più colori diventa un pezzo per colore, con sedi e denti
  per montarli: ogni pezzo si stampa con un filamento solo, senza cambi colore e senza spurgo, anche
  su una stampante a un colore. Vanno bene i progetti 3MF con una parte per colore, più file STL e
  anche i modelli **dipinti con il pennello** di Bambu Studio e OrcaSlicer: la pittura su una faccia
  piatta diventa una piastrina che entra a pressione, a filo; un fondo dipinto o una fascia
  tutt'attorno diventa uno strato da impilare. Le macchie su superfici curve restano da ritoccare a
  mano, e il programma te lo dice.
- **Prova degli incastri**: un piatto di prova con perni, code di rondine e una vite M3. Rispondi se
  gli incastri sono stretti, giusti o larghi e FabCompass corregge il gioco per la tua stampante,
  anche per i pezzi a colori.
- **Kit card da montare**: un modellino piatto (albero di Natale, aereo, automobile, dinosauro) che
  esce attaccato a una cornice, si stacca e si incastra senza colla.
- **Ferma la stampa dal pannello di invio**: pausa, riprendi e ferma subito.
- **Colore misto**: i colori delle testine si leggono dalla stampante scelta.

**Correzioni**

- Se cambi colore, materiale, qualità o supporti **dopo** aver preparato la stampa, ora la stampa
  si rifà: prima poteva partire quella vecchia. Lo stesso vale per laser (potenza, materiale),
  CNC (fresa, profondità, origine) e generatore di G-code.
- Sulle Bambu Lab il riscaldamento iniziale risultava «stampa ferma» e il tasto Annulla era spento.

**Cosa è provato.** La prova degli incastri l'ho stampata sull'A1 mini: i perni uscivano un po'
larghi, e rispondendo «largo» il programma ha stretto il gioco per quella stampante: falla anche
tu sulla tua. I pezzi di *Un colore per pezzo* e dei *Mattoncini
da una foto* invece non li ho ancora stampati: prima di un set grande stampa un piatto solo e prova
l'incastro.

Il changelog completo è nella
[pagina del rilascio](https://github.com/walter-esposito/fabcompass/releases/tag/v0.4.0-beta).

### Versione 0.3.0-beta

Uscita l'**8 dicembre 2026**. Se hai già una versione precedente, installa la nuova sopra la vecchia.

**Correzione importante per la Bambu Lab A1 mini.** Con la 0.1.0 e la 0.2.0 i file per l'A1 mini
uscivano con l'inizio e la fine stampa generici invece di quelli ufficiali Bambu: la linea di
spurgo arrivava fuori dal piatto (Y200 su un piatto da 180), mancavano calibrazioni e pulizia
dell'ugello, e i colori «dipinti» dei progetti 3MF sparivano. **Se hai preparato file per l'A1 mini
con quelle versioni, preparali di nuovo prima di stamparli.** Snapmaker U1 e Anycubic Kobra X non
erano toccate.

**Stampa 3D**

- **Cambia la dimensione del pezzo**, in percentuale o con il lato più lungo in millimetri. Se
  diventa più grande del piatto, FabCompass lo **divide in pezzi** che ci stanno (fino a 12).
- **Scegli come unire i pezzi**: perni e colla, viti M3 con inserti filettati a caldo (si possono
  smontare) oppure coda di rondine, dove i pezzi si incastrano facendoli scendere dall'alto. Una
  guida dice cosa comprare, quale colla usare per il tuo materiale e in che ordine montare.
- **Progetti 3MF di MakerWorld**: si ridimensionano mantenendo colori e impostazioni, e ora si
  preparano anche quelli che prima si fermavano con un errore: salvati con un Bambu Studio più
  recente, con impostazioni fuori dai limiti o da stampare con i supporti.
- **Più colori che testine**: invece dell'errore puoi unire due colori o fare un cambio filamento
  con pausa.
- **Pagina del piatto più compatta** e **timelapse in video MP4**, che si aprono con un doppio clic.

**Laser e CNC**

- **Foglio laser e pannello CNC con più oggetti**: più idee, foto o disegni sullo stesso foglio o
  sulla stessa tavola, disposti in automatico. Non ancora provati su una macchina vera.

Le misure di perni, inserti e code di rondine non sono ancora state provate su una stampa vera:
prima di un lavoro grande stampa un oggetto piccolo diviso in due e prova l'incastro.

Il changelog completo è nella
[pagina del rilascio](https://github.com/walter-esposito/fabcompass/releases/tag/v0.3.0-beta).

### Versione 0.2.0-beta

Uscita il **6 dicembre 2026**. Se hai già la 0.1.0, installa la nuova versione sopra la vecchia.

**Stampa 3D**

- **Piatto con più oggetti.** Metti insieme oggetti diversi in una sola stampa: per esempio quattro
  mattoncini diversi, una targa e uno stencil, oppure i tuoi file STL, 3MF e OBJ. FabCompass li
  dispone da solo in base al piatto della tua stampante. Quello che non ci sta va su un secondo
  piatto, mai fuori o perso. Nelle idee c'è il pulsante *Aggiungi al piatto con più oggetti*.
- **Mattoncini a incastro**, compatibili con quelli più diffusi: mattoncini, piastrine e piastre
  lisce da 1×1 a 8×16, con l'incastro regolabile da stretto a molto morbido.
- **Catalogo di 179 pezzi a incastro** con il loro numero (3001, 3039, 1751…): tegole, pendenze,
  ali, curve, basi e pezzi tondi. Per crearli serve [OpenSCAD](https://openscad.org), gratuito.
- **Timelapse più comodi.** Nella pagina di invio si vede solo il video della stampa in corso, e
  nell'archivio i video partono solo quando li clicchi.

**CNC**

- **Makera Carvera e Carvera Air**, anche con il modulo laser: collegamento, assi, luce, aspiratore
  o ventola, aria compressa, cambio utensile, sonda e file. Ho controllato ogni comando sul firmware
  ufficiale di Makera.

**Laser**

- **Foto dentro il cristallo K9.** La foto diventa migliaia di puntini dentro il blocco, piatta o in
  rilievo 3D con la profondità stimata dall'intelligenza artificiale. C'è l'anteprima di fronte e di
  fianco, e il programma calcola la messa a fuoco nel vetro.
- **Collegamento diretto ai laser galvo** con scheda JCZ/EZCAD2 (come il ComMarker B4 e i laser UV
  e verdi) via USB, **senza aprire EZCAD**. Una guida spiega come cambiare il driver e come tornare
  indietro, e c'è la prova del contorno con la luce rossa.
- **Che laser hai?** Tre lezioni nuove nell'Accademia su colori e nanometri (diodo blu, fibra e
  MOPA, CO2, UV, verde) e su quali materiali vanno bene con ogni laser.

Il changelog completo è nella
[pagina del rilascio](https://github.com/walter-esposito/fabcompass/releases/tag/v0.2.0-beta).

### Versione 0.1.0-beta

Uscita il **3 dicembre 2026**: la prima beta pubblica, con le funzioni descritte qui sopra tranne le
novità arrivate con le versioni successive. È disponibile nella
[pagina del rilascio](https://github.com/walter-esposito/fabcompass/releases/tag/v0.1.0-beta), ma
conviene installare l'ultima versione.

## Cosa ho provato davvero, e cosa no

Preferisco dirlo chiaramente, perché è una beta.

| Macchina | Stato |
|---|---|
| Snapmaker U1 | Stampe complete |
| Bambu Lab A1 mini | Stampe complete |
| Makera Z1 Pro | Collegamento e comandi provati; una lavorazione completa non ancora |
| Makera Carvera e Carvera Air | **Mai provate su una macchina vera**: comandi controllati sul firmware ufficiale e su un simulatore |
| Laser a G-code (Mecpow X5 Pro, modulo della Z1) | **Mai provato su un laser vero** |
| Laser galvo e cristallo, colori sul metallo col B4 | **Nessun lavoro laser vero**, solo il simulatore della scheda |
| Laser xTool e laser diffusi (Ortur, Atomstack, Sculpfun, Creality, Longer…) | **Mai provati**: misure dai siti dei produttori, Wi‑Fi xTool e collegamento USB solo con macchine simulate |

Oltre alle macchine ci sono più di 1700 test automatici, che controllano il G-code di CNC, laser e
stampa 3D. Il laser però è il punto debole: **nessun lavoro laser è ancora stato fatto su una
macchina vera**, quindi il laser è controllato solo dai test e dai simulatori. Se hai un Mecpow X5 Pro o il modulo laser della Z1 e vuoi provarlo, parti
con calma: potenza bassa e prova del contorno prima di tutto. Poi raccontami com'è andata.

La Z1 Pro è quella dell'[unboxing](../../cnc/makera-z1-pro-unboxing/): la prima lavorazione completa
con FabCompass sarà il prossimo passo.

## Come installarlo

Per ogni sistema c’è un video di circa un minuto, senza audio, dallo scaricamento all’avvio.

### Windows

<video controls preload="none" playsinline poster="/video/fabcompass/installazione-windows-it.jpg" width="1920" height="1080" aria-label="Come si installa FabCompass su Windows">
  <source src="/video/fabcompass/installazione-windows-it.mp4" type="video/mp4">
</video>

1. Scarica **FabCompass_0.17.0-beta_x64-setup.exe** dalla
   [pagina del rilascio](https://github.com/walter-esposito/fabcompass/releases/tag/v0.17.0-beta)
   (Windows 10 e 11, 64 bit) e avvialo.
2. Windows potrebbe mostrare **«PC protetto da Windows»**: succede perché il programma non è
   ancora firmato. Clicca **Ulteriori informazioni** e poi **Esegui comunque**.
3. Al primo avvio una guida controlla che ci sia tutto. Per la stampa 3D serve OrcaSlicer, gratuito,
   che si installa a parte: la guida spiega come.
4. Se Windows chiede il permesso per la rete, consentilo: serve a trovare le macchine collegate in
   casa.

Dopo l'installazione non serve più scaricarlo a mano: le versioni nuove arrivano da sole.

### Linux

<video controls preload="none" playsinline poster="/video/fabcompass/installazione-linux-it.jpg" width="1920" height="1080" aria-label="Come si installa FabCompass su Linux">
  <source src="/video/fabcompass/installazione-linux-it.mp4" type="video/mp4">
</video>

Novità della 0.8.2-beta, provata su un Ubuntu 24.04 virtuale e non ancora su un PC vero. Dalla stessa pagina scegli:

- **FabCompass_0.17.0-beta_amd64.AppImage**, per qualsiasi distribuzione: rendilo eseguibile
  (`chmod +x FabCompass_0.17.0-beta_amd64.AppImage`) e aprilo. Si aggiorna da solo.
- **FabCompass_0.17.0-beta_amd64.deb**, per Debian, Ubuntu e Mint: `sudo apt install ./FabCompass_0.17.0-beta_amd64.deb`.
  Questo non si aggiorna da solo: le versioni nuove le scarichi tu.

Per le macchine collegate col cavo USB il tuo utente deve stare nel gruppo `dialout`:
`sudo usermod -aG dialout $USER`, poi esci e rientra. Se qualcosa non va, il registro è in
`~/.orcaforge/logs/engine.log`.

### Mac

<video controls preload="none" playsinline poster="/video/fabcompass/installazione-mac-it.jpg" width="1920" height="1080" aria-label="Come si installa FabCompass sul Mac">
  <source src="/video/fabcompass/installazione-mac-it.mp4" type="video/mp4">
</video>

Novità della 0.14.1-beta, non ancora provata con macchine vere. Serve un chip Apple, M1 o successivo, e
macOS 14 o più recente:

1. Scarica **FabCompass_0.17.0-beta_aarch64.dmg** dalla stessa pagina, aprilo e trascina FabCompass in Applicazioni.
2. La prima volta il Mac lo blocca, perché non ha la firma a pagamento di Apple. Chiudi l'avviso, apri **Impostazioni di
   Sistema → Privacy e sicurezza**, scorri in basso e premi **Apri comunque**. Conferma e scrivi la password del Mac.
3. Quando chiede il permesso per la rete locale, rispondi **Consenti**: serve a trovare le tue macchine.

## Software libero

FabCompass è software libero con licenza AGPL-3.0: puoi leggerne il codice, modificarlo e
ridistribuirlo. Nel programma non ci sono pubblicità né link di affiliazione. Si appoggia a molti
progetti aperti, da OrcaSlicer a Klipper, e l'elenco completo con le licenze è nel
[README su GitHub](https://github.com/walter-esposito/fabcompass#progetti-di-terze-parti).

## Se trovi un problema

È una beta: qualcosa non funzionerà. Segnalalo nelle
[Issues su GitHub](https://github.com/walter-esposito/fabcompass/issues), meglio se con una foto o il
file che hai usato. Mi servono soprattutto le prove su macchine che non ho.

## Come sostenere il progetto

Non serve spendere niente: **iscriviti al canale [Walter Maker Labs](https://www.youtube.com/@waltermakerlabs)**,
dove provo le macchine che uso davvero, e metti una stella al progetto su GitHub.

Se vuoi contribuire attivamente e far progredire il progetto più velocemente,
[**abbonati al canale**](https://www.youtube.com/@waltermakerlabs/join). L'abbonamento è facoltativo
e non dà niente in più nel programma: FabCompass resta uguale e gratuito per tutti.
