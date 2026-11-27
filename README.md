# Sito web: Forno Pasticceria Beltramini

Sito statico (HTML + CSS + JavaScript, senza framework) per **Beltramini S.r.l.**, Viale Tolmetta 13, Torre Pedrera (Rimini).
Si può pubblicare su qualsiasi hosting: Aruba, Register, SiteGround, Netlify, ecc.

Per vederlo in locale basta aprire `index.html` nel browser.

## Struttura

| File | Contenuto | Ricerche a cui punta |
|---|---|---|
| `index.html` | Landing principale: hero, storia, prodotti, B2B, recensioni, punti vendita, mappa, form | panificio / forno / pasticceria Torre Pedrera, Rimini |
| `fornitura-hotel-ristoranti-gdo.html` | Pagina B2B con form già impostata su "Azienda" | fornitura pane hotel Rimini, fornitore pane ristoranti / GDO |
| `prodotti.html` | Pane, pasticceria, dolci stagionali, allergeni | ciambella romagnola, bomboloni, torte su ordinazione Rimini |
| `storia.html` | Timeline della famiglia, valori, archivio foto | forno storico Rimini, panificio di famiglia |
| `santarcangelo-di-romagna.html` | Nuova rivendita in Piazza Guglielmo Marconi | panificio / forno Santarcangelo di Romagna |
| `en/index.html`, `de/index.html` | Landing in inglese e tedesco per i turisti | bakery Rimini, Bäckerei Rimini |
| `privacy.html` | Informativa privacy (bozza, `noindex`) | — |
| `sitemap.xml`, `robots.txt` | Per Google Search Console | — |
| `CHECKLIST-GOOGLE-BUSINESS.md` | Azioni per la scheda Google (decisive per il SEO locale) | — |

## Da fare prima della pubblicazione

### 1. Dominio
Il dominio usato nel codice è **`https://www.fornobeltramini.it`**, ma è solo un segnaposto.
Fai un *cerca e sostituisci* su tutti i file (`.html`, `sitemap.xml`, `robots.txt`) con il dominio reale.

### 2. Form contatti (Formspree)
1. Crea un account gratuito su https://formspree.io e crea un nuovo form con l'email che deve ricevere i messaggi.
2. Copia l'ID del form (es. `xyzabcd`).
3. Sostituisci `YOUR_FORM_ID` con l'ID in **4 file**: `index.html`, `fornitura-hotel-ristoranti-gdo.html`, `en/index.html`, `de/index.html`.

Finché l'ID non è impostato, il modulo mostra un avviso con il numero di telefono e non perde messaggi.
Il piano gratuito di Formspree ha un limite mensile di invii: controlla quello attuale sul loro sito.

Ogni messaggio arriva con questi campi: `tipo_cliente` (privato/azienda), `nome`, `email`, `telefono`, `azienda`, `settore`, `citta`, `frequenza`, `volumi`, `messaggio`, `pagina`. L'oggetto dell'email cambia in base al tipo di cliente.

### 3. Immagini
Ogni segnaposto mostra il **nome del file** e le **dimensioni consigliate**. Salva la foto in `assets/img/` con quel nome esatto e apparirà da sola, senza toccare il codice.

| File | Dimensioni | Cosa fotografare |
|---|---|---|
| `hero.jpg` | 1200×1500 | Il banco con il pane appena sfornato (la foto più importante) |
| `storia-famiglia.jpg` | 1000×1250 | Foto d'epoca della famiglia o del primo forno |
| `storia-oggi.jpg` | 600×600 | La famiglia oggi |
| `storia-ritratto.jpg` | 800×800 | Ritratto di famiglia (viene ritagliato a cerchio) |
| `timeline-1.jpg` … `timeline-4.jpg` | 900×675 | Una foto per ogni tappa della storia |
| `archivio-1.jpg` … `archivio-3.jpg` | 700×700 | Foto d'archivio |
| `prodotto-pane.jpg` | 800×600 | Pane comune |
| `prodotto-pane-speciale.jpg` | 800×600 | Pani speciali |
| `prodotto-panini.jpg` | 800×600 | Panini / pane da tavola |
| `prodotto-focacce.jpg` | 800×600 | Pizze e focacce |
| `prodotto-ciambella.jpg` | 800×600 | Ciambella romagnola (+ bomboloni) |
| `prodotto-bomboloni.jpg` | 800×600 | Bomboloni e brioche |
| `prodotto-torte.jpg` | 800×600 | Torte |
| `prodotto-biscotti.jpg` | 800×600 | Biscotti / pasticceria secca |
| `prodotto-feste.jpg` | 800×600 | Dolci delle feste |
| `b2b-laboratorio.jpg` | 900×1125 | Il laboratorio in produzione |
| `b2b-consegne.jpg` | 900×1125 | Furgone / consegne del mattino |
| `negozio-torre-pedrera.jpg` | 1200×675 | Esterno del negozio di Torre Pedrera |
| `negozio-santarcangelo.jpg` | 1200×675 | Vetrina della rivendita di Santarcangelo |
| `og-image.jpg` | 1200×630 | Immagine mostrata quando il sito viene condiviso su WhatsApp e Facebook |
| `apple-touch-icon.png` | 180×180 | Icona per iPhone (logo su sfondo pieno) |
| `logo.png` | almeno 512×512 | Logo per Google (dati strutturati) |

