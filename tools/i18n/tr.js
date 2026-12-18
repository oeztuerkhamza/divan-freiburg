/* Türkçe: SEO sayfaları ve kalan arayüz metinleri. Yer tutucular ([[fig]], [[facts]], [[dist:…]], [[link:id|metin]]) aynen kalır. */
module.exports = {
  t: {
    menuBtn: `Menüyü gör`, factsTitle: `Bir bakışta`, address: `Adres`, phone: `Telefon ve rezervasyon`, hours: `Açılış saatleri`,
    hoursVal: `Her gün 11:30 – 23:30`, lunch: `Öğle menüsü`, lunchVal: `11:30 – 16:00 · yemek başına 10,90 €`,
    distCaption: `Bertoldstraße 54’ten uzaklık: kuş uçuşu, yürüme süresi tahminidir (yaklaşık).`, distCols: [`Yer`, `Uzaklık`, `Yürüyerek`],
    approx: `yakl.`, min: `dk`, faqTitle: `Sık sorulan sorular`, relatedTitle: `Devamını okuyun`, more: `Diğer sayfalar`,
    sub: `Freiburg’da ızgaradan Anadolu mutfağı`, figWord: `Fotoğraf`, halalCap: `Döner tedarikçimiz Gözde Döner’in helal sertifikası`
  },
  pages: {
    restaurant: {
      title: `Freiburg Merkezde Restoran: Türk Izgara Mutfağı | Divan Ocakbaşı`,
      desc: `Freiburg şehir merkezinde Türk restoranı: ızgaralar, meze, pide ve künefe. Bertoldstraße 54, her gün 11:30–23:30, öğle menüsü 10,90 €.`,
      eyebrow: `Freiburg’da restoran`, short: `Şehir merkezinde Türk ızgara mutfağı – genel bakış`,
      h1: `Freiburg merkezde restoran: <em>ocakbaşında Türk ızgara mutfağı</em>`,
      lead: `Divan Ocakbaşı, Freiburg’un tam merkezinde, Bertoldstraße 54’te ve ana tren istasyonuna yalnızca yaklaşık 4 dakika yürüme mesafesinde. Izgarada – ocakta – köfte, Adana ve pirzola pişiriyoruz; yanında paylaşmalık mezeler, taze pide, taş fırından güveçler ve en sonda bir künefe. Her gün 11:30’dan 23:30’a kadar açığız.`,
      figAlt: `Karışık Et Tabağı – Freiburg’daki Divan Ocakbaşı’nda iki kişilik karışık ızgara tabağı`,
      body: `
<h2>Divan’da sizi neler bekliyor</h2>
<p>“Ocakbaşı” kelimesi ateşin başında oturmayı anlatır. Anadolu’da insanların bir araya geldiği yerdir – etin piştiği ızgaranın etrafında. Bu geleneği Bertoldstraße’ye taşıyoruz: ızgaradan taze lezzetler, zengin baharatlar ve gönülden misafirperverlik.</p><p>Menümüzde 200’den fazla yemek ve içecek var – başlangıçlar ve mezelerden ızgaralara, dönere, pide ve lahmacuna, saç tavaya, börek ve poğaçaya, tatlılara, rakıya, şaraba ve biraya kadar. Menünün tamamı 15 dilde dijital olarak masada QR kodla ya da internette açılır.</p>
[[fig]]
<h2>Sevilen yemekler</h2>
<ul>
<li><strong>Karışık Et Tabağı</strong> – karışık ızgara: kuzu şiş, pirzola, döner eti, köfte ve hindi şiş; pilav, sarımsaklı yoğurt sosu ve salatayla. İki kişilik büyük tabak olarak da var.</li>
<li><strong>Peynirli Sarımsaklı Köfte</strong> – koyun peyniri ve sarımsakla doldurulmuş köfte, pilavla.</li>
<li><strong>İskender Spezial</strong> – taze susamlı ekmek üzerinde döner; domates, sarımsaklı yoğurt ve domates sosuyla.</li>
<li><strong>Karnıyarık</strong> – fırında, baharatlı kıymalı iç harçla doldurulmuş patlıcan; domates sosu ve tereyağlı pilavla.</li>
<li><strong>Sebzeli Kiremit</strong> – taş fırından sebze güveci.</li>
<li><strong>Künefe</strong> – erimiş peynirli, şerbetli tel kadayıf, üzeri antep fıstıklı.</li>
</ul>
<p>Yemek adlarının ne anlama geldiğinden emin değil misiniz? [[link:glossary|Türk yemekleri rehberimiz]] cevap veriyor.</p>
<h2>Şehir merkezinde öğle yemeği</h2>
<p>Her gün 11:30–16:00 arası, her biri 10,90 € olan yirmi öğle yemeği sunuyoruz; örneğin saç döner, Ali Nazik ya da börek. Ayrıntılar: [[link:lunch|Freiburg’da öğle yemeği]].</p>
<h2>Konum ve ulaşım</h2>
<p>Restoran, ana tren istasyonu ile eski şehir merkezi arasında, Bertoldstraße 54’te. Üniversiteye, konser salonuna ve Bertoldsbrunnen’e birkaç dakikalık yürüme mesafesinde:</p>
[[dist:konzert,uni,hbf,bertold,muenster]]
<p>Trenle mi geliyorsunuz? [[link:station|Freiburg tren istasyonu yakınında restoran]] sayfasını okuyun. Şehri mi geziyorsunuz? [[link:visit|Freiburg’da yemek önerilerimiz]] önemli yerlere olan mesafeleri gösteriyor.</p>
[[facts]]
<h2>Rezervasyon ve sipariş</h2>
<p>Masa rezervasyonu telefonla: <a href="tel:+497612927151">0761 2927151</a>. Evde mi yemek istersiniz? Yemeklerimiz <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> ve <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a> üzerinden de sipariş edilebilir – teslimat bölgesini ilgili uygulamada kontrol edin.</p>`,
      faq: [
        [`Divan Ocakbaşı Freiburg’da nerede?`, `<p>Bertoldstraße 54, 79098 Freiburg im Breisgau, şehir merkezinde. Ana tren istasyonuna yaklaşık 270 m, yürüyerek yaklaşık 4 dakika.</p>`],
        [`Ocakbaşı ne demek?`, `<p>Türkçe “ateşin başı” anlamına gelir. Ocakbaşı, yemeklerin açık ızgarada hazırlandığı bir ızgara restoranıdır.</p>`],
        [`Restoran ne zaman açık?`, `<p>Her gün 11:30’dan 23:30’a kadar. Öğle menüsü 11:30–16:00 arası. Resmî tatillerde saatler farklı olabilir.</p>`],
        [`Masa ayırtabilir miyim?`, `<p>Evet, telefonla: <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`Et helal mi?`, `<p>Evet, sunduğumuz et helaldir.</p>`]
      ]
    },
    lunch: {
      title: `Freiburg’da Öğle Yemeği: Öğle Menüsü 10,90 € | Divan Ocakbaşı`,
      desc: `Freiburg şehir merkezinde öğle yemeği: her biri 10,90 € olan 20 öğle yemeği, her gün 11:30–16:00. Bertoldstraße 54’te Türk mutfağı.`,
      eyebrow: `Freiburg’da öğle yemeği`, short: `Öğle menüsü: her biri 10,90 € olan 20 yemek`,
      h1: `Freiburg’da öğle yemeği: <em>10,90 €’ya 20 yemek</em>`,
      lead: `Saç dönerden Ali Nazik’e, böreğe kadar: Divan her gün 11:30–16:00 arası yirmi öğle yemeği sunuyor – her biri 10,90 €. Şehrin tam ortasında, üniversiteye ve ana tren istasyonuna birkaç dakika yürüme mesafesinde.`,
      figAlt: `İskender Spezial – Divan Freiburg’da susamlı ekmek üzerinde yoğurt ve domates soslu döner`,
      body: `
<h2>Bir bakışta öğle menüsü</h2>
<ul>
<li><strong>Saat:</strong> her gün 11:30–16:00</li>
<li><strong>Seçenek:</strong> 20 öğle yemeği</li>
<li><strong>Fiyat:</strong> yemek başına 10,90 €</li>
<li><strong>Not:</strong> resmî tatillerde saatler farklı olabilir – emin değilseniz arayın: <a href="tel:+497612927151">0761 2927151</a>.</li>
</ul>
[[fig]]
<h2>Öğle menüsünde neler var?</h2>
<p>Seçenekler saç dönerden Ali Nazik’e ve böreğe kadar uzanıyor. Fikir vermesi için:</p>
<ul>
<li><strong>Saç döner</strong> – Anadolu mutfağının kubbeli demir sacında hazırlanan bir döner yemeği.</li>
<li><strong>Ali Nazik</strong> – klasik olarak sarımsaklı yoğurtlu patlıcan püresi ve üzerinde kavrulmuş et; Güneydoğu Anadolu’dan bir yemek.</li>
<li><strong>Börek</strong> – ince hamurdan iç harçlı hamur işi.</li>
</ul>
<p>Güncel seçimi <a href="https://breisgau-digital.de/m/divan/karte" target="_blank" rel="noopener">dijital menüde</a> görebilir ya da telefonla sorabilirsiniz. Yemekler hakkında daha fazlası: [[link:glossary|Türk yemekleri rehberi]].</p>
<h2>Şehrin ortasında öğle molası</h2>
<p>Bertoldstraße 54’teyiz – dersler, ofis, şehir turu ya da tren yolculuğu arasında öğle molası için ideal:</p>
[[dist:uni,hbf,bertold]]
<h2>Öğle ve akşam yemeği aynı yerde</h2>
<p>Öğle menüsünden sonra 200’den fazla yemek ve içecekle tam menü geçerli; 23:30’a kadar açığız. Genel bakış için: [[link:restaurant|Freiburg merkezde restoran]].</p>
[[facts]]`,
      faq: [
        [`Öğle menüsü hafta sonu da var mı?`, `<p>Öğle menüsünü her gün 11:30–16:00 arası sunuyoruz. Resmî tatillerde saatler farklı olabilir.</p>`],
        [`Öğle menüsü ne kadar?`, `<p>20 öğle yemeğinin her biri 10,90 €.</p>`],
        [`Öğle yemeği için masa ayırtabilir miyim?`, `<p>Evet, telefonla: <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`Öğle menüsünü eve sipariş edebilir miyim?`, `<p><a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a>’da da bir öğle menüsü bulabilirsiniz. Orada seçenekler ve fiyatlar farklı olabilir; teslimat bölgesini uygulamada kontrol edin.</p>`]
      ]
    },
    station: {
      title: `Freiburg Tren İstasyonu Yakınında Restoran: 4 Dk. Yürüme | Divan`,
      desc: `Freiburg ana tren istasyonu yakınında yemek: Divan Ocakbaşı, Bertoldstraße 54 – yaklaşık 270 m, 4 dakika yürüme. Türk ızgara mutfağı, her gün 11:30–23:30.`,
      eyebrow: `Ana istasyonun yakınında`, short: `Ana istasyona yalnızca yaklaşık 270 m`,
      h1: `Freiburg tren istasyonu yakınında restoran: <em>yalnızca 4 dakika yürüme</em>`,
      lead: `Freiburg’a geliyor ya da ayrılıyor ve önce bir şeyler yemek mi istiyorsunuz? Divan Ocakbaşı, Bertoldstraße 54’te, ana tren istasyonuna yalnızca yaklaşık 270 m – şehir merkezi yönünde yaklaşık 4 dakika yürüme. Her gün 11:30’dan 23:30’a kadar açığız.`,
      figAlt: `Karışık Meze – Divan Freiburg’da paylaşmalık karışık meze tabağı`,
      body: `
<h2>Ana istasyondan Divan’a</h2>
<p>Freiburg ana tren istasyonuna uzaklık kuş uçuşu yaklaşık 270 m, yürüyerek yaklaşık 4 dakika. Tam rota için: <a href="https://www.google.com/maps/dir/?api=1&origin=Freiburg+Hauptbahnhof&destination=Divan+Ocakba%C5%9F%C4%B1+Bertoldstra%C3%9Fe+54+79098+Freiburg&travelmode=walking" target="_blank" rel="noopener">Google Haritalar: ana istasyondan Divan’a yürüyüş</a>.</p>
[[fig]]
<h2>Yola çıkmadan önce ya da vardıktan sonra yemek</h2>
<p>Yolculuğun bir sonraki etabından önce öğle yemeği ya da vardıktan sonra akşam yemeği: her gün 11:30–23:30 arası açığız, öğle menüsü 11:30–16:00 arası yemek başına 10,90 € ([[link:lunch|Freiburg’da öğle yemeği]] sayfasına bakın). Menü 15 dilde dijital – yurt dışından gelen yolcular için pratik.</p>
<h2>Yakında neler var</h2>
[[dist:konzert,uni,synagoge,hbf,colombi,bertold]]
<p>Freiburg Konser Salonu yalnızca yaklaşık 70 m uzakta – bir etkinlikten önce ya da sonra yemek için ideal.</p>
<h2>Otelinizde ya da tatil evinizde mi yemek istersiniz?</h2>
<p>Yemeklerimiz <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> ve <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a> üzerinden de sipariş edilebilir. Konaklama yerinizin teslimat bölgesinde olup olmadığını ilgili uygulama gösterir.</p>
<h2>Restoran hakkında daha fazlası</h2>
<p>Bizi neyin tanımladığını [[link:restaurant|Freiburg merkezde restoran]] sayfasında bulabilirsiniz. Ziyaretçiler için öneriler: [[link:visit|Freiburg’da nerede yenir]].</p>
[[facts]]`,
      faq: [
        [`Divan, Freiburg ana tren istasyonuna ne kadar uzak?`, `<p>Kuş uçuşu yaklaşık 270 m, yürüyerek yaklaşık 4 dakika. Adres: Bertoldstraße 54, 79098 Freiburg.</p>`],
        [`Restoran ne kadar geç saate kadar açık?`, `<p>Her gün 11:30’dan 23:30’a kadar. Resmî tatillerde saatler farklı olabilir.</p>`],
        [`İngilizce menü var mı?`, `<p>Evet, dijital menü İngilizce, Fransızca, İspanyolca, İtalyanca, Rusça, Çince ve Korece dahil 15 dilde mevcut.</p>`],
        [`Önceden rezervasyon yapabilir miyim?`, `<p>Evet, telefonla: <a href="tel:+497612927151">0761 2927151</a>.</p>`]
      ]
    },
    glossary: {
      title: `Türk Yemekleri Rehberi: Adana, İskender, Künefe | Divan`,
      desc: `Adana, İskender, karnıyarık ya da künefe nedir? Türk yemekleri sade bir dille – mezeden rakıya, Freiburg’daki Divan Ocakbaşı’ndan önerilerle.`,
      eyebrow: `Rehber`, short: `Adana, İskender, künefe ve dahası`,
      h1: `Türk yemekleri rehberi: <em>Adana, İskender ve künefe nedir?</em>`,
      lead: `Türk menülerinde herkesin bilmediği pek çok terim var. Burada en önemli yemekleri anlatıyor ve bunlardan hangilerini Freiburg’daki Divan Ocakbaşı’nda bulabileceğinizi söylüyoruz.`,
      figAlt: `Peynirli Sarımsaklı Köfte – Divan Freiburg’da koyun peyniri ve sarımsakla doldurulmuş köfte`,
      body: `
[[fig]]
<h2>Izgara ve et yemekleri</h2>
<div class="cards">
<div class="card"><h3>Ocakbaşı</h3><p>“Ocak” ateşin yandığı yer, “baş” ise önündeki yerdir: ocakbaşı, yemeğin açık ızgarada piştiği ve misafirlerin çoğu zaman ateşin hemen başında oturduğu bir ızgara restoranıdır.</p><p class="here"><strong>Divan’da:</strong> ızgaradan köfte, Adana ve pirzola.</p></div>
<div class="card"><h3>Adana şiş</h3><p>Geniş bir şişte ızgara yapılan baharatlı, çoğu zaman acılı kıyma (geleneksel olarak kuzu). Adını Türkiye’nin güneyindeki Adana şehrinden alır.</p><p class="here"><strong>Divan’da:</strong> ızgaradan Adana şiş.</p></div>
<div class="card"><h3>Şiş</h3><p>Türkçede şiş: et parçaları (kuzu, tavuk, hindi) şişe dizilip ızgarada pişirilir.</p><p class="here"><strong>Divan’da:</strong> Karışık Et Tabağı’nda kuzu şiş ve hindi şiş.</p></div>
<div class="card"><h3>Köfte</h3><p>Izgarada ya da tavada pişirilen baharatlı köfteler.</p><p class="here"><strong>Divan’da:</strong> Peynirli Sarımsaklı Köfte (koyun peyniri ve sarımsaklı) ve Pilavlı Köfte.</p></div>
<div class="card"><h3>İskender</h3><p>Ekmek parçaları üzerinde döner eti, domates sosu ve yoğurtla – geleneksel olarak kızgın tereyağıyla. Yemek Bursa’dan gelir.</p><p class="here"><strong>Divan’da:</strong> İskender Spezial – taze susamlı ekmek üzerinde döner; domates, sarımsaklı yoğurt ve domates sosuyla.</p></div>
<div class="card"><h3>Karnıyarık</h3><p>Patlıcan boyuna yarılır ve kıyma, soğan ve domatesle doldurulur.</p><p class="here"><strong>Divan’da:</strong> fırında, baharatlı kıymalı iç harçla patlıcan; domates sosu ve tereyağlı pilavla.</p></div>
<div class="card"><h3>Ali Nazik</h3><p>Sarımsaklı yoğurtlu patlıcan püresi, üzerinde kavrulmuş et – Güneydoğu Anadolu’nun bir klasiği.</p><p class="here"><strong>Divan’da:</strong> öğle menüsünde.</p></div>
<div class="card"><h3>Saç</h3><p>Saç, kubbeli bir demir plaka ya da tavadır. Saç yemekleri üzerinde hazırlanır ve sıcak servis edilir.</p><p class="here"><strong>Divan’da:</strong> menüde saç tava, öğle menüsünde saç döner.</p></div>
</div>
<h2>Başlangıçlar, fırın yemekleri ve hamur işleri</h2>
<div class="cards">
<div class="card"><h3>Meze</h3><p>Masanın ortasında paylaşılan küçük başlangıçlar – soğuk ya da sıcak, çoğu zaman rakıyla.</p><p class="here"><strong>Divan’da:</strong> Karışık Meze, küçük ya da iki kişilik büyük.</p></div>
<div class="card"><h3>Kiremit</h3><p>Türkçede çatı kiremidi; kiremit yemekleri taş fırından güveçlerdir.</p><p class="here"><strong>Divan’da:</strong> Sebzeli Kiremit – patates, patlıcan, kabak, karnabahar, biber, domates ve sarımsaklı sebze güveci.</p></div>
<div class="card"><h3>Pide</h3><p>Uzun, kayık biçimli, üzeri malzemeli ya da içi dolu, taş fırında pişen yassı ekmek.</p><p class="here"><strong>Divan’da:</strong> pide, örneğin peynirli pide.</p></div>
<div class="card"><h3>Lahmacun</h3><p>Baharatlı kıymalı ince hamur; çoğu zaman “Türk pizzası” denir. Genelde salata ve limonla dürülür.</p><p class="here"><strong>Divan’da:</strong> menüde pide ve lahmacun.</p></div>
<div class="card"><h3>Börek ve poğaça</h3><p>Börek, ince hamurdan iç harçlı hamur işidir (örneğin peynirli, ıspanaklı ya da kıymalı). Poğaça yumuşak, tuzlu bir çörektir.</p><p class="here"><strong>Divan’da:</strong> taze pişmiş börek ve poğaça.</p></div>
</div>
<h2>Tatlı ve içecekler</h2>
<div class="cards">
<div class="card"><h3>Künefe</h3><p>İnce tel kadayıf, erimiş peynir, şerbet ve antep fıstığı – en güzeli sıcak. Tatlı Türkiye’nin güneyinden gelir.</p><p class="here"><strong>Divan’da:</strong> antep fıstıklı künefe.</p></div>
<div class="card"><h3>Ayran</h3><p>Yoğurt, su ve tuzdan yapılan ferahlatıcı içecek – ızgaranın klasik eşlikçisi.</p><p class="here"><strong>Divan’da:</strong> ev yapımı ayran.</p></div>
<div class="card"><h3>Rakı</h3><p>Genelde suyla içilen ve suyla süt beyazına dönen anasonlu içki. Geleneksel olarak mezeyle içilir.</p><p class="here"><strong>Divan’da:</strong> içecek menüsünde rakı, şarap ve bira.</p></div>
</div>
<h2>İlk ziyaretiniz için öneriler</h2>
<ul>
<li>Birden çok lezzeti mi denemek istiyorsunuz? <strong>Karışık Et Tabağı</strong> kuzu şiş, pirzola, döner eti, köfte ve hindi şişi bir araya getirir – iki kişilik büyük tabak olarak da var.</li>
<li>Önce <strong>paylaşmalık meze</strong> söyleyin, herkes tadına baksın.</li>
<li>Sonunda bir <strong>künefe</strong> – ya da bir kadeh rakı.</li>
</ul>
<p>200’den fazla yemek ve içecekle tam menü <a href="https://breisgau-digital.de/m/divan/karte" target="_blank" rel="noopener">15 dilde dijital olarak</a> mevcut. Restoran hakkında her şey: [[link:restaurant|Freiburg merkezde restoran]].</p>`,
      faq: [
        [`Türk yemekleri acı mı?`, `<p>Yemeğe göre değişir. Adana geleneksel olarak acılı ve baharatlıdır, pek çok yemek ise hafif baharatlıdır. Acılık hakkında sorularınız varsa bize sorun.</p>`],
        [`İlk ziyaret için hangi yemek uygun?`, `<p>Karışık Et Tabağı (karışık ızgara tabağı) iyi bir genel bakış sunar; yanına paylaşmalık mezeler çok yakışır.</p>`],
        [`Karnıyarık ne demek?`, `<p>Kıymayla doldurulmuş, boyuna yarılmış patlıcan.</p>`],
        [`Pide ile lahmacun arasındaki fark nedir?`, `<p>Pide daha kalın, kayık biçimli, üzeri malzemeli bir yassı ekmektir. Lahmacun ise baharatlı kıymalı ince bir hamurdur.</p>`]
      ]
    },
    visit: {
      title: `Freiburg’da Nerede Yenir: Ziyaretçiler İçin Öneriler | Divan Ocakbaşı`,
      desc: `Freiburg’da nerede yemek yenir? Ziyaretçiler için öneriler: şehir merkezinde Türk ızgara mutfağı, katedrale, istasyona ve üniversiteye mesafeler, 23:30’a kadar açık.`,
      eyebrow: `Ziyaretçiler için öneriler`, short: `Katedrale, istasyona ve diğer yerlere mesafeler`,
      h1: `Freiburg’da nerede yenir: <em>ziyaretçiler için öneriler</em>`,
      lead: `Freiburg küçük bir şehir – çoğu yere yürüyerek gidilebilir. Bertoldstraße 54’teki Divan Ocakbaşı, ana tren istasyonu ile eski şehir merkezi arasında. En bilinen yerlere uzaklıklar şöyle.`,
      figAlt: `Sebzeli Kiremit – Divan Freiburg’da taş fırından sebze güveci`,
      body: `
<h2>Gezdikten sonra acıktınız mı?</h2>
<p>Katedral, Martinstor ve Schlossberg arasında Freiburg’da adımlar çabuk birikir. Sonrasında sıcak bir şeyler yiyebileceğiniz yeri bilmek iyidir: her gün 11:30–23:30 arası açığız, öğle menüsü 10,90 €.</p>
[[fig]]
<h2>Önemli yerlere uzaklıklar</h2>
[[dist:bertold,martin,rathaus,muenster,augustiner,schwaben,schlossberg]]
<h2>Freiburg’da bir gün için öneri</h2>
<ul>
<li><strong>Sabah:</strong> Katedrali ve Rathausplatz’ı gezin (Divan’dan yürüyerek yaklaşık 8–12 dakika).</li>
<li><strong>Öğle:</strong> Divan’da öğle menüsü, 11:30–16:00 ([[link:lunch|Freiburg’da öğle yemeği]]).</li>
<li><strong>Öğleden sonra:</strong> Martinstor, Schwabentor ve Schlossberg (Schlossbergbahn alt istasyonu yürüyerek yaklaşık 17 dakika).</li>
<li><strong>Akşam:</strong> akşam yemeği ve sonunda bir künefe – 23:30’a kadar açığız.</li>
</ul>
<h2>Meraklılar için Türk mutfağı</h2>
<p>Baden mutfağının yanında Anadolu mutfağını da denemeye değer: ızgaralar, paylaşmalık mezeler, pide ve börek. [[link:glossary|Türk yemekleri rehberi]] adların ne anlama geldiğini anlatıyor. Menü İngilizce, Fransızca, İspanyolca, İtalyanca, Rusça, Çince ve Korece dahil 15 dilde dijital.</p>
<h2>Yolcular için pratik bilgiler</h2>
<ul>
<li>Ana tren istasyonuna yaklaşık 270 m, yürüyerek yaklaşık 4 dakika ([[link:station|Ana istasyon yakınında restoran]]).</li>
<li>Freiburg Konser Salonu yalnızca yaklaşık 70 m uzakta.</li>
<li>Telefonla masa rezervasyonu: <a href="tel:+497612927151">0761 2927151</a>.</li>
<li>Otelinize ya da tatil evinize <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> veya <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a> ile teslimat (teslimat bölgesini uygulamada kontrol edin).</li>
</ul>
[[facts]]`,
      faq: [
        [`Freiburg’da akşam nerede yemek yiyebilirim?`, `<p>Her gün 23:30’a kadar açığız. Adres: Bertoldstraße 54, 79098 Freiburg.</p>`],
        [`Divan, Freiburg Katedrali’ne ne kadar uzak?`, `<p>Kuş uçuşu yaklaşık 710 m, yürüyerek yaklaşık 12 dakika.</p>`],
        [`İngilizce menü var mı?`, `<p>Evet, dijital menü İngilizce dahil 15 dilde mevcut.</p>`],
        [`Rezervasyon gerekli mi?`, `<p>Telefonla rezervasyon alıyoruz: <a href="tel:+497612927151">0761 2927151</a>.</p>`]
      ]
    },
    faq: {
      title: `SSS: Divan Ocakbaşı Freiburg Hakkında Sık Sorulan Sorular`,
      desc: `Açılış saatleri, rezervasyon, öğle menüsü, konum, 15 dilde menü ve teslimat: Freiburg’daki Divan Ocakbaşı hakkında sık sorulan soruların cevapları.`,
      eyebrow: `SSS`, short: `Açılış saatleri, rezervasyon, teslimat ve dahası`,
      h1: `<em>Divan Ocakbaşı</em> hakkında sık sorulan sorular`,
      lead: `Açılış saatleri, rezervasyon, öğle menüsü, konum ve teslimat – en sık sorulan soruların cevapları. Başka sorularınızı telefonla seve seve cevaplıyoruz: 0761 2927151.`,
      figAlt: ``,
      body: `[[facts]]`,
      faq: [
        [`Divan Ocakbaşı nerede?`, `<p>Bertoldstraße 54, 79098 Freiburg im Breisgau, şehir merkezinde – ana tren istasyonuna yaklaşık 270 m (yürüyerek yaklaşık 4 dakika). Daha fazlası: <a href="../restaurant-near-freiburg-train-station/">Freiburg tren istasyonu yakınında restoran</a>.</p>`],
        [`Açılış saatleri nedir?`, `<p>Her gün 11:30’dan 23:30’a kadar. Resmî tatillerde saatler farklı olabilir.</p>`],
        [`Nasıl masa ayırtabilirim?`, `<p>Telefonla: <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`Öğle menüsü var mı?`, `<p>Evet: her gün 11:30–16:00 arası, her biri 10,90 € olan yirmi öğle yemeği. Daha fazlası: <a href="../lunch-freiburg/">Freiburg’da öğle yemeği</a>.</p>`],
        [`Ocakbaşı ne demek?`, `<p>“Ateşin başı”: yemeklerin açık ızgarada hazırlandığı bir ızgara restoranı.</p>`],
        [`Et helal mi?`, `<p>Evet, sunduğumuz et helaldir.</p>[[halal]]`],
        [`Hangi yemekler var?`, `<p>200’den fazla yemek ve içecek: başlangıçlar ve mezeler, ızgaralar, Doğu lezzetleri, döner, taş fırından güveçler, saç tava, pide ve lahmacun, börek ve poğaça, tatlılar; ayrıca rakı, şarap ve bira. <a href="../turkish-food-guide/">Türk yemekleri rehberi</a> terimleri açıklıyor.</p>`],
        [`Menü başka dillerde de var mı?`, `<p>Evet, <a href="https://breisgau-digital.de/m/divan/karte" target="_blank" rel="noopener">dijital menü</a> 15 dilde mevcut: Almanca, Arapça, Çince, Farsça, Fransızca, Hintçe, İngilizce, İspanyolca, İtalyanca, Korece, Kürtçe, Rusça, Türkçe, Urduca ve Yunanca. Masada QR kodla açılır.</p>`],
        [`Hangi vejetaryen yemekler var?`, `<p>Örneğin taş fırından sebze güveci Sebzeli Kiremit ve çeşitli mezeler. Bir yemeğin vejetaryen olup olmadığını lütfen sipariş öncesinde bize sorun: <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`Yemek siparişi verebilir miyim?`, `<p>Evet, <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> ve <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a> üzerinden. Teslimat bölgesi ve mevcut yemekler ilgili uygulamada görünür.</p>`],
        [`Ayran, rakı, şarap ve bira var mı?`, `<p>Evet: ayran ev yapımı; ayrıca rakı, şarap ve bira da var.</p>`],
        [`Tatlı olarak ne sipariş edebilirim?`, `<p>Örneğin künefe: erimiş peynirli, şerbetli tel kadayıf, üzeri antep fıstıklı.</p>`],
        [`İçindekiler ve alerjenler hakkında nereye sorabilirim?`, `<p>Lütfen bizi arayın ya da restoranda sorun: <a href="tel:+497612927151">0761 2927151</a>. Burada içindekiler hakkında bağlayıcı bilgi veremiyoruz.</p>`]
      ]
    }
  }
};
