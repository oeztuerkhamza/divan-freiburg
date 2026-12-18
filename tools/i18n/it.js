/* Italiano: pagine SEO e testi d’interfaccia rimanenti. I segnaposto ([[fig]], [[facts]], [[dist:…]], [[link:id|testo]]) restano invariati. */
module.exports = {
  t: {
    menuBtn: `Vedi il menù`, factsTitle: `In breve`, address: `Indirizzo`, phone: `Telefono e prenotazioni`, hours: `Orari`,
    hoursVal: `Tutti i giorni 11:30 – 23:30`, lunch: `Menù pranzo`, lunchVal: `11:30 – 16:00 · 10,90 € a piatto`,
    distCaption: `Distanza da Bertoldstraße 54: in linea d’aria, tempo a piedi stimato (circa).`, distCols: [`Luogo`, `Distanza`, `A piedi`],
    approx: `circa`, min: `min`, faqTitle: `Domande frequenti`, relatedTitle: `Continua a leggere`, more: `Altre pagine`,
    sub: `Cucina anatolica alla griglia a Friburgo`, figWord: `Foto`, halalCap: `Certificato halal del nostro fornitore di döner, Gözde Döner`
  },
  pages: {
    restaurant: {
      title: `Ristorante nel centro di Friburgo: griglia turca | Divan Ocakbaşı`,
      desc: `Ristorante turco nel centro di Friburgo: grigliate, meze, pide e künefe. Bertoldstraße 54, aperto tutti i giorni 11:30–23:30, menù pranzo 10,90 €.`,
      eyebrow: `Ristorante a Friburgo`, short: `Cucina turca alla griglia in centro – panoramica`,
      h1: `Ristorante nel centro di Friburgo: <em>cucina turca alla griglia all’ocakbaşı</em>`,
      lead: `Il Divan Ocakbaşı si trova in Bertoldstraße 54, nel pieno centro di Friburgo e a soli 4 minuti circa a piedi dalla stazione centrale. Alla griglia – l’ocak – prepariamo köfte, Adana e costolette d’agnello, con meze da condividere, pide fresca, gratin dal forno a pietra e, per finire, una künefe. Siamo aperti tutti i giorni dalle 11:30 alle 23:30.`,
      figAlt: `Karışık Et Tabağı – grigliata mista per due al Divan Ocakbaşı di Friburgo`,
      body: `
<h2>Cosa vi aspetta al Divan</h2>
<p>“Ocakbaşı” significa letteralmente “seduti accanto al fuoco”. In Anatolia è il luogo dove ci si ritrova – attorno alla griglia dove cuoce la carne. Portiamo questa tradizione in Bertoldstraße: carne appena grigliata, spezie ricche e ospitalità sincera.</p><p>Il nostro menù conta più di 200 piatti e bevande – da antipasti e meze a grigliate, döner, pide e lahmacun, padella saç, börek e poğaça, dolci, rakı, vino e birra. Il menù completo è digitale in 15 lingue, al tavolo tramite codice QR oppure online.</p>
[[fig]]
<h2>Piatti amati</h2>
<ul>
<li><strong>Karışık Et Tabağı</strong> – la grigliata mista: spiedino d’agnello, costolette d’agnello, carne di döner, polpette e spiedino di tacchino con riso, salsa allo yogurt e aglio e insalata. Disponibile anche come piatto grande per due.</li>
<li><strong>Peynirli Sarımsaklı Köfte</strong> – polpette ripiene di formaggio di pecora e aglio, servite con riso.</li>
<li><strong>İskender Spezial</strong> – döner su pane fresco al sesamo con pomodori, yogurt all’aglio e salsa di pomodoro.</li>
<li><strong>Karnıyarık</strong> – melanzane al forno ripiene di carne macinata speziata, salsa di pomodoro e riso al burro.</li>
<li><strong>Sebzeli Kiremit</strong> – gratin di verdure dal forno a pietra.</li>
<li><strong>Künefe</strong> – pasta kadayıf con formaggio fuso nello sciroppo, con pistacchi sopra.</li>
</ul>
<p>Non sapete cosa significano i nomi? La nostra guida [[link:glossary|La cucina turca spiegata]] vi risponde.</p>
<h2>Pranzo in centro</h2>
<p>Ogni giorno dalle 11:30 alle 16:00 offriamo venti piatti per il pranzo a 10,90 € ciascuno, per esempio saç döner, Ali Nazik o börek. Dettagli: [[link:lunch|Pranzo a Friburgo]].</p>
<h2>Posizione e come arrivare</h2>
<p>Il ristorante si trova in Bertoldstraße 54, tra la stazione centrale e il centro storico. Università, sala concerti e Bertoldsbrunnen sono a pochi minuti a piedi:</p>
[[dist:konzert,uni,hbf,bertold,muenster]]
<p>Arrivate in treno? Leggete [[link:station|Ristorante vicino alla stazione di Friburgo]]. Visitate la città? I nostri [[link:visit|consigli per mangiare a Friburgo]] indicano le distanze dai luoghi principali.</p>
[[facts]]
<h2>Prenotazioni e ordini</h2>
<p>Prenotate un tavolo al telefono <a href="tel:+497612927151">0761 2927151</a>. Preferite mangiare a casa? I nostri piatti sono disponibili anche su <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> e <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a> – controllate la zona di consegna nell’app.</p>`,
      faq: [
        [`Dove si trova il Divan Ocakbaşı a Friburgo?`, `<p>In Bertoldstraße 54, 79098 Freiburg im Breisgau, in centro. Dalla stazione centrale sono circa 270 m, circa 4 minuti a piedi.</p>`],
        [`Che cosa significa ocakbaşı?`, `<p>La parola turca significa “seduti accanto al fuoco”. Un ocakbaşı è un ristorante di grigliate dove i piatti si preparano su una griglia aperta.</p>`],
        [`Quando è aperto il ristorante?`, `<p>Tutti i giorni dalle 11:30 alle 23:30. Il menù pranzo è servito dalle 11:30 alle 16:00. Nei giorni festivi gli orari possono variare.</p>`],
        [`Posso prenotare un tavolo?`, `<p>Sì, al telefono <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`La carne è halal?`, `<p>Sì, la carne che serviamo è halal.</p>`]
      ]
    },
    lunch: {
      title: `Pranzo a Friburgo: menù pranzo 10,90 € | Divan Ocakbaşı`,
      desc: `Pranzo nel centro di Friburgo: 20 piatti a 10,90 € ciascuno, tutti i giorni 11:30–16:00. Cucina turca in Bertoldstraße 54.`,
      eyebrow: `Pranzo a Friburgo`, short: `Menù pranzo: 20 piatti a 10,90 € ciascuno`,
      h1: `Pranzo a Friburgo: <em>20 piatti a 10,90 €</em>`,
      lead: `Dal saç döner all’Ali Nazik fino al börek: ogni giorno dalle 11:30 alle 16:00 il Divan serve venti piatti per il pranzo – ciascuno a 10,90 €. Nel pieno centro, a pochi minuti a piedi dall’università e dalla stazione centrale.`,
      figAlt: `İskender Spezial – döner su pane al sesamo con yogurt e salsa di pomodoro al Divan Friburgo`,
      body: `
<h2>Il menù pranzo in breve</h2>
<ul>
<li><strong>Orario:</strong> tutti i giorni dalle 11:30 alle 16:00</li>
<li><strong>Scelta:</strong> 20 piatti per il pranzo</li>
<li><strong>Prezzo:</strong> 10,90 € a piatto</li>
<li><strong>Nota:</strong> nei giorni festivi gli orari possono variare – nel dubbio chiamate: <a href="tel:+497612927151">0761 2927151</a>.</li>
</ul>
[[fig]]
<h2>Cosa c’è nel menù pranzo?</h2>
<p>La scelta va dal saç döner all’Ali Nazik e al börek. Per orientarsi:</p>
<ul>
<li><strong>Saç döner</strong> – un piatto di döner dalla padella saç, la piastra di ferro bombata della cucina anatolica.</li>
<li><strong>Ali Nazik</strong> – classicamente purè di melanzane con yogurt all’aglio e carne saltata, un piatto dell’Anatolia sud-orientale.</li>
<li><strong>Börek</strong> – sfoglia ripiena di pasta sottile.</li>
</ul>
<p>La selezione attuale è nel <a href="https://breisgau-digital.de/m/divan/karte" target="_blank" rel="noopener">menù digitale</a> oppure chiedete al telefono. Di più sui piatti: [[link:glossary|La cucina turca spiegata]].</p>
<h2>Una pausa pranzo in pieno centro</h2>
<p>Siamo in Bertoldstraße 54 – ideale per una pausa tra lezioni, ufficio, una passeggiata in città o un viaggio in treno:</p>
[[dist:uni,hbf,bertold]]
<h2>Pranzo e cena nello stesso posto</h2>
<p>Dopo il menù pranzo è disponibile il menù completo con più di 200 piatti e bevande, e siamo aperti fino alle 23:30. Panoramica: [[link:restaurant|Ristorante nel centro di Friburgo]].</p>
[[facts]]`,
      faq: [
        [`Il menù pranzo c’è anche nel fine settimana?`, `<p>Offriamo il menù pranzo tutti i giorni dalle 11:30 alle 16:00. Nei giorni festivi gli orari possono variare.</p>`],
        [`Quanto costa il menù pranzo?`, `<p>Ognuno dei 20 piatti costa 10,90 €.</p>`],
        [`Posso prenotare un tavolo per pranzo?`, `<p>Sì, al telefono <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`Posso farmi consegnare il menù pranzo?`, `<p>Un menù pranzo si trova anche su <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a>. Scelta e prezzi possono essere diversi; controllate la zona di consegna nell’app.</p>`]
      ]
    },
    station: {
      title: `Ristorante vicino alla stazione di Friburgo: 4 min a piedi | Divan`,
      desc: `Mangiare vicino alla stazione centrale di Friburgo: Divan Ocakbaşı, Bertoldstraße 54 – circa 270 m, 4 minuti a piedi. Cucina turca alla griglia, aperto tutti i giorni 11:30–23:30.`,
      eyebrow: `Vicino alla stazione centrale`, short: `Solo circa 270 m dalla stazione centrale`,
      h1: `Ristorante vicino alla stazione di Friburgo: <em>solo 4 minuti a piedi</em>`,
      lead: `Arrivate a Friburgo o ripartite e volete mangiare prima? Il Divan Ocakbaşı è in Bertoldstraße 54, a soli 270 m circa dalla stazione centrale – circa 4 minuti a piedi verso il centro. Siamo aperti tutti i giorni dalle 11:30 alle 23:30.`,
      figAlt: `Karışık Meze – antipasti misti da condividere al Divan Friburgo`,
      body: `
<h2>Dalla stazione centrale al Divan</h2>
<p>La stazione centrale di Friburgo dista circa 270 m in linea d’aria, circa 4 minuti a piedi. Il percorso esatto: <a href="https://www.google.com/maps/dir/?api=1&origin=Freiburg+Hauptbahnhof&destination=Divan+Ocakba%C5%9F%C4%B1+Bertoldstra%C3%9Fe+54+79098+Freiburg&travelmode=walking" target="_blank" rel="noopener">Google Maps: a piedi dalla stazione al Divan</a>.</p>
[[fig]]
<h2>Mangiare prima della partenza o dopo l’arrivo</h2>
<p>Pranzo prima della prossima tappa o cena dopo l’arrivo: siamo aperti tutti i giorni dalle 11:30 alle 23:30, e il menù pranzo va dalle 11:30 alle 16:00 a 10,90 € a piatto (vedi [[link:lunch|Pranzo a Friburgo]]). Il menù è digitale in 15 lingue – comodo per chi viene dall’estero.</p>
<h2>Nei dintorni</h2>
[[dist:konzert,uni,synagoge,hbf,colombi,bertold]]
<p>La sala concerti di Friburgo (Konzerthaus) è a soli 70 m circa – perfetta per un pasto prima o dopo un evento.</p>
<h2>Preferite mangiare in hotel o in appartamento?</h2>
<p>I nostri piatti sono disponibili anche su <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> e <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a>. L’app indica se il vostro alloggio rientra nella zona di consegna.</p>
<h2>Di più sul ristorante</h2>
<p>Cosa ci contraddistingue è descritto nella pagina [[link:restaurant|Ristorante nel centro di Friburgo]]. Consigli per i visitatori: [[link:visit|Dove mangiare a Friburgo]].</p>
[[facts]]`,
      faq: [
        [`Quanto dista il Divan dalla stazione centrale di Friburgo?`, `<p>Circa 270 m in linea d’aria, circa 4 minuti a piedi. L’indirizzo è Bertoldstraße 54, 79098 Freiburg.</p>`],
        [`Fino a che ora è aperto il ristorante?`, `<p>Tutti i giorni dalle 11:30 alle 23:30. Nei giorni festivi gli orari possono variare.</p>`],
        [`C’è un menù in inglese?`, `<p>Sì, il menù digitale è disponibile in 15 lingue, tra cui inglese, francese, spagnolo, italiano, russo, cinese e coreano.</p>`],
        [`Posso prenotare in anticipo?`, `<p>Sì, al telefono <a href="tel:+497612927151">0761 2927151</a>.</p>`]
      ]
    },
    glossary: {
      title: `La cucina turca spiegata: Adana, İskender, künefe | Divan`,
      desc: `Cosa sono Adana, İskender, karnıyarık o künefe? I piatti turchi spiegati in modo semplice – dai meze al rakı, con consigli del Divan Ocakbaşı di Friburgo.`,
      eyebrow: `Guida`, short: `Adana, İskender, künefe & co. spiegati`,
      h1: `La cucina turca spiegata: <em>cosa sono Adana, İskender e künefe?</em>`,
      lead: `I menù turchi sono pieni di termini che non tutti conoscono. Qui spieghiamo i piatti più importanti – e vi diciamo quali trovate al Divan Ocakbaşı di Friburgo.`,
      figAlt: `Peynirli Sarımsaklı Köfte – köfte ripiene di formaggio di pecora e aglio al Divan Friburgo`,
      body: `
[[fig]]
<h2>Grigliate e piatti di carne</h2>
<div class="cards">
<div class="card"><h3>Ocakbaşı</h3><p>“Ocak” è il focolare, “baş” il posto davanti: un ocakbaşı è un ristorante di grigliate dove si cuoce su una griglia aperta – e gli ospiti spesso siedono proprio accanto al fuoco.</p><p class="here"><strong>Al Divan:</strong> köfte, Adana e costolette d’agnello dalla griglia.</p></div>
<div class="card"><h3>Adana şiş</h3><p>Carne macinata speziata, spesso piccante (tradizionalmente d’agnello), grigliata su uno spiedo largo. Prende il nome dalla città di Adana, nel sud della Turchia.</p><p class="here"><strong>Al Divan:</strong> Adana şiş dalla griglia.</p></div>
<div class="card"><h3>Şiş</h3><p>La parola turca per spiedo: pezzi di carne (agnello, pollo, tacchino) infilati su uno spiedo e grigliati.</p><p class="here"><strong>Al Divan:</strong> spiedino d’agnello e di tacchino nel Karışık Et Tabağı.</p></div>
<div class="card"><h3>Köfte</h3><p>Polpette o hamburger speziati, alla griglia o in padella.</p><p class="here"><strong>Al Divan:</strong> Peynirli Sarımsaklı Köfte (ripiene di formaggio di pecora e aglio) e Pilavlı Köfte (con riso).</p></div>
<div class="card"><h3>İskender</h3><p>Carne di döner su pezzi di pane, con salsa di pomodoro e yogurt – tradizionalmente con burro fuso. Il piatto viene da Bursa.</p><p class="here"><strong>Al Divan:</strong> İskender Spezial – döner su pane fresco al sesamo con pomodori, yogurt all’aglio e salsa di pomodoro.</p></div>
<div class="card"><h3>Karnıyarık</h3><p>“Pancia spaccata”: una melanzana viene aperta per il lungo e riempita di carne macinata, cipolle e pomodori.</p><p class="here"><strong>Al Divan:</strong> melanzane al forno ripiene di carne macinata speziata, salsa di pomodoro e riso al burro.</p></div>
<div class="card"><h3>Ali Nazik</h3><p>Purè di melanzane con yogurt all’aglio e sopra carne saltata – un classico dell’Anatolia sud-orientale.</p><p class="here"><strong>Al Divan:</strong> nel menù pranzo.</p></div>
<div class="card"><h3>Saç</h3><p>Il saç è una piastra o padella di ferro bombata. I piatti saç vi si preparano e si servono bollenti.</p><p class="here"><strong>Al Divan:</strong> padella saç nel menù, saç döner nel menù pranzo.</p></div>
</div>
<h2>Antipasti, piatti al forno e prodotti da forno</h2>
<div class="cards">
<div class="card"><h3>Meze</h3><p>Piccoli antipasti condivisi al centro del tavolo – freddi o caldi, spesso con il rakı.</p><p class="here"><strong>Al Divan:</strong> Karışık Meze, piccolo o grande per due.</p></div>
<div class="card"><h3>Kiremit</h3><p>La parola turca per tegola; i piatti kiremit sono gratin dal forno a pietra.</p><p class="here"><strong>Al Divan:</strong> Sebzeli Kiremit – gratin di verdure con patate, melanzane, zucchine, cavolfiore, peperoni, pomodori e aglio.</p></div>
<div class="card"><h3>Pide</h3><p>Un pane piatto allungato a forma di barchetta, condito o ripieno e cotto nel forno a pietra.</p><p class="here"><strong>Al Divan:</strong> pide, per esempio Peynirli Pide al formaggio.</p></div>
<div class="card"><h3>Lahmacun</h3><p>Una base sottile con carne macinata speziata, spesso chiamata “pizza turca”. Spesso arrotolata con insalata e limone.</p><p class="here"><strong>Al Divan:</strong> pide e lahmacun nel menù.</p></div>
<div class="card"><h3>Börek e poğaça</h3><p>Il börek è una sfoglia ripiena di pasta sottile (per esempio con formaggio, spinaci o carne). La poğaça è un panino morbido e salato.</p><p class="here"><strong>Al Divan:</strong> börek e poğaça appena sfornati.</p></div>
</div>
<h2>Dolce e bevande</h2>
<div class="cards">
<div class="card"><h3>Künefe</h3><p>Sottili fili di pasta (kadayıf) con formaggio fuso, imbevuti di sciroppo e cosparsi di pistacchi – da gustare caldi. Il dolce viene dal sud della Turchia.</p><p class="here"><strong>Al Divan:</strong> künefe con pistacchi.</p></div>
<div class="card"><h3>Ayran</h3><p>Una bevanda rinfrescante di yogurt, acqua e sale – la compagna classica della griglia.</p><p class="here"><strong>Al Divan:</strong> ayran fatto in casa.</p></div>
<div class="card"><h3>Rakı</h3><p>Un distillato all’anice che di solito si allunga con acqua, diventando bianco latte. Tradizionalmente si beve con i meze.</p><p class="here"><strong>Al Divan:</strong> rakı, vino e birra nella carta delle bevande.</p></div>
</div>
<h2>Consigli per la prima visita</h2>
<ul>
<li>Volete assaggiare più specialità? Il <strong>Karışık Et Tabağı</strong> riunisce spiedino d’agnello, costolette d’agnello, carne di döner, köfte e spiedino di tacchino – anche come piatto grande per due.</li>
<li>Ordinate prima dei <strong>meze da condividere</strong>, così tutti assaggiano.</li>
<li>Per finire, una <strong>künefe</strong> – o un bicchiere di rakı.</li>
</ul>
<p>Il menù completo con più di 200 piatti e bevande è disponibile <a href="https://breisgau-digital.de/m/divan/karte" target="_blank" rel="noopener">in digitale in 15 lingue</a>. Tutto sul ristorante: [[link:restaurant|Ristorante nel centro di Friburgo]].</p>`,
      faq: [
        [`La cucina turca è piccante?`, `<p>Dipende dal piatto. L’Adana è tradizionalmente piccante e speziato, molti altri piatti sono delicati. Per domande sul piccante chiedete pure a noi.</p>`],
        [`Quale piatto scegliere alla prima visita?`, `<p>Il Karışık Et Tabağı (grigliata mista) offre un buon assaggio, e si abbina bene a meze da condividere.</p>`],
        [`Che cosa significa karnıyarık?`, `<p>“Pancia spaccata”: una melanzana ripiena di carne macinata.</p>`],
        [`Qual è la differenza tra pide e lahmacun?`, `<p>La pide è un pane piatto più spesso e condito, a forma di barchetta. Il lahmacun è una base sottile con carne macinata speziata.</p>`]
      ]
    },
    visit: {
      title: `Dove mangiare a Friburgo: consigli per i visitatori | Divan Ocakbaşı`,
      desc: `Dove mangiare a Friburgo? Consigli per i visitatori: cucina turca alla griglia in centro, distanze da cattedrale, stazione e università, aperto fino alle 23:30.`,
      eyebrow: `Consigli per i visitatori`, short: `Distanze da cattedrale, stazione e altro`,
      h1: `Dove mangiare a Friburgo: <em>consigli per i visitatori</em>`,
      lead: `Friburgo è compatta – quasi tutto si raggiunge a piedi. Il Divan Ocakbaşı in Bertoldstraße 54 si trova tra la stazione centrale e il centro storico. Ecco le distanze dai luoghi più noti.`,
      figAlt: `Sebzeli Kiremit – gratin di verdure dal forno a pietra al Divan Friburgo`,
      body: `
<h2>Fame dopo le visite?</h2>
<p>Tra la cattedrale, la Martinstor e lo Schlossberg a Friburgo si macinano presto i passi. Meglio sapere dove mangiare qualcosa di caldo dopo: siamo aperti tutti i giorni dalle 11:30 alle 23:30, con menù pranzo a 10,90 €.</p>
[[fig]]
<h2>Distanze dai luoghi d’interesse</h2>
[[dist:bertold,martin,rathaus,muenster,augustiner,schwaben,schlossberg]]
<h2>Un’idea per una giornata a Friburgo</h2>
<ul>
<li><strong>Mattina:</strong> visitare la cattedrale e la Rathausplatz (circa 8–12 minuti a piedi dal Divan).</li>
<li><strong>Pranzo:</strong> il menù pranzo al Divan, 11:30–16:00 ([[link:lunch|Pranzo a Friburgo]]).</li>
<li><strong>Pomeriggio:</strong> Martinstor, Schwabentor e Schlossberg (la stazione a valle della Schlossbergbahn è a circa 17 minuti a piedi).</li>
<li><strong>Sera:</strong> cena e una künefe per finire – siamo aperti fino alle 23:30.</li>
</ul>
<h2>Cucina turca per curiosi</h2>
<p>Oltre alla cucina del Baden, vale la pena provare quella anatolica: grigliate, meze da condividere, pide e börek. La guida [[link:glossary|La cucina turca spiegata]] vi dice cosa significano i nomi. Il menù è digitale in 15 lingue – tra cui inglese, francese, spagnolo, italiano, russo, cinese e coreano.</p>
<h2>Pratico per chi viaggia</h2>
<ul>
<li>Circa 270 m dalla stazione centrale, circa 4 minuti a piedi ([[link:station|Ristorante vicino alla stazione centrale]]).</li>
<li>La sala concerti di Friburgo è a soli 70 m circa.</li>
<li>Prenotazioni al telefono: <a href="tel:+497612927151">0761 2927151</a>.</li>
<li>Consegna in hotel o appartamento tramite <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> o <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a> (controllate la zona di consegna nell’app).</li>
</ul>
[[facts]]`,
      faq: [
        [`Dove si può cenare a Friburgo?`, `<p>Siamo aperti tutti i giorni fino alle 23:30. L’indirizzo è Bertoldstraße 54, 79098 Freiburg.</p>`],
        [`Quanto dista il Divan dalla cattedrale di Friburgo?`, `<p>Circa 710 m in linea d’aria, circa 12 minuti a piedi.</p>`],
        [`C’è un menù in inglese?`, `<p>Sì, il menù digitale è disponibile in 15 lingue, tra cui l’inglese.</p>`],
        [`Bisogna prenotare?`, `<p>Accettiamo prenotazioni al telefono <a href="tel:+497612927151">0761 2927151</a>.</p>`]
      ]
    },
    faq: {
      title: `FAQ: domande frequenti sul Divan Ocakbaşı Friburgo`,
      desc: `Orari, prenotazioni, menù pranzo, posizione, menù in 15 lingue e consegna: risposte alle domande frequenti sul Divan Ocakbaşı di Friburgo.`,
      eyebrow: `FAQ`, short: `Orari, prenotazioni, consegna e altro`,
      h1: `Domande frequenti sul <em>Divan Ocakbaşı</em>`,
      lead: `Orari, prenotazioni, menù pranzo, posizione e consegna – le risposte alle domande più frequenti. Rispondiamo volentieri ad altre domande al telefono 0761 2927151.`,
      figAlt: ``,
      body: `[[facts]]`,
      faq: [
        [`Dove si trova il Divan Ocakbaşı?`, `<p>Bertoldstraße 54, 79098 Freiburg im Breisgau, in centro – a circa 270 m (circa 4 minuti a piedi) dalla stazione centrale. Di più: <a href="../restaurant-near-freiburg-train-station/">Ristorante vicino alla stazione di Friburgo</a>.</p>`],
        [`Quali sono gli orari?`, `<p>Tutti i giorni dalle 11:30 alle 23:30. Nei giorni festivi gli orari possono variare.</p>`],
        [`Come prenoto un tavolo?`, `<p>Al telefono <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`C’è un menù pranzo?`, `<p>Sì: tutti i giorni dalle 11:30 alle 16:00, venti piatti a 10,90 € ciascuno. Di più: <a href="../lunch-freiburg/">Pranzo a Friburgo</a>.</p>`],
        [`Che cosa significa ocakbaşı?`, `<p>“Seduti accanto al fuoco”: un ristorante di grigliate dove i piatti si preparano su una griglia aperta.</p>`],
        [`La carne è halal?`, `<p>Sì, la carne che serviamo è halal.</p>[[halal]]`],
        [`Quali piatti ci sono?`, `<p>Più di 200 piatti e bevande: antipasti e meze, grigliate, specialità orientali, döner kebab, gratin dal forno a pietra, padella saç, pide e lahmacun, börek e poğaça, dolci, oltre a rakı, vino e birra. La guida <a href="../turkish-food-guide/">La cucina turca spiegata</a> spiega i termini.</p>`],
        [`Il menù è disponibile in altre lingue?`, `<p>Sì, il <a href="https://breisgau-digital.de/m/divan/karte" target="_blank" rel="noopener">menù digitale</a> è disponibile in 15 lingue: arabo, cinese, coreano, curdo, francese, greco, hindi, inglese, italiano, persiano, russo, spagnolo, tedesco, turco e urdu. Al tavolo si apre con il codice QR.</p>`],
        [`Quali piatti vegetariani ci sono?`, `<p>Per esempio il gratin di verdure Sebzeli Kiremit dal forno a pietra e diversi meze. Prima di ordinare chiedeteci se un piatto è vegetariano: <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`Posso farmi consegnare il cibo?`, `<p>Sì, tramite <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> e <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a>. La zona di consegna e i piatti disponibili sono indicati nell’app.</p>`],
        [`Ci sono ayran, rakı, vino e birra?`, `<p>Sì: l’ayran è fatto in casa, e ci sono anche rakı, vino e birra.</p>`],
        [`Cosa posso ordinare come dolce?`, `<p>Per esempio la künefe: pasta kadayıf con formaggio fuso nello sciroppo, con pistacchi sopra.</p>`],
        [`Dove posso chiedere di ingredienti e allergeni?`, `<p>Chiamateci o chiedete sul posto: <a href="tel:+497612927151">0761 2927151</a>. Qui non possiamo dare informazioni vincolanti sugli ingredienti.</p>`]
      ]
    }
  }
};