Consigli:
- comprimi le foto (es. con https://squoosh.app) e tienile sotto i 200 KB, la hero sotto i 300 KB: la velocità conta per Google;
- per usare il formato `.webp`, cambia l'estensione anche nell'HTML;
- usa solo foto vostre o con licenza.

### 4. Testi e dati da verificare
Nelle pagine i segnaposto testuali sono **evidenziati in giallo** (classe `todo`). Nel codice cerca `todo` e `TODO`.

**Dati trovati online (directory, Facebook, Tripadvisor) da confermare:**
- **Orari**: Lun–Sab 7:30–13:00 / 17:00–18:45. PagineGialle li indicava validi solo fino a giugno 2025. Vanno aggiornati in `index.html`, `en/index.html`, `de/index.html` (tabella orari + topbar) **e nei dati strutturati JSON-LD**.
- **Domenica**: indicata come chiusa, da verificare (anche per la stagione estiva).
- **Email**: `info@fornobeltramini.it` è un'ipotesi, sostituirla con quella reale.

**Testi scritti da me da validare con la famiglia:**
- la storia (anni, nomi, aneddoti della timeline);
- l'assortimento prodotti e i dolci stagionali;
- le promesse commerciali della pagina B2B: consegne programmate, "sette giorni su sette" in alta stagione, schede allergeni/HACCP, formati personalizzati, zone servite;
- i numeri della sezione statistiche (`[XX]`);
- recensioni: incollare recensioni **reali**, con il permesso dei clienti.

Se l'azienda ha certificazioni (IFS, BRC, biologico…), capacità produttiva o mezzi refrigerati, vanno aggiunti nella pagina B2B: per i buyer della GDO pesano molto.

### 5. Santarcangelo
Quando apre la rivendita: aggiungi numero civico, telefono e orari in `santarcangelo-di-romagna.html` (anche nel JSON-LD, con `openingHoursSpecification`) e togli il badge "Prossima apertura" da tutte le pagine.

### 6. Privacy
`privacy.html` è una bozza: va fatta verificare da un consulente.

## SEO già incluso
- Title e meta description unici per ogni pagina, ottimizzati per Rimini, Torre Pedrera e Santarcangelo.
- Dati strutturati Schema.org: `Organization` (con P.IVA), `Bakery` con indirizzo, orari, area servita e due sedi, `Service` per il B2B, `BreadcrumbList`.
- `hreflang` IT/EN/DE, canonical, Open Graph, sitemap con le versioni linguistiche.
- Un solo H1 per pagina, HTML semantico, testi alternativi su tutte le immagini.
- Prestazioni: nessun framework, font ospitati in locale (anche per il GDPR), immagini con caricamento differito e dimensioni dichiarate, mappa Google caricata solo al click.
- Mobile first, con pulsante "Chiama" fisso su smartphone.

## Design e animazioni
- **Font**: Plus Jakarta Sans (un solo file da 27 KB, ospitato in `assets/fonts/`).
- **Apertura**: alla prima visita compare il logo su una tendina color cacao. Nelle visite successive della stessa sessione resta solo una tendina rapida.
- **Cambio pagina**: la tendina copre la pagina e si riapre su quella nuova (solo link interni; telefono, mappe e link esterni non sono toccati).
- **Scroll**: testi e card compaiono dal basso, le foto si "aprono", i numeri contano, la linea della storia si riempie, il menu si nasconde quando scorri verso il basso e c'è una barra di avanzamento in alto.
- **Livelli**: grandi scritte in trasparenza con parallasse, foto sovrapposte, card fluttuanti e un badge rotante nella hero (su desktop seguono leggermente il mouse), più due fasce di testo che scorrono.
- **Accessibilità**: se il sistema dell'utente ha attivo "Riduci movimento", tutte le animazioni vengono disattivate e il sito appare subito statico.

Per regolare i tempi, modifica le variabili `--base` e `--curtain-delay` in cima a `assets/css/style.css`. Per disattivare l'intro, togli dall'`<head>` di ogni pagina la parte dello script che aggiunge `is-intro`.

## Dopo la pubblicazione
1. **Google Search Console**: verifica il dominio e invia `sitemap.xml`.
2. **Scheda Google Business**: segui `CHECKLIST-GOOGLE-BUSINESS.md`. Per le ricerche locali conta quanto il sito, se non di più.
3. Controlla i dati strutturati con https://search.google.com/test/rich-results.
4. Misura la velocità con https://pagespeed.web.dev (obiettivo: 90+ su mobile).
#   f o r n o b e l t r a m i n i . c o m  
 