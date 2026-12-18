/* Français : pages SEO et textes d’interface restants. Les marqueurs ([[fig]], [[facts]], [[dist:…]], [[link:id|texte]]) restent tels quels. */
module.exports = {
  t: {
    menuBtn: `Voir la carte`, factsTitle: `En bref`, address: `Adresse`, phone: `Téléphone et réservation`, hours: `Horaires`,
    hoursVal: `Tous les jours 11h30 – 23h30`, lunch: `Menu du midi`, lunchVal: `11h30 – 16h · 10,90 € le plat`,
    distCaption: `Distance depuis Bertoldstraße 54 : à vol d’oiseau, temps de marche estimé (env.).`, distCols: [`Lieu`, `Distance`, `À pied`],
    approx: `env.`, min: `min`, faqTitle: `Questions fréquentes`, relatedTitle: `À lire aussi`, more: `Autres pages`,
    sub: `Cuisine anatolienne au grill à Fribourg`, figWord: `Photo`, halalCap: `Certificat halal de notre fournisseur de döner, Gözde Döner`
  },
  pages: {
    restaurant: {
      title: `Restaurant au centre de Fribourg : grill turc | Divan Ocakbaşı`,
      desc: `Restaurant turc au centre de Fribourg : grillades, mezze, pide et künefe. Bertoldstraße 54, ouvert tous les jours 11h30–23h30, menu du midi à 10,90 €.`,
      eyebrow: `Restaurant à Fribourg`, short: `Cuisine turque au grill en centre-ville – aperçu`,
      h1: `Restaurant au centre de Fribourg : <em>la cuisine turque au grill de l’ocakbaşı</em>`,
      lead: `Le Divan Ocakbaşı se trouve Bertoldstraße 54, en plein centre de Fribourg, à environ 4 minutes à pied de la gare centrale. Au grill – l’ocak – nous préparons köfte, Adana et côtelettes d’agneau, servis avec des mezze à partager, de la pide fraîche, des gratins du four à pierre et, pour finir, une künefe. Nous sommes ouverts tous les jours de 11h30 à 23h30.`,
      figAlt: `Karışık Et Tabağı – assiette de grillades mixtes pour deux au Divan Ocakbaşı à Fribourg`,
      body: `
<h2>Ce qui vous attend au Divan</h2>
<p>« Ocakbaşı » signifie littéralement « assis près du feu ». En Anatolie, c’est là que l’on se retrouve – autour du grill où cuit la viande. C’est cette tradition que nous apportons dans la Bertoldstraße : des grillades fraîches, des épices riches et une hospitalité sincère.</p><p>Notre carte compte plus de 200 plats et boissons – des entrées et mezze aux grillades, döner, pide et lahmacun, poêle saç, börek et poğaça, desserts, rakı, vin et bière. La carte complète est disponible en version numérique en 15 langues, à table via QR code ou en ligne.</p>
[[fig]]
<h2>Plats appréciés</h2>
<ul>
<li><strong>Karışık Et Tabağı</strong> – le grill mixte : brochette d’agneau, côtelettes d’agneau, viande de döner, boulettes et brochette de dinde avec riz, sauce yaourt à l’ail et salade. Existe aussi en grande assiette pour deux.</li>
<li><strong>Peynirli Sarımsaklı Köfte</strong> – boulettes farcies au fromage de brebis et à l’ail, servies avec du riz.</li>
<li><strong>İskender Spezial</strong> – döner sur pain frais au sésame avec tomates, yaourt à l’ail et sauce tomate.</li>
<li><strong>Karnıyarık</strong> – aubergines au four farcies de viande hachée épicée, sauce tomate et riz au beurre.</li>
<li><strong>Sebzeli Kiremit</strong> – gratin de légumes du four à pierre.</li>
<li><strong>Künefe</strong> – pâte filo en cheveux d’ange au fromage fondu, au sirop, parsemée de pistaches.</li>
</ul>
<p>Vous ne savez pas ce que signifient les noms ? Notre guide [[link:glossary|La cuisine turque expliquée]] vous répond.</p>
<h2>Déjeuner en centre-ville</h2>
<p>Tous les jours de 11h30 à 16h, nous proposons vingt plats du midi à 10,90 € chacun, par exemple saç döner, Ali Nazik ou börek. Détails : [[link:lunch|Déjeuner à Fribourg]].</p>
<h2>Situation et accès</h2>
<p>Le restaurant est situé Bertoldstraße 54, entre la gare centrale et le cœur de la vieille ville. L’université, la salle de concert et le Bertoldsbrunnen ne sont qu’à quelques minutes à pied :</p>
[[dist:konzert,uni,hbf,bertold,muenster]]
<p>Vous arrivez en train ? Lisez [[link:station|Restaurant près de la gare de Fribourg]]. Vous visitez la ville ? Nos [[link:visit|conseils pour manger à Fribourg]] indiquent les distances jusqu’aux principaux sites.</p>
[[facts]]
<h2>Réservation et commande</h2>
<p>Réservez une table par téléphone au <a href="tel:+497612927151">0761 2927151</a>. Vous préférez manger chez vous ? Nos plats sont aussi disponibles sur <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> et <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a> – vérifiez la zone de livraison dans l’application.</p>`,
      faq: [
        [`Où se trouve le Divan Ocakbaşı à Fribourg ?`, `<p>Bertoldstraße 54, 79098 Freiburg im Breisgau, en centre-ville. Depuis la gare centrale, environ 270 m, soit environ 4 minutes à pied.</p>`],
        [`Que signifie ocakbaşı ?`, `<p>Le mot turc signifie « assis près du feu ». Un ocakbaşı est un restaurant de grillades où les plats sont préparés sur un grill ouvert.</p>`],
        [`Quand le restaurant est-il ouvert ?`, `<p>Tous les jours de 11h30 à 23h30. Le menu du midi est servi de 11h30 à 16h. Les horaires peuvent varier les jours fériés.</p>`],
        [`Puis-je réserver une table ?`, `<p>Oui, par téléphone au <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`La viande est-elle halal ?`, `<p>Oui, la viande que nous servons est halal.</p>`]
      ]
    },
    lunch: {
      title: `Déjeuner à Fribourg : menu du midi à 10,90 € | Divan Ocakbaşı`,
      desc: `Déjeuner au centre de Fribourg : 20 plats du midi à 10,90 € chacun, tous les jours 11h30–16h. Cuisine turque, Bertoldstraße 54.`,
      eyebrow: `Déjeuner à Fribourg`, short: `Menu du midi : 20 plats à 10,90 € chacun`,
      h1: `Déjeuner à Fribourg : <em>20 plats à 10,90 €</em>`,
      lead: `Du saç döner à l’Ali Nazik en passant par le börek : tous les jours de 11h30 à 16h, le Divan propose vingt plats du midi – chacun à 10,90 €. En plein centre-ville, à quelques minutes à pied de l’université et de la gare centrale.`,
      figAlt: `İskender Spezial – döner sur pain au sésame avec yaourt et sauce tomate au Divan Fribourg`,
      body: `
<h2>Le menu du midi en bref</h2>
<ul>
<li><strong>Horaires :</strong> tous les jours de 11h30 à 16h</li>
<li><strong>Choix :</strong> 20 plats du midi</li>
<li><strong>Prix :</strong> 10,90 € le plat</li>
<li><strong>Remarque :</strong> les horaires peuvent varier les jours fériés – en cas de doute, appelez : <a href="tel:+497612927151">0761 2927151</a>.</li>
</ul>
[[fig]]
<h2>Que trouve-t-on au menu du midi ?</h2>
<p>Le choix va du saç döner à l’Ali Nazik et au börek. Pour s’y retrouver :</p>
<ul>
<li><strong>Saç döner</strong> – un plat de döner préparé sur le saç, la plaque de fer bombée de la cuisine anatolienne.</li>
<li><strong>Ali Nazik</strong> – classiquement une purée d’aubergines au yaourt à l’ail surmontée de viande poêlée, un plat du sud-est de l’Anatolie.</li>
<li><strong>Börek</strong> – pâtisserie farcie à base de pâte fine.</li>
</ul>
<p>La sélection actuelle figure sur la <a href="https://breisgau-digital.de/m/divan/karte" target="_blank" rel="noopener">carte numérique</a> ou par téléphone. Plus sur les plats : [[link:glossary|La cuisine turque expliquée]].</p>
<h2>Une pause déjeuner en pleine ville</h2>
<p>Nous sommes Bertoldstraße 54 – idéal pour une pause entre les cours, le bureau, une balade en ville ou un trajet en train :</p>
[[dist:uni,hbf,bertold]]
<h2>Déjeuner et dîner au même endroit</h2>
<p>Après le menu du midi, la carte complète avec plus de 200 plats et boissons est disponible, et nous sommes ouverts jusqu’à 23h30. Pour un aperçu : [[link:restaurant|Restaurant au centre de Fribourg]].</p>
[[facts]]`,
      faq: [
        [`Le menu du midi est-il proposé le week-end ?`, `<p>Nous proposons le menu du midi tous les jours de 11h30 à 16h. Les horaires peuvent varier les jours fériés.</p>`],
        [`Combien coûte le menu du midi ?`, `<p>Chacun des 20 plats du midi coûte 10,90 €.</p>`],
        [`Puis-je réserver une table pour le déjeuner ?`, `<p>Oui, par téléphone au <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`Puis-je me faire livrer le menu du midi ?`, `<p>Vous trouverez aussi un menu du midi sur <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a>. Le choix et les prix peuvent y être différents ; vérifiez la zone de livraison dans l’application.</p>`]
      ]
    },
    station: {
      title: `Restaurant près de la gare de Fribourg : 4 min à pied | Divan`,
      desc: `Manger près de la gare centrale de Fribourg : Divan Ocakbaşı, Bertoldstraße 54 – environ 270 m, 4 minutes à pied. Cuisine turque au grill, ouvert tous les jours 11h30–23h30.`,
      eyebrow: `Près de la gare centrale`, short: `À environ 270 m de la gare centrale`,
      h1: `Restaurant près de la gare de Fribourg : <em>à 4 minutes à pied</em>`,
      lead: `Vous arrivez à Fribourg ou en repartez et souhaitez manger avant ? Le Divan Ocakbaşı se trouve Bertoldstraße 54, à environ 270 m de la gare centrale – environ 4 minutes à pied en direction du centre. Nous sommes ouverts tous les jours de 11h30 à 23h30.`,
      figAlt: `Karışık Meze – assiette de mezze variés à partager au Divan Fribourg`,
      body: `
<h2>De la gare centrale au Divan</h2>
<p>La gare centrale de Fribourg est à environ 270 m à vol d’oiseau, soit environ 4 minutes à pied. Pour l’itinéraire exact : <a href="https://www.google.com/maps/dir/?api=1&origin=Freiburg+Hauptbahnhof&destination=Divan+Ocakba%C5%9F%C4%B1+Bertoldstra%C3%9Fe+54+79098+Freiburg&travelmode=walking" target="_blank" rel="noopener">Google Maps : à pied de la gare au Divan</a>.</p>
[[fig]]
<h2>Manger avant le départ ou après l’arrivée</h2>
<p>Un déjeuner avant la suite du voyage ou un dîner après l’arrivée : nous sommes ouverts tous les jours de 11h30 à 23h30, et le menu du midi est servi de 11h30 à 16h à 10,90 € le plat (voir [[link:lunch|Déjeuner à Fribourg]]). La carte est disponible en version numérique en 15 langues – pratique pour les voyageurs étrangers.</p>
<h2>À proximité</h2>
[[dist:konzert,uni,synagoge,hbf,colombi,bertold]]
<p>La salle de concert de Fribourg (Konzerthaus) n’est qu’à environ 70 m – idéal pour un repas avant ou après un événement.</p>
<h2>Vous préférez manger à l’hôtel ou dans votre location ?</h2>
<p>Nos plats sont aussi disponibles sur <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> et <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a>. L’application indique si votre hébergement se trouve dans la zone de livraison.</p>
<h2>En savoir plus sur le restaurant</h2>
<p>Ce qui nous caractérise est décrit sur la page [[link:restaurant|Restaurant au centre de Fribourg]]. Conseils aux visiteurs : [[link:visit|Où manger à Fribourg]].</p>
[[facts]]`,
      faq: [
        [`À quelle distance de la gare centrale de Fribourg se trouve le Divan ?`, `<p>Environ 270 m à vol d’oiseau, soit environ 4 minutes à pied. L’adresse est Bertoldstraße 54, 79098 Freiburg.</p>`],
        [`Jusqu’à quelle heure le restaurant est-il ouvert ?`, `<p>Tous les jours de 11h30 à 23h30. Les horaires peuvent varier les jours fériés.</p>`],
        [`Y a-t-il une carte en anglais ?`, `<p>Oui, la carte numérique est disponible en 15 langues, dont l’anglais, le français, l’espagnol, l’italien, le russe, le chinois et le coréen.</p>`],
        [`Puis-je réserver à l’avance ?`, `<p>Oui, par téléphone au <a href="tel:+497612927151">0761 2927151</a>.</p>`]
      ]
    },
    glossary: {
      title: `La cuisine turque expliquée : Adana, İskender, künefe | Divan`,
      desc: `Qu’est-ce que l’Adana, l’İskender, le karnıyarık ou la künefe ? Les plats turcs expliqués simplement – des mezze au rakı, avec les conseils du Divan Ocakbaşı à Fribourg.`,
      eyebrow: `Guide`, short: `Adana, İskender, künefe & cie expliqués`,
      h1: `La cuisine turque expliquée : <em>qu’est-ce que l’Adana, l’İskender et la künefe ?</em>`,
      lead: `Les cartes turques regorgent de termes que tout le monde ne connaît pas. Nous expliquons ici les plats les plus importants – et vous disons lesquels vous trouverez au Divan Ocakbaşı à Fribourg.`,
      figAlt: `Peynirli Sarımsaklı Köfte – köfte farcies au fromage de brebis et à l’ail au Divan Fribourg`,
      body: `
[[fig]]
<h2>Grillades et plats de viande</h2>
<div class="cards">
<div class="card"><h3>Ocakbaşı</h3><p>« Ocak » est le foyer, « baş » la place devant : un ocakbaşı est un restaurant de grillades où l’on cuit sur un grill ouvert – et où les clients sont souvent assis juste à côté du feu.</p><p class="here"><strong>Au Divan :</strong> köfte, Adana et côtelettes d’agneau du grill.</p></div>
<div class="card"><h3>Adana şiş</h3><p>Viande hachée épicée, souvent pimentée (traditionnellement de l’agneau), grillée sur une large brochette. Elle doit son nom à la ville d’Adana, dans le sud de la Turquie.</p><p class="here"><strong>Au Divan :</strong> Adana şiş du grill.</p></div>
<div class="card"><h3>Şiş</h3><p>Le mot turc pour brochette : des morceaux de viande (agneau, poulet, dinde) sont enfilés sur une brochette et grillés.</p><p class="here"><strong>Au Divan :</strong> brochette d’agneau et brochette de dinde dans le Karışık Et Tabağı.</p></div>
<div class="card"><h3>Köfte</h3><p>Boulettes ou galettes de viande épicées, grillées ou poêlées.</p><p class="here"><strong>Au Divan :</strong> Peynirli Sarımsaklı Köfte (farcies au fromage de brebis et à l’ail) et Pilavlı Köfte (avec du riz).</p></div>
<div class="card"><h3>İskender</h3><p>Viande de döner sur des morceaux de pain, servie avec sauce tomate et yaourt – traditionnellement avec du beurre fondu. Le plat vient de Bursa.</p><p class="here"><strong>Au Divan :</strong> İskender Spezial – döner sur pain frais au sésame avec tomates, yaourt à l’ail et sauce tomate.</p></div>
<div class="card"><h3>Karnıyarık</h3><p>« Ventre fendu » : une aubergine est ouverte dans la longueur et farcie de viande hachée, d’oignons et de tomates.</p><p class="here"><strong>Au Divan :</strong> aubergines au four farcies de viande hachée épicée, sauce tomate et riz au beurre.</p></div>
<div class="card"><h3>Ali Nazik</h3><p>Purée d’aubergines au yaourt à l’ail surmontée de viande poêlée – un classique du sud-est de l’Anatolie.</p><p class="here"><strong>Au Divan :</strong> au menu du midi.</p></div>
<div class="card"><h3>Saç</h3><p>Le saç est une plaque ou poêle en fer bombée. Les plats saç y sont préparés et servis bien chauds.</p><p class="here"><strong>Au Divan :</strong> poêle saç à la carte, saç döner au menu du midi.</p></div>
</div>
<h2>Entrées, plats au four et pâtisseries</h2>
<div class="cards">
<div class="card"><h3>Mezze</h3><p>Petites entrées partagées au milieu de la table – froides ou chaudes, souvent accompagnées de rakı.</p><p class="here"><strong>Au Divan :</strong> Karışık Meze, petite ou grande pour deux.</p></div>
<div class="card"><h3>Kiremit</h3><p>Le mot turc pour tuile ; les plats kiremit sont des gratins du four à pierre.</p><p class="here"><strong>Au Divan :</strong> Sebzeli Kiremit – gratin de légumes avec pommes de terre, aubergines, courgettes, chou-fleur, poivrons, tomates et ail.</p></div>
<div class="card"><h3>Pide</h3><p>Un pain plat allongé en forme de barque, garni ou farci et cuit au four à pierre.</p><p class="here"><strong>Au Divan :</strong> pide, par exemple la Peynirli Pide au fromage.</p></div>
<div class="card"><h3>Lahmacun</h3><p>Une fine pâte garnie de viande hachée épicée, souvent appelée « pizza turque ». Souvent roulée avec de la salade et du citron.</p><p class="here"><strong>Au Divan :</strong> pide et lahmacun à la carte.</p></div>
<div class="card"><h3>Börek & poğaça</h3><p>Le börek est une pâtisserie farcie à pâte fine (par exemple au fromage, aux épinards ou à la viande). La poğaça est un petit pain moelleux salé.</p><p class="here"><strong>Au Divan :</strong> börek et poğaça fraîchement cuits.</p></div>
</div>
<h2>Dessert et boissons</h2>
<div class="cards">
<div class="card"><h3>Künefe</h3><p>Fins cheveux d’ange de pâte (kadayıf) au fromage fondu, imbibés de sirop et parsemés de pistaches – à déguster chaud. Ce dessert vient du sud de la Turquie.</p><p class="here"><strong>Au Divan :</strong> künefe aux pistaches.</p></div>
<div class="card"><h3>Ayran</h3><p>Une boisson rafraîchissante à base de yaourt, d’eau et de sel – le compagnon classique des grillades.</p><p class="here"><strong>Au Divan :</strong> ayran fait maison.</p></div>
<div class="card"><h3>Rakı</h3><p>Un alcool anisé généralement allongé d’eau, ce qui le rend blanc laiteux. Traditionnellement bu avec les mezze.</p><p class="here"><strong>Au Divan :</strong> rakı, vin et bière à la carte des boissons.</p></div>
</div>
<h2>Conseils pour une première visite</h2>
<ul>
<li>Envie de goûter plusieurs spécialités ? Le <strong>Karışık Et Tabağı</strong> réunit brochette d’agneau, côtelettes d’agneau, viande de döner, köfte et brochette de dinde – aussi en grande assiette pour deux.</li>
<li>Commandez d’abord des <strong>mezze à partager</strong>, pour que chacun goûte.</li>
<li>Pour finir, une <strong>künefe</strong> – ou un verre de rakı.</li>
</ul>
<p>La carte complète avec plus de 200 plats et boissons est disponible <a href="https://breisgau-digital.de/m/divan/karte" target="_blank" rel="noopener">en version numérique en 15 langues</a>. Tout sur le restaurant : [[link:restaurant|Restaurant au centre de Fribourg]].</p>`,
      faq: [
        [`La cuisine turque est-elle épicée ?`, `<p>Cela dépend du plat. L’Adana est traditionnellement relevée et pimentée, beaucoup d’autres plats sont doucement assaisonnés. Pour toute question sur le piquant, demandez-nous.</p>`],
        [`Quel plat choisir pour une première visite ?`, `<p>Le Karışık Et Tabağı (assiette de grillades mixtes) offre un bon aperçu, accompagné de mezze à partager.</p>`],
        [`Que signifie karnıyarık ?`, `<p>« Ventre fendu » : une aubergine farcie de viande hachée.</p>`],
        [`Quelle est la différence entre pide et lahmacun ?`, `<p>La pide est un pain plat garni plus épais, en forme de barque. Le lahmacun est une fine pâte garnie de viande hachée épicée.</p>`]
      ]
    },
    visit: {
      title: `Où manger à Fribourg : conseils aux visiteurs | Divan Ocakbaşı`,
      desc: `Où manger à Fribourg ? Conseils aux visiteurs : cuisine turque au grill en centre-ville, distances jusqu’à la cathédrale, la gare et l’université, ouvert jusqu’à 23h30.`,
      eyebrow: `Conseils aux visiteurs`, short: `Distances jusqu’à la cathédrale, la gare & plus`,
      h1: `Où manger à Fribourg : <em>conseils aux visiteurs</em>`,
      lead: `Fribourg est compacte – presque tout se fait à pied. Le Divan Ocakbaşı, Bertoldstraße 54, se situe entre la gare centrale et le cœur de la vieille ville. Voici les distances jusqu’aux sites les plus connus.`,
      figAlt: `Sebzeli Kiremit – gratin de légumes du four à pierre au Divan Fribourg`,
      body: `
<h2>Une petite faim après la visite ?</h2>
<p>Entre la cathédrale, la Martinstor et le Schlossberg, on accumule vite les pas à Fribourg. Bon à savoir où manger chaud ensuite : nous sommes ouverts tous les jours de 11h30 à 23h30, avec un menu du midi à 10,90 €.</p>
[[fig]]
<h2>Distances jusqu’aux sites</h2>
[[dist:bertold,martin,rathaus,muenster,augustiner,schwaben,schlossberg]]
<h2>Une idée de journée à Fribourg</h2>
<ul>
<li><strong>Matin :</strong> découvrir la cathédrale et la Rathausplatz (environ 8–12 minutes à pied depuis le Divan).</li>
<li><strong>Midi :</strong> le menu du midi au Divan, 11h30–16h ([[link:lunch|Déjeuner à Fribourg]]).</li>
<li><strong>Après-midi :</strong> Martinstor, Schwabentor et Schlossberg (la station basse du Schlossbergbahn est à environ 17 minutes à pied).</li>
<li><strong>Soir :</strong> dîner et une künefe pour finir – nous sommes ouverts jusqu’à 23h30.</li>
</ul>
<h2>La cuisine turque pour les curieux</h2>
<p>À côté de la cuisine badoise, la cuisine anatolienne vaut le détour : grillades, mezze à partager, pide et börek. Le guide [[link:glossary|La cuisine turque expliquée]] vous dit ce que signifient les noms. La carte est disponible en version numérique en 15 langues – dont l’anglais, le français, l’espagnol, l’italien, le russe, le chinois et le coréen.</p>
<h2>Pratique pour les voyageurs</h2>
<ul>
<li>Environ 270 m de la gare centrale, soit environ 4 minutes à pied ([[link:station|Restaurant près de la gare centrale]]).</li>
<li>La salle de concert de Fribourg n’est qu’à environ 70 m.</li>
<li>Réservations par téléphone : <a href="tel:+497612927151">0761 2927151</a>.</li>
<li>Livraison à votre hôtel ou location via <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> ou <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a> (vérifiez la zone de livraison dans l’application).</li>
</ul>
[[facts]]`,
      faq: [
        [`Où manger le soir à Fribourg ?`, `<p>Nous sommes ouverts tous les jours jusqu’à 23h30. L’adresse est Bertoldstraße 54, 79098 Freiburg.</p>`],
        [`À quelle distance de la cathédrale de Fribourg se trouve le Divan ?`, `<p>Environ 710 m à vol d’oiseau, soit environ 12 minutes à pied.</p>`],
        [`Y a-t-il une carte en anglais ?`, `<p>Oui, la carte numérique est disponible en 15 langues, dont l’anglais.</p>`],
        [`Faut-il réserver ?`, `<p>Nous prenons les réservations par téléphone au <a href="tel:+497612927151">0761 2927151</a>.</p>`]
      ]
    },
    faq: {
      title: `FAQ : questions fréquentes sur le Divan Ocakbaşı Fribourg`,
      desc: `Horaires, réservation, menu du midi, situation, carte en 15 langues et livraison : réponses aux questions fréquentes sur le Divan Ocakbaşı à Fribourg.`,
      eyebrow: `FAQ`, short: `Horaires, réservation, livraison & plus`,
      h1: `Questions fréquentes sur le <em>Divan Ocakbaşı</em>`,
      lead: `Horaires, réservation, menu du midi, situation et livraison – les réponses aux questions les plus fréquentes. Nous répondons volontiers à vos autres questions par téléphone au 0761 2927151.`,
      figAlt: ``,
      body: `[[facts]]`,
      faq: [
        [`Où se trouve le Divan Ocakbaşı ?`, `<p>Bertoldstraße 54, 79098 Freiburg im Breisgau, en centre-ville – à environ 270 m (environ 4 minutes à pied) de la gare centrale. Plus : <a href="../restaurant-near-freiburg-train-station/">Restaurant près de la gare de Fribourg</a>.</p>`],
        [`Quels sont les horaires ?`, `<p>Tous les jours de 11h30 à 23h30. Les horaires peuvent varier les jours fériés.</p>`],
        [`Comment réserver une table ?`, `<p>Par téléphone au <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`Y a-t-il un menu du midi ?`, `<p>Oui : tous les jours de 11h30 à 16h, vingt plats du midi à 10,90 € chacun. Plus : <a href="../lunch-freiburg/">Déjeuner à Fribourg</a>.</p>`],
        [`Que signifie ocakbaşı ?`, `<p>« Assis près du feu » : un restaurant de grillades où les plats sont préparés sur un grill ouvert.</p>`],
        [`La viande est-elle halal ?`, `<p>Oui, la viande que nous servons est halal.</p>[[halal]]`],
        [`Quels plats y a-t-il ?`, `<p>Plus de 200 plats et boissons : entrées et mezze, grillades, spécialités orientales, döner kebab, gratins du four à pierre, poêle saç, pide et lahmacun, börek et poğaça, desserts, ainsi que rakı, vin et bière. Le guide <a href="../turkish-food-guide/">La cuisine turque expliquée</a> explique les termes.</p>`],
        [`La carte existe-t-elle dans d’autres langues ?`, `<p>Oui, la <a href="https://breisgau-digital.de/m/divan/karte" target="_blank" rel="noopener">carte numérique</a> est disponible en 15 langues : allemand, anglais, arabe, chinois, coréen, espagnol, français, grec, hindi, italien, kurde, ourdou, persan, russe et turc. À table, ouvrez-la via le QR code.</p>`],
        [`Quels plats végétariens y a-t-il ?`, `<p>Par exemple le gratin de légumes Sebzeli Kiremit du four à pierre et divers mezze. Avant de commander, vérifiez avec nous si un plat est végétarien : <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`Puis-je me faire livrer ?`, `<p>Oui, via <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> et <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a>. La zone de livraison et les plats disponibles s’affichent dans l’application.</p>`],
        [`Y a-t-il de l’ayran, du rakı, du vin et de la bière ?`, `<p>Oui : l’ayran est fait maison, et il y a aussi du rakı, du vin et de la bière.</p>`],
        [`Que puis-je commander en dessert ?`, `<p>Par exemple une künefe : cheveux d’ange de pâte au fromage fondu, au sirop, parsemés de pistaches.</p>`],
        [`Où me renseigner sur les ingrédients et allergènes ?`, `<p>Appelez-nous ou demandez sur place : <a href="tel:+497612927151">0761 2927151</a>. Nous ne pouvons pas donner ici d’informations contraignantes sur les ingrédients.</p>`]
      ]
    }
  }
};
