/* Español: páginas SEO y textos de interfaz restantes. Los marcadores ([[fig]], [[facts]], [[dist:…]], [[link:id|texto]]) se mantienen. */
module.exports = {
  t: {
    menuBtn: `Ver la carta`, factsTitle: `De un vistazo`, address: `Dirección`, phone: `Teléfono y reservas`, hours: `Horario`,
    hoursVal: `Todos los días 11:30 – 23:30`, lunch: `Menú del mediodía`, lunchVal: `11:30 – 16:00 · 10,90 € por plato`,
    distCaption: `Distancia desde Bertoldstraße 54: en línea recta, tiempo a pie estimado (aprox.).`, distCols: [`Lugar`, `Distancia`, `A pie`],
    approx: `aprox.`, min: `min`, faqTitle: `Preguntas frecuentes`, relatedTitle: `Seguir leyendo`, more: `Más páginas`,
    sub: `Cocina anatolia a la parrilla en Friburgo`, figWord: `Foto`, halalCap: `Certificado halal de nuestro proveedor de döner, Gözde Döner`
  },
  pages: {
    restaurant: {
      title: `Restaurante en el centro de Friburgo: parrilla turca | Divan Ocakbaşı`,
      desc: `Restaurante turco en el centro de Friburgo: parrilla, meze, pide y künefe. Bertoldstraße 54, abierto todos los días 11:30–23:30, menú del mediodía 10,90 €.`,
      eyebrow: `Restaurante en Friburgo`, short: `Cocina turca a la parrilla en el centro – resumen`,
      h1: `Restaurante en el centro de Friburgo: <em>cocina turca a la parrilla en el ocakbaşı</em>`,
      lead: `Divan Ocakbaşı está en la Bertoldstraße 54, en pleno centro de Friburgo y a solo unos 4 minutos a pie de la estación central. En la parrilla – el ocak – preparamos köfte, Adana y chuletas de cordero, con meze para compartir, pide recién hecha, gratinados del horno de piedra y, para terminar, una künefe. Abrimos todos los días de 11:30 a 23:30.`,
      figAlt: `Karışık Et Tabağı – parrillada mixta para dos en Divan Ocakbaşı, Friburgo`,
      body: `
<h2>Qué le espera en Divan</h2>
<p>“Ocakbaşı” significa literalmente “sentarse junto al fuego”. En Anatolia es donde la gente se reúne: alrededor de la parrilla donde se hace la carne. Traemos esta tradición a la Bertoldstraße: carne recién asada, especias intensas y hospitalidad de corazón.</p><p>Nuestra carta tiene más de 200 platos y bebidas: de entrantes y meze a parrilla, döner, pide y lahmacun, la sartén saç, börek y poğaça, postres, rakı, vino y cerveza. La carta completa está en formato digital en 15 idiomas, en la mesa mediante código QR o en línea.</p>
[[fig]]
<h2>Platos favoritos</h2>
<ul>
<li><strong>Karışık Et Tabağı</strong> – la parrillada mixta: brocheta de cordero, chuletas de cordero, carne de döner, albóndigas y brocheta de pavo con arroz, salsa de yogur con ajo y ensalada. También como fuente grande para dos.</li>
<li><strong>Peynirli Sarımsaklı Köfte</strong> – albóndigas rellenas de queso de oveja y ajo, con arroz.</li>
<li><strong>İskender Spezial</strong> – döner sobre pan fresco de sésamo con tomate, yogur con ajo y salsa de tomate.</li>
<li><strong>Karnıyarık</strong> – berenjenas al horno rellenas de carne picada especiada, con salsa de tomate y arroz con mantequilla.</li>
<li><strong>Sebzeli Kiremit</strong> – gratinado de verduras del horno de piedra.</li>
<li><strong>Künefe</strong> – masa kadayıf con queso fundido en almíbar, con pistachos por encima.</li>
</ul>
<p>¿No sabe qué significan los nombres? Nuestra guía [[link:glossary|La cocina turca explicada]] le responde.</p>
<h2>Almuerzo en el centro</h2>
<p>Todos los días de 11:30 a 16:00 ofrecemos veinte platos de mediodía a 10,90 € cada uno, por ejemplo saç döner, Ali Nazik o börek. Detalles: [[link:lunch|Almorzar en Friburgo]].</p>
<h2>Ubicación y cómo llegar</h2>
<p>El restaurante está en la Bertoldstraße 54, entre la estación central y el casco antiguo. La universidad, la sala de conciertos y el Bertoldsbrunnen están a pocos minutos a pie:</p>
[[dist:konzert,uni,hbf,bertold,muenster]]
<p>¿Llega en tren? Lea [[link:station|Restaurante cerca de la estación de Friburgo]]. ¿Visita la ciudad? Nuestros [[link:visit|consejos para comer en Friburgo]] muestran las distancias a los lugares más conocidos.</p>
[[facts]]
<h2>Reservas y pedidos</h2>
<p>Reserve mesa por teléfono en el <a href="tel:+497612927151">0761 2927151</a>. ¿Prefiere comer en casa? Nuestros platos también están en <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> y <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a>; compruebe la zona de entrega en la app.</p>`,
      faq: [
        [`¿Dónde está Divan Ocakbaşı en Friburgo?`, `<p>En la Bertoldstraße 54, 79098 Freiburg im Breisgau, en el centro. Desde la estación central son unos 270 m, unos 4 minutos a pie.</p>`],
        [`¿Qué significa ocakbaşı?`, `<p>La palabra turca significa “sentarse junto al fuego”. Un ocakbaşı es un restaurante de parrilla donde la comida se prepara en una parrilla abierta.</p>`],
        [`¿Cuándo abre el restaurante?`, `<p>Todos los días de 11:30 a 23:30. El menú del mediodía se sirve de 11:30 a 16:00. En festivos el horario puede variar.</p>`],
        [`¿Puedo reservar mesa?`, `<p>Sí, por teléfono en el <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`¿La carne es halal?`, `<p>Sí, la carne que servimos es halal.</p>`]
      ]
    },
    lunch: {
      title: `Almorzar en Friburgo: menú del mediodía 10,90 € | Divan Ocakbaşı`,
      desc: `Almuerzo en el centro de Friburgo: 20 platos de mediodía a 10,90 € cada uno, todos los días 11:30–16:00. Cocina turca en la Bertoldstraße 54.`,
      eyebrow: `Almorzar en Friburgo`, short: `Menú del mediodía: 20 platos a 10,90 € cada uno`,
      h1: `Almorzar en Friburgo: <em>20 platos por 10,90 €</em>`,
      lead: `Del saç döner y el Ali Nazik al börek: todos los días de 11:30 a 16:00 Divan sirve veinte platos de mediodía, cada uno por 10,90 €. En pleno centro, a pocos minutos a pie de la universidad y la estación central.`,
      figAlt: `İskender Spezial – döner sobre pan de sésamo con yogur y salsa de tomate en Divan Friburgo`,
      body: `
<h2>El menú del mediodía de un vistazo</h2>
<ul>
<li><strong>Horario:</strong> todos los días de 11:30 a 16:00</li>
<li><strong>Elección:</strong> 20 platos de mediodía</li>
<li><strong>Precio:</strong> 10,90 € por plato</li>
<li><strong>Nota:</strong> en festivos el horario puede variar; si tiene dudas, llame: <a href="tel:+497612927151">0761 2927151</a>.</li>
</ul>
[[fig]]
<h2>¿Qué hay en el menú del mediodía?</h2>
<p>La oferta va del saç döner al Ali Nazik y el börek. Para orientarse:</p>
<ul>
<li><strong>Saç döner</strong> – un plato de döner de la sartén saç, la plancha de hierro abombada de la cocina anatolia.</li>
<li><strong>Ali Nazik</strong> – clásicamente puré de berenjena con yogur al ajo y carne salteada, un plato del sureste de Anatolia.</li>
<li><strong>Börek</strong> – hojaldre relleno de masa fina.</li>
</ul>
<p>Consulte la selección actual en la <a href="https://breisgau-digital.de/m/divan/karte" target="_blank" rel="noopener">carta digital</a> o por teléfono. Más sobre los platos: [[link:glossary|La cocina turca explicada]].</p>
<h2>Una pausa para comer en pleno centro</h2>
<p>Estamos en la Bertoldstraße 54, ideal para una pausa entre clases, la oficina, un paseo o un viaje en tren:</p>
[[dist:uni,hbf,bertold]]
<h2>Almuerzo y cena en el mismo lugar</h2>
<p>Después del menú del mediodía está disponible la carta completa con más de 200 platos y bebidas, y abrimos hasta las 23:30. Resumen: [[link:restaurant|Restaurante en el centro de Friburgo]].</p>
[[facts]]`,
      faq: [
        [`¿Hay menú del mediodía el fin de semana?`, `<p>Ofrecemos el menú del mediodía todos los días de 11:30 a 16:00. En festivos el horario puede variar.</p>`],
        [`¿Cuánto cuesta el menú del mediodía?`, `<p>Cada uno de los 20 platos cuesta 10,90 €.</p>`],
        [`¿Puedo reservar mesa para almorzar?`, `<p>Sí, por teléfono en el <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`¿Puedo pedir el menú del mediodía a domicilio?`, `<p>También encontrará un menú del mediodía en <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a>. La oferta y los precios pueden ser distintos; compruebe la zona de entrega en la app.</p>`]
      ]
    },
    station: {
      title: `Restaurante cerca de la estación de Friburgo: 4 min a pie | Divan`,
      desc: `Comer cerca de la estación central de Friburgo: Divan Ocakbaşı, Bertoldstraße 54, a unos 270 m, 4 minutos a pie. Cocina turca a la parrilla, abierto todos los días 11:30–23:30.`,
      eyebrow: `Cerca de la estación central`, short: `A solo unos 270 m de la estación central`,
      h1: `Restaurante cerca de la estación de Friburgo: <em>a solo 4 minutos a pie</em>`,
      lead: `¿Llega a Friburgo o se marcha y quiere comer antes? Divan Ocakbaşı está en la Bertoldstraße 54, a solo unos 270 m de la estación central, unos 4 minutos a pie hacia el centro. Abrimos todos los días de 11:30 a 23:30.`,
      figAlt: `Karışık Meze – surtido de entrantes para compartir en Divan Friburgo`,
      body: `
<h2>De la estación central a Divan</h2>
<p>La estación central de Friburgo está a unos 270 m en línea recta, unos 4 minutos a pie. Ruta exacta: <a href="https://www.google.com/maps/dir/?api=1&origin=Freiburg+Hauptbahnhof&destination=Divan+Ocakba%C5%9F%C4%B1+Bertoldstra%C3%9Fe+54+79098+Freiburg&travelmode=walking" target="_blank" rel="noopener">Google Maps: a pie de la estación a Divan</a>.</p>
[[fig]]
<h2>Comer antes de salir o después de llegar</h2>
<p>Almuerzo antes de seguir el viaje o cena tras llegar: abrimos todos los días de 11:30 a 23:30, y el menú del mediodía va de 11:30 a 16:00 a 10,90 € por plato (vea [[link:lunch|Almorzar en Friburgo]]). La carta es digital en 15 idiomas, práctica para viajeros del extranjero.</p>
<h2>Qué hay cerca</h2>
[[dist:konzert,uni,synagoge,hbf,colombi,bertold]]
<p>La sala de conciertos de Friburgo (Konzerthaus) está a solo unos 70 m, ideal para comer antes o después de un evento.</p>
<h2>¿Prefiere comer en el hotel o el apartamento?</h2>
<p>Nuestros platos también están en <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> y <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a>. La app indica si su alojamiento está dentro de la zona de entrega.</p>
<h2>Más sobre el restaurante</h2>
<p>Lo que nos define está en la página [[link:restaurant|Restaurante en el centro de Friburgo]]. Consejos para visitantes: [[link:visit|Dónde comer en Friburgo]].</p>
[[facts]]`,
      faq: [
        [`¿A qué distancia está Divan de la estación central de Friburgo?`, `<p>Unos 270 m en línea recta, unos 4 minutos a pie. La dirección es Bertoldstraße 54, 79098 Freiburg.</p>`],
        [`¿Hasta qué hora abre el restaurante?`, `<p>Todos los días de 11:30 a 23:30. En festivos el horario puede variar.</p>`],
        [`¿Hay carta en inglés?`, `<p>Sí, la carta digital está en 15 idiomas, entre ellos inglés, francés, español, italiano, ruso, chino y coreano.</p>`],
        [`¿Puedo reservar con antelación?`, `<p>Sí, por teléfono en el <a href="tel:+497612927151">0761 2927151</a>.</p>`]
      ]
    },
    glossary: {
      title: `La cocina turca explicada: Adana, İskender, künefe | Divan`,
      desc: `¿Qué es Adana, İskender, karnıyarık o künefe? Platos turcos explicados de forma sencilla, del meze al rakı, con consejos de Divan Ocakbaşı en Friburgo.`,
      eyebrow: `Guía`, short: `Adana, İskender, künefe y más, explicados`,
      h1: `La cocina turca explicada: <em>¿qué son el Adana, el İskender y la künefe?</em>`,
      lead: `Las cartas turcas están llenas de términos que no todo el mundo conoce. Aquí explicamos los platos más importantes y le decimos cuáles encontrará en Divan Ocakbaşı en Friburgo.`,
      figAlt: `Peynirli Sarımsaklı Köfte – köfte rellenas de queso de oveja y ajo en Divan Friburgo`,
      body: `
[[fig]]
<h2>Parrilla y platos de carne</h2>
<div class="cards">
<div class="card"><h3>Ocakbaşı</h3><p>“Ocak” es el hogar del fuego, “baş” el sitio de delante: un ocakbaşı es un restaurante de parrilla donde se cocina en una parrilla abierta, y a menudo los comensales se sientan junto al fuego.</p><p class="here"><strong>En Divan:</strong> köfte, Adana y chuletas de cordero a la parrilla.</p></div>
<div class="card"><h3>Adana şiş</h3><p>Carne picada especiada, a menudo picante (tradicionalmente de cordero), asada en una brocheta ancha. Toma su nombre de la ciudad de Adana, en el sur de Turquía.</p><p class="here"><strong>En Divan:</strong> Adana şiş a la parrilla.</p></div>
<div class="card"><h3>Şiş</h3><p>La palabra turca para brocheta: trozos de carne (cordero, pollo, pavo) se ensartan y se asan.</p><p class="here"><strong>En Divan:</strong> brocheta de cordero y de pavo en el Karışık Et Tabağı.</p></div>
<div class="card"><h3>Köfte</h3><p>Albóndigas o hamburguesas especiadas, a la parrilla o fritas.</p><p class="here"><strong>En Divan:</strong> Peynirli Sarımsaklı Köfte (rellenas de queso de oveja y ajo) y Pilavlı Köfte (con arroz).</p></div>
<div class="card"><h3>İskender</h3><p>Carne de döner sobre trozos de pan, con salsa de tomate y yogur; tradicionalmente con mantequilla fundida. El plato viene de Bursa.</p><p class="here"><strong>En Divan:</strong> İskender Spezial – döner sobre pan fresco de sésamo con tomate, yogur con ajo y salsa de tomate.</p></div>
<div class="card"><h3>Karnıyarık</h3><p>“Vientre abierto”: una berenjena se abre a lo largo y se rellena de carne picada, cebolla y tomate.</p><p class="here"><strong>En Divan:</strong> berenjenas al horno rellenas de carne picada especiada, con salsa de tomate y arroz con mantequilla.</p></div>
<div class="card"><h3>Ali Nazik</h3><p>Puré de berenjena con yogur al ajo y carne salteada por encima, un clásico del sureste de Anatolia.</p><p class="here"><strong>En Divan:</strong> en el menú del mediodía.</p></div>
<div class="card"><h3>Saç</h3><p>El saç es una plancha o sartén de hierro abombada. Los platos saç se preparan en ella y se sirven muy calientes.</p><p class="here"><strong>En Divan:</strong> sartén saç en la carta, saç döner en el menú del mediodía.</p></div>
</div>
<h2>Entrantes, platos al horno y masas</h2>
<div class="cards">
<div class="card"><h3>Meze</h3><p>Pequeños entrantes que se comparten en el centro de la mesa, fríos o calientes, a menudo con rakı.</p><p class="here"><strong>En Divan:</strong> Karışık Meze, pequeño o grande para dos.</p></div>
<div class="card"><h3>Kiremit</h3><p>La palabra turca para teja; los platos kiremit son gratinados del horno de piedra.</p><p class="here"><strong>En Divan:</strong> Sebzeli Kiremit – gratinado de verduras con patata, berenjena, calabacín, coliflor, pimiento, tomate y ajo.</p></div>
<div class="card"><h3>Pide</h3><p>Un pan plano alargado en forma de barca, cubierto o relleno y cocido en horno de piedra.</p><p class="here"><strong>En Divan:</strong> pide, por ejemplo Peynirli Pide con queso.</p></div>
<div class="card"><h3>Lahmacun</h3><p>Una masa fina con carne picada especiada, a menudo llamada “pizza turca”. Suele enrollarse con ensalada y limón.</p><p class="here"><strong>En Divan:</strong> pide y lahmacun en la carta.</p></div>
<div class="card"><h3>Börek y poğaça</h3><p>El börek es un hojaldre relleno de masa fina (por ejemplo de queso, espinacas o carne). La poğaça es un bollo salado y tierno.</p><p class="here"><strong>En Divan:</strong> börek y poğaça recién horneados.</p></div>
</div>
<h2>Postre y bebidas</h2>
<div class="cards">
<div class="card"><h3>Künefe</h3><p>Fina masa en hebras (kadayıf) con queso fundido, empapada en almíbar y espolvoreada con pistachos; mejor caliente. El postre viene del sur de Turquía.</p><p class="here"><strong>En Divan:</strong> künefe con pistachos.</p></div>
<div class="card"><h3>Ayran</h3><p>Una bebida refrescante de yogur, agua y sal, compañera clásica de la parrilla.</p><p class="here"><strong>En Divan:</strong> ayran casero.</p></div>
<div class="card"><h3>Rakı</h3><p>Un aguardiente anisado que suele mezclarse con agua, con lo que se vuelve blanco lechoso. Tradicionalmente se bebe con meze.</p><p class="here"><strong>En Divan:</strong> rakı, vino y cerveza en la carta de bebidas.</p></div>
</div>
<h2>Consejos para la primera visita</h2>
<ul>
<li>¿Quiere probar varias especialidades? El <strong>Karışık Et Tabağı</strong> combina brocheta de cordero, chuletas de cordero, carne de döner, köfte y brocheta de pavo; también como fuente grande para dos.</li>
<li>Pida primero <strong>meze para compartir</strong>, para que todos prueben.</li>
<li>Para terminar, una <strong>künefe</strong> o una copa de rakı.</li>
</ul>
<p>La carta completa con más de 200 platos y bebidas está disponible <a href="https://breisgau-digital.de/m/divan/karte" target="_blank" rel="noopener">en formato digital en 15 idiomas</a>. Todo sobre el restaurante: [[link:restaurant|Restaurante en el centro de Friburgo]].</p>`,
      faq: [
        [`¿La comida turca es picante?`, `<p>Depende del plato. El Adana es tradicionalmente picante y especiado; muchos otros platos tienen un sabor suave. Si tiene dudas sobre el picante, pregúntenos.</p>`],
        [`¿Qué plato es bueno para la primera visita?`, `<p>El Karışık Et Tabağı (parrillada mixta) ofrece una buena muestra, y combina bien con meze para compartir.</p>`],
        [`¿Qué significa karnıyarık?`, `<p>“Vientre abierto”: una berenjena rellena de carne picada.</p>`],
        [`¿Qué diferencia hay entre pide y lahmacun?`, `<p>La pide es un pan plano más grueso y cubierto, en forma de barca. El lahmacun es una masa fina con carne picada especiada.</p>`]
      ]
    },
    visit: {
      title: `Dónde comer en Friburgo: consejos para visitantes | Divan Ocakbaşı`,
      desc: `¿Dónde comer en Friburgo? Consejos para visitantes: cocina turca a la parrilla en el centro, distancias a la catedral, la estación y la universidad, abierto hasta las 23:30.`,
      eyebrow: `Consejos para visitantes`, short: `Distancias a la catedral, la estación y más`,
      h1: `Dónde comer en Friburgo: <em>consejos para visitantes</em>`,
      lead: `Friburgo es compacta: casi todo se puede recorrer a pie. Divan Ocakbaşı, en la Bertoldstraße 54, está entre la estación central y el casco antiguo. Estas son las distancias a los lugares más conocidos.`,
      figAlt: `Sebzeli Kiremit – gratinado de verduras del horno de piedra en Divan Friburgo`,
      body: `
<h2>¿Hambre después de hacer turismo?</h2>
<p>Entre la catedral, la Martinstor y el Schlossberg se acumulan rápido los pasos en Friburgo. Conviene saber dónde comer algo caliente después: abrimos todos los días de 11:30 a 23:30, con menú del mediodía a 10,90 €.</p>
[[fig]]
<h2>Distancias a los lugares de interés</h2>
[[dist:bertold,martin,rathaus,muenster,augustiner,schwaben,schlossberg]]
<h2>Una idea para pasar un día en Friburgo</h2>
<ul>
<li><strong>Mañana:</strong> visitar la catedral y la Rathausplatz (unos 8–12 minutos a pie desde Divan).</li>
<li><strong>Mediodía:</strong> el menú del mediodía en Divan, 11:30–16:00 ([[link:lunch|Almorzar en Friburgo]]).</li>
<li><strong>Tarde:</strong> Martinstor, Schwabentor y el Schlossberg (la estación inferior del Schlossbergbahn está a unos 17 minutos a pie).</li>
<li><strong>Noche:</strong> cena y una künefe para terminar; abrimos hasta las 23:30.</li>
</ul>
<h2>Cocina turca para curiosos</h2>
<p>Además de la cocina de Baden, merece la pena probar la anatolia: parrilla, meze para compartir, pide y börek. La guía [[link:glossary|La cocina turca explicada]] le cuenta qué significan los nombres. La carta es digital en 15 idiomas, entre ellos inglés, francés, español, italiano, ruso, chino y coreano.</p>
<h2>Práctico para viajeros</h2>
<ul>
<li>A unos 270 m de la estación central, unos 4 minutos a pie ([[link:station|Restaurante cerca de la estación central]]).</li>
<li>La sala de conciertos de Friburgo está a solo unos 70 m.</li>
<li>Reservas por teléfono: <a href="tel:+497612927151">0761 2927151</a>.</li>
<li>Entrega a su hotel o apartamento a través de <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> o <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a> (compruebe la zona de entrega en la app).</li>
</ul>
[[facts]]`,
      faq: [
        [`¿Dónde puedo cenar en Friburgo?`, `<p>Abrimos todos los días hasta las 23:30. La dirección es Bertoldstraße 54, 79098 Freiburg.</p>`],
        [`¿A qué distancia está Divan de la catedral de Friburgo?`, `<p>Unos 710 m en línea recta, unos 12 minutos a pie.</p>`],
        [`¿Hay carta en inglés?`, `<p>Sí, la carta digital está en 15 idiomas, entre ellos el inglés.</p>`],
        [`¿Es necesario reservar?`, `<p>Aceptamos reservas por teléfono en el <a href="tel:+497612927151">0761 2927151</a>.</p>`]
      ]
    },
    faq: {
      title: `Preguntas frecuentes sobre Divan Ocakbaşı Friburgo`,
      desc: `Horario, reservas, menú del mediodía, ubicación, carta en 15 idiomas y entrega a domicilio: respuestas a las preguntas frecuentes sobre Divan Ocakbaşı en Friburgo.`,
      eyebrow: `Preguntas frecuentes`, short: `Horario, reservas, entrega y más`,
      h1: `Preguntas frecuentes sobre <em>Divan Ocakbaşı</em>`,
      lead: `Horario, reservas, menú del mediodía, ubicación y entrega: respuestas a las preguntas más frecuentes. Respondemos con gusto a otras preguntas por teléfono en el 0761 2927151.`,
      figAlt: ``,
      body: `[[facts]]`,
      faq: [
        [`¿Dónde está Divan Ocakbaşı?`, `<p>Bertoldstraße 54, 79098 Freiburg im Breisgau, en el centro, a unos 270 m (unos 4 minutos a pie) de la estación central. Más: <a href="../restaurant-near-freiburg-train-station/">Restaurante cerca de la estación de Friburgo</a>.</p>`],
        [`¿Cuál es el horario?`, `<p>Todos los días de 11:30 a 23:30. En festivos el horario puede variar.</p>`],
        [`¿Cómo reservo mesa?`, `<p>Por teléfono en el <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`¿Hay menú del mediodía?`, `<p>Sí: todos los días de 11:30 a 16:00, veinte platos a 10,90 € cada uno. Más: <a href="../lunch-freiburg/">Almorzar en Friburgo</a>.</p>`],
        [`¿Qué significa ocakbaşı?`, `<p>“Sentarse junto al fuego”: un restaurante de parrilla donde la comida se prepara en una parrilla abierta.</p>`],
        [`¿La carne es halal?`, `<p>Sí, la carne que servimos es halal.</p>[[halal]]`],
        [`¿Qué platos hay?`, `<p>Más de 200 platos y bebidas: entrantes y meze, parrilla, especialidades orientales, döner kebab, gratinados del horno de piedra, la sartén saç, pide y lahmacun, börek y poğaça, postres, además de rakı, vino y cerveza. La guía <a href="../turkish-food-guide/">La cocina turca explicada</a> explica los términos.</p>`],
        [`¿La carta está en otros idiomas?`, `<p>Sí, la <a href="https://breisgau-digital.de/m/divan/karte" target="_blank" rel="noopener">carta digital</a> está en 15 idiomas: alemán, árabe, chino, coreano, español, francés, griego, hindi, inglés, italiano, kurdo, persa, ruso, turco y urdu. En la mesa se abre con el código QR.</p>`],
        [`¿Qué platos vegetarianos hay?`, `<p>Por ejemplo el gratinado de verduras Sebzeli Kiremit del horno de piedra y varios meze. Antes de pedir, consúltenos si un plato es vegetariano: <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`¿Puedo pedir a domicilio?`, `<p>Sí, a través de <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> y <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a>. La zona de entrega y los platos disponibles aparecen en la app.</p>`],
        [`¿Hay ayran, rakı, vino y cerveza?`, `<p>Sí: el ayran es casero, y también hay rakı, vino y cerveza.</p>`],
        [`¿Qué puedo pedir de postre?`, `<p>Por ejemplo künefe: masa kadayıf con queso fundido en almíbar, con pistachos por encima.</p>`],
        [`¿Dónde puedo preguntar por ingredientes y alérgenos?`, `<p>Llámenos o pregunte en el restaurante: <a href="tel:+497612927151">0761 2927151</a>. Aquí no podemos dar información vinculante sobre ingredientes.</p>`]
      ]
    }
  }
};
