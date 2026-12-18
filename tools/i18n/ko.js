/* 한국어: SEO 페이지와 나머지 인터페이스 문구. 표시([[fig]], [[facts]], [[dist:…]], [[link:id|텍스트]])는 그대로 둔다. */
module.exports = {
  t: {
    menuBtn: `메뉴 보기`, factsTitle: `한눈에 보기`, address: `주소`, phone: `전화 및 예약`, hours: `영업시간`,
    hoursVal: `매일 11:30 – 23:30`, lunch: `점심 메뉴`, lunchVal: `11:30 – 16:00 · 요리당 10,90 €`,
    distCaption: `Bertoldstraße 54 기준 거리: 직선거리, 도보 시간은 대략적인 값입니다.`, distCols: [`장소`, `거리`, `도보`],
    approx: `약`, min: `분`, faqTitle: `자주 묻는 질문`, relatedTitle: `더 읽어보기`, more: `다른 페이지`,
    sub: `프라이부르크의 아나톨리아 그릴 요리`, figWord: `사진`, halalCap: `저희 되네르 공급업체 Gözde Döner의 할랄 인증서`
  },
  pages: {
    restaurant: {
      title: `프라이부르크 중심가 레스토랑: 터키 그릴 | Divan Ocakbaşı`,
      desc: `프라이부르크 중심가의 터키 레스토랑: 그릴 요리, 메제, 피데, 퀴네페. Bertoldstraße 54, 매일 11:30–23:30 영업, 점심 메뉴 10,90 €.`,
      eyebrow: `프라이부르크 레스토랑`, short: `시내 중심의 터키 그릴 요리 – 개요`,
      h1: `프라이부르크 중심가 레스토랑: <em>오자크바시 그릴에서 만드는 터키 요리</em>`,
      lead: `Divan Ocakbaşı는 프라이부르크 한가운데 Bertoldstraße 54에 있으며, 중앙역에서 걸어서 약 4분 거리입니다. 그릴, 즉 오자크에서 쾨프테, 아다나 케밥, 양갈비를 굽고, 함께 나눠 먹는 메제, 갓 구운 피데, 돌오븐 그라탱, 마지막으로 퀴네페를 냅니다. 매일 11:30부터 23:30까지 영업합니다.`,
      figAlt: `Karışık Et Tabağı – 프라이부르크 Divan Ocakbaşı의 2인용 모둠 그릴`,
      body: `
<h2>Divan에서 만나는 것</h2>
<p>«오자크바시»는 글자 그대로 «불 옆에 앉다»라는 뜻입니다. 아나톨리아에서는 고기를 굽는 그릴 주변에 사람들이 모입니다. 우리는 이 전통을 Bertoldstraße로 가져왔습니다: 갓 구운 고기, 풍부한 향신료, 진심 어린 환대.</p><p>메뉴에는 200가지가 넘는 요리와 음료가 있습니다 – 전채와 메제부터 그릴 요리, 되네르, 피데와 라흐마준, 사치 팬, 뵈렉과 포아차, 디저트, 라크, 와인, 맥주까지. 전체 메뉴는 15개 언어의 디지털 메뉴로 제공됩니다 – 테이블의 QR 코드 또는 온라인으로.</p>
[[fig]]
<h2>인기 요리</h2>
<ul>
<li><strong>Karışık Et Tabağı</strong> – 모둠 그릴: 양고기 꼬치, 양갈비, 되네르 고기, 미트볼, 칠면조 꼬치에 밥, 마늘 요거트 소스, 샐러드. 2인용 큰 접시도 있습니다.</li>
<li><strong>Peynirli Sarımsaklı Köfte</strong> – 양젖 치즈와 마늘을 채운 미트볼, 밥과 함께.</li>
<li><strong>İskender Spezial</strong> – 갓 구운 참깨 빵 위의 되네르, 토마토, 마늘 요거트, 토마토소스.</li>
<li><strong>Karnıyarık</strong> – 양념한 다진 고기를 채워 오븐에 구운 가지, 토마토소스와 버터 라이스.</li>
<li><strong>Sebzeli Kiremit</strong> – 돌오븐에서 구운 채소 그라탱.</li>
<li><strong>Künefe</strong> – 녹인 치즈를 넣은 카다이프 반죽을 시럽에 적시고 피스타치오를 올린 디저트.</li>
</ul>
<p>이름의 뜻이 궁금하신가요? 가이드 [[link:glossary|쉽게 설명하는 터키 요리]]에서 답을 찾으세요.</p>
<h2>시내 중심에서 점심</h2>
<p>매일 11:30부터 16:00까지 점심 요리 스무 가지를 각 10,90 €에 제공합니다. 예를 들어 사치 되네르, 알리 나지크, 뵈렉. 자세히: [[link:lunch|프라이부르크 점심]].</p>
<h2>위치와 오시는 길</h2>
<p>레스토랑은 중앙역과 구시가지 사이 Bertoldstraße 54에 있습니다. 대학교, 콘서트홀, Bertoldsbrunnen까지 걸어서 몇 분입니다:</p>
[[dist:konzert,uni,hbf,bertold,muenster]]
<p>기차로 오시나요? [[link:station|프라이부르크역 근처 레스토랑]]을 읽어보세요. 시내 관광 중이신가요? [[link:visit|프라이부르크 맛집 팁]]에서 주요 명소까지의 거리를 확인하세요.</p>
[[facts]]
<h2>예약과 주문</h2>
<p>테이블 예약은 전화 <a href="tel:+497612927151">0761 2927151</a>로 하세요. 집에서 드시고 싶으신가요? <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a>와 <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a>에서도 주문할 수 있습니다 – 배달 지역은 앱에서 확인하세요.</p>`,
      faq: [
        [`Divan Ocakbaşı는 프라이부르크 어디에 있나요?`, `<p>Bertoldstraße 54, 79098 Freiburg im Breisgau, 시내 중심입니다. 중앙역에서 약 270 m, 걸어서 약 4분입니다.</p>`],
        [`오자크바시는 무슨 뜻인가요?`, `<p>터키어로 «불 옆»이라는 뜻입니다. 오자크바시는 열린 그릴에서 요리하는 그릴 레스토랑입니다.</p>`],
        [`영업시간은 언제인가요?`, `<p>매일 11:30부터 23:30까지입니다. 점심 메뉴는 11:30부터 16:00까지입니다. 공휴일에는 시간이 다를 수 있습니다.</p>`],
        [`테이블을 예약할 수 있나요?`, `<p>네, 전화 <a href="tel:+497612927151">0761 2927151</a>로 예약하세요.</p>`],
        [`고기는 할랄인가요?`, `<p>네, 저희가 제공하는 고기는 할랄입니다.</p>`]
      ]
    },
    lunch: {
      title: `프라이부르크 점심: 점심 메뉴 10,90 € | Divan Ocakbaşı`,
      desc: `프라이부르크 중심가 점심: 점심 요리 20가지, 각 10,90 €, 매일 11:30–16:00. Bertoldstraße 54의 터키 요리.`,
      eyebrow: `프라이부르크 점심`, short: `점심 메뉴: 20가지 요리, 각 10,90 €`,
      h1: `프라이부르크 점심: <em>20가지 요리를 10,90 €에</em>`,
      lead: `사치 되네르와 알리 나지크부터 뵈렉까지: 매일 11:30부터 16:00까지 Divan은 점심 요리 스무 가지를 각 10,90 €에 냅니다. 시내 한가운데, 대학교와 중앙역에서 걸어서 몇 분 거리입니다.`,
      figAlt: `İskender Spezial – 프라이부르크 Divan의 참깨 빵 위 되네르, 요거트와 토마토소스`,
      body: `
<h2>점심 메뉴 한눈에 보기</h2>
<ul>
<li><strong>시간:</strong> 매일 11:30–16:00</li>
<li><strong>선택:</strong> 점심 요리 20가지</li>
<li><strong>가격:</strong> 요리당 10,90 €</li>
<li><strong>참고:</strong> 공휴일에는 시간이 다를 수 있습니다 – 확실하지 않으면 전화하세요: <a href="tel:+497612927151">0761 2927151</a>.</li>
</ul>
[[fig]]
<h2>점심 메뉴에는 무엇이 있나요?</h2>
<p>사치 되네르와 알리 나지크부터 뵈렉까지 고를 수 있습니다. 참고로:</p>
<ul>
<li><strong>사치 되네르</strong> – 아나톨리아 요리의 볼록한 철판인 사치에서 만든 되네르 요리.</li>
<li><strong>알리 나지크</strong> – 전통적으로 마늘 요거트를 섞은 가지 퓌레 위에 볶은 고기를 올린, 아나톨리아 남동부 요리.</li>
<li><strong>뵈렉</strong> – 얇은 반죽에 속을 채운 페이스트리.</li>
</ul>
<p>현재 메뉴는 <a href="https://breisgau-digital.de/m/divan/karte" target="_blank" rel="noopener">디지털 메뉴</a>에서 보거나 전화로 문의하세요. 요리에 대해 더 알아보기: [[link:glossary|쉽게 설명하는 터키 요리]].</p>
<h2>시내 한가운데서 점심시간</h2>
<p>저희는 Bertoldstraße 54에 있습니다 – 수업, 업무, 시내 산책, 기차 여행 사이의 휴식에 딱 좋습니다:</p>
[[dist:uni,hbf,bertold]]
<h2>점심과 저녁을 한 곳에서</h2>
<p>점심 메뉴 이후에는 200가지가 넘는 요리와 음료의 전체 메뉴가 제공되며, 23:30까지 영업합니다. 개요: [[link:restaurant|프라이부르크 중심가 레스토랑]].</p>
[[facts]]`,
      faq: [
        [`주말에도 점심 메뉴가 있나요?`, `<p>점심 메뉴는 매일 11:30부터 16:00까지 제공합니다. 공휴일에는 시간이 다를 수 있습니다.</p>`],
        [`점심 메뉴는 얼마인가요?`, `<p>점심 요리 20가지 모두 각 10,90 €입니다.</p>`],
        [`점심 테이블을 예약할 수 있나요?`, `<p>네, 전화 <a href="tel:+497612927151">0761 2927151</a>로 예약하세요.</p>`],
        [`점심 메뉴도 배달되나요?`, `<p><a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a>에서도 점심 메뉴를 찾을 수 있습니다. 메뉴와 가격은 다를 수 있으니 배달 지역과 함께 앱에서 확인하세요.</p>`]
      ]
    },
    station: {
      title: `프라이부르크역 근처 레스토랑: 도보 4분 | Divan`,
      desc: `프라이부르크 중앙역 근처 식사: Divan Ocakbaşı, Bertoldstraße 54 – 약 270 m, 도보 4분. 터키 그릴 요리, 매일 11:30–23:30.`,
      eyebrow: `중앙역 근처`, short: `중앙역에서 약 270 m`,
      h1: `프라이부르크역 근처 레스토랑: <em>걸어서 단 4분</em>`,
      lead: `프라이부르크에 도착하거나 떠나기 전에 식사하고 싶으신가요? Divan Ocakbaşı는 Bertoldstraße 54에 있으며, 중앙역에서 약 270 m – 시내 방향으로 걸어서 약 4분입니다. 매일 11:30부터 23:30까지 영업합니다.`,
      figAlt: `Karışık Meze – 프라이부르크 Divan의 함께 나눠 먹는 모둠 메제`,
      body: `
<h2>중앙역에서 Divan까지</h2>
<p>프라이부르크 중앙역은 직선거리로 약 270 m, 걸어서 약 4분입니다. 정확한 경로: <a href="https://www.google.com/maps/dir/?api=1&origin=Freiburg+Hauptbahnhof&destination=Divan+Ocakba%C5%9F%C4%B1+Bertoldstra%C3%9Fe+54+79098+Freiburg&travelmode=walking" target="_blank" rel="noopener">Google 지도: 역에서 Divan까지 도보</a>.</p>
[[fig]]
<h2>출발 전이나 도착 후 식사</h2>
<p>다음 여정 전 점심이나 도착 후 저녁: 매일 11:30부터 23:30까지 영업하며, 점심 메뉴는 11:30부터 16:00까지 요리당 10,90 €입니다([[link:lunch|프라이부르크 점심]] 참고). 메뉴는 15개 언어의 디지털 메뉴로 제공되어 해외 여행객에게 편리합니다.</p>
<h2>주변 장소</h2>
[[dist:konzert,uni,synagoge,hbf,colombi,bertold]]
<p>프라이부르크 콘서트홀(Konzerthaus)은 약 70 m 거리로, 공연 전후 식사에 안성맞춤입니다.</p>
<h2>호텔이나 숙소에서 드시고 싶으신가요?</h2>
<p><a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a>와 <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a>에서도 주문할 수 있습니다. 숙소가 배달 지역에 있는지 앱에서 확인할 수 있습니다.</p>
<h2>레스토랑 더 알아보기</h2>
<p>저희의 특징은 [[link:restaurant|프라이부르크 중심가 레스토랑]] 페이지에서 볼 수 있습니다. 여행객을 위한 팁: [[link:visit|프라이부르크 어디서 먹을까]].</p>
[[facts]]`,
      faq: [
        [`Divan은 프라이부르크 중앙역에서 얼마나 떨어져 있나요?`, `<p>직선거리로 약 270 m, 걸어서 약 4분입니다. 주소: Bertoldstraße 54, 79098 Freiburg.</p>`],
        [`몇 시까지 영업하나요?`, `<p>매일 11:30부터 23:30까지입니다. 공휴일에는 시간이 다를 수 있습니다.</p>`],
        [`영어 메뉴가 있나요?`, `<p>네, 디지털 메뉴는 영어, 프랑스어, 스페인어, 이탈리아어, 러시아어, 중국어, 한국어 등 15개 언어로 제공됩니다.</p>`],
        [`미리 예약할 수 있나요?`, `<p>네, 전화 <a href="tel:+497612927151">0761 2927151</a>로 예약하세요.</p>`]
      ]
    },
    glossary: {
      title: `쉽게 설명하는 터키 요리: 아다나, 이스켄데르, 퀴네페 | Divan`,
      desc: `아다나, 이스켄데르, 카르느야르크, 퀴네페는 무엇일까요? 메제부터 라크까지 터키 요리를 쉽게 설명하고, 프라이부르크 Divan Ocakbaşı의 팁을 더했습니다.`,
      eyebrow: `가이드`, short: `아다나, 이스켄데르, 퀴네페 등 쉽게 설명`,
      h1: `쉽게 설명하는 터키 요리: <em>아다나, 이스켄데르, 퀴네페란?</em>`,
      lead: `터키 메뉴에는 모두가 아는 것은 아닌 단어가 가득합니다. 여기서 가장 중요한 요리를 설명하고, 그중 어떤 요리를 프라이부르크 Divan Ocakbaşı에서 맛볼 수 있는지 알려드립니다.`,
      figAlt: `Peynirli Sarımsaklı Köfte – 프라이부르크 Divan의 양젖 치즈와 마늘을 채운 쾨프테`,
      body: `
[[fig]]
<h2>그릴과 고기 요리</h2>
<div class="cards">
<div class="card"><h3>오자크바시 (Ocakbaşı)</h3><p>«오자크»는 화덕, «바시»는 그 앞자리: 오자크바시는 열린 그릴에서 요리하는 그릴 레스토랑으로, 손님들이 불 바로 옆에 앉는 경우가 많습니다.</p><p class="here"><strong>Divan에서:</strong> 그릴에서 구운 쾨프테, 아다나, 양갈비.</p></div>
<div class="card"><h3>아다나 시시 (Adana şiş)</h3><p>양념한, 대개 매콤한 다진 고기(전통적으로 양고기)를 넓은 꼬치에 구운 요리. 터키 남부 도시 아다나에서 이름을 따왔습니다.</p><p class="here"><strong>Divan에서:</strong> 그릴 아다나 시시.</p></div>
<div class="card"><h3>시시 (Şiş)</h3><p>꼬치를 뜻하는 터키어: 고기 조각(양, 닭, 칠면조)을 꼬치에 꽂아 굽습니다.</p><p class="here"><strong>Divan에서:</strong> Karışık Et Tabağı의 양고기 꼬치와 칠면조 꼬치.</p></div>
<div class="card"><h3>쾨프테 (Köfte)</h3><p>양념한 미트볼이나 패티를 그릴에 굽거나 팬에 부친 요리.</p><p class="here"><strong>Divan에서:</strong> Peynirli Sarımsaklı Köfte(양젖 치즈와 마늘을 채운)와 Pilavlı Köfte(밥과 함께).</p></div>
<div class="card"><h3>이스켄데르 (İskender)</h3><p>빵 조각 위에 되네르 고기를 올리고 토마토소스와 요거트를 곁들인 요리 – 전통적으로 녹인 버터를 붓습니다. 부르사에서 유래했습니다.</p><p class="here"><strong>Divan에서:</strong> İskender Spezial – 갓 구운 참깨 빵 위의 되네르, 토마토, 마늘 요거트, 토마토소스.</p></div>
<div class="card"><h3>카르느야르크 (Karnıyarık)</h3><p>«배를 가르다»: 가지를 길게 갈라 다진 고기, 양파, 토마토로 속을 채웁니다.</p><p class="here"><strong>Divan에서:</strong> 양념한 다진 고기를 채워 오븐에 구운 가지, 토마토소스와 버터 라이스.</p></div>
<div class="card"><h3>알리 나지크 (Ali Nazik)</h3><p>마늘 요거트를 섞은 가지 퓌레 위에 볶은 고기를 올린 요리 – 아나톨리아 남동부의 대표 요리.</p><p class="here"><strong>Divan에서:</strong> 점심 메뉴에서.</p></div>
<div class="card"><h3>사치 (Saç)</h3><p>사치는 볼록한 철판 또는 팬입니다. 사치 요리는 그 위에서 만들어 뜨겁게 냅니다.</p><p class="here"><strong>Divan에서:</strong> 메뉴의 사치 팬, 점심 메뉴의 사치 되네르.</p></div>
</div>
<h2>전채, 오븐 요리, 빵과 페이스트리</h2>
<div class="cards">
<div class="card"><h3>메제 (Meze)</h3><p>테이블 가운데 두고 함께 나눠 먹는 작은 전채 – 차갑거나 따뜻하게, 흔히 라크와 함께.</p><p class="here"><strong>Divan에서:</strong> Karışık Meze, 작은 것 또는 2인용 큰 것.</p></div>
<div class="card"><h3>키레미트 (Kiremit)</h3><p>기와를 뜻하는 터키어로, 키레미트 요리는 돌오븐에서 구운 그라탱입니다.</p><p class="here"><strong>Divan에서:</strong> Sebzeli Kiremit – 감자, 가지, 주키니, 콜리플라워, 파프리카, 토마토, 마늘을 넣은 채소 그라탱.</p></div>
<div class="card"><h3>피데 (Pide)</h3><p>배 모양의 길쭉한 납작빵에 토핑을 얹거나 속을 채워 돌오븐에 굽습니다.</p><p class="here"><strong>Divan에서:</strong> 피데, 예를 들어 치즈를 넣은 Peynirli Pide.</p></div>
<div class="card"><h3>라흐마준 (Lahmacun)</h3><p>얇은 반죽에 양념한 다진 고기를 펴 바른 것으로, 흔히 «터키 피자»라 불립니다. 보통 샐러드와 레몬을 넣어 말아 먹습니다.</p><p class="here"><strong>Divan에서:</strong> 메뉴의 피데와 라흐마준.</p></div>
<div class="card"><h3>뵈렉과 포아차 (Börek & Poğaça)</h3><p>뵈렉은 얇은 반죽에 속(치즈, 시금치, 고기 등)을 채운 페이스트리입니다. 포아차는 부드럽고 짭짤한 번입니다.</p><p class="here"><strong>Divan에서:</strong> 갓 구운 뵈렉과 포아차.</p></div>
</div>
<h2>디저트와 음료</h2>
<div class="cards">
<div class="card"><h3>퀴네페 (Künefe)</h3><p>가는 실 모양 반죽(카다이프)에 녹인 치즈를 넣고 시럽에 적셔 피스타치오를 뿌린 디저트 – 따뜻할 때 가장 맛있습니다. 터키 남부에서 유래했습니다.</p><p class="here"><strong>Divan에서:</strong> 피스타치오 퀴네페.</p></div>
<div class="card"><h3>아이란 (Ayran)</h3><p>요거트, 물, 소금으로 만든 시원한 음료 – 그릴 요리의 단짝.</p><p class="here"><strong>Divan에서:</strong> 직접 만든 아이란.</p></div>
<div class="card"><h3>라크 (Rakı)</h3><p>아니스 향의 증류주로, 보통 물을 섞으면 우유처럼 하얗게 변합니다. 전통적으로 메제와 함께 마십니다.</p><p class="here"><strong>Divan에서:</strong> 음료 메뉴의 라크, 와인, 맥주.</p></div>
</div>
<h2>첫 방문을 위한 팁</h2>
<ul>
<li>여러 요리를 맛보고 싶으신가요? <strong>Karışık Et Tabağı</strong>에는 양고기 꼬치, 양갈비, 되네르 고기, 쾨프테, 칠면조 꼬치가 함께 나옵니다 – 2인용 큰 접시도 있습니다.</li>
<li>먼저 <strong>함께 나눠 먹는 메제</strong>를 주문해 모두가 맛보세요.</li>
<li>마무리는 <strong>퀴네페</strong> – 또는 라크 한 잔.</li>
</ul>
<p>200가지가 넘는 요리와 음료의 전체 메뉴는 <a href="https://breisgau-digital.de/m/divan/karte" target="_blank" rel="noopener">15개 언어의 디지털 메뉴</a>로 볼 수 있습니다. 레스토랑의 모든 것: [[link:restaurant|프라이부르크 중심가 레스토랑]].</p>`,
      faq: [
        [`터키 음식은 매운가요?`, `<p>요리에 따라 다릅니다. 아다나는 전통적으로 맵고 양념이 강하며, 다른 많은 요리는 순한 편입니다. 매운 정도가 궁금하면 물어보세요.</p>`],
        [`첫 방문에는 어떤 요리가 좋을까요?`, `<p>Karışık Et Tabağı(모둠 그릴)가 좋은 맛보기이며, 함께 나눠 먹는 메제와 잘 어울립니다.</p>`],
        [`카르느야르크는 무슨 뜻인가요?`, `<p>«배를 가르다»: 다진 고기를 채운 가지입니다.</p>`],
        [`피데와 라흐마준은 어떻게 다른가요?`, `<p>피데는 토핑을 얹은 더 두꺼운 배 모양 납작빵입니다. 라흐마준은 양념한 다진 고기를 바른 얇은 반죽입니다.</p>`]
      ]
    },
    visit: {
      title: `프라이부르크 어디서 먹을까: 여행객 팁 | Divan Ocakbaşı`,
      desc: `프라이부르크에서 어디서 먹을까요? 여행객 팁: 시내 중심의 터키 그릴 요리, 대성당·역·대학교까지의 거리, 23:30까지 영업.`,
      eyebrow: `여행객 팁`, short: `대성당, 역 등까지의 거리`,
      h1: `프라이부르크 어디서 먹을까: <em>여행객을 위한 팁</em>`,
      lead: `프라이부르크는 작은 도시라 대부분 걸어서 다닐 수 있습니다. Bertoldstraße 54의 Divan Ocakbaşı는 중앙역과 구시가지 사이에 있습니다. 주요 명소까지의 거리는 다음과 같습니다.`,
      figAlt: `Sebzeli Kiremit – 프라이부르크 Divan의 돌오븐 채소 그라탱`,
      body: `
<h2>관광 후 배가 고프신가요?</h2>
<p>대성당, Martinstor, Schlossberg 사이를 다니다 보면 프라이부르크에서는 금세 많이 걷게 됩니다. 그 후 따뜻한 식사를 할 곳을 알아두면 좋습니다: 매일 11:30부터 23:30까지 영업하며, 점심 메뉴는 10,90 €입니다.</p>
[[fig]]
<h2>명소까지의 거리</h2>
[[dist:bertold,martin,rathaus,muenster,augustiner,schwaben,schlossberg]]
<h2>프라이부르크 하루 일정 아이디어</h2>
<ul>
<li><strong>오전:</strong> 대성당과 Rathausplatz 둘러보기(Divan에서 걸어서 약 8–12분).</li>
<li><strong>점심:</strong> Divan의 점심 메뉴, 11:30–16:00([[link:lunch|프라이부르크 점심]]).</li>
<li><strong>오후:</strong> Martinstor, Schwabentor, Schlossberg(Schlossbergbahn 하부역까지 걸어서 약 17분).</li>
<li><strong>저녁:</strong> 저녁 식사와 마무리 퀴네페 – 23:30까지 영업합니다.</li>
</ul>
<h2>호기심 많은 분을 위한 터키 요리</h2>
<p>바덴 요리와 함께 아나톨리아 요리도 맛볼 만합니다: 그릴 요리, 함께 나눠 먹는 메제, 피데, 뵈렉. 가이드 [[link:glossary|쉽게 설명하는 터키 요리]]에서 이름의 뜻을 알려드립니다. 메뉴는 영어, 프랑스어, 스페인어, 이탈리아어, 러시아어, 중국어, 한국어 등 15개 언어의 디지털 메뉴로 제공됩니다.</p>
<h2>여행객에게 유용한 정보</h2>
<ul>
<li>중앙역에서 약 270 m, 걸어서 약 4분([[link:station|중앙역 근처 레스토랑]]).</li>
<li>프라이부르크 콘서트홀까지 약 70 m.</li>
<li>전화 예약: <a href="tel:+497612927151">0761 2927151</a>.</li>
<li><a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a> 또는 <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a>로 호텔이나 숙소까지 배달(배달 지역은 앱에서 확인).</li>
</ul>
[[facts]]`,
      faq: [
        [`프라이부르크에서 저녁은 어디서 먹을 수 있나요?`, `<p>저희는 매일 23:30까지 영업합니다. 주소: Bertoldstraße 54, 79098 Freiburg.</p>`],
        [`Divan은 프라이부르크 대성당에서 얼마나 떨어져 있나요?`, `<p>직선거리로 약 710 m, 걸어서 약 12분입니다.</p>`],
        [`영어 메뉴가 있나요?`, `<p>네, 디지털 메뉴는 영어와 한국어를 포함한 15개 언어로 제공됩니다.</p>`],
        [`예약이 필요한가요?`, `<p>전화 <a href="tel:+497612927151">0761 2927151</a>로 예약을 받습니다.</p>`]
      ]
    },
    faq: {
      title: `Divan Ocakbaşı 프라이부르크 자주 묻는 질문`,
      desc: `영업시간, 예약, 점심 메뉴, 위치, 15개 언어 메뉴, 배달: 프라이부르크 Divan Ocakbaşı에 대해 자주 묻는 질문과 답변.`,
      eyebrow: `자주 묻는 질문`, short: `영업시간, 예약, 배달 등`,
      h1: `<em>Divan Ocakbaşı</em> 자주 묻는 질문`,
      lead: `영업시간, 예약, 점심 메뉴, 위치, 배달 – 가장 많이 묻는 질문에 대한 답입니다. 다른 질문은 전화 0761 2927151로 기꺼이 답해 드립니다.`,
      figAlt: ``,
      body: `[[facts]]`,
      faq: [
        [`Divan Ocakbaşı는 어디에 있나요?`, `<p>Bertoldstraße 54, 79098 Freiburg im Breisgau, 시내 중심 – 중앙역에서 약 270 m(걸어서 약 4분). 더 보기: <a href="../restaurant-near-freiburg-train-station/">프라이부르크역 근처 레스토랑</a>.</p>`],
        [`영업시간은 어떻게 되나요?`, `<p>매일 11:30부터 23:30까지입니다. 공휴일에는 시간이 다를 수 있습니다.</p>`],
        [`테이블은 어떻게 예약하나요?`, `<p>전화 <a href="tel:+497612927151">0761 2927151</a>로 예약하세요.</p>`],
        [`점심 메뉴가 있나요?`, `<p>네: 매일 11:30부터 16:00까지, 스무 가지 요리를 각 10,90 €에 제공합니다. 더 보기: <a href="../lunch-freiburg/">프라이부르크 점심</a>.</p>`],
        [`오자크바시는 무슨 뜻인가요?`, `<p>«불 옆»: 열린 그릴에서 요리하는 그릴 레스토랑입니다.</p>`],
        [`고기는 할랄인가요?`, `<p>네, 저희가 제공하는 고기는 할랄입니다.</p>[[halal]]`],
        [`어떤 요리가 있나요?`, `<p>200가지가 넘는 요리와 음료: 전채와 메제, 그릴 요리, 동양 요리, 되네르 케밥, 돌오븐 그라탱, 사치 팬, 피데와 라흐마준, 뵈렉과 포아차, 디저트, 그리고 라크, 와인, 맥주. 가이드 <a href="../turkish-food-guide/">쉽게 설명하는 터키 요리</a>에서 용어를 설명합니다.</p>`],
        [`메뉴가 다른 언어로도 있나요?`, `<p>네, <a href="https://breisgau-digital.de/m/divan/karte" target="_blank" rel="noopener">디지털 메뉴</a>는 15개 언어로 제공됩니다: 독일어, 영어, 아랍어, 터키어, 프랑스어, 스페인어, 이탈리아어, 그리스어, 러시아어, 페르시아어, 쿠르드어, 우르두어, 힌디어, 한국어, 중국어. 테이블에서 QR 코드로 열 수 있습니다.</p>`],
        [`채식 요리가 있나요?`, `<p>예를 들어 돌오븐 채소 그라탱 Sebzeli Kiremit과 여러 가지 메제가 있습니다. 주문 전에 채식 요리인지 물어봐 주세요: <a href="tel:+497612927151">0761 2927151</a>.</p>`],
        [`배달 주문이 되나요?`, `<p>네, <a href="https://www.lieferando.de/speisekarte/divan-3" target="_blank" rel="noopener">Lieferando</a>와 <a href="https://wolt.com/en/deu/freiburg-im-breisgau/restaurant/divan-ocakba" target="_blank" rel="noopener">Wolt</a>로 주문할 수 있습니다. 배달 지역과 주문 가능한 요리는 앱에 표시됩니다.</p>`],
        [`아이란, 라크, 와인, 맥주가 있나요?`, `<p>네: 아이란은 직접 만들며, 라크, 와인, 맥주도 있습니다.</p>`],
        [`디저트로 무엇을 주문할까요?`, `<p>예를 들어 퀴네페: 녹인 치즈를 넣은 카다이프 반죽을 시럽에 적시고 피스타치오를 올린 디저트입니다.</p>`],
        [`재료와 알레르기 성분은 어디에 물어보나요?`, `<p>전화하거나 매장에서 물어보세요: <a href="tel:+497612927151">0761 2927151</a>. 이곳에서는 재료에 대한 구속력 있는 정보를 드릴 수 없습니다.</p>`]
      ]
    }
  }
};
