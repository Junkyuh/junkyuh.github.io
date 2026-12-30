const tu=["봄","여름","가을","겨울"],Rf=["꽃잎","비","낙엽","눈"],nu=["맑은 낮","노을","야경"],iu=["overview","approach","porch","fire"],ro=["living","window","kitchen","bed","bath"],Pf=[...iu,...ro,"plan"],di=i=>i==="plan"?"plan":ro.some(e=>e===i)?"inside":"outside",fi={overview:"전경",approach:"진입로",porch:"현관",fire:"바비큐",living:"거실",window:"창가",kitchen:"주방",bed:"침실",bath:"욕실",plan:"배치도"},zi={overview:"위에서 보기",approach:"주차 쪽에서 보기",porch:"대문에서 보기",fire:"마당 넓게 보기",living:"창밖 바라보기",window:"창가에 앉기",kitchen:"식탁에 앉기",bed:"TV 쪽 보기",bath:"세면대 정면 보기"},Lf={parking:"오르막 왼쪽 공터",controllers:"난방 조절기",panel:"TV 옆면",lounge:"소파와 탁자",bedding:"침실 침구",disposer:"음식물처리기",gas:"가스 밸브"},Df=()=>({season:2,time:0,weather:!0,view:"overview",marks:!0,hidden:!1,alternate:!1,reduced:window.matchMedia("(prefers-reduced-motion: reduce)").matches}),Uf=[{title:"네이버 예약하기",url:"https://booking.naver.com/booking/3/bizes/1537541"},{title:"Airbnb 예약하기",url:"https://airbnb.co.kr/h/subook"},{title:"Instagram 둘러보기",url:"https://www.instagram.com/subook.stay/"},{title:"한 달 살기 신청",url:"https://www.liveanywhere.me/accommodations/45342?web-mode=true"}],ma=[{title:"장보기",places:[{name:"옥천농협 하나로마트",url:"https://naver.me/5D8IRRhG"},{name:"향수옥천왕식자재마트",url:"https://map.naver.com/p/search/%ED%96%A5%EC%88%98%EC%98%A5%EC%B2%9C%EC%99%95%EC%8B%9D%EC%9E%90%EC%9E%AC%EB%A7%88%ED%8A%B8"},{name:"옥천로컬푸드직매장",url:"https://map.naver.com/p/search/%EC%98%A5%EC%B2%9C%EB%A1%9C%EC%BB%AC%ED%91%B8%EB%93%9C%EC%A7%81%EB%A7%A4%EC%9E%A5"},{name:"GS25 옥천무성점",url:"https://naver.me/5yhV5nPs"},{name:"제이마트 옥천점",url:"https://naver.me/IMyWcAFZ"}]},{title:"식사하기",places:[{name:"옥천묵집",url:"https://map.naver.com/p/entry/place/13514617"},{name:"장인우렁쌈밥",url:"https://map.naver.com/p/entry/place/1354453129"},{name:"구읍할매묵집",url:"https://map.naver.com/p/entry/place/17818806"},{name:"가마솥병천순대",url:"https://map.naver.com/p/entry/place/1653636862"},{name:"메밀고개 시골막국수",url:"https://map.naver.com/p/entry/place/1225610728"},{name:"풍미당",url:"https://map.naver.com/p/entry/place/17729771"},{name:"이석해물칼국수왕만두 본점",url:"https://naver.me/Gn048tyY"},{name:"방아실돼지집",url:"https://naver.me/FRLNuMga"}]},{title:"둘러보기",places:[{name:"옥천선사공원·향수호수길 초입",url:"https://map.naver.com/p/search/%EC%98%A5%EC%B2%9C%EC%84%A0%EC%82%AC%EA%B3%B5%EC%9B%90"},{name:"옥천 구읍 문화 산책",url:"https://map.naver.com/p/search/%EC%98%A5%EC%B2%9C%EC%A0%84%ED%86%B5%EB%AC%B8%ED%99%94%EC%B2%B4%ED%97%98%EA%B4%80"},{name:"장계관광지",url:"https://map.naver.com/p/search/%EC%9E%A5%EA%B3%84%EA%B4%80%EA%B4%91%EC%A7%80"},{name:"금강유원지",url:"https://map.naver.com/p/search/%EA%B8%88%EA%B0%95%EC%9C%A0%EC%9B%90%EC%A7%80"},{name:"부소담악",url:"https://map.naver.com/p/search/%EB%B6%80%EC%86%8C%EB%8B%B4%EC%95%85"},{name:"천상의정원 수생식물학습원",url:"https://map.naver.com/p/search/%EC%B2%9C%EC%83%81%EC%9D%98%EC%A0%95%EC%9B%90%20%EC%88%98%EC%83%9D%EC%8B%9D%EB%AC%BC%ED%95%99%EC%8A%B5%EC%9B%90"}]}],If={overview:"M2 16.5 12 11l10 5.5-10 5.2zM6.8 13.8V8.4l5.2-4 5.2 4v5.4M5 10l7-5.6 7 5.6M10.6 12v-2h2.8v2",parking:"M4 5q0-2 2-2h12q2 0 2 2v14q0 2-2 2H6q-2 0-2-2ZM10 17V7h3a3 3 0 0 1 0 6h-3",heating:"M3 4h18v16H3zM7 8h10v3H7zM7 16h.1M12 16h.1M17 16h.1",disposer:"M4 6q0-3 3-3h10q3 0 3 3v1H4zM5 7l.6 12q.1 2 2.4 2h8q2.3 0 2.4-2L19 7M10 11h4M12 15v.2",approach:"M3 21h4V17h4v-4h4V9h6M4 12l14-9M5.5 11v5M17 4v3M21 14v7H3",porch:"M3 21h18M5 20V4h14v16M8 21V7l8-1v14.5M13.6 13h.2M4 4h16",fire:"M12.2 2.1c1.7 4.9-3.5 6.6-2 10.1 1.2-.6 2.7-2.1 3.1-3.7 3 2.4 4.2 4.8 2.9 7.2-1.5 2.8-6.1 3.3-8.3.7C4.2 12 7.4 6.9 12.2 2.1ZM4 20h16M7 22l1-2m9 2-1-2",living:"M5 10V7q0-3 3-3h8q3 0 3 3v3M6 18v2m12-2v2M6 13v-1a2 2 0 0 0-4 0v3q0 3 3 3h14q3 0 3-3v-3a2 2 0 0 0-4 0v1H6Zm6-9v9",window:"M3.5 3.5h17v14h-17zM12 4v13m-10 1h20M5 21h14M4 13l4-4 4 5 4-6 4 5M7 6.5h.2",kitchen:"M2.8 9h18.4M5.3 11v5.3q0 2.7 2.7 2.7h8q2.7 0 2.7-2.7V11M3 13h2m14 0h2M5 9a7.4 6.1 0 0 1 14 0M11 3V2h2v1M7 22h10",bed:"M3 19V5m18 14v-7q0-2-2-2h-7v6m-9 0h18M5 10h5v3H5zM3 7h7",bath:"M3 12h18M4 12v2a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5v-2M6 12V5a2 2 0 0 1 4 0m-2 2 3-3M7 19l-1 2m11-2 1 2M12 9h.1m2-2h.1",plan:"M3 3h8v8h10v10H3zM3 11h4m3 0h1m-1 5v5m4-10v4m0 3v3M16 4h4v4m-4 0 4-4",info:"M21.3 12a9.3 9.3 0 1 1-18.6 0 9.3 9.3 0 0 1 18.6 0M12 11v5m0-9v.3",help:"M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M9.4 9.5a2.65 2.65 0 1 1 4.45 2c-1.7 1.3-1.85 1.6-1.85 2.8m0 2.4v.2",stay:"M2 11.5 12 3l10 8.5M5 10v10h14V10m-9 10v-7h4v7",tree:"M3 20h18M7 20v-4M2 16l4-6H4l3-6 3.5 6H8l4 6H2ZM13 17h8l-3.5-6H20l-4.2-8-3.6 7.5m4 6.5v3",car:"M3 16v-4l2-1 1.6-5h10.8l1.6 5 2 1v5H3v-1Zm2 1v2m14-2v2M6 14h2m8 0h2M5 11h14",shop:"M3 10h18l-2 10H5L3 10Zm-1 0h20M7 10l3-7m7 7-3-7m-4 11v3m4-3v3",dine:"M4 3v6a3 3 0 0 0 6 0V3M7 3v18M19 3v18m0-8h-4q-1-6 4-10Z",trip:"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15",day:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5m11-11L19 5",sun:"M18 15a6 6 0 1 0-12 0M2 15h20M5 19h14M12 3v2M3 7l2 2m16-2-2 2",moon:"M20.5 14.3A9.1 9.1 0 0 1 9.7 3.5a9 9 0 1 0 10.8 10.8ZM17 3v6m-3-3h6",spring:"M12 8C8-1 2 7 7.5 10-2 9.4 3 19 9 14c-6 9.3 8 9.3 6 0 7 6 11-5 1.6-4C24 6 15-1 12 8Zm1.8 3.7a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 0 1 3.6 0M17 18l3 3",summer:"M4.5 17.5C-.5 5.8 14 7 20 3c.5 8.6-1.3 19.2-12 16M3 21l12-11M9 15v-4",fall:"M12 3l2.5 6 2-1.5-.4 4.3L21 10l-1.8 4.2 1.1 1.2-5.6 1.1.8 2.4-3.5-1.5-3.5 1.5.8-2.4-5.6-1.1 1-1.2L3 10l4.9 1.8-.4-4.3L9.5 9zM12 13v9",snow:"M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4M4 14l4 1-1 4M20 10l-4-1 1-4m3 9-4 1 1 4",rain:"M5 14a4 4 0 0 1 .2-8 6 6 0 0 1 11.6.8A3.7 3.7 0 0 1 19 14H5Zm3 3-1 3m6-3-1 4m6-4-1 3",petal:"M8 5C2 9 2 16 10 17c3-2 4-5 2-8l-3 1Zm9-2c5 3 6 8 1 11-3-1-3-6-1-7ZM3 21c4-1 6-4 6-7m7 6h4",pin:"M19.5 9.7C19.5 15.6 12 22 12 22S4.5 15.6 4.5 9.7a7.5 7.5 0 1 1 15 0ZM15 9.7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",book:"M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3ZM3 10h18M8 3v4m8-4v4m-7 8 2.1 2.1L16 13",full:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",exit:"M9 4v5H4m11-5v5h5m-5 11v-5h5m-11 5v-5H4",focus:"M21 12c-1.6 4.2-4.7 6.6-9 6.6S4.6 16.2 3 12C4.6 7.8 7.7 5.4 12 5.4s7.4 2.4 9 6.6Zm-6 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",reset:"M3 4v6h6M3.5 10a8.6 8.6 0 1 1 1.9 8.1M12 8v4l3 2",plus:"M4 12h16M12 4v16",minus:"M4 12h16",mouse:"M5.5 9a6.5 6.5 0 0 1 13 0v6a6.5 6.5 0 1 1-13 0V9ZM12 7v4",arrow:"M4 12h16m-6-6 6 6-6 6",external:"M6 18 18 6M6.5 6H18v11.5",angle:"M9 5l7 7-7 7",close:"M5 5l14 14M5 19 19 5",list:"M7 4H4v17h16V4h-3M9 3h6v4H9zm0 9h6m-6 4h5",clock:"M21.3 12a9.3 9.3 0 1 1-18.6 0 9.3 9.3 0 0 1 18.6 0M12 6v6l4 2",people:"M12 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0M3 20v-1a6 5 0 0 1 12 0v1M16 5a3 3 0 0 1 0 6m1 3q4 .8 4 6",camera:"M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"},ht=i=>`<svg class="icon i-${i}" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${If[i]}"/></svg>`,Nf=`<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 62 62" class="emblem" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">
  <path d="M6 46V30a25 25 0 1 1 50 0v16M4 49q26-4 54 0M11 53q20-2 40 0m-31 4h22"/>
  <circle cx="37" cy="17" r="4" fill="var(--sun)" stroke="none"/>
  <path d="m10 34 8-10 8 7m-4-4 7-7 7 8 3-3 12 10" stroke-width="1.35"/>
  <path d="m17 38 7-9h13l9 9H17Zm3 1v8m22-8v8m-16-1v-5h4v5m5-5v2m3-2v2M29 30l-6 8m11-8-4 8"/>
  <path d="M14 41v6m-4-6 4-9 4 9h-8Zm39 0v6m-4-5 4-9 4 9h-8Z"/>
</svg>`,ga="충북 옥천군 옥천읍 수북리",Ur=["shop","dine","trip"],cc="2인 고정",ru="30,000원",va="체크인 15:00 · 체크아웃 11:00",hc="반려동물 동반 불가 · 실내 흡연 불가",uc="장작 제공 · 직접 착화",_a="집 앞 진입로 · 오르막 약 20m 왼쪽 공터",xa="모형 속 차량은 주차 위치 예시예요.",su="취사 가능 · 음식물처리기 구비",ou='기본 난방은 왼쪽 펠렛 보일러<span class="device">(NEXT ENERGY)</span> 사용을 권장해요.',au='오른쪽 기름 보일러<span class="device">(귀뚜라미 CTR-5000)</span>는 보조 난방용이에요.',Ff="집을 마주 보고 왼쪽 돌계단을 올라가세요. 대문을 지나 오른쪽으로 가면 초록색 차양 아래 현관이 보여요.",Of={arrival:{icon:"approach",title:"도착과 주차",lead:_a,detail:Ff+" "+xa,target:"approach",action:"집 앞 보기"},parking:{icon:"parking",title:"오르막 주차 공터",lead:_a,detail:"집 앞에서 오르막길을 따라가면 옹벽 직전에 왼쪽으로 공터가 보여요. "+xa,target:"approach",action:"집 앞 보기"},heating:{icon:"heating",title:"난방 조절기",lead:ou,detail:au+" TV를 마주 보면 왼쪽 벽에 조절기 두 대가 있어요. 화면의 숫자와 표시등은 예시예요.",target:"bed",action:"침실로 가기"},entry:{icon:"porch",title:"현관에서",lead:va,detail:"초록색 차양 아래가 현관이에요. 안쪽 중문을 지나면 오른쪽에는 거실이, 왼쪽에는 주방이 있어요.",target:"living",action:"거실로 들어가기"},fire:{icon:"fire",title:"야외 바비큐",lead:ru,detail:"집 옆 마당의 벽돌 화덕을 이용해요. 장작은 제공되며 불은 직접 붙여 주세요.",target:"fire",action:"화덕 가까이 보기"},living:{icon:"living",title:"거실",lead:"창을 마주한 소파와 낮은 나무 탁자",detail:"창 앞 나무 너머로 논과 밭이 펼쳐지고, 맞은편 소나무 사이로 옅은 갈색 지붕이 보여요. 오른쪽 내리막길의 갈림길 너머에 아랫집이 있어요.",target:"window",action:"창가로 가기"},window:{icon:"window",title:"창가 자리",lead:"앞창을 따라 놓인 긴 원목 상판과 의자 두 개",detail:"화면을 좌우로 돌려 거실과 주방 쪽을 볼 수 있어요. 창밖 풍경과 계절 변화는 모형을 위해 재구성했어요.",target:"living",action:"거실로 가기"},kitchen:{icon:"kitchen",title:"주방과 식탁",lead:su,detail:"가스 밸브는 가스레인지와 싱크대 사이 벽에 있어요. 가스 사용 후에는 밸브가 잠겼는지 확인해 주세요.",target:"fire",action:"바비큐 마당 보기"},disposer:{icon:"disposer",title:"음식물처리기",lead:"주방 왼쪽 창문 아래에 있어요.",detail:"흰색 전자레인지 옆 바닥에 놓인 짙은 회색 기기예요. 요리나 식사 후 남은 음식물을 처리할 때 이용해 주세요.",target:"kitchen",action:"처리기 확대"},bed:{icon:"bed",title:"침실",lead:"침실 1 · 토퍼 1",detail:"토퍼 발치 쪽 벽에 55인치 OLED TV가 걸려 있어요. TV를 마주 보면 왼쪽 벽에 난방 조절기 두 대가 있어요.",target:"bed",action:"TV 쪽 보기"},bath:{icon:"bath",title:"욕실",lead:"욕실 1",detail:"입구 왼쪽을 따라 변기와 세면대, 샤워기가 이어지고 안쪽 창 아래에는 세탁기가 있어요.",target:"bed",action:"침실로 가기"}},tn=(i,e,t=!1)=>`<button class="card-action ${t?"primary":""}" type="button" ${e}>${i}${ht("arrow")}</button>`,ar=(i,e,t)=>`<header class="sheet-header">
   <span class="eyebrow">${ht(i)}${e}</span><h2 id="sheet-title" tabindex="-1">${t}</h2>
 </header>`,Ft=(i,e)=>`<div><dt>${i}</dt><dd>${e}</dd></div>`,fc=(i,e,t)=>`<a href="${i}" target="_blank" rel="noopener noreferrer">
 <span class="ordinal">${String(t+1).padStart(2,"0")}</span><span>${e}<span class="sr"> 새 창</span></span>${ht("external")}</a>`;function Bf(i,e){if(i==="guide")return ar("stay",ga,"수북수북 이용 안내")+`<dl class="facts">${Ft("기준 인원",cc)}${Ft("공간","침실 1 · 욕실 1 · 거실 1 · 토퍼 1")}
      ${Ft("입실과 퇴실",va)}${Ft("주방",su)}
      ${Ft("난방",ou+"<small>"+au+"</small>")}
      ${Ft("야외 바비큐",ru+"<small>"+uc+"</small>")}
      ${Ft("주차",_a+"<small>"+xa+"</small>")}
      ${Ft("이용 규칙",hc)}</dl>
    <div class="closer">${tn("주차 안내",'data-card="arrival"')}${tn("난방 조절기",'data-card="heating"')}</div>
    <p class="fine">공간의 배치와 가구는 사진과 평면도를 바탕으로 재구성했어요. 실제 크기나 현장 모습과 차이가 있을 수 있어요.</p>
    <footer>${tn("주변 장소",'data-card="shop"')}${tn("예약 안내",'data-card="booking"',!0)}</footer>`;if(i==="booking")return ar("book","수북수북","예약과 소식")+`<p class="intro">${ga}<br>${cc} · ${va}</p>
     <div class="link-list">${Uf.map((d,f)=>fc(d.url,d.title,f)).join("")}</div>
     <p class="fine">인터넷에 연결하면 새 창에서 열려요. 이용 요금과 예약 가능한 날짜는 각 예약처에서 확인해 주세요.</p>
     <footer>${tn("이용 안내",'data-card="guide"')}</footer>`;if(i==="help")return ar("help","수북수북","둘러보는 방법")+`<p class="intro">전경과 배치도에서는 모형을 돌리고, 가까이에서는 그 자리에 서서 주변을 바라봐요.</p>
      <dl class="facts keys">${Ft("시선 이동","드래그 또는 방향키")}
      ${Ft("확대와 축소","휠 · 두 손가락 · + / −")}
      ${Ft("시점 복원","두 번 누르기 또는 R")}${Ft("자리 바꾸기","배치도를 제외한 모든 시점에서 V")}
      ${Ft("공간 선택","1–4 실외 · 5–9 실내 · 0 배치도")}
      ${Ft("안내 핀","P로 표시하거나 숨기기")}
      ${Ft("화면만 보기","H로 숨긴 뒤 한 번 누르거나 H로 복귀")}</dl>
      <p class="fine">표시된 지점을 누르면 공간과 이용 정보를 확인할 수 있어요. 배치도는 공간의 상대적인 위치를 보여 주는 참고용 모형이에요.</p>
      <footer>${tn("이용 안내",'data-card="guide"')}${tn("돌아가기","data-close",!0)}</footer>`;const t=Ur.findIndex(d=>d===i);if(t!==-1){const d=ma[t];return ar("car","진입로에서 차량 이동","주변 장소 안내")+`<nav class="nearby" aria-label="주변 장소 분류">${Ur.map((f,g)=>`<button data-card="${f}" aria-pressed="${f===i}" type="button">${ht(f)}${ma[g].title}</button>`).join("")}</nav>
       <div class="link-list destinations">${d.places.map((f,g)=>fc(f.url,f.name,g)).join("")}</div>
       <p class="fine">장소를 누르면 네이버 지도가 새 창에서 열려요. 인터넷 연결이 필요해요.</p>`}const n=Of[i],r=i==="arrival"||i==="parking",s=r&&e.view==="approach",o=e.detail??(e.alternate?"other":"main");function a(d,f,g="main",v=!1){f===e.view&&g===o&&(g==="main"&&zi[f]?(g="other",d=zi[f]):(g="main",d=f==="approach"?"집 앞 보기":f==="overview"?"전경으로 돌아가기":fi[f]+" 전체 보기"));const m=g==="main"?"":g==="other"?" data-other":' data-detail="'+g+'"';return tn(d,'data-view="'+f+'"'+m,v)}const c=r?a("공터에서 보기","approach","parking",!0):i==="living"?a("소파와 탁자 보기","living","lounge",!0):i==="kitchen"?tn("음식물처리기",'data-card="disposer"')+a("가스 밸브 보기","kitchen","gas",!0):i==="bed"?a("침구 확대","bed","bedding")+tn("난방 조절기",'data-card="heating"')+a("TV 옆면 보기","bed","panel",!0):"",l=r?a("위에서 보기","overview","other"):i==="disposer"?tn("주방 안내",'data-card="kitchen"'):i==="heating"?a("조절기 확대","bed","controllers",!0):tn("이용 안내",'data-card="guide"'),h=i==="bed"?"other":i==="disposer"?"disposer":"main",u=s?a("현관으로 가기","porch"):a(n.action,n.target,h,!c&&i!=="heating");return ar(n.icon,"수북수북 공간 안내",n.title)+`<div class="spot"><strong>${n.lead}</strong><p>${n.detail}</p>
   ${i==="fire"?' <div class="highlight">'+uc+"</div>":""}
   ${i==="entry"?'<div class="highlight">'+hc+"</div>":""}</div>
   ${c?'<div class="closer">'+c+"</div>":""}
   <footer>${l}${u}</footer>`}function zf(i,e){let t=null,n=null,r=!1;function s(o){const a=i.open&&Ur.some(l=>l===n)&&Ur.some(l=>o===l);i.open||(t=document.activeElement),n=o,i.dataset.cardId=o,i.innerHTML=`<div class="paper"><button type="button" class="close" aria-label="닫기" data-close>${ht("close")}</button>${Bf(o,e)}</div>`,i.open||i.showModal(),i.scrollTop=0;const c=a?"[aria-pressed=true]":"#sheet-title";i.querySelector(c).focus({preventScroll:!0})}return i.addEventListener("pointerdown",o=>{r=o.target===i}),i.addEventListener("click",o=>{r&&o.target===i&&i.close(),r=!1}),i.addEventListener("close",()=>{if(i.open)return;n=null,(t?.isConnected&&t.offsetWidth?t:document.querySelector("#model"))?.focus({preventScroll:!0})}),s}const gl="180",kf=0,dc=1,Hf=2,lu=1,cu=2,Pn=3,Kt=0,At=1,Qe=2,Fn=0,Gi=1,Ws=2,pc=3,mc=4,Vf=5,hi=100,Gf=101,Wf=102,Xf=103,qf=104,$f=200,Yf=201,jf=202,Zf=203,ya=204,Ma=205,Jf=206,Kf=207,Qf=208,ed=209,td=210,nd=211,id=212,rd=213,sd=214,Sa=0,wa=1,ba=2,Yi=3,Ea=4,Ta=5,Aa=6,Ca=7,vl=0,od=1,ad=2,$n=0,ld=1,cd=2,hd=3,hu=4,ud=5,fd=6,dd=7,uu=300,ji=301,Zi=302,Ra=303,Pa=304,Vr=306,Xs=1e3,Dn=1001,La=1002,Jt=1003,pd=1004,$r=1005,jt=1006,xo=1007,Un=1008,mn=1009,fu=1010,du=1011,pi=1012,_l=1013,mi=1014,yn=1015,Zn=1016,xl=1017,yl=1018,Ir=1020,Ml=35902,so=35899,pu=1021,oo=1022,Zt=1023,Nr=1026,Fr=1027,Gr=1028,Sl=1029,wl=1030,bl=1031,El=1033,Ds=33776,Us=33777,Is=33778,Ns=33779,Da=35840,Ua=35841,Ia=35842,Na=35843,Fa=36196,Oa=37492,Ba=37496,za=37808,ka=37809,Ha=37810,Va=37811,Ga=37812,Wa=37813,Xa=37814,qa=37815,$a=37816,Ya=37817,ja=37818,Za=37819,Ja=37820,Ka=37821,Qa=36492,el=36494,tl=36495,nl=36283,il=36284,rl=36285,sl=36286,md=3200,gd=3201,Tl=0,vd=1,qn="",Bt="srgb",Ji="srgb-linear",qs="linear",ot="srgb",Si=7680,gc=519,_d=512,xd=513,yd=514,mu=515,Md=516,Sd=517,wd=518,bd=519,vc=35044,Ed=35048,_c="300 es",Mn=2e3,$s=2001;class nr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yo=Math.PI/180,ol=180/Math.PI;function ir(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Td(i,e){return(i%e+e)%e}function Fs(i,e,t){return(1-t)*i+t*e}function Ad(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function lr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Al={clamp:Ze,lerp:Fs,smoothstep:Ad};class ce{constructor(e=0,t=0){ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _i{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3];const d=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*v,w=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const E=Math.sqrt(y),T=Math.atan2(E,p*w);m=Math.sin(m*T)/E,a=Math.sin(a*T)/E}const _=a*w;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),d=c(n/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mo.copy(this).projectOnVector(e),this.sub(Mo)}reflect(e){return this.sub(Mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mo=new U,xc=new _i;class je{constructor(e,t,n,r,s,o,a,c,l){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=r[0],m=r[3],p=r[6],w=r[1],y=r[4],_=r[7],E=r[2],T=r[5],b=r[8];return s[0]=o*v+a*w+c*E,s[3]=o*m+a*y+c*T,s[6]=o*p+a*_+c*b,s[1]=l*v+h*w+u*E,s[4]=l*m+h*y+u*T,s[7]=l*p+h*_+u*b,s[2]=d*v+f*w+g*E,s[5]=d*m+f*y+g*T,s[8]=d*p+f*_+g*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,g=t*u+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(r*l-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=d*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(So.makeScale(e,t)),this}rotate(e){return this.premultiply(So.makeRotation(-e)),this}translate(e,t){return this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const So=new je;function gu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cd(){const i=Ys("canvas");return i.style.display="block",i}const yc={};function Or(i){i in yc||(yc[i]=!0,console.warn(i))}function Rd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Mc=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pd(){const i={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ot&&(r.r=On(r.r),r.g=On(r.g),r.b=On(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(r.r=Wi(r.r),r.g=Wi(r.g),r.b=Wi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===qn?qs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Or("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Or("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ji]:{primaries:e,whitePoint:n,transfer:qs,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}const it=Pd();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let wi;class Ld{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wi===void 0&&(wi=Ys("canvas")),wi.width=e.width,wi.height=e.height;const r=wi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=wi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ys("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=On(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Dd=0;class Cl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(wo(r[o].image)):s.push(wo(r[o]))}else s=wo(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ld.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ud=0;const bo=new U;class Ct extends nr{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,n=Dn,r=Dn,s=jt,o=Un,a=Zt,c=mn,l=Ct.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=ir(),this.name="",this.source=new Cl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xs:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xs:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=uu;Ct.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,n=0,r=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,_=(f+1)/2,E=(p+1)/2,T=(h+d)/4,b=(u+v)/4,A=(g+m)/4;return y>_&&y>E?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=T/n,s=b/n):_>E?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=T/r,s=A/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=b/s,r=A/s),this.set(n,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-v)/w,this.z=(d-h)/w,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Id extends nr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Ct(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Cl(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class It extends Id{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class vu extends Ct{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _u extends Ct{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jn{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,cn):cn.fromBufferAttribute(s,o),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(e.matrixWorld),this.union(Yr)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),jr.subVectors(this.max,cr),bi.subVectors(e.a,cr),Ei.subVectors(e.b,cr),Ti.subVectors(e.c,cr),Bn.subVectors(Ei,bi),zn.subVectors(Ti,Ei),ti.subVectors(bi,Ti);let t=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-ti.z,ti.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,ti.z,0,-ti.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-ti.y,ti.x,0];return!Eo(t,bi,Ei,Ti,jr)||(t=[1,0,0,0,1,0,0,0,1],!Eo(t,bi,Ei,Ti,jr))?!1:(Zr.crossVectors(Bn,zn),t=[Zr.x,Zr.y,Zr.z],Eo(t,bi,Ei,Ti,jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const En=[new U,new U,new U,new U,new U,new U,new U,new U],cn=new U,Yr=new Jn,bi=new U,Ei=new U,Ti=new U,Bn=new U,zn=new U,ti=new U,cr=new U,jr=new U,Zr=new U,ni=new U;function Eo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ni.fromArray(i,s);const a=r.x*Math.abs(ni.x)+r.y*Math.abs(ni.y)+r.z*Math.abs(ni.z),c=e.dot(ni),l=t.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Nd=new Jn,hr=new U,To=new U;class Yn{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Nd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);const t=hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(hr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(To.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(To)),this.expandByPoint(hr.copy(e.center).sub(To))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Tn=new U,Ao=new U,Jr=new U,kn=new U,Co=new U,Kr=new U,Ro=new U;class xu{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ao.copy(e).add(t).multiplyScalar(.5),Jr.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(Ao);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Jr),a=kn.dot(this.direction),c=-kn.dot(Jr),l=kn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ao).addScaledVector(Jr,d),f}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);const n=Tn.dot(this.direction),r=Tn.dot(Tn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,r,s){Co.subVectors(t,e),Kr.subVectors(n,e),Ro.crossVectors(Co,Kr);let o=this.direction.dot(Ro),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,e);const c=a*this.direction.dot(Kr.crossVectors(kn,Kr));if(c<0)return null;const l=a*this.direction.dot(Co.cross(kn));if(l<0||c+l>o)return null;const h=-a*kn.dot(Ro);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,n,r,s,o,a,c,l,h,u,d,f,g,v,m){rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,h,u,d,f,g,v,m)}set(e,t,n,r,s,o,a,c,l,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Ai.setFromMatrixColumn(e,0).length(),s=1/Ai.setFromMatrixColumn(e,1).length(),o=1/Ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=o*h,f=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*h,f=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fd,e,Od)}lookAt(e,t,n){const r=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Hn.crossVectors(n,$t),Hn.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Hn.crossVectors(n,$t)),Hn.normalize(),Qr.crossVectors($t,Hn),r[0]=Hn.x,r[4]=Qr.x,r[8]=$t.x,r[1]=Hn.y,r[5]=Qr.y,r[9]=$t.y,r[2]=Hn.z,r[6]=Qr.z,r[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],w=n[3],y=n[7],_=n[11],E=n[15],T=r[0],b=r[4],A=r[8],M=r[12],x=r[1],C=r[5],L=r[9],I=r[13],B=r[2],k=r[6],X=r[10],F=r[14],z=r[3],Y=r[7],se=r[11],ae=r[15];return s[0]=o*T+a*x+c*B+l*z,s[4]=o*b+a*C+c*k+l*Y,s[8]=o*A+a*L+c*X+l*se,s[12]=o*M+a*I+c*F+l*ae,s[1]=h*T+u*x+d*B+f*z,s[5]=h*b+u*C+d*k+f*Y,s[9]=h*A+u*L+d*X+f*se,s[13]=h*M+u*I+d*F+f*ae,s[2]=g*T+v*x+m*B+p*z,s[6]=g*b+v*C+m*k+p*Y,s[10]=g*A+v*L+m*X+p*se,s[14]=g*M+v*I+m*F+p*ae,s[3]=w*T+y*x+_*B+E*z,s[7]=w*b+y*C+_*k+E*Y,s[11]=w*A+y*L+_*X+E*se,s[15]=w*M+y*I+_*F+E*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*a*d+n*l*d+r*a*f-n*c*f)+v*(+t*c*f-t*l*d+s*o*d-r*o*f+r*l*h-s*c*h)+m*(+t*l*u-t*a*f-s*o*u+n*o*f+s*a*h-n*l*h)+p*(-r*a*h-t*c*u+t*a*d+r*o*u-n*o*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],w=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,y=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,_=h*v*l-g*u*l+g*a*f-o*v*f-h*a*p+o*u*p,E=g*u*c-h*v*c-g*a*d+o*v*d+h*a*m-o*u*m,T=t*w+n*y+r*_+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/T;return e[0]=w*b,e[1]=(v*d*s-u*m*s-v*r*f+n*m*f+u*r*p-n*d*p)*b,e[2]=(a*m*s-v*c*s+v*r*l-n*m*l-a*r*p+n*c*p)*b,e[3]=(u*c*s-a*d*s-u*r*l+n*d*l+a*r*f-n*c*f)*b,e[4]=y*b,e[5]=(h*m*s-g*d*s+g*r*f-t*m*f-h*r*p+t*d*p)*b,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*b,e[7]=(o*d*s-h*c*s+h*r*l-t*d*l-o*r*f+t*c*f)*b,e[8]=_*b,e[9]=(g*u*s-h*v*s-g*n*f+t*v*f+h*n*p-t*u*p)*b,e[10]=(o*v*s-g*a*s+g*n*l-t*v*l-o*n*p+t*a*p)*b,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*f-t*a*f)*b,e[12]=E*b,e[13]=(h*v*r-g*u*r+g*n*d-t*v*d-h*n*m+t*u*m)*b,e[14]=(g*a*r-o*v*r-g*n*c+t*v*c+o*n*m-t*a*m)*b,e[15]=(o*u*r-h*a*r+h*n*c-t*u*c-o*n*d+t*a*d)*b,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,g=s*u,v=o*h,m=o*u,p=a*u,w=c*l,y=c*h,_=c*u,E=n.x,T=n.y,b=n.z;return r[0]=(1-(v+p))*E,r[1]=(f+_)*E,r[2]=(g-y)*E,r[3]=0,r[4]=(f-_)*T,r[5]=(1-(d+p))*T,r[6]=(m+w)*T,r[7]=0,r[8]=(g+y)*b,r[9]=(m-w)*b,r[10]=(1-(d+v))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Ai.set(r[0],r[1],r[2]).length();const o=Ai.set(r[4],r[5],r[6]).length(),a=Ai.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],hn.copy(this);const l=1/s,h=1/o,u=1/a;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,t.setFromRotationMatrix(hn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Mn,c=!1){const l=this.elements,h=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r);let g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===Mn)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===$s)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Mn,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r);let g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===Mn)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===$s)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ai=new U,hn=new rt,Fd=new U(0,0,0),Od=new U(1,1,1),Hn=new U,Qr=new U,$t=new U,wc=new rt,bc=new _i;class Wt{constructor(e=0,t=0,n=0,r=Wt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bc.setFromEuler(this),this.setFromQuaternion(bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wt.DEFAULT_ORDER="XYZ";class yu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Bd=0;const Ec=new U,Ci=new _i,An=new rt,es=new U,ur=new U,zd=new U,kd=new _i,Tc=new U(1,0,0),Ac=new U(0,1,0),Cc=new U(0,0,1),Rc={type:"added"},Hd={type:"removed"},Ri={type:"childadded",child:null},Po={type:"childremoved",child:null};class wt extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new U,t=new Wt,n=new _i,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new je}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(Tc,e)}rotateY(e){return this.rotateOnAxis(Ac,e)}rotateZ(e){return this.rotateOnAxis(Cc,e)}translateOnAxis(e,t){return Ec.copy(e).applyQuaternion(this.quaternion),this.position.add(Ec.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tc,e)}translateY(e){return this.translateOnAxis(Ac,e)}translateZ(e){return this.translateOnAxis(Cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?es.copy(e):es.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(ur,es,this.up):An.lookAt(es,ur,this.up),this.quaternion.setFromRotationMatrix(An),r&&(An.extractRotation(r.matrixWorld),Ci.setFromRotationMatrix(An),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rc),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hd),Po.child=e,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rc),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,zd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,kd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}wt.DEFAULT_UP=new U(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new U,Cn=new U,Lo=new U,Rn=new U,Pi=new U,Li=new U,Pc=new U,Do=new U,Uo=new U,Io=new U,No=new lt,Fo=new lt,Oo=new lt;class dn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),un.subVectors(e,t),r.cross(un);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){un.subVectors(r,t),Cn.subVectors(n,t),Lo.subVectors(e,t);const o=un.dot(un),a=un.dot(Cn),c=un.dot(Lo),l=Cn.dot(Cn),h=Cn.dot(Lo),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Rn.x),c.addScaledVector(o,Rn.y),c.addScaledVector(a,Rn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return No.setScalar(0),Fo.setScalar(0),Oo.setScalar(0),No.fromBufferAttribute(e,t),Fo.fromBufferAttribute(e,n),Oo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(No,s.x),o.addScaledVector(Fo,s.y),o.addScaledVector(Oo,s.z),o}static isFrontFacing(e,t,n,r){return un.subVectors(n,t),Cn.subVectors(e,t),un.cross(Cn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),un.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return dn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Pi.subVectors(r,n),Li.subVectors(s,n),Do.subVectors(e,n);const c=Pi.dot(Do),l=Li.dot(Do);if(c<=0&&l<=0)return t.copy(n);Uo.subVectors(e,r);const h=Pi.dot(Uo),u=Li.dot(Uo);if(h>=0&&u<=h)return t.copy(r);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Pi,o);Io.subVectors(e,s);const f=Pi.dot(Io),g=Li.dot(Io);if(g>=0&&f<=g)return t.copy(s);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Li,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Pc.subVectors(s,r),a=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(Pc,a);const p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(Pi,o).addScaledVector(Li,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},ts={h:0,s:0,l:0};function Bo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=it.workingColorSpace){if(e=Td(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Bo(o,s,e+1/3),this.g=Bo(o,s,e),this.b=Bo(o,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Bt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const n=Mu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return it.workingToColorSpace(Dt.copy(this),e),Math.round(Ze(Dt.r*255,0,255))*65536+Math.round(Ze(Dt.g*255,0,255))*256+Math.round(Ze(Dt.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Dt.copy(this),t);const n=Dt.r,r=Dt.g,s=Dt.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Bt){it.workingToColorSpace(Dt.copy(this),e);const t=Dt.r,n=Dt.g,r=Dt.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(ts);const n=Fs(Vn.h,ts.h,t),r=Fs(Vn.s,ts.s,t),s=Fs(Vn.l,ts.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dt=new qe;qe.NAMES=Mu;let Vd=0;class Kn extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=Gi,this.side=Kt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=Ma,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(n.blending=this.blending),this.side!==Kt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Ma&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Sn extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new U,ns=new ce;let Gd=0;class Pt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vc,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.applyMatrix3(e),this.setXY(t,ns.x,ns.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=lr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),r=Vt(r,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vc&&(e.usage=this.usage),e}}class Su extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class wu extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ye extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Wd=0;const nn=new rt,zo=new wt,Di=new U,Yt=new Jn,fr=new Jn,Tt=new U;class _t extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gu(e)?wu:Su)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return zo.lookAt(e),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Yt.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(Yt.min,fr.min),Yt.expandByPoint(Tt),Tt.addVectors(Yt.max,fr.max),Yt.expandByPoint(Tt)):(Yt.expandByPoint(fr.min),Yt.expandByPoint(fr.max))}Yt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Tt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Tt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Tt.fromBufferAttribute(a,l),c&&(Di.fromBufferAttribute(e,l),Tt.add(Di)),r=Math.max(r,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new U,c[A]=new U;const l=new U,h=new U,u=new U,d=new ce,f=new ce,g=new ce,v=new U,m=new U;function p(A,M,x){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,x),d.fromBufferAttribute(s,A),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,x),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[A].add(v),a[M].add(v),a[x].add(v),c[A].add(m),c[M].add(m),c[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let A=0,M=w.length;A<M;++A){const x=w[A],C=x.start,L=x.count;for(let I=C,B=C+L;I<B;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const y=new U,_=new U,E=new U,T=new U;function b(A){E.fromBufferAttribute(r,A),T.copy(E);const M=a[A];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(T,M);const C=_.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,C)}for(let A=0,M=w.length;A<M;++A){const x=w[A],C=x.start,L=x.count;for(let I=C,B=C+L;I<B;I+=3)b(e.getX(I+0)),b(e.getX(I+1)),b(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new U,s=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Pt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _t,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lc=new rt,ii=new xu,is=new Yn,Dc=new U,rs=new U,ss=new U,os=new U,ko=new U,as=new U,Uc=new U,ls=new U;class pt extends wt{constructor(e=new _t,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){as.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(ko.fromBufferAttribute(u,e),o?as.addScaledVector(ko,h):as.addScaledVector(ko.sub(t),h))}t.add(as)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere),is.applyMatrix4(s),ii.copy(e.ray).recast(e.near),!(is.containsPoint(ii.origin)===!1&&(ii.intersectSphere(is,Dc)===null||ii.origin.distanceToSquared(Dc)>(e.far-e.near)**2))&&(Lc.copy(s).invert(),ii.copy(e.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ii)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=w,E=y;_<E;_+=3){const T=a.getX(_),b=a.getX(_+1),A=a.getX(_+2);r=cs(this,p,e,n,l,h,u,T,b,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const w=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);r=cs(this,o,e,n,l,h,u,w,y,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=w,E=y;_<E;_+=3){const T=_,b=_+1,A=_+2;r=cs(this,p,e,n,l,h,u,T,b,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const w=m,y=m+1,_=m+2;r=cs(this,o,e,n,l,h,u,w,y,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Xd(i,e,t,n,r,s,o,a){let c;if(e.side===At?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Kt,a),c===null)return null;ls.copy(a),ls.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ls);return l<t.near||l>t.far?null:{distance:l,point:ls.clone(),object:i}}function cs(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,rs),i.getVertexPosition(c,ss),i.getVertexPosition(l,os);const h=Xd(i,e,t,n,rs,ss,os,Uc);if(h){const u=new U;dn.getBarycoord(Uc,rs,ss,os,u),r&&(h.uv=dn.getInterpolatedAttribute(r,a,c,l,u,new ce)),s&&(h.uv1=dn.getInterpolatedAttribute(s,a,c,l,u,new ce)),o&&(h.normal=dn.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new U,materialIndex:0};dn.getNormal(rs,ss,os,d.normal),h.face=d,h.barycoord=u}return h}class wn extends _t{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2));function g(v,m,p,w,y,_,E,T,b,A,M){const x=_/b,C=E/A,L=_/2,I=E/2,B=T/2,k=b+1,X=A+1;let F=0,z=0;const Y=new U;for(let se=0;se<X;se++){const ae=se*C-I;for(let ye=0;ye<k;ye++){const Ie=ye*x-L;Y[v]=Ie*w,Y[m]=ae*y,Y[p]=B,l.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[p]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(ye/b),u.push(1-se/A),F+=1}}for(let se=0;se<A;se++)for(let ae=0;ae<b;ae++){const ye=d+ae+k*se,Ie=d+ae+k*(se+1),Be=d+(ae+1)+k*(se+1),ze=d+(ae+1)+k*se;c.push(ye,Ie,ze),c.push(Ie,Be,ze),z+=6}a.addGroup(f,z,M),f+=z,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ki(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ot(i){const e={};for(let t=0;t<i.length;t++){const n=Ki(i[t]);for(const r in n)e[r]=n[r]}return e}function qd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const $d={clone:Ki,merge:Ot};var Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rt extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Eu extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new U,Ic=new ce,Nc=new ce;class Ut extends Eu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ol*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ol*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,Ic,Nc),t.subVectors(Nc,Ic)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(yo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ui=-90,Ii=1;class Zd extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ut(Ui,Ii,e,t);r.layers=this.layers,this.add(r);const s=new Ut(Ui,Ii,e,t);s.layers=this.layers,this.add(s);const o=new Ut(Ui,Ii,e,t);o.layers=this.layers,this.add(o);const a=new Ut(Ui,Ii,e,t);a.layers=this.layers,this.add(a);const c=new Ut(Ui,Ii,e,t);c.layers=this.layers,this.add(c);const l=new Ut(Ui,Ii,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Tu extends Ct{constructor(e=[],t=ji,n,r,s,o,a,c,l,h){super(e,t,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jd extends It{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wn(5,5,5),s=new Rt({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:Fn});s.uniforms.tEquirect.value=t;const o=new pt(r,s),a=t.minFilter;return t.minFilter===Un&&(t.minFilter=jt),new Zd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class sn extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kd={type:"move"};class Ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Rl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new Rl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Au extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wt,this.environmentIntensity=1,this.environmentRotation=new Wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Pl extends Ct{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Jt,h=Jt,u,d){super(null,o,a,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jn extends Pt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ni=new rt,Fc=new rt,hs=[],Oc=new Jn,Qd=new rt,dr=new pt,pr=new Yn;class ao extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Qd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),Oc.copy(e.boundingBox).applyMatrix4(Ni),this.boundingBox.union(Oc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),pr.copy(e.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),e.ray.intersectsSphere(pr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ni),Fc.multiplyMatrices(n,Ni),dr.matrixWorld=Fc,dr.raycast(e,hs);for(let o=0,a=hs.length;o<a;o++){const c=hs[o];c.instanceId=s,c.object=this,t.push(c)}hs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pl(new Float32Array(r*this.count),r,this.count,Gr,yn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vo=new U,ep=new U,tp=new je;class li{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Vo.subVectors(n,t).cross(ep.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Vo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||tp.getNormalMatrix(e),r=this.coplanarPoint(Vo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new Yn,np=new ce(.5,.5),us=new U;class lo{constructor(e=new li,t=new li,n=new li,r=new li,s=new li,o=new li){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],v=s[9],m=s[10],p=s[11],w=s[12],y=s[13],_=s[14],E=s[15];if(r[0].setComponents(l-o,f-h,p-g,E-w).normalize(),r[1].setComponents(l+o,f+h,p+g,E+w).normalize(),r[2].setComponents(l+a,f+u,p+v,E+y).normalize(),r[3].setComponents(l-a,f-u,p-v,E-y).normalize(),n)r[4].setComponents(c,d,m,_).normalize(),r[5].setComponents(l-c,f-d,p-m,E-_).normalize();else if(r[4].setComponents(l-c,f-d,p-m,E-_).normalize(),t===Mn)r[5].setComponents(l+c,f+d,p+m,E+_).normalize();else if(t===$s)r[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){ri.center.set(0,0,0);const t=np.distanceTo(e.center);return ri.radius=.7071067811865476+t,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(us.x=r.normal.x>0?e.max.x:e.min.x,us.y=r.normal.y>0?e.max.y:e.min.y,us.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(us)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cu extends Kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const js=new U,Zs=new U,Bc=new rt,mr=new xu,fs=new Yn,Go=new U,zc=new U;class ip extends wt{constructor(e=new _t,t=new Cu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)js.fromBufferAttribute(t,r-1),Zs.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=js.distanceTo(Zs);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(r),fs.radius+=s,e.ray.intersectsSphere(fs)===!1)return;Bc.copy(r).invert(),mr.copy(e.ray).applyMatrix4(Bc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=h.getX(v),w=h.getX(v+1),y=ds(this,e,mr,c,p,w,v);y&&t.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=ds(this,e,mr,c,v,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=ds(this,e,mr,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=ds(this,e,mr,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ds(i,e,t,n,r,s,o){const a=i.geometry.attributes.position;if(js.fromBufferAttribute(a,r),Zs.fromBufferAttribute(a,s),t.distanceSqToSegment(js,Zs,Go,zc)>n)return;Go.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Go);if(!(l<e.near||l>e.far))return{distance:l,point:zc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const kc=new U,Hc=new U;class Ll extends ip{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)kc.fromBufferAttribute(t,r),Hc.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+kc.distanceTo(Hc);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qi extends Ct{constructor(e,t,n=mi,r,s,o,a=Jt,c=Jt,l,h=Nr,u=1){if(h!==Nr&&h!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ru extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Dl extends _t{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],c=[],l=new U,h=new ce;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ul extends _t{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;w(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(f,2));function w(){const _=new U,E=new U;let T=0;const b=(t-e)/n;for(let A=0;A<=s;A++){const M=[],x=A/s,C=x*(t-e)+e;for(let L=0;L<=r;L++){const I=L/r,B=I*c+a,k=Math.sin(B),X=Math.cos(B);E.x=C*k,E.y=-x*n+m,E.z=C*X,u.push(E.x,E.y,E.z),_.set(k,b,X).normalize(),d.push(_.x,_.y,_.z),f.push(I,1-x),M.push(g++)}v.push(M)}for(let A=0;A<r;A++)for(let M=0;M<s;M++){const x=v[M][A],C=v[M+1][A],L=v[M+1][A+1],I=v[M][A+1];(e>0||M!==0)&&(h.push(x,C,I),T+=3),(t>0||M!==s-1)&&(h.push(C,L,I),T+=3)}l.addGroup(p,T,0),p+=T}function y(_){const E=g,T=new ce,b=new U;let A=0;const M=_===!0?e:t,x=_===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;const C=g;for(let L=0;L<=r;L++){const B=L/r*c+a,k=Math.cos(B),X=Math.sin(B);b.x=M*X,b.y=m*x,b.z=M*k,u.push(b.x,b.y,b.z),d.push(0,x,0),T.x=k*.5+.5,T.y=X*.5*x+.5,f.push(T.x,T.y),g++}for(let L=0;L<r;L++){const I=E+L,B=C+L;_===!0?h.push(B,B+1,I):h.push(B+1,B,I),A+=3}l.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class co extends _t{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new Ye(s,3)),this.setAttribute("normal",new Ye(s.slice(),3)),this.setAttribute("uv",new Ye(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const y=new U,_=new U,E=new U;for(let T=0;T<t.length;T+=3)f(t[T+0],y),f(t[T+1],_),f(t[T+2],E),c(y,_,E,w)}function c(w,y,_,E){const T=E+1,b=[];for(let A=0;A<=T;A++){b[A]=[];const M=w.clone().lerp(_,A/T),x=y.clone().lerp(_,A/T),C=T-A;for(let L=0;L<=C;L++)L===0&&A===T?b[A][L]=M:b[A][L]=M.clone().lerp(x,L/C)}for(let A=0;A<T;A++)for(let M=0;M<2*(T-A)-1;M++){const x=Math.floor(M/2);M%2===0?(d(b[A][x+1]),d(b[A+1][x]),d(b[A][x])):(d(b[A][x+1]),d(b[A+1][x+1]),d(b[A+1][x]))}}function l(w){const y=new U;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(w),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function h(){const w=new U;for(let y=0;y<s.length;y+=3){w.x=s[y+0],w.y=s[y+1],w.z=s[y+2];const _=m(w)/2/Math.PI+.5,E=p(w)/Math.PI+.5;o.push(_,1-E)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){const y=o[w+0],_=o[w+2],E=o[w+4],T=Math.max(y,_,E),b=Math.min(y,_,E);T>.9&&b<.1&&(y<.2&&(o[w+0]+=1),_<.2&&(o[w+2]+=1),E<.2&&(o[w+4]+=1))}}function d(w){s.push(w.x,w.y,w.z)}function f(w,y){const _=w*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){const w=new U,y=new U,_=new U,E=new U,T=new ce,b=new ce,A=new ce;for(let M=0,x=0;M<s.length;M+=9,x+=6){w.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),T.set(o[x+0],o[x+1]),b.set(o[x+2],o[x+3]),A.set(o[x+4],o[x+5]),E.copy(w).add(y).add(_).divideScalar(3);const C=m(E);v(T,x+0,w,C),v(b,x+2,y,C),v(A,x+4,_,C)}}function v(w,y,_,E){E<0&&w.x===1&&(o[y]=w.x-1),_.x===0&&_.z===0&&(o[y]=E/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.vertices,e.indices,e.radius,e.details)}}class ho extends co{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ho(e.radius,e.detail)}}class bn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const h=n[r],d=n[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ce:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,r=[],s=[],o=[],a=new U,c=new rt;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ze(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Ze(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Il extends bn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ce){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class rp extends Il{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Nl(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const ps=new U,Wo=new Nl,Xo=new Nl,qo=new Nl;class Pu extends bn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(ps.subVectors(r[0],r[1]).add(r[0]),l=ps);const u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(ps.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ps),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Wo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),Xo.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),qo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Wo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Xo.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),qo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Wo.calc(c),Xo.calc(c),qo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Vc(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function sp(i,e){const t=1-i;return t*t*e}function op(i,e){return 2*(1-i)*i*e}function ap(i,e){return i*i*e}function Rr(i,e,t,n){return sp(i,e)+op(i,t)+ap(i,n)}function lp(i,e){const t=1-i;return t*t*t*e}function cp(i,e){const t=1-i;return 3*t*t*i*e}function hp(i,e){return 3*(1-i)*i*i*e}function up(i,e){return i*i*i*e}function Pr(i,e,t,n,r){return lp(i,e)+cp(i,t)+hp(i,n)+up(i,r)}class Lu extends bn{constructor(e=new ce,t=new ce,n=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ce){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,r.x,s.x,o.x,a.x),Pr(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fp extends bn{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,r.x,s.x,o.x,a.x),Pr(e,r.y,s.y,o.y,a.y),Pr(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Du extends bn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dp extends bn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uu extends bn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Rr(e,r.x,s.x,o.x),Rr(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Iu extends bn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Rr(e,r.x,s.x,o.x),Rr(e,r.y,s.y,o.y),Rr(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nu extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Vc(a,c.x,l.x,h.x,u.x),Vc(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ce().fromArray(r))}return this}}var Js=Object.freeze({__proto__:null,ArcCurve:rp,CatmullRomCurve3:Pu,CubicBezierCurve:Lu,CubicBezierCurve3:fp,EllipseCurve:Il,LineCurve:Du,LineCurve3:dp,QuadraticBezierCurve:Uu,QuadraticBezierCurve3:Iu,SplineCurve:Nu});class pp extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Js[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new Js[r.type]().fromJSON(r))}return this}}class al extends pp{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Du(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new Uu(this.currentPoint.clone(),new ce(e,t),new ce(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new Lu(this.currentPoint.clone(),new ce(e,t),new ce(n,r),new ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Nu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){const l=new Il(e,t,n,r,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Fl extends al{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new al().fromJSON(r))}return this}}function mp(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=Fu(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=yp(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<r;d+=t){const f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Br(s,o,t,a,c,l,0),o}function Fu(i,e,t,n,r){let s;if(r===Lp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Gc(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Gc(o/n|0,i[o],i[o+1],s);return s&&er(s,s.next)&&(kr(s),s=s.next),s}function gi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(er(t,t.next)||vt(t.prev,t,t.next)===0)){if(kr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Br(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Ep(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?vp(i,n,r,s):gp(i)){e.push(c.i,i.i,l.i),kr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=_p(gi(i),e),Br(i,e,t,n,r,s,2)):o===2&&xp(i,e,t,n,r,s):Br(gi(i),e,t,n,r,s,1);break}}}function gp(i){const e=i.prev,t=i,n=i.next;if(vt(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(r,s,o),u=Math.min(a,c,l),d=Math.max(r,s,o),f=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Er(r,a,s,c,o,l,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vp(i,e,t,n){const r=i.prev,s=i,o=i.next;if(vt(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),v=Math.max(a,c,l),m=Math.max(h,u,d),p=ll(f,g,e,t,n),w=ll(v,m,e,t,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=w;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Er(a,h,c,u,l,d,y.x,y.y)&&vt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Er(a,h,c,u,l,d,_.x,_.y)&&vt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Er(a,h,c,u,l,d,y.x,y.y)&&vt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=w;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Er(a,h,c,u,l,d,_.x,_.y)&&vt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function _p(i,e){let t=i;do{const n=t.prev,r=t.next.next;!er(n,r)&&Bu(n,t,t.next,r)&&zr(n,r)&&zr(r,n)&&(e.push(n.i,t.i,r.i),kr(t),kr(t.next),t=i=r),t=t.next}while(t!==i);return gi(t)}function xp(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cp(o,a)){let c=zu(o,a);o=gi(o,o.next),c=gi(c,c.next),Br(o,e,t,n,r,s,0),Br(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function yp(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=Fu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Ap(l))}r.sort(Mp);for(let s=0;s<r.length;s++)t=Sp(r[s],t);return t}function Mp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Sp(i,e){const t=wp(i,e);if(!t)return e;const n=zu(t,i);return gi(n,n.next),gi(t,t.next)}function wp(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(er(i,t))return t;do{if(er(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ou(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){const u=Math.abs(r-t.y)/(n-t.x);zr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&bp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function bp(i,e){return vt(i.prev,i,e.prev)<0&&vt(e.next,i,i.next)<0}function Ep(i,e,t,n){let r=i;do r.z===0&&(r.z=ll(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Tp(r)}function Tp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function ll(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ap(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ou(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Er(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Ou(i,e,t,n,r,s,o,a)}function Cp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Rp(i,e)&&(zr(i,e)&&zr(e,i)&&Pp(i,e)&&(vt(i.prev,i,e.prev)||vt(i,e.prev,e))||er(i,e)&&vt(i.prev,i,i.next)>0&&vt(e.prev,e,e.next)>0)}function vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function er(i,e){return i.x===e.x&&i.y===e.y}function Bu(i,e,t,n){const r=gs(vt(i,e,t)),s=gs(vt(i,e,n)),o=gs(vt(t,n,i)),a=gs(vt(t,n,e));return!!(r!==s&&o!==a||r===0&&ms(i,t,e)||s===0&&ms(i,n,e)||o===0&&ms(t,i,n)||a===0&&ms(t,e,n))}function ms(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function gs(i){return i>0?1:i<0?-1:0}function Rp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zr(i,e){return vt(i.prev,i,i.next)<0?vt(i,e,i.next)>=0&&vt(i,i.prev,e)>=0:vt(i,e,i.prev)<0||vt(i,i.next,e)<0}function Pp(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zu(i,e){const t=cl(i.i,i.x,i.y),n=cl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Gc(i,e,t,n){const r=cl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Dp{static triangulate(e,t,n=2){return mp(e,t,n)}}class In{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return In.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Wc(e),Xc(n,e);let o=e.length;t.forEach(Wc);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Xc(n,t[c]);const a=Dp.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Wc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ol extends _t{constructor(e=new Fl([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Ye(r,3)),this.setAttribute("uv",new Ye(s,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:Up;let y,_=!1,E,T,b,A;p&&(y=p.getSpacedPoints(h),_=!0,d=!1,E=p.computeFrenetFrames(h,!1),T=new U,b=new U,A=new U),d||(m=0,f=0,g=0,v=0);const M=a.extractPoints(l);let x=M.shape;const C=M.holes;if(!In.isClockWise(x)){x=x.reverse();for(let ee=0,H=C.length;ee<H;ee++){const j=C[ee];In.isClockWise(j)&&(C[ee]=j.reverse())}}function I(ee){const j=10000000000000001e-36;let Q=ee[0];for(let de=1;de<=ee.length;de++){const te=de%ee.length,re=ee[te],He=re.x-Q.x,Fe=re.y-Q.y,P=He*He+Fe*Fe,S=Math.max(Math.abs(re.x),Math.abs(re.y),Math.abs(Q.x),Math.abs(Q.y)),N=j*S*S;if(P<=N){ee.splice(te,1),de--;continue}Q=re}}I(x),C.forEach(I);const B=C.length,k=x;for(let ee=0;ee<B;ee++){const H=C[ee];x=x.concat(H)}function X(ee,H,j){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(H,j)}const F=x.length;function z(ee,H,j){let Q,de,te;const re=ee.x-H.x,He=ee.y-H.y,Fe=j.x-ee.x,P=j.y-ee.y,S=re*re+He*He,N=re*P-He*Fe;if(Math.abs(N)>Number.EPSILON){const q=Math.sqrt(S),$=Math.sqrt(Fe*Fe+P*P),W=H.x-He/q,me=H.y+re/q,oe=j.x-P/$,be=j.y+Fe/$,Ae=((oe-W)*P-(be-me)*Fe)/(re*P-He*Fe);Q=W+re*Ae-ee.x,de=me+He*Ae-ee.y;const ue=Q*Q+de*de;if(ue<=2)return new ce(Q,de);te=Math.sqrt(ue/2)}else{let q=!1;re>Number.EPSILON?Fe>Number.EPSILON&&(q=!0):re<-Number.EPSILON?Fe<-Number.EPSILON&&(q=!0):Math.sign(He)===Math.sign(P)&&(q=!0),q?(Q=-He,de=re,te=Math.sqrt(S)):(Q=re,de=He,te=Math.sqrt(S/2))}return new ce(Q/te,de/te)}const Y=[];for(let ee=0,H=k.length,j=H-1,Q=ee+1;ee<H;ee++,j++,Q++)j===H&&(j=0),Q===H&&(Q=0),Y[ee]=z(k[ee],k[j],k[Q]);const se=[];let ae,ye=Y.concat();for(let ee=0,H=B;ee<H;ee++){const j=C[ee];ae=[];for(let Q=0,de=j.length,te=de-1,re=Q+1;Q<de;Q++,te++,re++)te===de&&(te=0),re===de&&(re=0),ae[Q]=z(j[Q],j[te],j[re]);se.push(ae),ye=ye.concat(ae)}let Ie;if(m===0)Ie=In.triangulateShape(k,C);else{const ee=[],H=[];for(let j=0;j<m;j++){const Q=j/m,de=f*Math.cos(Q*Math.PI/2),te=g*Math.sin(Q*Math.PI/2)+v;for(let re=0,He=k.length;re<He;re++){const Fe=X(k[re],Y[re],te);Me(Fe.x,Fe.y,-de),Q===0&&ee.push(Fe)}for(let re=0,He=B;re<He;re++){const Fe=C[re];ae=se[re];const P=[];for(let S=0,N=Fe.length;S<N;S++){const q=X(Fe[S],ae[S],te);Me(q.x,q.y,-de),Q===0&&P.push(q)}Q===0&&H.push(P)}}Ie=In.triangulateShape(ee,H)}const Be=Ie.length,ze=g+v;for(let ee=0;ee<F;ee++){const H=d?X(x[ee],ye[ee],ze):x[ee];_?(b.copy(E.normals[0]).multiplyScalar(H.x),T.copy(E.binormals[0]).multiplyScalar(H.y),A.copy(y[0]).add(b).add(T),Me(A.x,A.y,A.z)):Me(H.x,H.y,0)}for(let ee=1;ee<=h;ee++)for(let H=0;H<F;H++){const j=d?X(x[H],ye[H],ze):x[H];_?(b.copy(E.normals[ee]).multiplyScalar(j.x),T.copy(E.binormals[ee]).multiplyScalar(j.y),A.copy(y[ee]).add(b).add(T),Me(A.x,A.y,A.z)):Me(j.x,j.y,u/h*ee)}for(let ee=m-1;ee>=0;ee--){const H=ee/m,j=f*Math.cos(H*Math.PI/2),Q=g*Math.sin(H*Math.PI/2)+v;for(let de=0,te=k.length;de<te;de++){const re=X(k[de],Y[de],Q);Me(re.x,re.y,u+j)}for(let de=0,te=C.length;de<te;de++){const re=C[de];ae=se[de];for(let He=0,Fe=re.length;He<Fe;He++){const P=X(re[He],ae[He],Q);_?Me(P.x,P.y+y[h-1].y,y[h-1].x+j):Me(P.x,P.y,u+j)}}}K(),ne();function K(){const ee=r.length/3;if(d){let H=0,j=F*H;for(let Q=0;Q<Be;Q++){const de=Ie[Q];we(de[2]+j,de[1]+j,de[0]+j)}H=h+m*2,j=F*H;for(let Q=0;Q<Be;Q++){const de=Ie[Q];we(de[0]+j,de[1]+j,de[2]+j)}}else{for(let H=0;H<Be;H++){const j=Ie[H];we(j[2],j[1],j[0])}for(let H=0;H<Be;H++){const j=Ie[H];we(j[0]+F*h,j[1]+F*h,j[2]+F*h)}}n.addGroup(ee,r.length/3-ee,0)}function ne(){const ee=r.length/3;let H=0;xe(k,H),H+=k.length;for(let j=0,Q=C.length;j<Q;j++){const de=C[j];xe(de,H),H+=de.length}n.addGroup(ee,r.length/3-ee,1)}function xe(ee,H){let j=ee.length;for(;--j>=0;){const Q=j;let de=j-1;de<0&&(de=ee.length-1);for(let te=0,re=h+m*2;te<re;te++){const He=F*te,Fe=F*(te+1),P=H+Q+He,S=H+de+He,N=H+de+Fe,q=H+Q+Fe;Te(P,S,N,q)}}}function Me(ee,H,j){c.push(ee),c.push(H),c.push(j)}function we(ee,H,j){_e(ee),_e(H),_e(j);const Q=r.length/3,de=w.generateTopUV(n,r,Q-3,Q-2,Q-1);D(de[0]),D(de[1]),D(de[2])}function Te(ee,H,j,Q){_e(ee),_e(H),_e(Q),_e(H),_e(j),_e(Q);const de=r.length/3,te=w.generateSideWallUV(n,r,de-6,de-3,de-2,de-1);D(te[0]),D(te[1]),D(te[3]),D(te[1]),D(te[2]),D(te[3])}function _e(ee){r.push(c[ee*3+0]),r.push(c[ee*3+1]),r.push(c[ee*3+2])}function D(ee){s.push(ee.x),s.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ip(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Js[r.type]().fromJSON(r)),new Ol(n,e.options)}}const Up={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],h=e[r*3+1];return[new ce(s,o),new ce(a,c),new ce(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[r*3],f=e[r*3+1],g=e[r*3+2],v=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ce(o,1-c),new ce(l,1-u),new ce(d,1-g),new ce(v,1-p)]:[new ce(a,1-c),new ce(h,1-u),new ce(f,1-g),new ce(m,1-p)]}};function Ip(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Bl extends co{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bl(e.radius,e.detail)}}class zl extends _t{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ze(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],h=1/t,u=new U,d=new ce,f=new U,g=new U,v=new U;let m=0,p=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:m=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let w=0;w<=t;w++){const y=n+w*h*r,_=Math.sin(y),E=Math.cos(y);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*_,u.y=e[T].y,u.z=e[T].x*E,o.push(u.x,u.y,u.z),d.x=w/t,d.y=T/(e.length-1),a.push(d.x,d.y);const b=c[3*T+0]*_,A=c[3*T+1],M=c[3*T+0]*E;l.push(b,A,M)}}for(let w=0;w<t;w++)for(let y=0;y<e.length-1;y++){const _=y+w*e.length,E=_,T=_+e.length,b=_+e.length+1,A=_+1;s.push(E,T,A),s.push(b,A,T)}this.setIndex(s),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.points,e.segments,e.phiStart,e.phiLength)}}class gn extends _t{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const w=p*d-o;for(let y=0;y<l;y++){const _=y*u-s;g.push(_,-w,0),v.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){const y=w+l*p,_=w+l*(p+1),E=w+1+l*(p+1),T=w+1+l*p;f.push(y,_,T),f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(v,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.width,e.height,e.widthSegments,e.heightSegments)}}class kl extends _t{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],c=[],l=[],h=[];let u=e;const d=(t-e)/r,f=new U,g=new ce;for(let v=0;v<=r;v++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<r;v++){const m=v*(n+1);for(let p=0;p<n;p++){const w=p+m,y=w,_=w+n+1,E=w+n+2,T=w+1;a.push(y,_,T),a.push(_,E,T)}}this.setIndex(a),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Hl extends _t{constructor(e=new Fl([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(s,3)),this.setAttribute("uv",new Ye(o,2));function l(h){const u=r.length/3,d=h.extractPoints(t);let f=d.shape;const g=d.holes;In.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const w=g[m];In.isClockWise(w)===!0&&(g[m]=w.reverse())}const v=In.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const w=g[m];f=f.concat(w)}for(let m=0,p=f.length;m<p;m++){const w=f[m];r.push(w.x,w.y,0),s.push(0,0,1),o.push(w.x,w.y)}for(let m=0,p=v.length;m<p;m++){const w=v[m],y=w[0]+u,_=w[1]+u,E=w[2]+u;n.push(y,_,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Np(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];n.push(o)}return new Hl(n,e.curveSegments)}}function Np(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class Wr extends _t{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new U,d=new U,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const w=[],y=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){const T=E/t;u.x=-e*Math.cos(r+T*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(r+T*s)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+_,1-y),w.push(l++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<t;w++){const y=h[p][w+1],_=h[p][w],E=h[p+1][w],T=h[p+1][w+1];(p!==0||o>0)&&f.push(y,_,T),(p!==n-1||c<Math.PI)&&f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(v,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Vl extends _t{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],h=new U,u=new U,d=new U;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){const v=g/r*s,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){const v=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,w=(r+1)*f+g;o.push(v,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Gl extends _t{constructor(e=new Iu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,c=new U,l=new ce;let h=new U;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(f,2));function v(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),w(),p()}function m(y){h=e.getPointAt(y/t,h);const _=o.normals[y],E=o.binormals[y];for(let T=0;T<=r;T++){const b=T/r*Math.PI*2,A=Math.sin(b),M=-Math.cos(b);c.x=M*_.x+A*E.x,c.y=M*_.y+A*E.y,c.z=M*_.z+A*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=r;_++){const E=(r+1)*(y-1)+(_-1),T=(r+1)*y+(_-1),b=(r+1)*y+_,A=(r+1)*(y-1)+_;g.push(E,T,A),g.push(T,b,A)}}function w(){for(let y=0;y<=t;y++)for(let _=0;_<=r;_++)l.x=y/t,l.y=_/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Gl(new Js[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Wl extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fp extends Kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Op extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bp extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class uo extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class zp extends uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const $o=new rt,qc=new U,$c=new U;class ku{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lo,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;qc.setFromMatrixPosition(e.matrixWorld),t.position.copy(qc),$c.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($c),t.updateMatrixWorld(),$o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($o)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Yc=new rt,gr=new U,Yo=new U;class kp extends ku{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),gr.setFromMatrixPosition(e.matrixWorld),n.position.copy(gr),Yo.copy(n.position),Yo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yo),n.updateMatrixWorld(),r.makeTranslation(-gr.x,-gr.y,-gr.z),Yc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc,n.coordinateSystem,n.reversedDepth)}}class Hp extends uo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new kp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Xl extends Eu{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Vp extends ku{constructor(){super(new Xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jc extends uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Vp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Hu extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Gp extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Zc(i,e,t,n){const r=Wp(n);switch(t){case pu:return i*e;case Gr:return i*e/r.components*r.byteLength;case Sl:return i*e/r.components*r.byteLength;case wl:return i*e*2/r.components*r.byteLength;case bl:return i*e*2/r.components*r.byteLength;case oo:return i*e*3/r.components*r.byteLength;case Zt:return i*e*4/r.components*r.byteLength;case El:return i*e*4/r.components*r.byteLength;case Ds:case Us:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Is:case Ns:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:case Na:return Math.max(i,16)*Math.max(e,8)/4;case Da:case Ia:return Math.max(i,8)*Math.max(e,8)/2;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qa:case el:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rl:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wp(i){switch(i){case mn:case fu:return{byteLength:1,components:1};case pi:case du:case Zn:return{byteLength:2,components:1};case xl:case yl:return{byteLength:2,components:4};case mi:case _l:case yn:return{byteLength:4,components:1};case Ml:case so:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gl);function Vu(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Xp(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,em=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,sm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,om=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Om=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Bm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Wm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,t0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,l0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,h0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,m0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,M0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,R0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,P0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,L0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,U0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,N0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,k0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,W0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const X0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,K0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Q0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,eg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,og=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ag=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ug=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_g=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,wg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:qp,alphahash_pars_fragment:$p,alphamap_fragment:Yp,alphamap_pars_fragment:jp,alphatest_fragment:Zp,alphatest_pars_fragment:Jp,aomap_fragment:Kp,aomap_pars_fragment:Qp,batching_pars_vertex:em,batching_vertex:tm,begin_vertex:nm,beginnormal_vertex:im,bsdfs:rm,iridescence_fragment:sm,bumpmap_pars_fragment:om,clipping_planes_fragment:am,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:cm,clipping_planes_vertex:hm,color_fragment:um,color_pars_fragment:fm,color_pars_vertex:dm,color_vertex:pm,common:mm,cube_uv_reflection_fragment:gm,defaultnormal_vertex:vm,displacementmap_pars_vertex:_m,displacementmap_vertex:xm,emissivemap_fragment:ym,emissivemap_pars_fragment:Mm,colorspace_fragment:Sm,colorspace_pars_fragment:wm,envmap_fragment:bm,envmap_common_pars_fragment:Em,envmap_pars_fragment:Tm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Bm,envmap_vertex:Cm,fog_vertex:Rm,fog_pars_vertex:Pm,fog_fragment:Lm,fog_pars_fragment:Dm,gradientmap_pars_fragment:Um,lightmap_pars_fragment:Im,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:Fm,lights_pars_begin:Om,lights_toon_fragment:zm,lights_toon_pars_fragment:km,lights_phong_fragment:Hm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Gm,lights_physical_pars_fragment:Wm,lights_fragment_begin:Xm,lights_fragment_maps:qm,lights_fragment_end:$m,logdepthbuf_fragment:Ym,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:Jm,map_fragment:Km,map_pars_fragment:Qm,map_particle_fragment:e0,map_particle_pars_fragment:t0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:i0,morphinstance_vertex:r0,morphcolor_vertex:s0,morphnormal_vertex:o0,morphtarget_pars_vertex:a0,morphtarget_vertex:l0,normal_fragment_begin:c0,normal_fragment_maps:h0,normal_pars_fragment:u0,normal_pars_vertex:f0,normal_vertex:d0,normalmap_pars_fragment:p0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:g0,clearcoat_pars_fragment:v0,iridescence_pars_fragment:_0,opaque_fragment:x0,packing:y0,premultiplied_alpha_fragment:M0,project_vertex:S0,dithering_fragment:w0,dithering_pars_fragment:b0,roughnessmap_fragment:E0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:C0,shadowmap_vertex:R0,shadowmask_pars_fragment:P0,skinbase_vertex:L0,skinning_pars_vertex:D0,skinning_vertex:U0,skinnormal_vertex:I0,specularmap_fragment:N0,specularmap_pars_fragment:F0,tonemapping_fragment:O0,tonemapping_pars_fragment:B0,transmission_fragment:z0,transmission_pars_fragment:k0,uv_pars_fragment:H0,uv_pars_vertex:V0,uv_vertex:G0,worldpos_vertex:W0,background_vert:X0,background_frag:q0,backgroundCube_vert:$0,backgroundCube_frag:Y0,cube_vert:j0,cube_frag:Z0,depth_vert:J0,depth_frag:K0,distanceRGBA_vert:Q0,distanceRGBA_frag:eg,equirect_vert:tg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:rg,meshbasic_vert:sg,meshbasic_frag:og,meshlambert_vert:ag,meshlambert_frag:lg,meshmatcap_vert:cg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:fg,meshphong_vert:dg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:vg,meshtoon_frag:_g,points_vert:xg,points_frag:yg,shadow_vert:Mg,shadow_frag:Sg,sprite_vert:wg,sprite_frag:bg},Ce={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},xn={basic:{uniforms:Ot([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Ot([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Ot([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Ot([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Ot([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Ot([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Ot([Ce.points,Ce.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Ot([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Ot([Ce.common,Ce.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Ot([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Ot([Ce.sprite,Ce.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Ot([Ce.common,Ce.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Ot([Ce.lights,Ce.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};xn.physical={uniforms:Ot([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const vs={r:0,b:0,g:0},si=new Wt,Eg=new rt;function Tg(i,e,t,n,r,s,o){const a=new qe(0);let c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function v(y){let _=!1;const E=g(y);E===null?p(a,c):E&&E.isColor&&(p(E,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){const E=g(_);E&&(E.isCubeTexture||E.mapping===Vr)?(h===void 0&&(h=new pt(new wn(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Ki(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),si.copy(_.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(si)),h.material.toneMapped=it.getTransfer(E.colorSpace)!==ot,(u!==E||d!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new pt(new gn(2,2),new Rt({name:"BackgroundMaterial",uniforms:Ki(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=it.getTransfer(E.colorSpace)!==ot,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(vs,bu(i)),n.buffers.color.setClear(vs.r,vs.g,vs.b,_,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m,dispose:w}}function Ag(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(x,C,L,I,B){let k=!1;const X=u(I,L,C);s!==X&&(s=X,l(s.object)),k=f(x,I,L,B),k&&g(x,I,L,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(x,C,L,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,C,L){const I=L.wireframe===!0;let B=n[x.id];B===void 0&&(B={},n[x.id]=B);let k=B[C.id];k===void 0&&(k={},B[C.id]=k);let X=k[I];return X===void 0&&(X=d(c()),k[I]=X),X}function d(x){const C=[],L=[],I=[];for(let B=0;B<t;B++)C[B]=0,L[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:I,object:x,attributes:{},index:null}}function f(x,C,L,I){const B=s.attributes,k=C.attributes;let X=0;const F=L.getAttributes();for(const z in F)if(F[z].location>=0){const se=B[z];let ae=k[z];if(ae===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(ae=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(ae=x.instanceColor)),se===void 0||se.attribute!==ae||ae&&se.data!==ae.data)return!0;X++}return s.attributesNum!==X||s.index!==I}function g(x,C,L,I){const B={},k=C.attributes;let X=0;const F=L.getAttributes();for(const z in F)if(F[z].location>=0){let se=k[z];se===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(se=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(se=x.instanceColor));const ae={};ae.attribute=se,se&&se.data&&(ae.data=se.data),B[z]=ae,X++}s.attributes=B,s.attributesNum=X,s.index=I}function v(){const x=s.newAttributes;for(let C=0,L=x.length;C<L;C++)x[C]=0}function m(x){p(x,0)}function p(x,C){const L=s.newAttributes,I=s.enabledAttributes,B=s.attributeDivisors;L[x]=1,I[x]===0&&(i.enableVertexAttribArray(x),I[x]=1),B[x]!==C&&(i.vertexAttribDivisor(x,C),B[x]=C)}function w(){const x=s.newAttributes,C=s.enabledAttributes;for(let L=0,I=C.length;L<I;L++)C[L]!==x[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function y(x,C,L,I,B,k,X){X===!0?i.vertexAttribIPointer(x,C,L,B,k):i.vertexAttribPointer(x,C,L,I,B,k)}function _(x,C,L,I){v();const B=I.attributes,k=L.getAttributes(),X=C.defaultAttributeValues;for(const F in k){const z=k[F];if(z.location>=0){let Y=B[F];if(Y===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(Y=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(Y=x.instanceColor)),Y!==void 0){const se=Y.normalized,ae=Y.itemSize,ye=e.get(Y);if(ye===void 0)continue;const Ie=ye.buffer,Be=ye.type,ze=ye.bytesPerElement,K=Be===i.INT||Be===i.UNSIGNED_INT||Y.gpuType===_l;if(Y.isInterleavedBufferAttribute){const ne=Y.data,xe=ne.stride,Me=Y.offset;if(ne.isInstancedInterleavedBuffer){for(let we=0;we<z.locationSize;we++)p(z.location+we,ne.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let we=0;we<z.locationSize;we++)m(z.location+we);i.bindBuffer(i.ARRAY_BUFFER,Ie);for(let we=0;we<z.locationSize;we++)y(z.location+we,ae/z.locationSize,Be,se,xe*ze,(Me+ae/z.locationSize*we)*ze,K)}else{if(Y.isInstancedBufferAttribute){for(let ne=0;ne<z.locationSize;ne++)p(z.location+ne,Y.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ne=0;ne<z.locationSize;ne++)m(z.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Ie);for(let ne=0;ne<z.locationSize;ne++)y(z.location+ne,ae/z.locationSize,Be,se,ae*ze,ae/z.locationSize*ne*ze,K)}}else if(X!==void 0){const se=X[F];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(z.location,se);break;case 3:i.vertexAttrib3fv(z.location,se);break;case 4:i.vertexAttrib4fv(z.location,se);break;default:i.vertexAttrib1fv(z.location,se)}}}}w()}function E(){A();for(const x in n){const C=n[x];for(const L in C){const I=C[L];for(const B in I)h(I[B].object),delete I[B];delete C[L]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;const C=n[x.id];for(const L in C){const I=C[L];for(const B in I)h(I[B].object),delete I[B];delete C[L]}delete n[x.id]}function b(x){for(const C in n){const L=n[C];if(L[x.id]===void 0)continue;const I=L[x.id];for(const B in I)h(I[B].object),delete I[B];delete L[x.id]}}function A(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function Cg(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==Zt&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const A=b===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==mn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==yn&&!A)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:E,maxSamples:T}}function Pg(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new li,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||r;return r=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{const w=s?0:n,y=w*4;let _=p.clippingState||null;c.value=_,_=h(g,d,y,f);for(let E=0;E!==y;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==v;++y,_+=4)o.copy(u[y]).applyMatrix4(w,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Lg(i){let e=new WeakMap;function t(o,a){return a===Ra?o.mapping=ji:a===Pa&&(o.mapping=Zi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ra||a===Pa)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Jd(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const ki=4,Jc=[.125,.215,.35,.446,.526,.582],ui=20,jo=new Xl,Kc=new qe;let Zo=null,Jo=0,Ko=0,Qo=!1;const ci=(1+Math.sqrt(5))/2,Fi=1/ci,Qc=[new U(-ci,Fi,0),new U(ci,Fi,0),new U(-Fi,0,ci),new U(Fi,0,ci),new U(0,ci,-Fi),new U(0,ci,Fi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Dg=new U;class eh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=Dg}=s;Zo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zo,Jo,Ko),this._renderer.xr.enabled=Qo,e.scissorTest=!1,_s(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ji||e.mapping===Zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Zn,format:Zt,colorSpace:Ji,depthBuffer:!1},r=th(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=th(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ug(s)),this._blurMaterial=Ig(s,e,t)}return r}_compileMaterial(e){const t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,jo)}_sceneToCubeUV(e,t,n,r,s){const c=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Kc),u.toneMapping=$n,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const v=new Sn({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),m=new pt(new wn,v);let p=!1;const w=e.background;w?w.isColor&&(v.color.copy(w),e.background=null,p=!0):(v.color.copy(Kc),p=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));const E=this._cubeSize;_s(r,_*E,y>2?E:0,E,E),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===ji||e.mapping===Zi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;_s(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,jo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Qc[(r-s-1)%Qc.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new pt(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ui-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):ui;m>ui&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ui}`);const p=[];let w=0;for(let b=0;b<ui;++b){const A=b/v,M=Math.exp(-A*A/2);p.push(M),b===0?w+=M:b<m&&(w+=2*M)}for(let b=0;b<p.length;b++)p[b]=p[b]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const _=this._sizeLods[r],E=3*_*(r>y-ki?r-y+ki:0),T=4*(this._cubeSize-_);_s(t,E,T,3*_,2*_),c.setRenderTarget(t),c.render(u,jo)}}function Ug(i){const e=[],t=[],n=[];let r=i;const s=i-ki+1+Jc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-ki?c=Jc[o-i+ki-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,w=new Float32Array(v*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){const b=T%3*2/3-1,A=T>2?0:-1,M=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];w.set(M,v*g*T),y.set(d,m*g*T);const x=[T,T,T,T,T,T];_.set(x,p*g*T)}const E=new _t;E.setAttribute("position",new Pt(w,v)),E.setAttribute("uv",new Pt(y,m)),E.setAttribute("faceIndex",new Pt(_,p)),e.push(E),r>ki&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function th(i,e,t){const n=new It(i,e,t);return n.texture.mapping=Vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _s(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Ig(i,e,t){const n=new Float32Array(ui),r=new U(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function nh(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function ih(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function ql(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ng(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ra||c===Pa,h=c===ji||c===Zi;if(l||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new eh(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new eh(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Fg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Og(i,e,t,n){const r={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const w=f.array;v=f.version;for(let y=0,_=w.length;y<_;y+=3){const E=w[y+0],T=w[y+1],b=w[y+2];d.push(E,T,T,b,b,E)}}else if(g!==void 0){const w=g.array;v=g.version;for(let y=0,_=w.length/3-1;y<_;y+=3){const E=y+0,T=y+1,b=y+2;d.push(E,T,T,b,b,E)}}else return;const m=new(gu(d)?wu:Su)(d,1);m.version=v;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Bg(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,s,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*v[w];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function kg(i,e,t){const n=new WeakMap,r=new lt;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const T=new Float32Array(_*E*4*u),b=new vu(T,_,E,u);b.type=yn,b.needsUpdate=!0;const A=y*4;for(let x=0;x<u;x++){const C=m[x],L=p[x],I=w[x],B=_*E*4*x;for(let k=0;k<C.count;k++){const X=k*A;f===!0&&(r.fromBufferAttribute(C,k),T[B+X+0]=r.x,T[B+X+1]=r.y,T[B+X+2]=r.z,T[B+X+3]=0),g===!0&&(r.fromBufferAttribute(L,k),T[B+X+4]=r.x,T[B+X+5]=r.y,T[B+X+6]=r.z,T[B+X+7]=0),v===!0&&(r.fromBufferAttribute(I,k),T[B+X+8]=r.x,T[B+X+9]=r.y,T[B+X+10]=r.z,T[B+X+11]=I.itemSize===4?r.w:1)}}d={count:u,texture:b,size:new ce(_,E)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Hg(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Gu=new Ct,rh=new Qi(1,1),Wu=new vu,Xu=new _u,qu=new Tu,sh=[],oh=[],ah=new Float32Array(16),lh=new Float32Array(9),ch=new Float32Array(4);function rr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=sh[r];if(s===void 0&&(s=new Float32Array(r),sh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fo(i,e){let t=oh[e];t===void 0&&(t=new Int32Array(e),oh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function Wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function Xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function qg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,n))return;ch.set(n),i.uniformMatrix2fv(this.addr,!1,ch),Et(t,n)}}function $g(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,n))return;lh.set(n),i.uniformMatrix3fv(this.addr,!1,lh),Et(t,n)}}function Yg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,n))return;ah.set(n),i.uniformMatrix4fv(this.addr,!1,ah),Et(t,n)}}function jg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function Jg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function Kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function Qg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ev(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function tv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function nv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function iv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(rh.compareFunction=mu,s=rh):s=Gu,t.setTexture2D(e||s,r)}function rv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Xu,r)}function sv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||qu,r)}function ov(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Wu,r)}function av(i){switch(i){case 5126:return Vg;case 35664:return Gg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return $g;case 35676:return Yg;case 5124:case 35670:return jg;case 35667:case 35671:return Zg;case 35668:case 35672:return Jg;case 35669:case 35673:return Kg;case 5125:return Qg;case 36294:return ev;case 36295:return tv;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return ov}}function lv(i,e){i.uniform1fv(this.addr,e)}function cv(i,e){const t=rr(e,this.size,2);i.uniform2fv(this.addr,t)}function hv(i,e){const t=rr(e,this.size,3);i.uniform3fv(this.addr,t)}function uv(i,e){const t=rr(e,this.size,4);i.uniform4fv(this.addr,t)}function fv(i,e){const t=rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dv(i,e){const t=rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pv(i,e){const t=rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mv(i,e){i.uniform1iv(this.addr,e)}function gv(i,e){i.uniform2iv(this.addr,e)}function vv(i,e){i.uniform3iv(this.addr,e)}function _v(i,e){i.uniform4iv(this.addr,e)}function xv(i,e){i.uniform1uiv(this.addr,e)}function yv(i,e){i.uniform2uiv(this.addr,e)}function Mv(i,e){i.uniform3uiv(this.addr,e)}function Sv(i,e){i.uniform4uiv(this.addr,e)}function wv(i,e,t){const n=this.cache,r=e.length,s=fo(t,r);bt(n,s)||(i.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Gu,s[o])}function bv(i,e,t){const n=this.cache,r=e.length,s=fo(t,r);bt(n,s)||(i.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Xu,s[o])}function Ev(i,e,t){const n=this.cache,r=e.length,s=fo(t,r);bt(n,s)||(i.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||qu,s[o])}function Tv(i,e,t){const n=this.cache,r=e.length,s=fo(t,r);bt(n,s)||(i.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Wu,s[o])}function Av(i){switch(i){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return fv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return vv;case 35669:case 35673:return _v;case 5125:return xv;case 36294:return yv;case 36295:return Mv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Tv}}class Cv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=av(t.type)}}class Rv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Av(t.type)}}class Pv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const ea=/(\w+)(\])?(\[|\.)?/g;function hh(i,e){i.seq.push(e),i.map[e.id]=e}function Lv(i,e,t){const n=i.name,r=n.length;for(ea.lastIndex=0;;){const s=ea.exec(n),o=ea.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){hh(t,l===void 0?new Cv(a,i,e):new Rv(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Pv(a),hh(t,u)),t=u}}}class Os{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Lv(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function uh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Dv=37297;let Uv=0;function Iv(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const fh=new je;function Nv(i){it._getMatrix(fh,it.workingColorSpace,i);const e=`mat3( ${fh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case qs:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Iv(i.getShaderSource(e),a)}else return s}function Fv(i,e){const t=Nv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ov(i,e){let t;switch(e){case ld:t="Linear";break;case cd:t="Reinhard";break;case hd:t="Cineon";break;case hu:t="ACESFilmic";break;case fd:t="AgX";break;case dd:t="Neutral";break;case ud:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xs=new U;function Bv(){it.getLuminanceCoefficients(xs);const i=xs.x.toFixed(4),e=xs.y.toFixed(4),t=xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function kv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Tr(i){return i!==""}function ph(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(i){return i.replace(Vv,Wv)}const Gv=new Map;function Wv(i,e){let t=$e[e];if(t===void 0){const n=Gv.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hl(t)}const Xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(i){return i.replace(Xv,qv)}function qv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $v(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===cu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(e="SHADOWMAP_TYPE_VSM"),e}function Yv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ji:case Zi:e="ENVMAP_TYPE_CUBE";break;case Vr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Zi&&(e="ENVMAP_MODE_REFRACTION"),e}function Zv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vl:e="ENVMAP_BLENDING_MULTIPLY";break;case od:e="ENVMAP_BLENDING_MIX";break;case ad:e="ENVMAP_BLENDING_ADD";break}return e}function Jv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Kv(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=$v(t),l=Yv(t),h=jv(t),u=Zv(t),d=Jv(t),f=zv(t),g=kv(s),v=r.createProgram();let m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Tr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Tr).join(`
`),p.length>0&&(p+=`
`)):(m=[vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),p=[vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?$e.tonemapping_pars_fragment:"",t.toneMapping!==$n?Ov("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Fv("linearToOutputTexel",t.outputColorSpace),Bv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tr).join(`
`)),o=hl(o),o=ph(o,t),o=mh(o,t),a=hl(a),a=ph(a,t),a=mh(a,t),o=gh(o),a=gh(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=w+m+o,_=w+p+a,E=uh(r,r.VERTEX_SHADER,y),T=uh(r,r.FRAGMENT_SHADER,_);r.attachShader(v,E),r.attachShader(v,T),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function b(C){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(v)||"",I=r.getShaderInfoLog(E)||"",B=r.getShaderInfoLog(T)||"",k=L.trim(),X=I.trim(),F=B.trim();let z=!0,Y=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,E,T);else{const se=dh(r,E,"vertex"),ae=dh(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+se+`
`+ae)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(X===""||F==="")&&(Y=!1);Y&&(C.diagnostics={runnable:z,programLog:k,vertexShader:{log:X,prefix:m},fragmentShader:{log:F,prefix:p}})}r.deleteShader(E),r.deleteShader(T),A=new Os(r,v),M=Hv(r,v)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(v,Dv)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Uv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}let Qv=0;class e1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new t1(e),t.set(e,n)),n}}class t1{constructor(e){this.id=Qv++,this.code=e,this.usedTimes=0}}function n1(i,e,t,n,r,s,o){const a=new yu,c=new e1,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,x,C,L,I){const B=L.fog,k=I.geometry,X=M.isMeshStandardMaterial?L.environment:null,F=(M.isMeshStandardMaterial?t:e).get(M.envMap||X),z=F&&F.mapping===Vr?F.image.height:null,Y=g[M.type];M.precision!==null&&(f=r.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const se=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ae=se!==void 0?se.length:0;let ye=0;k.morphAttributes.position!==void 0&&(ye=1),k.morphAttributes.normal!==void 0&&(ye=2),k.morphAttributes.color!==void 0&&(ye=3);let Ie,Be,ze,K;if(Y){const tt=xn[Y];Ie=tt.vertexShader,Be=tt.fragmentShader}else Ie=M.vertexShader,Be=M.fragmentShader,c.update(M),ze=c.getVertexShaderID(M),K=c.getFragmentShaderID(M);const ne=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Me=I.isInstancedMesh===!0,we=I.isBatchedMesh===!0,Te=!!M.map,_e=!!M.matcap,D=!!F,ee=!!M.aoMap,H=!!M.lightMap,j=!!M.bumpMap,Q=!!M.normalMap,de=!!M.displacementMap,te=!!M.emissiveMap,re=!!M.metalnessMap,He=!!M.roughnessMap,Fe=M.anisotropy>0,P=M.clearcoat>0,S=M.dispersion>0,N=M.iridescence>0,q=M.sheen>0,$=M.transmission>0,W=Fe&&!!M.anisotropyMap,me=P&&!!M.clearcoatMap,oe=P&&!!M.clearcoatNormalMap,be=P&&!!M.clearcoatRoughnessMap,Ae=N&&!!M.iridescenceMap,ue=N&&!!M.iridescenceThicknessMap,Ee=q&&!!M.sheenColorMap,Ue=q&&!!M.sheenRoughnessMap,pe=!!M.specularMap,fe=!!M.specularColorMap,Re=!!M.specularIntensityMap,O=$&&!!M.transmissionMap,le=$&&!!M.thicknessMap,ge=!!M.gradientMap,Pe=!!M.alphaMap,he=M.alphaTest>0,ie=!!M.alphaHash,De=!!M.extensions;let ke=$n;M.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ke=i.toneMapping);const et={shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:Ie,fragmentShader:Be,defines:M.defines,customVertexShaderID:ze,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:we,batchingColor:we&&I._colorsTexture!==null,instancing:Me,instancingColor:Me&&I.instanceColor!==null,instancingMorph:Me&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ji,alphaToCoverage:!!M.alphaToCoverage,map:Te,matcap:_e,envMap:D,envMapMode:D&&F.mapping,envMapCubeUVHeight:z,aoMap:ee,lightMap:H,bumpMap:j,normalMap:Q,displacementMap:d&&de,emissiveMap:te,normalMapObjectSpace:Q&&M.normalMapType===vd,normalMapTangentSpace:Q&&M.normalMapType===Tl,metalnessMap:re,roughnessMap:He,anisotropy:Fe,anisotropyMap:W,clearcoat:P,clearcoatMap:me,clearcoatNormalMap:oe,clearcoatRoughnessMap:be,dispersion:S,iridescence:N,iridescenceMap:Ae,iridescenceThicknessMap:ue,sheen:q,sheenColorMap:Ee,sheenRoughnessMap:Ue,specularMap:pe,specularColorMap:fe,specularIntensityMap:Re,transmission:$,transmissionMap:O,thicknessMap:le,gradientMap:ge,opaque:M.transparent===!1&&M.blending===Gi&&M.alphaToCoverage===!1,alphaMap:Pe,alphaTest:he,alphaHash:ie,combine:M.combine,mapUv:Te&&v(M.map.channel),aoMapUv:ee&&v(M.aoMap.channel),lightMapUv:H&&v(M.lightMap.channel),bumpMapUv:j&&v(M.bumpMap.channel),normalMapUv:Q&&v(M.normalMap.channel),displacementMapUv:de&&v(M.displacementMap.channel),emissiveMapUv:te&&v(M.emissiveMap.channel),metalnessMapUv:re&&v(M.metalnessMap.channel),roughnessMapUv:He&&v(M.roughnessMap.channel),anisotropyMapUv:W&&v(M.anisotropyMap.channel),clearcoatMapUv:me&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&v(M.sheenRoughnessMap.channel),specularMapUv:pe&&v(M.specularMap.channel),specularColorMapUv:fe&&v(M.specularColorMap.channel),specularIntensityMapUv:Re&&v(M.specularIntensityMap.channel),transmissionMapUv:O&&v(M.transmissionMap.channel),thicknessMapUv:le&&v(M.thicknessMap.channel),alphaMapUv:Pe&&v(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Q||Fe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(Te||Pe),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:I.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ye,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:Te&&M.map.isVideoTexture===!0&&it.getTransfer(M.map.colorSpace)===ot,decodeVideoTextureEmissive:te&&M.emissiveMap.isVideoTexture===!0&&it.getTransfer(M.emissiveMap.colorSpace)===ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Qe,flipSided:M.side===At,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:De&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&M.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function p(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)x.push(C),x.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(w(x,M),y(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function w(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function y(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const x=g[M.type];let C;if(x){const L=xn[x];C=$d.clone(L.uniforms)}else C=M.uniforms;return C}function E(M,x){let C;for(let L=0,I=h.length;L<I;L++){const B=h[L];if(B.cacheKey===x){C=B,++C.usedTimes;break}}return C===void 0&&(C=new Kv(i,x,M,s),h.push(C)),C}function T(M){if(--M.usedTimes===0){const x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function b(M){c.remove(M)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:b,programs:h,dispose:A}}function i1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function r1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _h(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xh(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||r1),n.length>1&&n.sort(d||_h),r.length>1&&r.sort(d||_h)}function h(){for(let u=e,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function s1(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new xh,i.set(n,[o])):r>=s.length?(o=new xh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function o1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new qe};break;case"SpotLight":t={position:new U,direction:new U,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function a1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let l1=0;function c1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function h1(i){const e=new o1,t=a1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const r=new U,s=new rt,o=new rt;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,w=0,y=0,_=0,E=0,T=0,b=0;l.sort(c1);for(let M=0,x=l.length;M<x;M++){const C=l[M],L=C.color,I=C.intensity,B=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*I,u+=L.g*I,d+=L.b*I;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],I);b++}else if(C.isDirectionalLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const F=C.shadow,z=t.get(C);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=C.shadow.matrix,w++}n.directional[f]=X,f++}else if(C.isSpotLight){const X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(L).multiplyScalar(I),X.distance=B,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[v]=X;const F=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,F.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[v]=F.matrix,C.castShadow){const z=t.get(C);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=k,_++}v++}else if(C.isRectAreaLight){const X=e.get(C);X.color.copy(L).multiplyScalar(I),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=X,m++}else if(C.isPointLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const F=C.shadow,z=t.get(C);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=X,g++}else if(C.isHemisphereLight){const X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(I),X.groundColor.copy(C.groundColor).multiplyScalar(I),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==w||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==E||A.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=b,A.directionalLength=f,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=w,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=E,A.numLightProbes=b,n.version=l1++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){const y=l[p];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function yh(i){const e=new h1(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function u1(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new yh(i),e.set(r,[a])):s>=o.length?(a=new yh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const f1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function p1(i,e,t){let n=new lo;const r=new ce,s=new ce,o=new lt,a=new Op({depthPacking:gd}),c=new Bp,l={},h=t.maxTextureSize,u={[Kt]:At,[At]:Kt,[Qe]:Qe},d=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:f1,fragmentShader:d1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new _t;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new pt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lu;let p=this.type;this.render=function(T,b,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),x=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Fn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=p!==Pn&&this.type===Pn,B=p===Pn&&this.type!==Pn;for(let k=0,X=T.length;k<X;k++){const F=T[k],z=F.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const Y=z.getFrameExtents();if(r.multiply(Y),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Y.x),r.x=s.x*Y.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Y.y),r.y=s.y*Y.y,z.mapSize.y=s.y)),z.map===null||I===!0||B===!0){const ae=this.type!==Pn?{minFilter:Jt,magFilter:Jt}:{};z.map!==null&&z.map.dispose(),z.map=new It(r.x,r.y,ae),z.map.texture.name=F.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const se=z.getViewportCount();for(let ae=0;ae<se;ae++){const ye=z.getViewport(ae);o.set(s.x*ye.x,s.y*ye.y,s.x*ye.z,s.y*ye.w),L.viewport(o),z.updateMatrices(F,ae),n=z.getFrustum(),_(b,A,z.camera,F,this.type)}z.isPointLightShadow!==!0&&this.type===Pn&&w(z,A),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,x,C)};function w(T,b){const A=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new It(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,A,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,A,f,v,null)}function y(T,b,A,M){let x=null;const C=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)x=C;else if(x=A.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const L=x.uuid,I=b.uuid;let B=l[L];B===void 0&&(B={},l[L]=B);let k=B[I];k===void 0&&(k=x.clone(),B[I]=k,b.addEventListener("dispose",E)),x=k}if(x.visible=b.visible,x.wireframe=b.wireframe,M===Pn?x.side=b.shadowSide!==null?b.shadowSide:b.side:x.side=b.shadowSide!==null?b.shadowSide:u[b.side],x.alphaMap=b.alphaMap,x.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,x.map=b.map,x.clipShadows=b.clipShadows,x.clippingPlanes=b.clippingPlanes,x.clipIntersection=b.clipIntersection,x.displacementMap=b.displacementMap,x.displacementScale=b.displacementScale,x.displacementBias=b.displacementBias,x.wireframeLinewidth=b.wireframeLinewidth,x.linewidth=b.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const L=i.properties.get(x);L.light=A}return x}function _(T,b,A,M,x){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===Pn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const I=e.update(T),B=T.material;if(Array.isArray(B)){const k=I.groups;for(let X=0,F=k.length;X<F;X++){const z=k[X],Y=B[z.materialIndex];if(Y&&Y.visible){const se=y(T,Y,M,x);T.onBeforeShadow(i,T,b,A,I,se,z),i.renderBufferDirect(A,null,I,se,T,z),T.onAfterShadow(i,T,b,A,I,se,z)}}}else if(B.visible){const k=y(T,B,M,x);T.onBeforeShadow(i,T,b,A,I,k,null),i.renderBufferDirect(A,null,I,k,T,null),T.onAfterShadow(i,T,b,A,I,k,null)}}const L=T.children;for(let I=0,B=L.length;I<B;I++)_(L[I],b,A,M,x)}function E(T){T.target.removeEventListener("dispose",E);for(const A in l){const M=l[A],x=T.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const m1={[Sa]:wa,[ba]:Aa,[Ea]:Ca,[Yi]:Ta,[wa]:Sa,[Aa]:ba,[Ca]:Ea,[Ta]:Yi};function g1(i,e){function t(){let O=!1;const le=new lt;let ge=null;const Pe=new lt(0,0,0,0);return{setMask:function(he){ge!==he&&!O&&(i.colorMask(he,he,he,he),ge=he)},setLocked:function(he){O=he},setClear:function(he,ie,De,ke,et){et===!0&&(he*=ke,ie*=ke,De*=ke),le.set(he,ie,De,ke),Pe.equals(le)===!1&&(i.clearColor(he,ie,De,ke),Pe.copy(le))},reset:function(){O=!1,ge=null,Pe.set(-1,0,0,0)}}}function n(){let O=!1,le=!1,ge=null,Pe=null,he=null;return{setReversed:function(ie){if(le!==ie){const De=e.get("EXT_clip_control");ie?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),le=ie;const ke=he;he=null,this.setClear(ke)}},getReversed:function(){return le},setTest:function(ie){ie?ne(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(ie){ge!==ie&&!O&&(i.depthMask(ie),ge=ie)},setFunc:function(ie){if(le&&(ie=m1[ie]),Pe!==ie){switch(ie){case Sa:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case Ea:i.depthFunc(i.EQUAL);break;case Ta:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=ie}},setLocked:function(ie){O=ie},setClear:function(ie){he!==ie&&(le&&(ie=1-ie),i.clearDepth(ie),he=ie)},reset:function(){O=!1,ge=null,Pe=null,he=null,le=!1}}}function r(){let O=!1,le=null,ge=null,Pe=null,he=null,ie=null,De=null,ke=null,et=null;return{setTest:function(tt){O||(tt?ne(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(tt){le!==tt&&!O&&(i.stencilMask(tt),le=tt)},setFunc:function(tt,kt,vn){(ge!==tt||Pe!==kt||he!==vn)&&(i.stencilFunc(tt,kt,vn),ge=tt,Pe=kt,he=vn)},setOp:function(tt,kt,vn){(ie!==tt||De!==kt||ke!==vn)&&(i.stencilOp(tt,kt,vn),ie=tt,De=kt,ke=vn)},setLocked:function(tt){O=tt},setClear:function(tt){et!==tt&&(i.clearStencil(tt),et=tt)},reset:function(){O=!1,le=null,ge=null,Pe=null,he=null,ie=null,De=null,ke=null,et=null}}}const s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,w=null,y=null,_=null,E=null,T=null,b=new qe(0,0,0),A=0,M=!1,x=null,C=null,L=null,I=null,B=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,F=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),X=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),X=F>=2);let Y=null,se={};const ae=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),Ie=new lt().fromArray(ae),Be=new lt().fromArray(ye);function ze(O,le,ge,Pe){const he=new Uint8Array(4),ie=i.createTexture();i.bindTexture(O,ie),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<ge;De++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(le+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return ie}const K={};K[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(Yi),j(!1),Q(dc),ne(i.CULL_FACE),ee(Fn);function ne(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function xe(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Me(O,le){return u[O]!==le?(i.bindFramebuffer(O,le),u[O]=le,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=le),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=le),!0):!1}function we(O,le){let ge=f,Pe=!1;if(O){ge=d.get(le),ge===void 0&&(ge=[],d.set(le,ge));const he=O.textures;if(ge.length!==he.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,De=he.length;ie<De;ie++)ge[ie]=i.COLOR_ATTACHMENT0+ie;ge.length=he.length,Pe=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(ge)}function Te(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const _e={[hi]:i.FUNC_ADD,[Gf]:i.FUNC_SUBTRACT,[Wf]:i.FUNC_REVERSE_SUBTRACT};_e[Xf]=i.MIN,_e[qf]=i.MAX;const D={[$f]:i.ZERO,[Yf]:i.ONE,[jf]:i.SRC_COLOR,[ya]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Qf]:i.DST_COLOR,[Jf]:i.DST_ALPHA,[Zf]:i.ONE_MINUS_SRC_COLOR,[Ma]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[Kf]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[rd]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(O,le,ge,Pe,he,ie,De,ke,et,tt){if(O===Fn){v===!0&&(xe(i.BLEND),v=!1);return}if(v===!1&&(ne(i.BLEND),v=!0),O!==Vf){if(O!==m||tt!==M){if((p!==hi||_!==hi)&&(i.blendEquation(i.FUNC_ADD),p=hi,_=hi),tt)switch(O){case Gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFunc(i.ONE,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}w=null,y=null,E=null,T=null,b.set(0,0,0),A=0,m=O,M=tt}return}he=he||le,ie=ie||ge,De=De||Pe,(le!==p||he!==_)&&(i.blendEquationSeparate(_e[le],_e[he]),p=le,_=he),(ge!==w||Pe!==y||ie!==E||De!==T)&&(i.blendFuncSeparate(D[ge],D[Pe],D[ie],D[De]),w=ge,y=Pe,E=ie,T=De),(ke.equals(b)===!1||et!==A)&&(i.blendColor(ke.r,ke.g,ke.b,et),b.copy(ke),A=et),m=O,M=!1}function H(O,le){O.side===Qe?xe(i.CULL_FACE):ne(i.CULL_FACE);let ge=O.side===At;le&&(ge=!ge),j(ge),O.blending===Gi&&O.transparent===!1?ee(Fn):ee(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const Pe=O.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),te(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(O){x!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),x=O)}function Q(O){O!==kf?(ne(i.CULL_FACE),O!==C&&(O===dc?i.cullFace(i.BACK):O===Hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),C=O}function de(O){O!==L&&(X&&i.lineWidth(O),L=O)}function te(O,le,ge){O?(ne(i.POLYGON_OFFSET_FILL),(I!==le||B!==ge)&&(i.polygonOffset(le,ge),I=le,B=ge)):xe(i.POLYGON_OFFSET_FILL)}function re(O){O?ne(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function He(O){O===void 0&&(O=i.TEXTURE0+k-1),Y!==O&&(i.activeTexture(O),Y=O)}function Fe(O,le,ge){ge===void 0&&(Y===null?ge=i.TEXTURE0+k-1:ge=Y);let Pe=se[ge];Pe===void 0&&(Pe={type:void 0,texture:void 0},se[ge]=Pe),(Pe.type!==O||Pe.texture!==le)&&(Y!==ge&&(i.activeTexture(ge),Y=ge),i.bindTexture(O,le||K[O]),Pe.type=O,Pe.texture=le)}function P(){const O=se[Y];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(O){Ie.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ie.copy(O))}function Ue(O){Be.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Be.copy(O))}function pe(O,le){let ge=l.get(le);ge===void 0&&(ge=new WeakMap,l.set(le,ge));let Pe=ge.get(O);Pe===void 0&&(Pe=i.getUniformBlockIndex(le,O.name),ge.set(O,Pe))}function fe(O,le){const Pe=l.get(le).get(O);c.get(le)!==Pe&&(i.uniformBlockBinding(le,Pe,O.__bindingPointIndex),c.set(le,Pe))}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,se={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,w=null,y=null,_=null,E=null,T=null,b=new qe(0,0,0),A=0,M=!1,x=null,C=null,L=null,I=null,B=null,Ie.set(0,0,i.canvas.width,i.canvas.height),Be.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ne,disable:xe,bindFramebuffer:Me,drawBuffers:we,useProgram:Te,setBlending:ee,setMaterial:H,setFlipSided:j,setCullFace:Q,setLineWidth:de,setPolygonOffset:te,setScissorTest:re,activeTexture:He,bindTexture:Fe,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:N,texImage2D:Ae,texImage3D:ue,updateUBOMapping:pe,uniformBlockBinding:fe,texStorage2D:oe,texStorage3D:be,texSubImage2D:q,texSubImage3D:$,compressedTexSubImage2D:W,compressedTexSubImage3D:me,scissor:Ee,viewport:Ue,reset:Re}}function v1(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return f?new OffscreenCanvas(P,S):Ys("canvas")}function v(P,S,N){let q=1;const $=Fe(P);if(($.width>N||$.height>N)&&(q=N/Math.max($.width,$.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const W=Math.floor(q*$.width),me=Math.floor(q*$.height);u===void 0&&(u=g(W,me));const oe=S?g(W,me):u;return oe.width=W,oe.height=me,oe.getContext("2d").drawImage(P,0,0,W,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+W+"x"+me+")."),oe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,S,N,q,$=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let W=S;if(S===i.RED&&(N===i.FLOAT&&(W=i.R32F),N===i.HALF_FLOAT&&(W=i.R16F),N===i.UNSIGNED_BYTE&&(W=i.R8)),S===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.R8UI),N===i.UNSIGNED_SHORT&&(W=i.R16UI),N===i.UNSIGNED_INT&&(W=i.R32UI),N===i.BYTE&&(W=i.R8I),N===i.SHORT&&(W=i.R16I),N===i.INT&&(W=i.R32I)),S===i.RG&&(N===i.FLOAT&&(W=i.RG32F),N===i.HALF_FLOAT&&(W=i.RG16F),N===i.UNSIGNED_BYTE&&(W=i.RG8)),S===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.RG8UI),N===i.UNSIGNED_SHORT&&(W=i.RG16UI),N===i.UNSIGNED_INT&&(W=i.RG32UI),N===i.BYTE&&(W=i.RG8I),N===i.SHORT&&(W=i.RG16I),N===i.INT&&(W=i.RG32I)),S===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.RGB8UI),N===i.UNSIGNED_SHORT&&(W=i.RGB16UI),N===i.UNSIGNED_INT&&(W=i.RGB32UI),N===i.BYTE&&(W=i.RGB8I),N===i.SHORT&&(W=i.RGB16I),N===i.INT&&(W=i.RGB32I)),S===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),N===i.UNSIGNED_INT&&(W=i.RGBA32UI),N===i.BYTE&&(W=i.RGBA8I),N===i.SHORT&&(W=i.RGBA16I),N===i.INT&&(W=i.RGBA32I)),S===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),S===i.RGBA){const me=$?qs:it.getTransfer(q);N===i.FLOAT&&(W=i.RGBA32F),N===i.HALF_FLOAT&&(W=i.RGBA16F),N===i.UNSIGNED_BYTE&&(W=me===ot?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function _(P,S){let N;return P?S===null||S===mi||S===Ir?N=i.DEPTH24_STENCIL8:S===yn?N=i.DEPTH32F_STENCIL8:S===pi&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===mi||S===Ir?N=i.DEPTH_COMPONENT24:S===yn?N=i.DEPTH_COMPONENT32F:S===pi&&(N=i.DEPTH_COMPONENT16),N}function E(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Jt&&P.minFilter!==jt?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function T(P){const S=P.target;S.removeEventListener("dispose",T),A(S),S.isVideoTexture&&h.delete(S)}function b(P){const S=P.target;S.removeEventListener("dispose",b),x(S)}function A(P){const S=n.get(P);if(S.__webglInit===void 0)return;const N=P.source,q=d.get(N);if(q){const $=q[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&M(P),Object.keys(q).length===0&&d.delete(N)}n.remove(P)}function M(P){const S=n.get(P);i.deleteTexture(S.__webglTexture);const N=P.source,q=d.get(N);delete q[S.__cacheKey],o.memory.textures--}function x(P){const S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let $=0;$<S.__webglFramebuffer[q].length;$++)i.deleteFramebuffer(S.__webglFramebuffer[q][$]);else i.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)i.deleteFramebuffer(S.__webglFramebuffer[q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const N=P.textures;for(let q=0,$=N.length;q<$;q++){const W=n.get(N[q]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(N[q])}n.remove(P)}let C=0;function L(){C=0}function I(){const P=C;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),C+=1,P}function B(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function k(P,S){const N=n.get(P);if(P.isVideoTexture&&re(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&N.__version!==P.version){const q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(N,P,S);return}}else P.isExternalTexture&&(N.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+S)}function X(P,S){const N=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&N.__version!==P.version){K(N,P,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+S)}function F(P,S){const N=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&N.__version!==P.version){K(N,P,S);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+S)}function z(P,S){const N=n.get(P);if(P.version>0&&N.__version!==P.version){ne(N,P,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+S)}const Y={[Xs]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},se={[Jt]:i.NEAREST,[pd]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},ae={[_d]:i.NEVER,[bd]:i.ALWAYS,[xd]:i.LESS,[mu]:i.LEQUAL,[yd]:i.EQUAL,[wd]:i.GEQUAL,[Md]:i.GREATER,[Sd]:i.NOTEQUAL};function ye(P,S){if(S.type===yn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===jt||S.magFilter===xo||S.magFilter===$r||S.magFilter===Un||S.minFilter===jt||S.minFilter===xo||S.minFilter===$r||S.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Y[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Y[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Y[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,se[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,se[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ae[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Jt||S.minFilter!==$r&&S.minFilter!==Un||S.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ie(P,S){let N=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",T));const q=S.source;let $=d.get(q);$===void 0&&($={},d.set(q,$));const W=B(S);if(W!==P.__cacheKey){$[W]===void 0&&($[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),$[W].usedTimes++;const me=$[P.__cacheKey];me!==void 0&&($[P.__cacheKey].usedTimes--,me.usedTimes===0&&M(S)),P.__cacheKey=W,P.__webglTexture=$[W].texture}return N}function Be(P,S,N){return Math.floor(Math.floor(P/N)/S)}function ze(P,S,N,q){const W=P.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,N,q,S.data);else{W.sort((ue,Ee)=>ue.start-Ee.start);let me=0;for(let ue=1;ue<W.length;ue++){const Ee=W[me],Ue=W[ue],pe=Ee.start+Ee.count,fe=Be(Ue.start,S.width,4),Re=Be(Ee.start,S.width,4);Ue.start<=pe+1&&fe===Re&&Be(Ue.start+Ue.count-1,S.width,4)===fe?Ee.count=Math.max(Ee.count,Ue.start+Ue.count-Ee.start):(++me,W[me]=Ue)}W.length=me+1;const oe=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ue=0,Ee=W.length;ue<Ee;ue++){const Ue=W[ue],pe=Math.floor(Ue.start/4),fe=Math.ceil(Ue.count/4),Re=pe%S.width,O=Math.floor(pe/S.width),le=fe,ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Re,O,le,ge,N,q,S.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function K(P,S,N){let q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=i.TEXTURE_3D);const $=Ie(P,S),W=S.source;t.bindTexture(q,P.__webglTexture,i.TEXTURE0+N);const me=n.get(W);if(W.version!==me.__version||$===!0){t.activeTexture(i.TEXTURE0+N);const oe=it.getPrimaries(it.workingColorSpace),be=S.colorSpace===qn?null:it.getPrimaries(S.colorSpace),Ae=S.colorSpace===qn||oe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ue=v(S.image,!1,r.maxTextureSize);ue=He(S,ue);const Ee=s.convert(S.format,S.colorSpace),Ue=s.convert(S.type);let pe=y(S.internalFormat,Ee,Ue,S.colorSpace,S.isVideoTexture);ye(q,S);let fe;const Re=S.mipmaps,O=S.isVideoTexture!==!0,le=me.__version===void 0||$===!0,ge=W.dataReady,Pe=E(S,ue);if(S.isDepthTexture)pe=_(S.format===Fr,S.type),le&&(O?t.texStorage2D(i.TEXTURE_2D,1,pe,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,pe,ue.width,ue.height,0,Ee,Ue,null));else if(S.isDataTexture)if(Re.length>0){O&&le&&t.texStorage2D(i.TEXTURE_2D,Pe,pe,Re[0].width,Re[0].height);for(let he=0,ie=Re.length;he<ie;he++)fe=Re[he],O?ge&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,fe.width,fe.height,Ee,Ue,fe.data):t.texImage2D(i.TEXTURE_2D,he,pe,fe.width,fe.height,0,Ee,Ue,fe.data);S.generateMipmaps=!1}else O?(le&&t.texStorage2D(i.TEXTURE_2D,Pe,pe,ue.width,ue.height),ge&&ze(S,ue,Ee,Ue)):t.texImage2D(i.TEXTURE_2D,0,pe,ue.width,ue.height,0,Ee,Ue,ue.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){O&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,pe,Re[0].width,Re[0].height,ue.depth);for(let he=0,ie=Re.length;he<ie;he++)if(fe=Re[he],S.format!==Zt)if(Ee!==null)if(O){if(ge)if(S.layerUpdates.size>0){const De=Zc(fe.width,fe.height,S.format,S.type);for(const ke of S.layerUpdates){const et=fe.data.subarray(ke*De/fe.data.BYTES_PER_ELEMENT,(ke+1)*De/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,ke,fe.width,fe.height,1,Ee,et)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,fe.width,fe.height,ue.depth,Ee,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,pe,fe.width,fe.height,ue.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,fe.width,fe.height,ue.depth,Ee,Ue,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,pe,fe.width,fe.height,ue.depth,0,Ee,Ue,fe.data)}else{O&&le&&t.texStorage2D(i.TEXTURE_2D,Pe,pe,Re[0].width,Re[0].height);for(let he=0,ie=Re.length;he<ie;he++)fe=Re[he],S.format!==Zt?Ee!==null?O?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,fe.width,fe.height,Ee,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,he,pe,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ge&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,fe.width,fe.height,Ee,Ue,fe.data):t.texImage2D(i.TEXTURE_2D,he,pe,fe.width,fe.height,0,Ee,Ue,fe.data)}else if(S.isDataArrayTexture)if(O){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,pe,ue.width,ue.height,ue.depth),ge)if(S.layerUpdates.size>0){const he=Zc(ue.width,ue.height,S.format,S.type);for(const ie of S.layerUpdates){const De=ue.data.subarray(ie*he/ue.data.BYTES_PER_ELEMENT,(ie+1)*he/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ue.width,ue.height,1,Ee,Ue,De)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ee,Ue,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,ue.width,ue.height,ue.depth,0,Ee,Ue,ue.data);else if(S.isData3DTexture)O?(le&&t.texStorage3D(i.TEXTURE_3D,Pe,pe,ue.width,ue.height,ue.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ee,Ue,ue.data)):t.texImage3D(i.TEXTURE_3D,0,pe,ue.width,ue.height,ue.depth,0,Ee,Ue,ue.data);else if(S.isFramebufferTexture){if(le)if(O)t.texStorage2D(i.TEXTURE_2D,Pe,pe,ue.width,ue.height);else{let he=ue.width,ie=ue.height;for(let De=0;De<Pe;De++)t.texImage2D(i.TEXTURE_2D,De,pe,he,ie,0,Ee,Ue,null),he>>=1,ie>>=1}}else if(Re.length>0){if(O&&le){const he=Fe(Re[0]);t.texStorage2D(i.TEXTURE_2D,Pe,pe,he.width,he.height)}for(let he=0,ie=Re.length;he<ie;he++)fe=Re[he],O?ge&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Ee,Ue,fe):t.texImage2D(i.TEXTURE_2D,he,pe,Ee,Ue,fe);S.generateMipmaps=!1}else if(O){if(le){const he=Fe(ue);t.texStorage2D(i.TEXTURE_2D,Pe,pe,he.width,he.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Ue,ue)}else t.texImage2D(i.TEXTURE_2D,0,pe,Ee,Ue,ue);m(S)&&p(q),me.__version=W.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ne(P,S,N){if(S.image.length!==6)return;const q=Ie(P,S),$=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+N);const W=n.get($);if($.version!==W.__version||q===!0){t.activeTexture(i.TEXTURE0+N);const me=it.getPrimaries(it.workingColorSpace),oe=S.colorSpace===qn?null:it.getPrimaries(S.colorSpace),be=S.colorSpace===qn||me===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Ae=S.isCompressedTexture||S.image[0].isCompressedTexture,ue=S.image[0]&&S.image[0].isDataTexture,Ee=[];for(let ie=0;ie<6;ie++)!Ae&&!ue?Ee[ie]=v(S.image[ie],!0,r.maxCubemapSize):Ee[ie]=ue?S.image[ie].image:S.image[ie],Ee[ie]=He(S,Ee[ie]);const Ue=Ee[0],pe=s.convert(S.format,S.colorSpace),fe=s.convert(S.type),Re=y(S.internalFormat,pe,fe,S.colorSpace),O=S.isVideoTexture!==!0,le=W.__version===void 0||q===!0,ge=$.dataReady;let Pe=E(S,Ue);ye(i.TEXTURE_CUBE_MAP,S);let he;if(Ae){O&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Re,Ue.width,Ue.height);for(let ie=0;ie<6;ie++){he=Ee[ie].mipmaps;for(let De=0;De<he.length;De++){const ke=he[De];S.format!==Zt?pe!==null?O?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,0,0,ke.width,ke.height,pe,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,Re,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,0,0,ke.width,ke.height,pe,fe,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,Re,ke.width,ke.height,0,pe,fe,ke.data)}}}else{if(he=S.mipmaps,O&&le){he.length>0&&Pe++;const ie=Fe(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Re,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ue){O?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ee[ie].width,Ee[ie].height,pe,fe,Ee[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Re,Ee[ie].width,Ee[ie].height,0,pe,fe,Ee[ie].data);for(let De=0;De<he.length;De++){const et=he[De].image[ie].image;O?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,0,0,et.width,et.height,pe,fe,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,Re,et.width,et.height,0,pe,fe,et.data)}}else{O?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,pe,fe,Ee[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Re,pe,fe,Ee[ie]);for(let De=0;De<he.length;De++){const ke=he[De];O?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,0,0,pe,fe,ke.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,Re,pe,fe,ke.image[ie])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),W.__version=$.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function xe(P,S,N,q,$,W){const me=s.convert(N.format,N.colorSpace),oe=s.convert(N.type),be=y(N.internalFormat,me,oe,N.colorSpace),Ae=n.get(S),ue=n.get(N);if(ue.__renderTarget=S,!Ae.__hasExternalTextures){const Ee=Math.max(1,S.width>>W),Ue=Math.max(1,S.height>>W);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,W,be,Ee,Ue,S.depth,0,me,oe,null):t.texImage2D($,W,be,Ee,Ue,0,me,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),te(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,$,ue.__webglTexture,0,de(S)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,$,ue.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(P,S,N){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){const q=S.depthTexture,$=q&&q.isDepthTexture?q.type:null,W=_(S.stencilBuffer,$),me=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=de(S);te(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,W,S.width,S.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,W,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,W,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,P)}else{const q=S.textures;for(let $=0;$<q.length;$++){const W=q[$],me=s.convert(W.format,W.colorSpace),oe=s.convert(W.type),be=y(W.internalFormat,me,oe,W.colorSpace),Ae=de(S);N&&te(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,be,S.width,S.height):te(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,be,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,be,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);const $=q.__webglTexture,W=de(S);if(S.depthTexture.format===Nr)te(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(S.depthTexture.format===Fr)te(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Te(P){const S=n.get(P),N=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const q=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",$)};q.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=q}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");const q=P.texture.mipmaps;q&&q.length>0?we(S.__webglFramebuffer[0],P):we(S.__webglFramebuffer,P)}else if(N){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=i.createRenderbuffer(),Me(S.__webglDepthbuffer[q],P,!1);else{const $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=S.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,W)}}else{const q=P.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Me(S.__webglDepthbuffer,P,!1);else{const $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(P,S,N){const q=n.get(P);S!==void 0&&xe(q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Te(P)}function D(P){const S=P.texture,N=n.get(P),q=n.get(S);P.addEventListener("dispose",b);const $=P.textures,W=P.isWebGLCubeRenderTarget===!0,me=$.length>1;if(me||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=S.version,o.memory.textures++),W){N.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0){N.__webglFramebuffer[oe]=[];for(let be=0;be<S.mipmaps.length;be++)N.__webglFramebuffer[oe][be]=i.createFramebuffer()}else N.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){N.__webglFramebuffer=[];for(let oe=0;oe<S.mipmaps.length;oe++)N.__webglFramebuffer[oe]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(me)for(let oe=0,be=$.length;oe<be;oe++){const Ae=n.get($[oe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&te(P)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let oe=0;oe<$.length;oe++){const be=$[oe];N.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[oe]);const Ae=s.convert(be.format,be.colorSpace),ue=s.convert(be.type),Ee=y(be.internalFormat,Ae,ue,be.colorSpace,P.isXRRenderTarget===!0),Ue=de(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,Ee,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,N.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(N.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),ye(i.TEXTURE_CUBE_MAP,S);for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0)for(let be=0;be<S.mipmaps.length;be++)xe(N.__webglFramebuffer[oe][be],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be);else xe(N.__webglFramebuffer[oe],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let oe=0,be=$.length;oe<be;oe++){const Ae=$[oe],ue=n.get(Ae);let Ee=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ee=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ue.__webglTexture),ye(Ee,Ae),xe(N.__webglFramebuffer,P,Ae,i.COLOR_ATTACHMENT0+oe,Ee,0),m(Ae)&&p(Ee)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(oe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,q.__webglTexture),ye(oe,S),S.mipmaps&&S.mipmaps.length>0)for(let be=0;be<S.mipmaps.length;be++)xe(N.__webglFramebuffer[be],P,S,i.COLOR_ATTACHMENT0,oe,be);else xe(N.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,oe,0);m(S)&&p(oe),t.unbindTexture()}P.depthBuffer&&Te(P)}function ee(P){const S=P.textures;for(let N=0,q=S.length;N<q;N++){const $=S[N];if(m($)){const W=w(P),me=n.get($).__webglTexture;t.bindTexture(W,me),p(W),t.unbindTexture()}}}const H=[],j=[];function Q(P){if(P.samples>0){if(te(P)===!1){const S=P.textures,N=P.width,q=P.height;let $=i.COLOR_BUFFER_BIT;const W=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(P),oe=S.length>1;if(oe)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);const be=P.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[Ae]);const ue=n.get(S[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,N,q,0,0,N,q,$,i.NEAREST),c===!0&&(H.length=0,j.length=0,H.push(i.COLOR_ATTACHMENT0+Ae),P.depthBuffer&&P.resolveDepthBuffer===!1&&(H.push(W),j.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,me.__webglColorRenderbuffer[Ae]);const ue=n.get(S[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function de(P){return Math.min(r.maxSamples,P.samples)}function te(P){const S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function re(P){const S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function He(P,S){const N=P.colorSpace,q=P.format,$=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||N!==Ji&&N!==qn&&(it.getTransfer(N)===ot?(q!==Zt||$!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),S}function Fe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=X,this.setTexture3D=F,this.setTextureCube=z,this.rebindTextures=_e,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=te}function _1(i,e){function t(n,r=qn){let s;const o=it.getTransfer(r);if(n===mn)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ml)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===so)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fu)return i.BYTE;if(n===du)return i.SHORT;if(n===pi)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===pu)return i.ALPHA;if(n===oo)return i.RGB;if(n===Zt)return i.RGBA;if(n===Nr)return i.DEPTH_COMPONENT;if(n===Fr)return i.DEPTH_STENCIL;if(n===Gr)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===wl)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===Ds||n===Us||n===Is||n===Ns)if(o===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ds)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ds)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Us)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Is)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ns)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Ua||n===Ia||n===Na)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Da)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ia)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Oa||n===Ba)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Fa||n===Oa)return o===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ba)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===za||n===ka||n===Ha||n===Va||n===Ga||n===Wa||n===Xa||n===qa||n===$a||n===Ya||n===ja||n===Za||n===Ja||n===Ka)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===za)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ga)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ja)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ka)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===el||n===tl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Qa)return o===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===rl||n===sl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===nl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===il)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const x1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class M1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Ru(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Rt({vertexShader:x1,fragmentShader:y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S1 extends nr{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new M1,p={},w=t.getContextAttributes();let y=null,_=null;const E=[],T=[],b=new ce;let A=null;const M=new Ut;M.viewport=new lt;const x=new Ut;x.viewport=new lt;const C=[M,x],L=new Gp;let I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ne=E[K];return ne===void 0&&(ne=new Ho,E[K]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(K){let ne=E[K];return ne===void 0&&(ne=new Ho,E[K]=ne),ne.getGripSpace()},this.getHand=function(K){let ne=E[K];return ne===void 0&&(ne=new Ho,E[K]=ne),ne.getHandSpace()};function k(K){const ne=T.indexOf(K.inputSource);if(ne===-1)return;const xe=E[ne];xe!==void 0&&(xe.update(K.inputSource,K.frame,l||o),xe.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",F);for(let K=0;K<E.length;K++){const ne=T[K];ne!==null&&(T[K]=null,E[K].disconnect(ne))}I=null,B=null,m.reset();for(const K in p)delete p[K];e.setRenderTarget(y),f=null,d=null,u=null,r=null,_=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",X),r.addEventListener("inputsourceschange",F),w.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Me=null,we=null;w.depth&&(we=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=w.stencil?Fr:Nr,Me=w.stencil?Ir:mi);const Te={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Te),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new It(d.textureWidth,d.textureHeight,{format:Zt,type:mn,depthTexture:new Qi(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const xe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new It(f.framebufferWidth,f.framebufferHeight,{format:Zt,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ze.setContext(r),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(K){for(let ne=0;ne<K.removed.length;ne++){const xe=K.removed[ne],Me=T.indexOf(xe);Me>=0&&(T[Me]=null,E[Me].disconnect(xe))}for(let ne=0;ne<K.added.length;ne++){const xe=K.added[ne];let Me=T.indexOf(xe);if(Me===-1){for(let Te=0;Te<E.length;Te++)if(Te>=T.length){T.push(xe),Me=Te;break}else if(T[Te]===null){T[Te]=xe,Me=Te;break}if(Me===-1)break}const we=E[Me];we&&we.connect(xe)}}const z=new U,Y=new U;function se(K,ne,xe){z.setFromMatrixPosition(ne.matrixWorld),Y.setFromMatrixPosition(xe.matrixWorld);const Me=z.distanceTo(Y),we=ne.projectionMatrix.elements,Te=xe.projectionMatrix.elements,_e=we[14]/(we[10]-1),D=we[14]/(we[10]+1),ee=(we[9]+1)/we[5],H=(we[9]-1)/we[5],j=(we[8]-1)/we[0],Q=(Te[8]+1)/Te[0],de=_e*j,te=_e*Q,re=Me/(-j+Q),He=re*-j;if(ne.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(He),K.translateZ(re),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),we[10]===-1)K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Fe=_e+re,P=D+re,S=de-He,N=te+(Me-He),q=ee*D/P*Fe,$=H*D/P*Fe;K.projectionMatrix.makePerspective(S,N,q,$,Fe,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ae(K,ne){ne===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ne.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ne=K.near,xe=K.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),L.near=x.near=M.near=ne,L.far=x.far=M.far=xe,(I!==L.near||B!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,B=L.far),L.layers.mask=K.layers.mask|6,M.layers.mask=L.layers.mask&3,x.layers.mask=L.layers.mask&5;const Me=K.parent,we=L.cameras;ae(L,Me);for(let Te=0;Te<we.length;Te++)ae(we[Te],Me);we.length===2?se(L,M,x):L.projectionMatrix.copy(M.projectionMatrix),ye(K,L,Me)};function ye(K,ne,xe){xe===null?K.matrix.copy(ne.matrixWorld):(K.matrix.copy(xe.matrixWorld),K.matrix.invert(),K.matrix.multiply(ne.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ol*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(K){return p[K]};let Ie=null;function Be(K,ne){if(h=ne.getViewerPose(l||o),g=ne,h!==null){const xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Me=!1;xe.length!==L.cameras.length&&(L.cameras.length=0,Me=!0);for(let D=0;D<xe.length;D++){const ee=xe[D];let H=null;if(f!==null)H=f.getViewport(ee);else{const Q=u.getViewSubImage(d,ee);H=Q.viewport,D===0&&(e.setRenderTargetTextures(_,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(_))}let j=C[D];j===void 0&&(j=new Ut,j.layers.enable(D),j.viewport=new lt,C[D]=j),j.matrix.fromArray(ee.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ee.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(H.x,H.y,H.width,H.height),D===0&&(L.matrix.copy(j.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Me===!0&&L.cameras.push(j)}const we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const D=u.getDepthInformation(xe[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(we&&we.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<xe.length;D++){const ee=xe[D].camera;if(ee){let H=p[ee];H||(H=new Ru,p[ee]=H);const j=u.getCameraImage(ee);H.sourceTexture=j}}}}for(let xe=0;xe<E.length;xe++){const Me=T[xe],we=E[xe];Me!==null&&we!==void 0&&we.update(Me,ne,l||o)}Ie&&Ie(K,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const ze=new Vu;ze.setAnimationLoop(Be),this.setAnimationLoop=function(K){Ie=K},this.dispose=function(){}}}const oi=new Wt,w1=new rt;function b1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,w,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,w,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===At&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===At&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=e.get(p),y=w.envMap,_=w.envMapRotation;y&&(m.envMap.value=y,oi.copy(_),oi.x*=-1,oi.y*=-1,oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.envMapRotation.value.setFromMatrix4(w1.makeRotationFromEuler(oi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,w,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===At&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function E1(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,y){const _=y.program;n.uniformBlockBinding(w,_)}function l(w,y){let _=r[w.id];_===void 0&&(g(w),_=h(w),r[w.id]=_,w.addEventListener("dispose",m));const E=y.program;n.updateUBOMapping(w,E);const T=e.render.frame;s[w.id]!==T&&(d(w),s[w.id]=T)}function h(w){const y=u();w.__bindingPointIndex=y;const _=i.createBuffer(),E=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const y=r[w.id],_=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,b=_.length;T<b;T++){const A=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,x=A.length;M<x;M++){const C=A[M];if(f(C,T,M,E)===!0){const L=C.__offset,I=Array.isArray(C.value)?C.value:[C.value];let B=0;for(let k=0;k<I.length;k++){const X=I[k],F=v(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,L+B,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,B),B+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,y,_,E){const T=w.value,b=y+"_"+_;if(E[b]===void 0)return typeof T=="number"||typeof T=="boolean"?E[b]=T:E[b]=T.clone(),!0;{const A=E[b];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return E[b]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(w){const y=w.uniforms;let _=0;const E=16;for(let b=0,A=y.length;b<A;b++){const M=Array.isArray(y[b])?y[b]:[y[b]];for(let x=0,C=M.length;x<C;x++){const L=M[x],I=Array.isArray(L.value)?L.value:[L.value];for(let B=0,k=I.length;B<k;B++){const X=I[B],F=v(X),z=_%E,Y=z%F.boundary,se=z+Y;_+=Y,se!==0&&E-se<F.storage&&(_+=E-se),L.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=F.storage}}}const T=_%E;return T>0&&(_+=E-T),w.__size=_,w.__cache={},this}function v(w){const y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function m(w){const y=w.target;y.removeEventListener("dispose",m);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(const w in r)i.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class T1{constructor(e={}){const{canvas:t=Cd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const w=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let E=!1;this._outputColorSpace=Bt;let T=0,b=0,A=null,M=-1,x=null;const C=new lt,L=new lt;let I=null;const B=new qe(0);let k=0,X=t.width,F=t.height,z=1,Y=null,se=null;const ae=new lt(0,0,X,F),ye=new lt(0,0,X,F);let Ie=!1;const Be=new lo;let ze=!1,K=!1;const ne=new rt,xe=new U,Me=new lt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Te=!1;function _e(){return A===null?z:1}let D=n;function ee(R,V){return t.getContext(R,V)}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gl}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",he,!1),D===null){const V="webgl2";if(D=ee(V,R),D===null)throw ee(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let H,j,Q,de,te,re,He,Fe,P,S,N,q,$,W,me,oe,be,Ae,ue,Ee,Ue,pe,fe,Re;function O(){H=new Fg(D),H.init(),pe=new _1(D,H),j=new Rg(D,H,e,pe),Q=new g1(D,H),j.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),de=new zg(D),te=new i1,re=new v1(D,H,Q,te,j,pe,de),He=new Lg(_),Fe=new Ng(_),P=new Xp(D),fe=new Ag(D,P),S=new Og(D,P,de,fe),N=new Hg(D,S,P,de),ue=new kg(D,j,re),oe=new Pg(te),q=new n1(_,He,Fe,H,j,fe,oe),$=new b1(_,te),W=new s1,me=new u1(H),Ae=new Tg(_,He,Fe,Q,N,f,c),be=new p1(_,N,j),Re=new E1(D,de,j,Q),Ee=new Cg(D,H,de),Ue=new Bg(D,H,de),de.programs=q.programs,_.capabilities=j,_.extensions=H,_.properties=te,_.renderLists=W,_.shadowMap=be,_.state=Q,_.info=de}O();const le=new S1(_,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=H.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=H.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(X,F,!1))},this.getSize=function(R){return R.set(X,F)},this.setSize=function(R,V,Z=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=R,F=V,t.width=Math.floor(R*z),t.height=Math.floor(V*z),Z===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(X*z,F*z).floor()},this.setDrawingBufferSize=function(R,V,Z){X=R,F=V,z=Z,t.width=Math.floor(R*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(ae)},this.setViewport=function(R,V,Z,J){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,V,Z,J),Q.viewport(C.copy(ae).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(ye)},this.setScissor=function(R,V,Z,J){R.isVector4?ye.set(R.x,R.y,R.z,R.w):ye.set(R,V,Z,J),Q.scissor(L.copy(ye).multiplyScalar(z).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(R){Q.setScissorTest(Ie=R)},this.setOpaqueSort=function(R){Y=R},this.setTransparentSort=function(R){se=R},this.getClearColor=function(R){return R.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,Z=!0){let J=0;if(R){let G=!1;if(A!==null){const ve=A.texture.format;G=ve===El||ve===bl||ve===Sl}if(G){const ve=A.texture.type,Le=ve===mn||ve===mi||ve===pi||ve===Ir||ve===xl||ve===yl,Oe=Ae.getClearColor(),Ne=Ae.getClearAlpha(),We=Oe.r,Xe=Oe.g,Ve=Oe.b;Le?(g[0]=We,g[1]=Xe,g[2]=Ve,g[3]=Ne,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=We,v[1]=Xe,v[2]=Ve,v[3]=Ne,D.clearBufferiv(D.COLOR,0,v))}else J|=D.COLOR_BUFFER_BIT}V&&(J|=D.DEPTH_BUFFER_BIT),Z&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Ae.dispose(),W.dispose(),me.dispose(),te.dispose(),He.dispose(),Fe.dispose(),N.dispose(),fe.dispose(),Re.dispose(),q.dispose(),le.dispose(),le.removeEventListener("sessionstart",vn),le.removeEventListener("sessionend",ic),Qn.stop()};function ge(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const R=de.autoReset,V=be.enabled,Z=be.autoUpdate,J=be.needsUpdate,G=be.type;O(),de.autoReset=R,be.enabled=V,be.autoUpdate=Z,be.needsUpdate=J,be.type=G}function he(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ie(R){const V=R.target;V.removeEventListener("dispose",ie),De(V)}function De(R){ke(R),te.remove(R)}function ke(R){const V=te.get(R).programs;V!==void 0&&(V.forEach(function(Z){q.releaseProgram(Z)}),R.isShaderMaterial&&q.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,Z,J,G,ve){V===null&&(V=we);const Le=G.isMesh&&G.matrixWorld.determinant()<0,Oe=wf(R,V,Z,J,G);Q.setMaterial(J,Le);let Ne=Z.index,We=1;if(J.wireframe===!0){if(Ne=S.getWireframeAttribute(Z),Ne===void 0)return;We=2}const Xe=Z.drawRange,Ve=Z.attributes.position;let Ke=Xe.start*We,st=(Xe.start+Xe.count)*We;ve!==null&&(Ke=Math.max(Ke,ve.start*We),st=Math.min(st,(ve.start+ve.count)*We)),Ne!==null?(Ke=Math.max(Ke,0),st=Math.min(st,Ne.count)):Ve!=null&&(Ke=Math.max(Ke,0),st=Math.min(st,Ve.count));const xt=st-Ke;if(xt<0||xt===1/0)return;fe.setup(G,J,Oe,Z,Ne);let ft,ct=Ee;if(Ne!==null&&(ft=P.get(Ne),ct=Ue,ct.setIndex(ft)),G.isMesh)J.wireframe===!0?(Q.setLineWidth(J.wireframeLinewidth*_e()),ct.setMode(D.LINES)):ct.setMode(D.TRIANGLES);else if(G.isLine){let Ge=J.linewidth;Ge===void 0&&(Ge=1),Q.setLineWidth(Ge*_e()),G.isLineSegments?ct.setMode(D.LINES):G.isLineLoop?ct.setMode(D.LINE_LOOP):ct.setMode(D.LINE_STRIP)}else G.isPoints?ct.setMode(D.POINTS):G.isSprite&&ct.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))ct.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ge=G._multiDrawStarts,mt=G._multiDrawCounts,nt=G._multiDrawCount,Xt=Ne?P.get(Ne).bytesPerElement:1,Mi=te.get(J).currentProgram.getUniforms();for(let qt=0;qt<nt;qt++)Mi.setValue(D,"_gl_DrawID",qt),ct.render(Ge[qt]/Xt,mt[qt])}else if(G.isInstancedMesh)ct.renderInstances(Ke,xt,G.count);else if(Z.isInstancedBufferGeometry){const Ge=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,mt=Math.min(Z.instanceCount,Ge);ct.renderInstances(Ke,xt,mt)}else ct.render(Ke,xt)};function et(R,V,Z){R.transparent===!0&&R.side===Qe&&R.forceSinglePass===!1?(R.side=At,R.needsUpdate=!0,qr(R,V,Z),R.side=Kt,R.needsUpdate=!0,qr(R,V,Z),R.side=Qe):qr(R,V,Z)}this.compile=function(R,V,Z=null){Z===null&&(Z=R),p=me.get(Z),p.init(V),y.push(p),Z.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),R!==Z&&R.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const J=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ve=G.material;if(ve)if(Array.isArray(ve))for(let Le=0;Le<ve.length;Le++){const Oe=ve[Le];et(Oe,Z,G),J.add(Oe)}else et(ve,Z,G),J.add(ve)}),p=y.pop(),J},this.compileAsync=function(R,V,Z=null){const J=this.compile(R,V,Z);return new Promise(G=>{function ve(){if(J.forEach(function(Le){te.get(Le).currentProgram.isReady()&&J.delete(Le)}),J.size===0){G(R);return}setTimeout(ve,10)}H.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let tt=null;function kt(R){tt&&tt(R)}function vn(){Qn.stop()}function ic(){Qn.start()}const Qn=new Vu;Qn.setAnimationLoop(kt),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(R){tt=R,le.setAnimationLoop(R),R===null?Qn.stop():Qn.start()},le.addEventListener("sessionstart",vn),le.addEventListener("sessionend",ic),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(V),V=le.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,V,A),p=me.get(R,y.length),p.init(V),y.push(p),ne.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Be.setFromProjectionMatrix(ne,Mn,V.reversedDepth),K=this.localClippingEnabled,ze=oe.init(this.clippingPlanes,K),m=W.get(R,w.length),m.init(),w.push(m),le.enabled===!0&&le.isPresenting===!0){const ve=_.xr.getDepthSensingMesh();ve!==null&&vo(ve,V,-1/0,_.sortObjects)}vo(R,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Y,se),Te=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Te&&Ae.addToRenderList(m,R),this.info.render.frame++,ze===!0&&oe.beginShadows();const Z=p.state.shadowsArray;be.render(Z,R,V),ze===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,G=m.transmissive;if(p.setupLights(),V.isArrayCamera){const ve=V.cameras;if(G.length>0)for(let Le=0,Oe=ve.length;Le<Oe;Le++){const Ne=ve[Le];sc(J,G,R,Ne)}Te&&Ae.render(R);for(let Le=0,Oe=ve.length;Le<Oe;Le++){const Ne=ve[Le];rc(m,R,Ne,Ne.viewport)}}else G.length>0&&sc(J,G,R,V),Te&&Ae.render(R),rc(m,R,V);A!==null&&b===0&&(re.updateMultisampleRenderTarget(A),re.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,V),fe.resetDefaultState(),M=-1,x=null,y.pop(),y.length>0?(p=y[y.length-1],ze===!0&&oe.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function vo(R,V,Z,J){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Be.intersectsSprite(R)){J&&Me.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ne);const Le=N.update(R),Oe=R.material;Oe.visible&&m.push(R,Le,Oe,Z,Me.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Be.intersectsObject(R))){const Le=N.update(R),Oe=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Me.copy(R.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Me.copy(Le.boundingSphere.center)),Me.applyMatrix4(R.matrixWorld).applyMatrix4(ne)),Array.isArray(Oe)){const Ne=Le.groups;for(let We=0,Xe=Ne.length;We<Xe;We++){const Ve=Ne[We],Ke=Oe[Ve.materialIndex];Ke&&Ke.visible&&m.push(R,Le,Ke,Z,Me.z,Ve)}}else Oe.visible&&m.push(R,Le,Oe,Z,Me.z,null)}}const ve=R.children;for(let Le=0,Oe=ve.length;Le<Oe;Le++)vo(ve[Le],V,Z,J)}function rc(R,V,Z,J){const G=R.opaque,ve=R.transmissive,Le=R.transparent;p.setupLightsView(Z),ze===!0&&oe.setGlobalState(_.clippingPlanes,Z),J&&Q.viewport(C.copy(J)),G.length>0&&Xr(G,V,Z),ve.length>0&&Xr(ve,V,Z),Le.length>0&&Xr(Le,V,Z),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function sc(R,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new It(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?Zn:mn,minFilter:Un,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const ve=p.state.transmissionRenderTarget[J.id],Le=J.viewport||C;ve.setSize(Le.z*_.transmissionResolutionScale,Le.w*_.transmissionResolutionScale);const Oe=_.getRenderTarget(),Ne=_.getActiveCubeFace(),We=_.getActiveMipmapLevel();_.setRenderTarget(ve),_.getClearColor(B),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),Te&&Ae.render(Z);const Xe=_.toneMapping;_.toneMapping=$n;const Ve=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),ze===!0&&oe.setGlobalState(_.clippingPlanes,J),Xr(R,Z,J),re.updateMultisampleRenderTarget(ve),re.updateRenderTargetMipmap(ve),H.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let st=0,xt=V.length;st<xt;st++){const ft=V[st],ct=ft.object,Ge=ft.geometry,mt=ft.material,nt=ft.group;if(mt.side===Qe&&ct.layers.test(J.layers)){const Xt=mt.side;mt.side=At,mt.needsUpdate=!0,oc(ct,Z,J,Ge,mt,nt),mt.side=Xt,mt.needsUpdate=!0,Ke=!0}}Ke===!0&&(re.updateMultisampleRenderTarget(ve),re.updateRenderTargetMipmap(ve))}_.setRenderTarget(Oe,Ne,We),_.setClearColor(B,k),Ve!==void 0&&(J.viewport=Ve),_.toneMapping=Xe}function Xr(R,V,Z){const J=V.isScene===!0?V.overrideMaterial:null;for(let G=0,ve=R.length;G<ve;G++){const Le=R[G],Oe=Le.object,Ne=Le.geometry,We=Le.group;let Xe=Le.material;Xe.allowOverride===!0&&J!==null&&(Xe=J),Oe.layers.test(Z.layers)&&oc(Oe,V,Z,Ne,Xe,We)}}function oc(R,V,Z,J,G,ve){R.onBeforeRender(_,V,Z,J,G,ve),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(_,V,Z,J,R,ve),G.transparent===!0&&G.side===Qe&&G.forceSinglePass===!1?(G.side=At,G.needsUpdate=!0,_.renderBufferDirect(Z,V,J,G,R,ve),G.side=Kt,G.needsUpdate=!0,_.renderBufferDirect(Z,V,J,G,R,ve),G.side=Qe):_.renderBufferDirect(Z,V,J,G,R,ve),R.onAfterRender(_,V,Z,J,G,ve)}function qr(R,V,Z){V.isScene!==!0&&(V=we);const J=te.get(R),G=p.state.lights,ve=p.state.shadowsArray,Le=G.state.version,Oe=q.getParameters(R,G.state,ve,V,Z),Ne=q.getProgramCacheKey(Oe);let We=J.programs;J.environment=R.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(R.isMeshStandardMaterial?Fe:He).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,We===void 0&&(R.addEventListener("dispose",ie),We=new Map,J.programs=We);let Xe=We.get(Ne);if(Xe!==void 0){if(J.currentProgram===Xe&&J.lightsStateVersion===Le)return lc(R,Oe),Xe}else Oe.uniforms=q.getUniforms(R),R.onBeforeCompile(Oe,_),Xe=q.acquireProgram(Oe,Ne),We.set(Ne,Xe),J.uniforms=Oe.uniforms;const Ve=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ve.clippingPlanes=oe.uniform),lc(R,Oe),J.needsLights=Ef(R),J.lightsStateVersion=Le,J.needsLights&&(Ve.ambientLightColor.value=G.state.ambient,Ve.lightProbe.value=G.state.probe,Ve.directionalLights.value=G.state.directional,Ve.directionalLightShadows.value=G.state.directionalShadow,Ve.spotLights.value=G.state.spot,Ve.spotLightShadows.value=G.state.spotShadow,Ve.rectAreaLights.value=G.state.rectArea,Ve.ltc_1.value=G.state.rectAreaLTC1,Ve.ltc_2.value=G.state.rectAreaLTC2,Ve.pointLights.value=G.state.point,Ve.pointLightShadows.value=G.state.pointShadow,Ve.hemisphereLights.value=G.state.hemi,Ve.directionalShadowMap.value=G.state.directionalShadowMap,Ve.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ve.spotShadowMap.value=G.state.spotShadowMap,Ve.spotLightMatrix.value=G.state.spotLightMatrix,Ve.spotLightMap.value=G.state.spotLightMap,Ve.pointShadowMap.value=G.state.pointShadowMap,Ve.pointShadowMatrix.value=G.state.pointShadowMatrix),J.currentProgram=Xe,J.uniformsList=null,Xe}function ac(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=Os.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function lc(R,V){const Z=te.get(R);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function wf(R,V,Z,J,G){V.isScene!==!0&&(V=we),re.resetTextureUnits();const ve=V.fog,Le=J.isMeshStandardMaterial?V.environment:null,Oe=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ji,Ne=(J.isMeshStandardMaterial?Fe:He).get(J.envMap||Le),We=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Xe=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ve=!!Z.morphAttributes.position,Ke=!!Z.morphAttributes.normal,st=!!Z.morphAttributes.color;let xt=$n;J.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(xt=_.toneMapping);const ft=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ct=ft!==void 0?ft.length:0,Ge=te.get(J),mt=p.state.lights;if(ze===!0&&(K===!0||R!==x)){const Nt=R===x&&J.id===M;oe.setState(J,R,Nt)}let nt=!1;J.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==mt.state.version||Ge.outputColorSpace!==Oe||G.isBatchedMesh&&Ge.batching===!1||!G.isBatchedMesh&&Ge.batching===!0||G.isBatchedMesh&&Ge.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ge.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ge.instancing===!1||!G.isInstancedMesh&&Ge.instancing===!0||G.isSkinnedMesh&&Ge.skinning===!1||!G.isSkinnedMesh&&Ge.skinning===!0||G.isInstancedMesh&&Ge.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ge.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ge.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ge.instancingMorph===!1&&G.morphTexture!==null||Ge.envMap!==Ne||J.fog===!0&&Ge.fog!==ve||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==oe.numPlanes||Ge.numIntersection!==oe.numIntersection)||Ge.vertexAlphas!==We||Ge.vertexTangents!==Xe||Ge.morphTargets!==Ve||Ge.morphNormals!==Ke||Ge.morphColors!==st||Ge.toneMapping!==xt||Ge.morphTargetsCount!==ct)&&(nt=!0):(nt=!0,Ge.__version=J.version);let Xt=Ge.currentProgram;nt===!0&&(Xt=qr(J,V,G));let Mi=!1,qt=!1,or=!1;const gt=Xt.getUniforms(),Qt=Ge.uniforms;if(Q.useProgram(Xt.program)&&(Mi=!0,qt=!0,or=!0),J.id!==M&&(M=J.id,qt=!0),Mi||x!==R){Q.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),gt.setValue(D,"projectionMatrix",R.projectionMatrix),gt.setValue(D,"viewMatrix",R.matrixWorldInverse);const Ht=gt.map.cameraPosition;Ht!==void 0&&Ht.setValue(D,xe.setFromMatrixPosition(R.matrixWorld)),j.logarithmicDepthBuffer&&gt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&gt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),x!==R&&(x=R,qt=!0,or=!0)}if(G.isSkinnedMesh){gt.setOptional(D,G,"bindMatrix"),gt.setOptional(D,G,"bindMatrixInverse");const Nt=G.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),gt.setValue(D,"boneTexture",Nt.boneTexture,re))}G.isBatchedMesh&&(gt.setOptional(D,G,"batchingTexture"),gt.setValue(D,"batchingTexture",G._matricesTexture,re),gt.setOptional(D,G,"batchingIdTexture"),gt.setValue(D,"batchingIdTexture",G._indirectTexture,re),gt.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&gt.setValue(D,"batchingColorTexture",G._colorsTexture,re));const en=Z.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&ue.update(G,Z,Xt),(qt||Ge.receiveShadow!==G.receiveShadow)&&(Ge.receiveShadow=G.receiveShadow,gt.setValue(D,"receiveShadow",G.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Qt.envMap.value=Ne,Qt.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(Qt.envMapIntensity.value=V.environmentIntensity),qt&&(gt.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ge.needsLights&&bf(Qt,or),ve&&J.fog===!0&&$.refreshFogUniforms(Qt,ve),$.refreshMaterialUniforms(Qt,J,z,F,p.state.transmissionRenderTarget[R.id]),Os.upload(D,ac(Ge),Qt,re)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Os.upload(D,ac(Ge),Qt,re),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&gt.setValue(D,"center",G.center),gt.setValue(D,"modelViewMatrix",G.modelViewMatrix),gt.setValue(D,"normalMatrix",G.normalMatrix),gt.setValue(D,"modelMatrix",G.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Nt=J.uniformsGroups;for(let Ht=0,_o=Nt.length;Ht<_o;Ht++){const ei=Nt[Ht];Re.update(ei,Xt),Re.bind(ei,Xt)}}return Xt}function bf(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Ef(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,V,Z){const J=te.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),te.get(R.texture).__webglTexture=V,te.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){const Z=te.get(R);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};const Tf=D.createFramebuffer();this.setRenderTarget=function(R,V=0,Z=0){A=R,T=V,b=Z;let J=!0,G=null,ve=!1,Le=!1;if(R){const Ne=te.get(R);if(Ne.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(D.FRAMEBUFFER,null),J=!1;else if(Ne.__webglFramebuffer===void 0)re.setupRenderTarget(R);else if(Ne.__hasExternalTextures)re.rebindTextures(R,te.get(R.texture).__webglTexture,te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ve=R.depthTexture;if(Ne.__boundDepthTexture!==Ve){if(Ve!==null&&te.has(Ve)&&(R.width!==Ve.image.width||R.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(R)}}const We=R.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Le=!0);const Xe=te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xe[V])?G=Xe[V][Z]:G=Xe[V],ve=!0):R.samples>0&&re.useMultisampledRTT(R)===!1?G=te.get(R).__webglMultisampledFramebuffer:Array.isArray(Xe)?G=Xe[Z]:G=Xe,C.copy(R.viewport),L.copy(R.scissor),I=R.scissorTest}else C.copy(ae).multiplyScalar(z).floor(),L.copy(ye).multiplyScalar(z).floor(),I=Ie;if(Z!==0&&(G=Tf),Q.bindFramebuffer(D.FRAMEBUFFER,G)&&J&&Q.drawBuffers(R,G),Q.viewport(C),Q.scissor(L),Q.setScissorTest(I),ve){const Ne=te.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ne.__webglTexture,Z)}else if(Le){const Ne=V;for(let We=0;We<R.textures.length;We++){const Xe=te.get(R.textures[We]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+We,Xe.__webglTexture,Z,Ne)}}else if(R!==null&&Z!==0){const Ne=te.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ne.__webglTexture,Z)}M=-1},this.readRenderTargetPixels=function(R,V,Z,J,G,ve,Le,Oe=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne){Q.bindFramebuffer(D.FRAMEBUFFER,Ne);try{const We=R.textures[Oe],Xe=We.format,Ve=We.type;if(!j.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-J&&Z>=0&&Z<=R.height-G&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Oe),D.readPixels(V,Z,J,G,pe.convert(Xe),pe.convert(Ve),ve))}finally{const We=A!==null?te.get(A).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,V,Z,J,G,ve,Le,Oe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne)if(V>=0&&V<=R.width-J&&Z>=0&&Z<=R.height-G){Q.bindFramebuffer(D.FRAMEBUFFER,Ne);const We=R.textures[Oe],Xe=We.format,Ve=We.type;if(!j.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ke),D.bufferData(D.PIXEL_PACK_BUFFER,ve.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Oe),D.readPixels(V,Z,J,G,pe.convert(Xe),pe.convert(Ve),0);const st=A!==null?te.get(A).__webglFramebuffer:null;Q.bindFramebuffer(D.FRAMEBUFFER,st);const xt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Rd(D,xt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ke),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ve),D.deleteBuffer(Ke),D.deleteSync(xt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,Z=0){const J=Math.pow(2,-Z),G=Math.floor(R.image.width*J),ve=Math.floor(R.image.height*J),Le=V!==null?V.x:0,Oe=V!==null?V.y:0;re.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Le,Oe,G,ve),Q.unbindTexture()};const Af=D.createFramebuffer(),Cf=D.createFramebuffer();this.copyTextureToTexture=function(R,V,Z=null,J=null,G=0,ve=null){ve===null&&(G!==0?(Or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=G,G=0):ve=0);let Le,Oe,Ne,We,Xe,Ve,Ke,st,xt;const ft=R.isCompressedTexture?R.mipmaps[ve]:R.image;if(Z!==null)Le=Z.max.x-Z.min.x,Oe=Z.max.y-Z.min.y,Ne=Z.isBox3?Z.max.z-Z.min.z:1,We=Z.min.x,Xe=Z.min.y,Ve=Z.isBox3?Z.min.z:0;else{const en=Math.pow(2,-G);Le=Math.floor(ft.width*en),Oe=Math.floor(ft.height*en),R.isDataArrayTexture?Ne=ft.depth:R.isData3DTexture?Ne=Math.floor(ft.depth*en):Ne=1,We=0,Xe=0,Ve=0}J!==null?(Ke=J.x,st=J.y,xt=J.z):(Ke=0,st=0,xt=0);const ct=pe.convert(V.format),Ge=pe.convert(V.type);let mt;V.isData3DTexture?(re.setTexture3D(V,0),mt=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(re.setTexture2DArray(V,0),mt=D.TEXTURE_2D_ARRAY):(re.setTexture2D(V,0),mt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);const nt=D.getParameter(D.UNPACK_ROW_LENGTH),Xt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Mi=D.getParameter(D.UNPACK_SKIP_PIXELS),qt=D.getParameter(D.UNPACK_SKIP_ROWS),or=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ft.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ft.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,We),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ve);const gt=R.isDataArrayTexture||R.isData3DTexture,Qt=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){const en=te.get(R),Nt=te.get(V),Ht=te.get(en.__renderTarget),_o=te.get(Nt.__renderTarget);Q.bindFramebuffer(D.READ_FRAMEBUFFER,Ht.__webglFramebuffer),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,_o.__webglFramebuffer);for(let ei=0;ei<Ne;ei++)gt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,te.get(R).__webglTexture,G,Ve+ei),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,te.get(V).__webglTexture,ve,xt+ei)),D.blitFramebuffer(We,Xe,Le,Oe,Ke,st,Le,Oe,D.DEPTH_BUFFER_BIT,D.NEAREST);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||te.has(R)){const en=te.get(R),Nt=te.get(V);Q.bindFramebuffer(D.READ_FRAMEBUFFER,Af),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,Cf);for(let Ht=0;Ht<Ne;Ht++)gt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,en.__webglTexture,G,Ve+Ht):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,en.__webglTexture,G),Qt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.__webglTexture,ve,xt+Ht):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nt.__webglTexture,ve),G!==0?D.blitFramebuffer(We,Xe,Le,Oe,Ke,st,Le,Oe,D.COLOR_BUFFER_BIT,D.NEAREST):Qt?D.copyTexSubImage3D(mt,ve,Ke,st,xt+Ht,We,Xe,Le,Oe):D.copyTexSubImage2D(mt,ve,Ke,st,We,Xe,Le,Oe);Q.bindFramebuffer(D.READ_FRAMEBUFFER,null),Q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Qt?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(mt,ve,Ke,st,xt,Le,Oe,Ne,ct,Ge,ft.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(mt,ve,Ke,st,xt,Le,Oe,Ne,ct,ft.data):D.texSubImage3D(mt,ve,Ke,st,xt,Le,Oe,Ne,ct,Ge,ft):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ve,Ke,st,Le,Oe,ct,Ge,ft.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ve,Ke,st,ft.width,ft.height,ct,ft.data):D.texSubImage2D(D.TEXTURE_2D,ve,Ke,st,Le,Oe,ct,Ge,ft);D.pixelStorei(D.UNPACK_ROW_LENGTH,nt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Xt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Mi),D.pixelStorei(D.UNPACK_SKIP_ROWS,qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,or),ve===0&&V.generateMipmaps&&D.generateMipmap(mt),Q.unbindTexture()},this.initRenderTarget=function(R){te.get(R).__webglFramebuffer===void 0&&re.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?re.setTextureCube(R,0):R.isData3DTexture?re.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?re.setTexture2DArray(R,0):re.setTexture2D(R,0),Q.unbindTexture()},this.resetState=function(){T=0,b=0,A=null,Q.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const vr=new U;function rn(i,e,t,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;vr.copy(e),vr[n]=0,vr.normalize();const l=.5*o/(o+a),h=1-vr.angleTo(i)/c;return Math.sign(vr[t])===1?h*l:a/(o+a)+l+l*(1-h)}class $l extends wn{constructor(e=1,t=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new U,l=new U,h=new U(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new U,m=.5/o;for(let p=0,w=0;p<u.length;p+=3,w+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[w+0]=rn(v,l,"z","y",s,n),f[w+1]=1-rn(v,l,"y","z",s,t);break;case 1:v.set(-1,0,0),f[w+0]=1-rn(v,l,"z","y",s,n),f[w+1]=1-rn(v,l,"y","z",s,t);break;case 2:v.set(0,1,0),f[w+0]=1-rn(v,l,"x","z",s,e),f[w+1]=rn(v,l,"z","x",s,n);break;case 3:v.set(0,-1,0),f[w+0]=1-rn(v,l,"x","z",s,e),f[w+1]=1-rn(v,l,"z","x",s,n);break;case 4:v.set(0,0,1),f[w+0]=1-rn(v,l,"x","y",s,e),f[w+1]=1-rn(v,l,"y","x",s,t);break;case 5:v.set(0,0,-1),f[w+0]=rn(v,l,"x","y",s,e),f[w+1]=1-rn(v,l,"y","x",s,t);break}}static fromJSON(e){return new $l(e.width,e.height,e.depth,e.segments,e.radius)}}const at=Math.PI,Xi=at*2,yt=(i=0,e=0,t=0)=>new U(i,e,t),Gt=Al.clamp,St=Al.lerp,Se=Al.smoothstep,Yl=i=>(e=0,t=1)=>(i=Math.imul(i,1664525)+1013904223>>>0,St(e,t,i/4294967296)),A1=16777215,Je=(i={})=>new Wl({vertexColors:!0,roughness:.82,...i}),$u=Je(),Yu=Je({roughness:.31,metalness:.58}),ul=Je({roughness:.3,metalness:.05}),ju=Je({roughness:.52,metalness:.34}),Zu=Je({side:Qe}),C1=(i,e=A1)=>new Sn({color:new qe(e).multiplyScalar(i),vertexColors:!0});new wn;new Wr(1,12,8);new gn(1,1);yt(0,1,0);function R1(i,e,t,n=(s,o)=>[s,o],r){const s=new _t,o=[],a=[],c=[];for(let l=0;l<=e;l++)for(let h=0;h<=i;h++){const u=h/i,d=l/e;if(o.push(...t(u,d)),a.push(...n(u,d)),h<i&&l<e){const f=l*(i+1)+h;c.push(f,f+1,f+i+1,f+1,f+i+2,f+i+1)}}return s.setIndex(c),s.setAttribute("position",new Ye(o,3)),s.setAttribute("uv",new Ye(a,2)),s.computeVertexNormals(),s.userData.grid=[i,e],s}const Ju=[];function po(i,e,t){const n=new Ct;return n.colorSpace=Bt,Ju.push(()=>{const r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d")),n.image=r,n.needsUpdate=!0}),n}async function P1(){await document.fonts.ready;for(const i of Ju.splice(0))i()}const ys={z:33},L1={y:-8.18},Mh={y:2.04},Sh={x:117.1,z:48.7},Ks=.041;function ln(...i){const e=i.length-1,t=i.map(([,n],r)=>{const[s,o]=i[Math.max(0,r-1)],[a,c]=i[Math.min(r+1,e)];return r&&r<e&&(n-o)*(c-n)<=0?0:(c-o)/(a-s)});return n=>{if(n<=i[0][0])return i[0][1];if(n>=i[e][0])return i[e][1];let r=0;for(;i[r+1][0]<n;)r++;const[s,o]=i[r],[a,c]=i[r+1],l=(n-s)/(a-s);return St(o,c,l*l*(3-2*l))+(a-s)*l*(1-l)*((1-l)*t[r]-l*t[r+1])}}const D1=ln([-193,49],[-151,59],[-107,48.5],[-59,35.8],[-38,33],[-28,33],[-24.3,33],[-19.8,28.57],[-13,20.89],[-9.3,16.27],[-4,11.57],[1,10.8],[9,9.7],[15,9.37],[21,9.35],[33,8.46],[61,9.27],[87,.61],[118,-.92],[139,-7.7],[172,-18]),U1=ln([-193,-11.4],[-91,-10.2],[-51,-9.16],[-24.3,-8.36],[-18,-6.316],[-12,-4.285],[-7,-2.8],[0,-2.47],[14,-1.89],[23,-1.51],[53,-.94],[77,-1.12],[116,-1.85],[182,-3.11]),I1=i=>Se(-i,5.92,10.18)+Se(i,9.7,14.6),an=i=>St(10.77-.105*i+.14*Math.cos(i*.36),D1(i),I1(i)),jl=i=>Math.hypot(1,(an(i+.1)-an(i-.1))*5),xi=i=>St(-2.47+Ks*i,U1(i),Se(-i,7.24,11.832)+Se(i,17,23)),Bs=ln([33,-24.3],[38,-17.35],[44,-13.24],[58,-9.57],[70,-10],[81,-17.05],[103,-48.3],[121,-71.7],[138,-73.7],[165,-65.8],[191,-53.36],[202,-40.2],[222,2]),fl=ln([33,-8.36],[43,-9],[63,-9.54],[78,-9.32],[96,-6.6],[117,-3.14],[139,-.9],[179,3.4],[202,7.23],[230,9.78]),N1=i=>1.62+1.58*Se(i,72,87),F1=i=>98.24+.012*(i-2)*(i-2),O1=i=>92.57-.1*i+.59*Math.cos(i*.16),B1=ln([-37,-6.65],[-31,-6.2],[-12,-2.98],[3,-1.4],[10,-.377],[16,.76]),z1=ln([57,5],[79,8],[92,11],[100,15],[125,29],[143,35],[169,34],[187,24],[224,15]),k1=ln([-54,123],[-39,108],[-19,99],[-1,97],[13,92],[29,73],[43,66]),Ku=ln([9,68],[17,79],[28,85],[38,83],[53,77],[68,63]),Qu=ln([9,14],[17,22.5],[29,31.76],[42,34.78],[53,32.8],[67,22.4],[77,10]),H1=ln([17,-4.97],[24,-3.18],[30,1.62],[42,4.96],[55,4.16],[67,2.27],[78,-3]),dl=ln([-6,79],[12,74],[27,66],[45,63],[60,60],[78,53],[98,47],[113,41],[129,24],[160,27],[190,21]),V1=ln([9,94],[15,108],[27,116],[39,111],[45,103],[59,79]);function G1(i,e){const t=e-an(i)-jl(i)*(3.18+.61*Math.cos(.24*i));return Math.min(t,dl(i)-e,V1(e)-i,i-H1(e))}function W1(i,e){return Math.min(G1(i,e),Math.abs(i-Ku(e))-1.32,Math.abs(i-Qu(e))-1.45)}function X1(i,e){const t=Math.sin(i*.117+e*.18)*Math.cos(e*.114-i*.164),n=1-Se(i,-16,-2),r=Qu(e),s=Ku(e);let o=-3.56+.54*Se(i,r-1.25,r+1.36)+.54*Se(i,s-1.4,s+1.25);o-=n*Se(e,18,38)*2.35;const a=W1(i,e);o+=.391*(1-Se(a,-1.13,.47))+.04*t+.017*Math.sin(.817*e+i*.454),o+=.12*Math.exp(-.203*a*a);const c=-8.97+.017*(i+15)+.073*t,l=Bs(e),h=Se(e,33,37)*(1-Se(e,79,91))*Se(i,-67,-53)*(1-Se(i,l-4,l-1));let u=St(o,St(c,L1.y,h),(1-Se(i,-11,1.8))*Se(e,23,40));const d=(1-Se(i,-27,-8))*Se(e,77,117);u=St(u,fl(e)-.81-.034*Math.abs(i-l),d);const f=k1(i),g=Se(e,f-11,f+14)*(1-Se(l-i,1.4,10.3)),v=1.94*(1-Se(e,100,142))*Se(i,-39,-18)*(1-Se(i,14,31));u=St(u,Mh.y-v,g);const m=z1(e),w=Se(i,m-2,m+24)*Se(e,dl(i)-2,dl(i)+53)*(14.9+6.61*Math.sin(i*.034)+1.57*t+4.46*Se(e,112,169)),y=Se(i,m,m+18)*Se(e,112,162);u+=w*(1-y*.28)*(1-Se(i,115,145))+6.8*y;const _=Se(e,167+.13*i,222-.09*i);u+=_*(13.6+2.73*Math.sin(i*.071)+1.08*t);const E=Se(i,115,145);u=St(u,-2.36+Se(e,31,84)*(10.7+t*1.85),E),u+=Se(i,139,184)*(18.6+2.79*t)*Se(e,an(i)+3.26,an(i)+18.44);const T=1-Se(Math.hypot((i-Sh.x)*.57,e-Sh.z),8.9,15.9);if(u=St(u,-1.997,T),e>81&&i>-38&&i<22){const x=(1-Se(Math.abs(e-O1(i)),1.69,7.83))*Se(i,-38,-34)*(1-Se(i,15,21));u=St(u,B1(i),x)}if(e>28){const x=N1(e)*Math.hypot(1,Bs(e+.5)-Bs(e-.5)),C=(1-Se(Math.abs(i-l),x+.273,x+4.8))*Se(e,29,34);u=St(u,fl(e)-.056,C)}const b=F1(i),A=Se(e,b-2.48,b+4.94)*(1-Se(e,b+5.23,b+26.7));u+=A*Se(i,-32.4,-21.4)*(1-Se(i,6.77,15.43))*(1.327-.02*i+.16*t);const M=Se(e,105,120)*(1-Se(e,151,163))*Se(i,-52,-47)*(1-Se(i,-36,-29));return St(u,Mh.y-.205,M)}function wh(i,e){const t=(an(i)-e)/jl(i),n=Se(t,1.65,8.5)*2.6+Se(t,3.5,31)*8.8,r=.28*Math.sin(i*.721+e*.156)+.32*Math.cos(i*.29-e*.76),s=Se(i,16.7,17.86)*(1-Se(i,36,38));return xi(i)-.059+Se(t,1.49,2.4)*s*1.73+n+r*Se(t,1.91,4.8)}function dt(i,e={}){return Object.assign(i.userData.skin??={},e)}const ef=`
float openDye(float c){return c*(c*(c*.305306+.682171)+.0125229);}
`,q1=""+new URL("brick.webp",import.meta.url).href,$1=""+new URL("bark.webp",import.meta.url).href,Y1=""+new URL("hills.webp",import.meta.url).href,j1=""+new URL("oak.webp",import.meta.url).href,Z1=""+new URL("slate.webp",import.meta.url).href,J1=""+new URL("timber.webp",import.meta.url).href,K1=""+new URL("stone.webp",import.meta.url).href,Q1=""+new URL("earth.webp",import.meta.url).href,e_=""+new URL("lace.webp",import.meta.url).href,t_=""+new URL("leaves.webp",import.meta.url).href,n_=""+new URL("mosaic.webp",import.meta.url).href,i_=""+new URL("linen.webp",import.meta.url).href,r_=""+new URL("prints.webp",import.meta.url).href,s_=""+new URL("carpet.webp",import.meta.url).href,o_=""+new URL("terry.webp",import.meta.url).href,a_=""+new URL("coil.webp",import.meta.url).href,l_=""+new URL("moss.webp",import.meta.url).href,c_=""+new URL("hibiscus.webp",import.meta.url).href,h_=""+new URL("percale.webp",import.meta.url).href,u_=""+new URL("quartz.webp",import.meta.url).href,f_=""+new URL("brushed.webp",import.meta.url).href,d_=""+new URL("blossom.webp",import.meta.url).href,p_=""+new URL("florals.webp",import.meta.url).href,m_=""+new URL("care.webp",import.meta.url).href,g_=""+new URL("lounge.webp",import.meta.url).href,v_=""+new URL("throw.webp",import.meta.url).href,__=""+new URL("leather.webp",import.meta.url).href,bh={brick:q1,bark:$1,hills:Y1,oak:j1,slate:Z1,timber:J1,stone:K1,earth:Q1,lace:e_,leaves:t_,mosaic:n_,linen:i_,prints:r_,carpet:s_,terry:o_,coil:a_,moss:l_,hibiscus:c_,percale:h_,quartz:u_,brushed:f_,blossom:d_,florals:p_,care:m_,lounge:g_,runner:v_,leather:__},x_={blossom:[1.013,.998,.983],brushed:[1.001,.998,1.017],hibiscus:[1,1,1],lace:[1.104,.983,.863],leather:[1.134,.975,.855],linen:[1.046,.993,.931],mosaic:[1.088,.986,.881],percale:[1,.996,1.038],quartz:[1,1,1.001],slate:[.832,1.023,1.264],stone:[1.056,.993,.901],terry:[.997,.998,1.025]},_n={};function y_(){return Promise.all(Object.keys(bh).map(async i=>{const e=_n[i]=new Ct,t=x_[i];t?(e.format=Gr,e.userData.dye=new U(...t)):e.colorSpace=Bt,i!=="hills"&&i!=="leaves"&&i!=="prints"&&i!=="carpet"&&(e.wrapS=e.wrapT=Xs),e.anisotropy=i==="leaves"?2:8,e.name=i;const n=new Image;n.src=bh[i],await n.decode().catch(()=>{throw new Error("ART_UNAVAILABLE "+i)}),e.image=n,e.needsUpdate=!0}))}function M_(){const i=(de,te,re=0,He=!1)=>Je({map:_n[de],roughness:te,side:He?Qe:Kt,bumpMap:re?_n[de]:null,bumpScale:re}),e=i("timber",.56),t=i("timber",.5,.002);dt(t,{map:`
      vec3 wood=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=vec3(.51,.473,.407)+vec3(.87,1.12,1.29)*wood;
    `});const n=i("timber",.264,45e-5);dt(n,{map:dt(t).map});const r=Je({roughness:.184,metalness:.36}),s=i("timber",.91,.007);dt(s,{map:`
      vec3 board=texture2D(map,vMapUv).rgb;
      float grain=dot(board,vec3(.31,.57,.12));
      diffuseColor.rgb*=mix(board,vec3(grain),.81);
    `});const o=i("oak",.47,.004),a=Je({color:10342869,roughness:.405,metalness:.11,transparent:!0,opacity:.13,depthWrite:!1,side:Qe}),c=Je({roughness:.416,transparent:!0,opacity:.29,depthWrite:!1,side:Qe}),l=Je({color:11650264,roughness:.6,emissive:3357254,transparent:!0,opacity:.346,depthWrite:!1,side:Qe}),h=Je({color:5345947,roughness:.264,metalness:.5,transparent:!0,opacity:.56,depthWrite:!1}),u=Je({color:623990,roughness:.31,metalness:.2,side:Qe,transparent:!0,opacity:.87}),d=new Sn({color:new qe(2.6,2.25,1.9),vertexColors:!0}),f=new Sn({color:new qe(6,3.8,1.7),vertexColors:!0,side:Qe}),g=Je({color:13426393,emissive:7631722,roughness:.51,side:Qe}),v=Je({color:11782089,roughness:.145,metalness:.7}),m=Je({color:15133938,roughness:.24,metalness:.52}),p=Je({map:_n.leaves,side:Qe,alphaTest:.36,roughness:1}),w=i("slate",.82,.012),y=i("linen",.92,.003,!0),_=i("leather",.48,.0014);dt(_,{map:`
      float grain=texture2D(map,vMapUv).g;
      diffuseColor.rgb*=.54+1.18*grain;
    `});const E=i("percale",.945,45e-5,!0);dt(E,{map:`
      float fiber=texture2D(map,vMapUv).g;
      diffuseColor.rgb*=.557+.488*fiber;
    `});const T=i("percale",.94,35e-5,!0);dt(T,{map:`
      vec2 q=vMapUv;
      vec2 stitches=mat2(1.,1.,1.,-1.)*q/mix(.118,.083,smoothstep(.737,.782,abs(q.x)));
      vec2 spread=fwidth(stitches);
      vec2 seam=abs(fract(stitches+.5)-.5);
      vec2 thread=1.-smoothstep(vec2(.002),vec2(.012)+spread,seam);
      float band=smoothstep(.735,.803,abs(q.x))*(1.-smoothstep(.832,.842,abs(q.x)));
      float crossing=max(thread.x,thread.y)*(1.-smoothstep(.018,.13,max(spread.x,spread.y)));
      float fiber=texture2D(map,q*2.92).g;
      diffuseColor.rgb*=(.832+.18*fiber)*(1.-(.038+.083*band)*crossing);
    `});const b=i("quartz",.337);dt(b,{map:`
      vec3 axis=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
      vec2 point=axis.y>max(axis.x,axis.z)?housePoint.xz:axis.x>axis.z?housePoint.zy:housePoint.xy;
      diffuseColor.rgb*=texture2D(map,point*2.5).rgb;
    `});const A=i("brushed",.232);A.metalness=.79;const M=Je({roughness:.45,transparent:!0,opacity:.238,depthWrite:!1,side:Qe}),x=Je({roughness:.384}),C=Je({roughness:.15,metalness:.43,transparent:!0,opacity:.064,depthWrite:!1,side:Qe}),L=Je({transparent:!0,opacity:.246,map:_n.terry,depthWrite:!1,side:Qe}),I=Je({roughness:.172,metalness:.914}),B=Je({metalness:.938,roughness:.128}),k=i("brushed",.306);k.metalness=.623;const X=i("brushed",.255);X.metalness=.74;const F=i("brushed",.41);F.metalness=.47;const z=i("blossom",.228);dt(z,{map:`
      vec2 tile=vec2(housePoint.x+housePoint.z,housePoint.y);
      vec2 pattern=tile*1.783;
      diffuseColor.rgb*=.214+.81*texture2D(map,pattern).rgb;
    `});const Y=i("linen",.88),se=i("earth",.98,.014),ae=i("linen",.95,.005,!0),ye=i("linen",.93,.002,!0),Ie=Je({roughness:.364,color:16052959,transparent:!0,opacity:.62,depthWrite:!1}),Be=i("linen",.77,.001,!0);Be.transparent=!0,Be.opacity=.71,Be.depthWrite=!1;const ze=Je({color:8924457,roughness:.21,map:_n.hibiscus});dt(ze,{map:`
      float etching=texture2D(map,vMapUv).r;
      diffuseColor.rgb+=vec3(.101,.031,.016)*etching;
    `});const K=i("quartz",.225);dt(K,{map:`
      diffuseColor.rgb*=.737+.246*texture2D(map,housePoint.xz*2.78).rgb;
    `});const ne=i("bark",.93),xe=i("prints",.68),Me=new Sn({map:_n.prints,color:new qe(.83,.84,.85),vertexColors:!0}),we=i("carpet",1,.005),Te=i("stone",.86,.009),_e=i("stone",.97,.011);dt(_e,{uniforms:{dust:{value:_n.earth}},map:`
      vec3 stone=texture2D(map,vMapUv).rgb;
      vec3 earth=texture2D(dust,vMapUv*1.7).rgb;
      diffuseColor.rgb*=mix(stone,earth,.41+min(.41,texture2D(dust,vMapUv*.59).g*1.97));
    `});const D=i("stone",.86,.009),ee=i("brick",.894,.027,!0),H=i("lace",1,.011,!0);dt(H,{map:"diffuseColor.rgb*=vec3(.438)+texture2D(map,vMapUv).rgb*.811;"});const j=i("lace",.95,.002,!0);dt(j,{map:"diffuseColor.rgb*=vec3(.711)+texture2D(map,vMapUv).rgb*.36;"}),dt(Y,{map:"diffuseColor.rgb*=vec3(.58)+texture2D(map,vMapUv).rgb*.42;"});const Q=i("mosaic",.49,.013);return{cotton:E,quilt:T,worktop:b,stainless:A,bathChrome:I,net:L,dome:C,vent:x,liner:M,mixer:B,basinSteel:k,hob:X,refrigerator:F,ceramic:z,washerGlass:r,desk:n,florals:i("florals",.69),lounge:i("lounge",.53),runner:i("runner",.87,.0024,!0),hide:_,labels:i("care",.45),foliage:i("care",.84,0,!0),seat:Je({roughness:.281,side:Qe}),terry:i("terry",.98,.003,!0),coil:i("coil",.86,.007),moss:_n.moss,wood:e,birch:t,weathered:s,floors:o,shingle:w,soil:se,snow:ae,woven:y,drapes:ye,cabinetGlass:Ie,blind:Be,plaster:Y,rug:we,bark:ne,card:xe,tv:Me,lace:H,sheer:j,leaves:p,red:ze,enamel:K,lane:D,pavement:Te,hearthFloor:_e,masonry:ee,chrome:m,bathTiles:Q,bluePlastic:c,windows:a,innerGlass:l,exteriorGlass:h,whiteLight:d,lantern:f,mirrors:v,frosted:g,awning:u,hills:_n.hills}}const S_=new Rt({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-1,vertexShader:`
    varying vec2 st;
    varying vec2 coverage;
    attribute vec4 ink;
    void main(){
      st=uv*2.-1.; coverage=ink.rg*ink.rg;
      gl_Position=projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }`,fragmentShader:`
    varying vec2 st;
    varying vec2 coverage;
    void main(){
      float t = 1. - smoothstep(coverage.y,1.,dot(st, st));
      gl_FragColor=vec4(.032,.016,.009,t*t*coverage.x);
      #include <colorspace_fragment>
    }`}),ut={left:-10.65,right:18.75,back:-7.78,front:24.9},mo=-6.23,w_={back:-3.57},tr=-2.704,on={x:6.67,z:tr+2.08,yaw:-1.35},tf=(i,e)=>[on.x+Math.sin(on.yaw)*i,e,on.z+Math.cos(on.yaw)*i],Zl=ut.right-ut.left,b_=ut.front-ut.back,vi=(ut.left+ut.right)/2,go=(ut.front+ut.back)/2,Jl=-4.99,nf=an(mo)-1.38,Ar=5.64,Wn={z:3.673,height:2.494,depth:1.11,fall:.046,bow:.27},E_=5.93,T_={sill:1.208},A_=i=>1.59*Se(i,-5.7,-4.26)*(1-Se(i,3.76,5.35)),ta=(i,e)=>.13*Math.sin(i*1.7+e*.4)*Math.sin(e*1.63)+.05*Math.sin(i*5.1-e*2.7)+.03*Math.sin(e*10+i*4.35),Nn={x:13.64,left:8.42,right:18.22,depth:5.75},rf=an(Nn.x)-1.38-Nn.depth*.48,Eh=Nn.right-2.16,_r={x:Eh,y:xi(Eh)-.009,z:rf+.09,yaw:1.211,slope:Ks},na=i=>an(i)-1.38-A_(i),C_=i=>E_+.12+.086*Math.sin(.92*i)-.54*Se(-i,4.63,6.12);function R_(i,e){const t=xi(i),n=(e-an(i))/jl(i);if(n>1.36){const p=Se(n,1.36,1.62)*(1-Se(n,1.67,2.23)),w=St(t-.032,X1(i,e),Se(n,1.5,2.84))+p*(.093+ta(i,e)*.6);if(e<ys.z||e>ys.z+5)return w;const y=Se(e,ys.z,ys.z+1.81)*(1-Se(Math.abs(i-Bs(e)),3.1,5.6));return St(w,fl(e)-.059,y)}if(i<=ut.left-1.6||i>=ut.right||e<=ut.back-3.8)return wh(i,e);const r=1.5*Se(-i,6.91,9.67)+1.04*Se(i,7.94,9.52),s=2.1*Se(-e,4.19,8.4)*(1+Math.sin(.87*i)*.14),o=Se(i,9,12.73)*(1-Se(-e,1.14,6.9)),a=s+r-.945*o,l=-.215+.034*(Math.max(Se(e,3.1,3.7),Se(i,4.36,4.79)*Se(e,.19,.74))*(1-Se(e,5.37,6.06))*Se(i,-6.89,-5.65)*(1-Se(i,7.89,8.25)))+a+(Se(a,0,.52)*.83+.056)*ta(i,e),h=St(C_(i),2.4,Se(i,7.95,10.18)),u=Se(i,8.04,Nn.left+.3)*Se(e,na(i)-Nn.depth-2.8,na(i)-Nn.depth),d=Math.max(Se(e,h,na(i)),u),f=(1-Se(Math.abs(i-mo),.52,.85))*Se(e,Ar-.32,Ar+.05),g=St(l,t,d)+1.56*ta(i,e)*d*(1-d),v=St(-.24,t-.05,Gt((e-Ar)/(nf-Ar),0,1)),m=Math.max(Se(i,Nn.right-.15,ut.right),Se(-i,10.65,1.6-ut.left),Se(-e,7.78,3.8-ut.back));return St(St(g,v,f)-.032,wh(i,e),m)}function sf(){return yt(-.32,xi(-.32)+.014,an(-.32)-2.044)}const P_=-1.589,zs=[P_,1.108,w_.back+.09],L_=[{y:12,r:14.1,dir:1.13,color:11802419,labels:["10","15","20","25","30","35","40","45"]},{y:-29,r:10.4,dir:-.494,color:1333897,labels:["1","2","3","4","5","6","7"]},{y:-59,r:7.4,dir:-1.66,color:3484978,labels:["저온","중온","고온"]}];function D_(){const n=po(920,696,r=>{r.scale(4,4),r.translate(115,87),r.textBaseline="middle",r.textAlign="center",r.fillStyle="#302c31";function s(o,a,c,l=3.62){r.font="600 "+l+'px Guide, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',r.fillText(c,o,-a)}for(const o of[-87.5,-34.5])s(o,-21.5,o<-70?"가동예약":"모드"),s(o,-47.5,o<-70?"정지예약":"설정");s(-60,-67,"NEXT ENERGY",4.03),r.strokeStyle="#302c31",r.lineWidth=.74;for(let o=0;o<3;o++)r.beginPath(),r.arc(-82+o*.36,66+o*.54,4.25-o*.64,1.89,5.72),r.stroke();s(92,72,"CTR-5000",4.2),s(39,65,"실내온도",5.02),s(14,34,"실내온도",4.09),s(10,-4,"외출"),s(10,-17,"예약"),s(15,-49,"수온설정"),s(59,1,"°C",3.42),s(18,-39,"정지",3.29),s(58,-39,"시간",3.29),s(100,48,"운전/정지",3.57),s(93,33,"실 내"),s(93,7,"취 침"),s(93,-19,"목 욕"),s(93,-45,"전 원/재가동",3.34),s(78,-71,"귀 뚜 라 미",3.84);for(const{y:o,r:a,labels:c}of L_){const l=o===-29?1.99:2.27,h=a>13?-1.917:-l,u=(f,g)=>{const v=h+f*(l-h);return[39+Math.sin(v)*g,o+Math.cos(v)*g]},d=(c.length-1)*(a<9?11:5);for(let f=0;f<=d;f++){const[g,v]=u(f/d,a+2.36);r.beginPath(),r.arc(g,-v,f%5===0?.838:.424,0,Xi),r.fill()}c.forEach((f,g)=>{const[v,m]=u(g/(c.length-1),a+7.038);s(v,m,f,a<9?3.14:a>13?4.52:3.947)})}});return n.anisotropy=4,Je({map:n,transparent:!0,depthWrite:!1})}function U_(){const i=po(546,294,e=>{e.scale(7,7);const t=e.createLinearGradient(0,0,0,42);t.addColorStop(0,"#f77908"),t.addColorStop(.3,"#ff9410"),t.addColorStop(1,"#fc7904"),e.fillStyle=t,e.fillRect(0,0,78,42),e.strokeStyle=e.fillStyle="#431a11",e.lineWidth=.29,e.font='600 3.2px Guide, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',e.fillText("AM",51,6.4),e.fillText("겨 울",25,33),e.fillText("실내온도",44.3,29.5),e.fillText("°C",74.1,28.1);const n=[63,6,91,79,102,109,125,7,127,111],r=(s,o,a,c)=>{const l=[[0,0,4,0],[4,0,4,4],[4,4,4,8],[0,8,4,8],[0,4,0,8],[0,0,0,4],[0,4,4,4]];e.save(),e.translate(o,a),e.transform(c,0,-c*.075,c,0,0),e.lineWidth=.681,l.forEach(([h,u,d,f],g)=>{(n[s]&1<<g)!==0&&(e.beginPath(),e.moveTo(h+(d-h)*.073,u+(f-u)*.073),e.lineTo(d-(d-h)*.073,f-(f-u)*.073),e.stroke())}),e.restore()};r(7,60,3.38,.872),r(2,66.59,3.38,.872),r(6,71.82,3.38,.872);for(const s of[5.4,8.53])e.fillRect(64.37,s,.732,.787);r(0,62.7,26,1.039),r(9,68.81,26,1.039);for(const[s,o,a]of[[3,3.5,10],[15.5,3.5,10],[15.5,15,10],[29,12.25,14]])e.beginPath(),e.roundRect(s,o,a,10,1.346),e.stroke();e.beginPath(),e.arc(8,8.55,1.19,0,Xi),e.fill();for(let s=0;s<3;s++)e.beginPath(),e.arc(8,8.55,4.11,s*Xi/3,s*Xi/3+1.326),e.lineTo(8,8.55),e.fill();e.fill(new Path2D("M20 12 Q16 10 19 5 Q25 9 21 12 Q22 10 20 9 Z")),e.stroke(new Path2D("M31 17 L36 13.4 L41 17 L40 17 L40 21 L32 21 L32 17 Z")),r(2,33.836,17.034,.406),r(2,36.622,17.034,.406),e.fillStyle="#a74c0b";for(const[s,o]of[[17,16.8],[23.12,16.8],[17,23.15],[23.12,23.15]])e.fillRect(s,o,1.344,1.114)});return new Sn({map:i,vertexColors:!0,toneMapped:!1})}const of=-.697,I_={width:.398,wing:.15,offset:.279,angle:.271},ia=[-1.3875,1.061,-2.358],N_=[ia[0],ia[1]+.054,ia[2]+.837],ks=[-2.308,0,3.244],F_=[-4.128,.868,3.051],O_=[-2.412,.7455,1.901],B_=[-3.666,.962,.311],Qs=[-4.459,0,1.63],z_=[Qs[0]+.592,.4265,Qs[2]+.485],k_=-1.038,H_=.052,V_=.912,G_=[Qs[0]+H_,T_.sill-.039,Qs[2]-k_],xr={x:-1.702,y:.238,z:3.217,yaw:at+.035},W_=[-.065,.125,.1605],Ms={center:new U(...W_).applyAxisAngle(new U(0,1,0),xr.yaw).add(new U(xr.x,xr.y,xr.z)).toArray(),w:.261,h:.151,yaw:xr.yaw},fn={x:-2.174,base:-.164,y:.651,z:.193,tilt:-.25,w:.613,h:.308,inset:-.009},X_=[fn.x,fn.y+fn.inset*Math.cos(fn.tilt),fn.z+fn.base+fn.inset*Math.sin(fn.tilt)],eo={name:"돌계단과 주차",anchor:[mo,-1.296,(nf+Ar)*.5],symbol:"approach",card:"arrival",side:-1},qi={name:"현관",anchor:[0,1.785,3.852],symbol:"porch",card:"entry",side:-1},$i={name:"야외 바비큐",anchor:[on.x,.409,on.z+.055],symbol:"fire",card:"fire",side:1},Kl=i=>[i,xi(i)+.11,an(i)],to={name:"차량 이동",anchor:Kl(8.62),symbol:"car",vehicle:!0,side:1},Hr={name:"주차 공터",anchor:[Nn.x-1.83,xi(Nn.x-1.83)+.095,rf+1.254],symbol:"parking",card:"parking",side:1},af=(i,e)=>({name:"난방 조절기",anchor:[zs[0]+i,zs[1]+e,zs[2]+.022],symbol:"heating",card:"heating",side:-1}),lf={name:"음식물처리기",anchor:[ks[0],ks[1]+.421,ks[2]-.145],symbol:"disposer",card:"disposer",side:-1},Lr={overview:[qi,$i,eo,Hr,to],approach:[{...eo,name:"돌계단과 주차",anchor:[mo,-1.365,7.816]},{...to,anchor:Kl(4.2)}],porch:[{...qi,name:"입실 안내",anchor:[.155,1.261,3.703]}],fire:[{...$i,name:"바비큐 안내",anchor:[on.x-.152,.325,on.z-.1]}],living:[{name:"거실 안내",anchor:[3.178,.754,3.211],symbol:"living",card:"living",side:-1}],window:[{name:"창가 자리",anchor:[2.843,.778,3.187],symbol:"window",card:"window",side:1}],kitchen:[{name:"주방 안내",anchor:[-3.879,1.07,1.606],symbol:"kitchen",card:"kitchen",side:1},lf],bed:[{name:"침실 안내",anchor:[-3.296,.491,-2.529],symbol:"bed",card:"bed",side:1},af(-.059,.044)],bath:[{name:"욕실 안내",anchor:[-.782,.856,-2.598],symbol:"bath",card:"bath",side:-1}],plan:ro.map((i,e)=>({name:fi[i],symbol:i,view:i,anchor:[[2.873,.542,.622],[2.99,.716,3.095],[-2.319,.728,2.114],[-3.152,.264,-2.336],[-.396,.304,-2.278]][e]}))},ra=sf(),q_={...eo,name:"집 앞 주차",symbol:"parking",anchor:[ra.x,ra.y+1.3,ra.z]},$_={overview:[qi,$i,q_,Hr,to],approach:[{...eo,name:"주차 공간",anchor:[.718,-1.413,8.79],side:1},{...to,anchor:Kl(-4.2),side:-1}],living:[{...Lr.living[0],anchor:[3.162,.782,3.337]}],window:[{...Lr.window[0],name:"창밖 풍경",anchor:[5.47,1.209,21.39],side:-1}],bed:[af(-.032,-.057),{...Lr.bed[0],name:"침실과 TV",anchor:[-1.434,.868,-1.772]}]},Y_={parking:[{...Hr,side:-1}],controllers:[],panel:[],bedding:[],gas:[],disposer:[],lounge:[{...Lr.living[0],anchor:[2.62,.955,.343]}]};function j_(i,e,t){const n=i.querySelector("#markers"),r=i.querySelector("#leaders"),s=i.querySelector("#routes");s.innerHTML=`<div class="route-top">${ht("car")}차량 이동<button type="button" data-route-close aria-label="주변 표지 접기">${ht("close")}</button></div>`+Ur.map((M,x)=>`<button class="sign" data-card="${M}" type="button">${ht(M)}${ma[x].title}${ht("arrow")}</button>`).join("");let o,a=!1,c,l=[],h=!1,u="",d=0,f=0,g=0,v=0,m=0,p=0,w=0,y=[],_;const E=()=>n.querySelector("[data-routes]");function T(M){h=M??!h,s.hidden=!h,E()?.setAttribute("aria-expanded",String(h)),u="",A(),h&&s.querySelector(".sign").focus({preventScroll:!0})}function b(){const M=o!==t.view||t.alternate!==a||c!==t.detail;c=t.detail,a=t.alternate,o=t.view;const x=t.marks&&!t.hidden;if(n.hidden=!x,r.style.display=x?"":"none",(!x||M)&&(h&&E()?.setAttribute("aria-expanded","false"),h=!1,s.hidden=!0),M){const C=c?Y_[c]:a&&$_[o]||Lr[o];n.innerHTML=C.map(L=>{const I=L.vehicle?'data-routes aria-controls="routes" aria-expanded="false"':L.view?'data-view="'+L.view+'"':'data-card="'+L.card+'"';return`<button type="button" class="marker${L.vehicle?" vehicle":""}" ${I} aria-label="${L.label||L.name}${L.view?" 시점으로 이동":L.vehicle?" 주변 장소 안내":""}">
          ${ht(L.symbol)}<span>${L.name}</span>${L.vehicle?ht("angle"):""}</button>`}).join(""),r.innerHTML=C.map(()=>'<g><path/><circle r="4.3"/></g>').join(""),l=C.map((L,I)=>({p:L,el:n.children[I],line:r.children[I].firstChild,dot:r.children[I].lastChild,w:0,h:0}))}d=f=0,u="",A()}function A(){if(!t.marks||t.hidden||!o)return;const M=e.camera,x=innerWidth,C=innerHeight,L=x<=760,I=x/C<.84,B=C<590,k=o==="plan",X=o==="overview",{yaw:F,pitch:z,zoom:Y}=e.orientation,se=[F,z,Y,x,C].join(",");if(se===u)return;if(u=se,x!==d||C!==f){d=x,f=C,g=i.querySelector(".plan-note").getBoundingClientRect().bottom,v=i.querySelector(".climate").getBoundingClientRect().bottom,m=i.querySelector(".dock").getBoundingClientRect().top,y=Array.from(i.querySelectorAll(".tools,.next-eye,.extras,.help")).map(_e=>_e.getBoundingClientRect()).filter(_e=>_e.width>0),_=i.querySelector(".next-eye").getBoundingClientRect();const Te=i.querySelector(".extras").getBoundingClientRect();w=Te.left,p=Te.top<C/2?Te.bottom:0,p||(m=Math.min(m,Te.top));for(const _e of l)_e.el.hidden=!1,_e.w=_e.el.offsetWidth,_e.h=_e.el.offsetHeight}const ae=Te=>{const _e=new U(...Te).project(M);return{x:(_e.x+1)*x*.5,y:(1-_e.y)*C*.5,visible:_e.z>-1&&_e.z<1}};let ye;if(o==="bed"&&a&&!c){const[Te,_e,D]=N_,ee=[-.147,.052].flatMap(H=>[-.073,.272].map(j=>ae([Te-.026,_e+j,D+H])));if(ee.every(H=>H.visible)){const H=ee.map(te=>te.x),j=ee.map(te=>te.y),Q=Math.min(...H),de=Math.min(...j);ye=new DOMRect(Q,de,Math.max(...H)-Q,Math.max(...j)-de)}}const Ie=ye?[...y,ye]:y,Be=[],ze=Math.max(v,g)+(B?6:9),K=m-(B?6:10),ne=(Te,_e)=>Te<8||Te>x-8||_e<(B?ze-5:L?99:68)||_e>(B?K+5:C-(L?103:61)),xe=Math.min(C,x),Me=l.map(Te=>({item:Te,...ae(Te.p.anchor)})),we=new Map;if(k&&I){const Te=Me.slice().sort((_e,D)=>_e.y-D.y);for(const[_e,D]of[Te.slice(0,3),Te.slice(3)].entries())D.sort((ee,H)=>ee.x-H.x).forEach(({item:ee},H)=>we.set(ee.p,[x*(H+.5)/D.length,C/2+(_e?1:-1)*Math.min(x*.489+30,C*.278)]))}for(const{item:Te,x:_e,y:D,visible:ee}of Me){const{p:H,el:j,line:Q,dot:de}=Te,te=Te.w*.5,re=Te.h*.5,He=X&&Math.cos(F)<-.085&&z<.805;let Fe=ne(_e,D)||!ee||He&&H===qi;X&&H===$i&&Math.sin(F)<-.321&&z<.812&&(Fe=!0);const P=H.side??(_e<x*.5?-1:1);let S=_e+P*(te+41),N=D-63;if(X&&I){const pe=H===$i||H===qi,fe=Math.min(x*.475+12,C*.244);S=x*(P<0?.218:.782),N=C/2+(pe?-fe:fe);const Re=C/2+fe*.447,O=_.top-Re<3*re+18;H===Hr&&(S=x*.807,N=Re),H.card==="arrival"&&(O||a)&&(N=O?Re:C/2+fe*.745),O&&H.vehicle&&(S=Math.min(x*.43,_.left-te-12),N=_.top+_.height/2)}else if(X)S=x/2+P*Math.min(xe*.501+54,x*.386),N=C*(H===qi?.329:H===$i?.37:H.card==="arrival"?.666:H===Hr?.541:.728),B&&(S=x/2+P*.375*x);else if(k){const pe=we.get(H);S=pe?pe[0]:_e+(H.view==="bath"?1:P)*Math.min(68,x*.059),N=pe?pe[1]:D+(H.view==="kitchen"||H.view==="window"?1:-1)*Math.min(C*.108,90)}else if(o==="approach"&&!c){H.vehicle&&Math.cos(F)>.439&&(Fe=!1);const pe=x/C>=1.45;S=x*(.5+P*(pe?.35:.29)),N=C*(I?.267:pe?.39:.29)}else L||I?(S=_e+P*56,N=D-77):(S=_e+P*(te+67),N=D-(H.vehicle?54:73));c==="parking"&&(S=_e-(I?58:Math.max(99,C*.158)),N=D-Math.max(78,C*.151)),H.card==="heating"&&(S=_e-(I?46:93),N=D+(a?61:-64)),H===lf&&(S=_e+(I?14:-92),N=D-(I?Math.min(128,C*.17):B?53:82)),o==="bed"&&!a&&H.card==="bed"&&I&&(S=_e-48),o==="bath"&&(N=D+Math.min(67,C*.074)),(o==="window"||o==="living")&&!c&&(S=_e+(o==="window"&&!a?1:-1)*(I?57:112),N=D+(o==="window"&&a?-82:49)),o==="bed"&&a&&H.card==="bed"&&(S=_e+67,N=D-(I?127:81));const q=x-(L&&I?12:Math.max(83,x*.0275+64)),$=te+(L?10:21),W=(N<C*.29||N>C*.71?x-16:q)-te;S=Gt(S,$,W),N=Gt(N,ze+re,K-re),p&&S+te>w-7&&N-re<p+6&&(N=p+6+re);for(const[pe,fe,Re,O]of Be)if(Math.abs(pe-S)<Re+te+6&&Math.abs(fe-N)<O+re+5){const le=fe+O+re+8,ge=fe-O-re-8;N=le<=K-re?le:ge,(N<ze+re||Be.some(([Pe,he,ie,De])=>Math.abs(S-Pe)<te+ie+4&&Math.abs(N-he)<re+De+4))&&(Fe=!0)}const me=(pe,fe,Re)=>pe+te+6>Re.left&&pe-te-6<Re.right&&fe+re+6>Re.top&&fe-re-6<Re.bottom;if(!Fe&&Ie.some(pe=>me(S,N,pe))){const pe=Ie.flatMap(Re=>[[Re.left-te-8,N],[Re.right+te+8,N],[S,Re.top-re-8],[S,Re.bottom+re+8]]).filter(([Re,O])=>Re>=$&&Re+te<=x-10&&O>=ze+re&&O<=K-re&&!Ie.some(le=>me(Re,O,le))&&!Be.some(([le,ge,Pe,he])=>Math.abs(Re-le)<te+Pe+5&&Math.abs(O-ge)<re+he+5)),fe=([Re,O])=>Math.hypot(Re-S,O-N);pe.sort((Re,O)=>fe(Re)-fe(O)),pe.length?(S=pe[0][0],N=pe[0][1]):Fe=!0}B&&C<370&&x<560&&(Fe=!0),j.hidden=Fe;const oe=Fe||!ee||ne(_e,D);if(Q.parentElement.style.display=oe?"none":"",Fe){H.vehicle&&h&&(h=!1,s.hidden=!0,j.setAttribute("aria-expanded","false"));continue}Be.push([S,N,te,re]);const be=Math.round(S-te),Ae=Math.round(N-re);if(j.style.transform=`translate3d(${be}px,${Ae}px,0)`,H.vehicle&&h){const pe=s.offsetWidth,fe=s.offsetHeight,Re=[...y,new DOMRect(be,Ae,Te.w,Te.h)],O=Gt(S-pe/2,9,x-pe-9),le=Gt(N-fe/2,ze,K-fe),ge=[O,9,x-pe-9,(x-pe)/2,...Re.flatMap(ke=>[ke.left-pe-9,ke.right+9])],Pe=[N+re+8,N-re-fe-8,le,ze,K-fe,...Re.flatMap(ke=>[ke.top-fe-8,ke.bottom+8])];let he=O,ie=le,De=1/0;for(const ke of ge)for(const et of Pe){if(ke<8||ke+pe>x-8||et<ze||et+fe>K||Re.some(kt=>ke+pe+4>kt.left&&ke-4<kt.right&&et+fe+4>kt.top&&et-4<kt.bottom))continue;const tt=Math.hypot(ke+pe/2-S,et+fe/2-N);tt<De&&(De=tt,he=ke,ie=et)}s.style.transform=`translate3d(${Math.round(he)}px,${Math.round(ie)}px,0)`}if(oe)continue;const ue=I||k;let Ee=ue?0:Math.sign(_e-S)*Math.min(te+29,Math.abs(_e-S)*.666),Ue=ue?Math.sign(D-N)*Math.min(re+24,Math.abs(D-N)*.7):0;if(ye&&H.card==="bed"){const pe=N>ye.top&&N<ye.bottom;Ee=pe?0:_e-S,Ue=pe?D-N:0}Q.setAttribute("d",`M${S.toFixed(1)} ${N.toFixed(1)} l${Ee.toFixed(1)} ${Ue.toFixed(1)} L${_e.toFixed(1)} ${D.toFixed(1)}`),de.setAttribute("cx",_e.toFixed(1)),de.setAttribute("cy",D.toFixed(1))}}return{update:b,redraw:A,toggle:T,get open(){return h},focusRoute:()=>E()?.focus({preventScroll:!0})}}const Z_=["spring","summer","fall","snow"],J_=["day","sun","moon"],K_=["petal","rain","fall","snow"],yr=(i,e,t)=>`<button type="button" data-${i} class="square" aria-label="${e}" title="${e}">${ht(t)}</button>`;function sa(i){return`<button type="button" data-view="${i}" aria-label="${fi[i]}" class="waypoint">${ht(i)}<span>${fi[i]}</span></button>`}function Q_(){if(!["http:","https:"].includes(location.protocol))return"";let i=new URLSearchParams(location.search).get("lang");if(!i)try{i=localStorage.getItem("subook-lang")}catch{}const e=i==="en",t=e?"en":"ko";return`<nav class="site-links" lang="${t}" aria-label="${e?"Site navigation":"사이트 이동"}">
    <a class="home-link" href="/" lang="${t}">${ht("arrow")}${e?"Home":"홈으로"}</a>
    <a class="map-link" href="/map/" lang="${t}">${e?"3D Area Map":"주변 3D 지도"}</a>
  </nav>`}function ex(){return`<div class="trim"></div>
    <div class="brand">
      ${Q_()}
      <button type="button" data-card="guide" class="signature" aria-label="수북수북 이용 안내">
        ${Nf}<span class="nameblock"><span class="title">수북수북</span><span class="location">${ga}</span></span>
        ${ht("info")}
      </button>
    </div>
    <div class="climate" aria-label="계절과 시간">
      <div class="segment seasons" role="group" aria-label="계절 선택">
      ${tu.map((i,e)=>`<button type="button" data-season="${e}">${ht(Z_[e])}<span>${i}</span></button>`).join("")}
      </div>
      <div class="segment times" role="group" aria-label="시간 선택">
      ${nu.map((i,e)=>`<button type="button" data-time="${e}" aria-label="${i}">${ht(J_[e])}<span>${e===0?'<span class="clear">맑은 </span>낮':i}</span></button>`).join("")}
      </div>
    </div>
    <button type="button" data-card="booking" class="book primary">${ht("book")}예약 안내</button>
    <div class="plan-note">${ht("plan")}<span><strong>실내 배치도</strong>공간의 위치를 확인하는 참고용 모형이에요</span></div>
    <svg id="leaders" width="100%" height="100%" aria-hidden="true"></svg>
    <div id="markers" role="group" aria-label="공간별 안내 핀"></div>
    <section id="routes" aria-label="차량 이동 표지" hidden></section>
    <aside class="tools" aria-label="화면 조작">
      ${yr('zoom="in"',"확대","plus")}${yr('zoom="out"',"축소","minus")}
      <span class="rule"></span>
      ${yr("reset","시점 복원 (R)","reset")}
      ${yr("focus","화면만 보기 (H)","focus")}
      ${yr("full","전체 화면 (F)","full")}
    </aside>
    <button class="help" type="button" data-card="help" aria-label="둘러보는 방법">
      ${ht("help")}<span class="drag">드래그로 회전<span>휠로 확대</span></span>
    </button>
    <button type="button" class="next-eye" data-alternate hidden></button>
    <div class="extras">
      <button type="button" class="switch" data-weather role="switch"></button>
      <button type="button" class="switch" data-marks role="switch" aria-label="안내 핀">${ht("pin")}<span>안내 핀</span><i></i></button>
    </div>
    <nav class="dock" aria-label="공간 선택">
      <div class="spots outside">${iu.map(sa).join("")}</div>
      <div class="spots inside">${ro.map(sa).join("")}</div>
      <span class="rule"></span>
      ${sa("plan")}
      <button type="button" class="change-mode primary" data-mode-toggle></button>
    </nav>
    <div id="live-tip" class="live-tip" role="status" hidden></div>`}function tx(i,e,t){const n=document.body,r=document.querySelector("#hud");r.innerHTML=ex();const s=F=>r.querySelector(F),o=document.querySelector("#sheet"),a=document.querySelector("#status"),c=document.querySelector("#cover"),l=c.getContext("2d",{alpha:!1}),h=zf(o,t),u=j_(r,e.camera,t),d=Array.from(r.querySelectorAll(".extras,.climate,.tools,.dock,.next-eye"));e.camera.controlBounds=()=>d.map(F=>F.getBoundingClientRect());let f,g=0,v=0;const m=s("[data-weather]"),p=s("[data-mode-toggle]"),w=s("[data-full]");w.hidden=!document.fullscreenEnabled;const y=s("#live-tip");function _(F){clearTimeout(v),y.hidden=!1,y.textContent=F,v=window.setTimeout(()=>{y.hidden=!0},3100)}function E(){const F=di(t.view),z=F==="outside";n.dataset.mode=F,n.dataset.view=t.view,n.dataset.time=String(t.time),n.dataset.season=String(t.season),n.classList.toggle("closeup",t.view!=="overview"&&F!=="plan"),n.classList.toggle("clean",t.hidden),n.classList.toggle("still",t.reduced),document.querySelector("meta[name=theme-color]").setAttribute("content",["#ece6db","#c28870","#0c1b35"][t.time]),r.querySelectorAll("[data-season],[data-time],.waypoint").forEach(Ie=>{const Be=Ie.dataset,ze=Be.view===t.view||Be.time===String(t.time)||Be.season===String(t.season);Ie.setAttribute("aria-pressed",String(ze))});const Y=Rf[t.season];m.innerHTML=ht(K_[t.season])+"<span>"+Y+"</span><i></i>",m.setAttribute("aria-label",Y+" 효과"),m.setAttribute("aria-checked",String(t.weather)),m.hidden=F==="plan",s("[data-marks]").setAttribute("aria-checked",String(t.marks)),s(".outside").hidden=!z,s(".inside").hidden=z,p.innerHTML=ht(z?"porch":"tree")+(z?'<span>실내<span class="extended"> 둘러보기</span></span>':'<span>실외<span class="extended"> 전경</span></span>')+ht("arrow"),p.setAttribute("aria-label",z?"실내 둘러보기":"실외 전경");const se=s("[data-alternate]");se.hidden=!zi[t.view];const ae=t.detail?L()?"TV 쪽으로":"돌아가기":t.alternate?"원래 자리로":zi[t.view];se.innerHTML=ht(t.alternate||t.detail?"reset":"camera")+"<span>"+(ae??"")+"</span>",s(".plan-note").hidden=F!=="plan",s(".drag").innerHTML=(t.view==="overview"||F==="plan"?"드래그로 회전":"드래그로 둘러보기")+"<span>휠로 확대</span>",u.update();const ye=[t.detail?Lf[t.detail]:t.alternate?zi[t.view]??fi[t.view]:fi[t.view],tu[t.season],nu[t.time]];F!=="plan"&&t.weather&&ye.push(Y),a.textContent=ye.join(" · ")}function T(){f?.cancel(),f=void 0,c.hidden=!0,n.classList.remove("moving")}function b(F,z=!1,Y=!1,se){o.open&&o.close(),u.open&&u.toggle(!1),T();const ae=z&&!t.reduced&&(t.view!==F||t.alternate!==Y||t.detail!==se)&&l;if(ae&&(c.width=Math.min(i.width,Math.round(innerWidth*1.5)),c.height=Math.round(c.width*i.height/i.width),e.copyTo(l,c.width,c.height),c.hidden=!1,n.classList.add("moving")),t.view=F,t.detail=se,t.alternate=Y,e.apply(!0),E(),ae){const ye=c.animate([{opacity:1,transform:"scale(1)"},{opacity:0,transform:"scale(1.022)"}],{duration:258,easing:"cubic-bezier(.2,.64,.32,1)",fill:"both"});f=ye,ye.onfinish=()=>{f===ye&&T()}}}function A(F){t.hidden=F,F&&i.focus({preventScroll:!0}),E(),F?_("화면을 한 번 누르거나 H를 누르면 메뉴가 돌아와요"):y.hidden=!0}function M(){t.marks=!t.marks,E(),a.textContent=t.marks?"안내 핀 표시":"안내 핀 숨김"}function x(){e.camera.reset(),e.invalidate(),u.redraw(),a.textContent=fi[t.view]+" 시점을 복원했어요"}async function C(){if(!document.fullscreenEnabled){_("이 브라우저에서는 전체 화면을 사용할 수 없어요");return}try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(F){console.error("FULLSCREEN_FAILED",F),_("전체 화면으로 바꾸지 못했어요. 브라우저 권한을 확인해 주세요.")}}document.addEventListener("fullscreenchange",()=>{const F=!!document.fullscreenElement;w.innerHTML=ht(F?"exit":"full"),w.title=F?"전체 화면 종료 (F)":"전체 화면 (F)",w.setAttribute("aria-label",w.title)});function L(){return t.detail==="controllers"||t.detail==="panel"}function I(F){b(t.view,F,t.detail?L():!t.alternate)}function B(F){const z=F.target.closest("button");if(!z)return;const Y=z.dataset,se=F.detail>0;if("routes"in Y){u.toggle();return}if("routeClose"in Y){u.toggle(!1),u.focusRoute();return}if(u.open&&(u.toggle(!1),u.focusRoute()),"close"in Y){o.close();return}if(Y.card){const ae=Y.card;h(ae);return}if("alternate"in Y){I(se);return}if(Y.view||"modeToggle"in Y){const ae=Y.view??(di(t.view)==="outside"?"living":"overview"),ye=!!z.closest("#markers, #sheet");b(ae,se,"other"in Y,Y.detail),ye&&s('.dock [data-view="'+ae+'"]').focus({preventScroll:!0});return}if(Y.zoom){e.camera.zoom(Y.zoom==="in"?1.22:1/1.22);return}if("reset"in Y){x();return}if("focus"in Y){A(!0);return}if("full"in Y){C();return}if("marks"in Y){M();return}if(Y.season!==void 0)t.season=Number(Y.season);else if(Y.time!==void 0)t.time=Number(Y.time);else if("weather"in Y)t.weather=!t.weather;else return;e.apply(),E()}r.addEventListener("click",B),o.addEventListener("click",B),window.addEventListener("keydown",F=>{if(r.inert||F.metaKey||F.ctrlKey||F.altKey||o.open||F.isComposing||F.composedPath().some(ae=>ae instanceof HTMLElement&&(ae.isContentEditable||ae.matches('input,textarea,select,[role="textbox"],[role="searchbox"]'))))return;const z=(/^Key[HPFRV]$/.test(F.code)?F.code.slice(3):F.key).toLowerCase();if(!F.repeat){if(z==="escape"&&u.open){u.toggle(!1),u.focusRoute();return}if(z==="escape"&&t.hidden){A(!1);return}if(z==="h"){A(!t.hidden);return}if(z==="p"){M();return}if(z==="f"){C();return}if(z==="r"){x();return}if(z==="v"&&zi[t.view]){I(!1);return}if(z==="?"&&!t.hidden){h("help");return}if(/^[0-9]$/.test(z)){b(Pf[z==="0"?9:Number(z)-1]);return}}const Y=e.camera,se=t.view==="plan"||t.view==="overview";if(["-","=","+","_"].includes(z))Y.zoom(z==="-"||z==="_"?1/1.15:1.15);else if(z==="arrowleft"||z==="arrowright")Y.rotate((z==="arrowleft"?-1:1)*(se?-1:1)*.146,0);else if(z==="arrowup"||z==="arrowdown")Y.rotate(0,(z==="arrowup"?1:-1)*.104);else if(z==="tab"&&t.hidden)A(!1);else return;F.preventDefault()});let k=null;const X=()=>{clearTimeout(g),n.classList.add("handling"),g=window.setTimeout(()=>{n.classList.remove("handling")},340)};return i.addEventListener("pointerdown",F=>{u.open&&u.toggle(!1),k=F.isPrimary?[F.clientX,F.clientY,F.pointerId]:null}),i.addEventListener("pointermove",F=>{k&&Math.hypot(F.clientX-k[0],F.clientY-k[1])>5&&(k=null),F.buttons&&X()}),i.addEventListener("pointerup",F=>{t.hidden&&k&&k[2]===F.pointerId&&A(!1),k=null}),i.addEventListener("pointercancel",()=>{k=null}),i.addEventListener("wheel",X,{passive:!0}),document.fonts.ready.then(()=>u.update()),window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",F=>{t.reduced=F.matches,F.matches&&T(),e.apply(),E()}),E(),{change:b,redraw:u.redraw,resize(){T(),e.resize(),u.update()}}}const{port1:nx,port2:ix}=new MessageChannel,cf=[];nx.onmessage=()=>cf.shift()();const Ql=()=>new Promise(i=>{cf.push(i),ix.postMessage(0)});async function pl(i){const e=performance.now()+i;do await new Promise(t=>{const n=requestAnimationFrame(()=>{clearTimeout(r),t()}),r=setTimeout(()=>{cancelAnimationFrame(n),t()},e-performance.now())});while(performance.now()<e)}function hf(i){for(;;){const e=i.next();if(e.done)return e.value}}async function rx(i,e=8){let t=performance.now();for(;;){const n=i.next();if(n.done)return n.value;performance.now()-t>e&&(await Ql(),t=performance.now())}}const sx=12e3,ox=6e4,ax=3;class lx{constructor(e,t,n){this.onLost=t,this.onFail=n,e.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.lost=!0,this.losses++;const s=performance.now();if(this.times=[...this.times.filter(o=>s-o<ox),s],this.times.length>ax){this.fail("GRAPHICS_UNSTABLE");return}this.onLost(),this.watch()}),e.addEventListener("webglcontextrestored",()=>{clearTimeout(this.timer),Ql().then(()=>{this.lost=!1;for(const r of this.waiting.splice(0))r()})}),document.addEventListener("visibilitychange",()=>{this.lost&&this.watch()})}onLost;onFail;lost=!1;losses=0;times=[];waiting=[];timer;watch(){clearTimeout(this.timer),document.hidden||(this.timer=setTimeout(()=>this.fail("GRAPHICS_INTERRUPTED"),sx))}fail(e){clearTimeout(this.timer),this.onFail(new Error(e))}async alive(){for(;this.lost;)await new Promise(e=>this.waiting.push(e))}}function yi(i,e,t){const n=$e[i];if($e[i]=n.replace(e,()=>t),$e[i]===n)throw new Error("SHADER_CHUNK_CHANGED "+i)}yi("lights_fragment_begin",/#if \( NUM_POINT_LIGHTS > 0 \)[\s\S]*?#pragma unroll_loop_end\s*#endif/,`
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
  for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
    getPointLightInfo( pointLights[ i ], geometryPosition, directLight );
    if ( directLight.visible ) RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  }
#endif`);yi("shadowmap_pars_fragment","unpackRGBAToDepth( texture2D( depths, uv ) )","texture2D( depths, uv ).r");yi("shadowmap_pars_fragment","uniform sampler2D directionalShadowMap","uniform highp sampler2D directionalShadowMap");yi("beginnormal_vertex","vec3 objectNormal = vec3( normal );",`
vec3 objectNormal = vec3( normal.xy, 1. - abs( normal.x ) - abs( normal.y ) );
float under = max( - objectNormal.z, 0. );
objectNormal.x += objectNormal.x < 0. ? under : - under;
objectNormal.y += objectNormal.y < 0. ? under : - under;
objectNormal = normalize( objectNormal );`);yi("color_pars_vertex",/^/,`#ifdef USE_COLOR
attribute vec4 ink;
#endif
`);yi("color_vertex","vColor *= color;","vColor *= ink.rgb * ink.rgb * ( 1. + 7. * ink.a );");yi("opaque_fragment","gl_FragColor = vec4( outgoingLight, diffuseColor.a );",`
outgoingLight *= 1. + ( fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) ) - .5 ) * vec3( .0156, .0156, .0312 );
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`);const cx=1024,hx=736,ux=[12,247,164,118],Mr={tube:[12,514,112,196],soap:[138,514,147,187],hand:[297,514,159,160],pouch:[475,514,237,151],pink:[735,514,151,111]},fx=i=>[399+i*207,238,200,225];function dx(){const i=po(cx*1.5,hx*1.5,e=>{e.scale(1.5,1.5),e.textAlign="center",e.textBaseline="middle";const t="#3a3b41",n="#f9f8f6";function r(b,A,M,x,C,L=0){e.fillStyle=C,e.beginPath(),e.roundRect(b,A,M,x,L),e.fill()}function s(b,A,M,x){e.fillStyle=x,e.beginPath(),e.arc(b,A,M,0,Xi),e.fill()}function o(b,A,M,x,C=t){e.fillStyle=C,e.font="600 "+x+'px Guide, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',e.fillText(M,b,A)}const a=()=>{r(1,1,1022,218,"#b2ac9e",26),r(3,3,1018,214,"#e3e2df",24),r(312,14,402,99,t,5),r(445,26,121,76,"#2d2e30",4),e.strokeStyle="#48494b",e.lineWidth=3;for(const b of[458,491,524])for(const A of[37,65])e.strokeRect(b,A,24,25);for(let b=0;b<5;b++){const A=30+b*16;for(const M of[333,392])s(M,A,3.5,"#a4a3a1"),r(M+8,A-2,31-b%3*5,4,"#adafae");s(581,A,3,"#9da0a1"),r(588,A-1.4,19,3,"#adafaf")}for(let b=0;b<3;b++)for(const A of[620,659])r(A,27+b*27,34,19,"#d7d4cc",2),r(A+5,35+b*27,24-4*(b%2),3,"#838280");for(const[b,A]of["","","세탁","헹굼","탈수","","코스",""].entries()){const M=359+b*49,x=b>=2&&b<6;if(s(M,169,20,x?"#454746":"#a5a19a"),x||s(M,169,18,"#dddad5"),A)o(M,169,A,12,x?n:t);else for(const C of[-6,0,6])r(M+C-1.3,165,3,8,x?n:"#8b8a82")}for(let b=0;b<3;b++)s(457+b*49,132,3.4,"#848077");o(770,70,"동작 / 일시정지",13),o(845,70,"전원",13);for(const[b,A,M]of[[770,25,"#c68989"],[845,19,"#dcdad4"]])s(b,110,A,t),s(b,110,A-2,M);e.beginPath(),e.moveTo(760,99),e.lineTo(772,110),e.lineTo(760,121),e.closePath(),e.moveTo(778,101),e.lineTo(778,119),e.moveTo(845,99),e.lineTo(845,110),e.moveTo(851,103),e.arc(845,110,9,-.82,at+.82),e.lineWidth=2.5,e.stroke(),e.beginPath(),e.moveTo(139,75),e.lineTo(197,75),e.lineTo(168,110),e.closePath(),e.moveTo(139,75),e.lineTo(154,63),e.lineTo(183,63),e.lineTo(197,75);for(const b of[-12,12])e.moveTo(168+b,64),e.lineTo(168,110);e.stroke(),o(168,130,"Diamond Drum",15)},c=()=>{r(...ux,"#303238",4),o(53,273,"MOTOR",15,n),o(113,295,"10",85,n),o(98,347,"W A R R A N T Y",13,n),r(207,237,161,35,"#f8f6ef");for(let b=0;b<3;b++)r(241,243+b*8,98-11*b,3,"#9e9a94");s(222,255,10,"#ffe360"),o(222,255,"!",15),s(287,389,80,"#eeeeea");for(const[b,A]of["#429565","#acc343","#ebd944","#f6a523","#e67549"].entries())e.strokeStyle=A,e.lineWidth=16,e.beginPath(),e.arc(287,390,65,at+b*at/5+.011,at+(b+1)*at/5-.011),e.stroke();s(287,390,39,"#75a83d"),o(287,379,"1",38,n),r(220,392,134,37,"#ebeae6"),o(287,404,"에너지소비효율등급",13),r(294,421,43,19,"#94b740");for(let b=0;b<3;b++)r(251,421+b*6,35,3,"#91928b");r(261,450,49,8,t,4)};a(),c();function l(b,A,M,x,C){for(let L=0;L<x;L++){const I=M-(L+3)*23%31;let B=0;for(;B<I;){const k=2+(L*33+B*19+I)%13;r(b+B,A+L*9,k,1.51,C),B+=k+2+(B+L)%3}}}for(const[b,A]of["Shampoo","Body wash","Conditioner"].entries()){const[M,x,C,L]=fx(b);r(M,x,C,L,"#faf6ef"),r(M,x+35,C,13,"#383334"),r(M,x+101,C,39,"#312d2b"),e.font='400 23px Georgia, "Times New Roman", serif',e.fillStyle="#262221",e.fillText(A,M+C/2,x+19),l(M+22,x+40,99,1,"#d7d6d2"),l(M+22,x+61,161,3,"#8d8682"),l(M+22,x+111,156,3,"#beb9b1"),l(M+22,x+155,161,3,"#918883"),r(M,x+194,C,1,"#7f766a"),l(M+22,x+205,137,1,"#8e8984")}const[h,u]=Mr.tube;r(h+36,u+9,40,9,"#284d86"),e.fillStyle="#164285",e.font="italic 700 21px sans-serif",e.fillText("Extra",h+54,u+48),e.fillText("Super 9+",h+56,u+69),o(h+56,u+106,"CLEANSER",10,"#445e8f"),l(h+33,u+118,54,4,"#7b8998"),l(h+32,u+172,57,1,"#69677e");const[d,f,g,v]=Mr.soap;r(d,f,g,v,"#fffbf4",4),e.strokeStyle="#91867a",e.lineWidth=1,e.beginPath(),e.arc(d+73,f+64,52,-at+.25,-.25),e.stroke(),e.font="400 21px Georgia, serif",e.fillStyle="#51493f",e.fillText("White",d+73,f+71),e.fillText("Velvet",d+73,f+93),l(d+42,f+122,61,3,"#928983"),l(d+32,f+166,87,1,"#85796d");const[m,p]=Mr.hand;e.fillStyle="#285688",e.font="400 18px sans-serif",e.fillText("Liquid",m+80,p+109),e.fillText("Hand Wash",m+80,p+128),l(m+37,p+143,101,1,"#54887e");const[w,y,_]=Mr.pouch;r(w,y,_,22,"#fbf9f4",3);for(let b=0;b<4;b++)r(w+9+b*55,y+4,16,14,"#3e4a81"),l(w+29+b*55,y+6,31,2,"#776766");r(w+14,y+27,206,19,"#2088ba",3),l(w+29,y+31,184,2,"#fbf293"),r(w+14,y+47,206,103,"#293363",5),o(w+117,y+80,"캡슐",62,"#fffcf2"),r(w+21,y+112,54,30,"#36b6eb",2),o(w+48,y+127,"미니",21,"#182a52"),o(w+144,y+127,"세탁세제",29,n);const[E,T]=Mr.pink;o(E+75,T+43,"실내건조",17,"#72572d"),l(E+36,T+61,96,3,"#b29660")});return i.anisotropy=8,Je({map:i,alphaTest:.45,roughness:.326})}const px=`
  vec2 p = fieldPoint;
  vec3 tile = texture2D(map,vMapUv).rgb;
  float soil = dot(tile, vec3(.27,.64,.09));
  float fine = texture2D(map,vMapUv*2.29).r;
  float broad = texture2D(map,vMapUv*.145).r;
  float sod = texture2D(map,vMapUv*.317+vec2(.09,.233)).g;
  float cloud = .57+.387*sin(p.y*.41+cos(p.x*.663))+.156*cos(p.x*.91+p.y*.71);
  float lightness = .584 + 1.54*soil + .774*broad + .83*fine;
  bool snow = cycle > 2.5;
  vec3 yard = snow ? linen(frost,vMapUv) * soilTone : tile*soilTone;
  float garden=max(smoothstep(3.15,3.68,p.y),smoothstep(4.27,4.78,p.x)*smoothstep(.31,.78,p.y))*(1.-smoothstep(5.85,6.58,p.y))
    *smoothstep(-7.12,-5.87,p.x)*(1.-smoothstep(7.74,8.29,p.x));
  if(snow){
    float shelter=smoothstep(4.27,4.73,p.x)*(1.-smoothstep(8.09,8.73,p.x))
      *smoothstep(-4.26,-3.57,p.y)*(1.-smoothstep(.335,1.006,p.y+fine*1.75-.196));
    yard=mix(yard,tile*vec3(.65,.57,.49),shelter);
  }
  if(!snow && garden>.001){
    vec2 uv=p*vec2(.816,-.816);
    vec3 moss=texture2D(mossMat,uv).rgb;
    vec3 flake=texture2D(mossMat,vec2(-uv.y,uv.x)*1.467+vec2(.71,.339)).rgb;
    vec3 season=cycle<.5?vec3(.81,1.16,1.06):cycle<1.5?vec3(.58,1.04,.99):vec3(1.02,.91,.91);
    float worn=sin(1.51*p.x+4.54*p.y)+.57*cos(3.62*p.x-6.2*p.y)+1.36*sin(8.3*sod+5.*broad);
    float bare=smoothstep(.93,2.82,worn+2.83*(fine-.1));
    vec3 lawn=mix(mix(moss,flake,.39)*season,tile*vec3(1.28,1.02,.83),.146+.73*bare);
    float line=4.47-.119*(p.x+3.72)+.069*cos(p.x*6.)+.6*(fine-.07);
    float gravel=(1.-smoothstep(line-.043,line+.069,p.y))*smoothstep(-4.98,-4.55,p.x)
      *(1.-smoothstep(-2.12,-1.76,p.x+fine-.078));
    yard=mix(yard,mix(lawn,vec3(.265,.281,.295)*(.53+4.*fine),gravel),garden);
  }
  vec3 turf = snow ? vec3(.63,.71,.81) :
    cycle < .5 ? vec3(.154,.22,.061) :
    cycle < 1.5 ? vec3(.089,.164,.047) : vec3(.12,.138,.047);
  float worn = smoothstep(.13,.379,.36*soil + 1.08*broad + .53*sod + .061*cloud);
  vec3 straw = cycle < 1.5 ? vec3(.141,.179,.063) : vec3(.251,.202,.134);
  turf = mix(turf,straw,snow?0.:.628*worn);
  vec3 wall = snow ? vec3(.32,.341,.367)+tile : mix(tile*.61,turf,.14);
  vec3 verge = mix(wall,turf,plotsV.z);
  vec3 field = cycle < .5 ? vec3(.142,.141,.117) :
    cycle < 1.5 ? vec3(.079,.166,.031) :
    snow ? vec3(.59,.63,.71) : vec3(.083,.074,.064);
  float swath = p.y+.217*p.x+.0018*p.x*p.x+.031*sin(p.x*.49);
  float stripe = swath*.941+.059*sin(.67*p.x)+.134*sin(.19*p.x+.37*p.y);
  float clods = smoothstep(.126,.275,.456*soil+.59*broad+.88*fine+.042*cloud);
  float trampled = smoothstep(.319,.818,.8*cloud+2.6*(.116-sod));
  stripe += .749*(fine-.108)*trampled;
  float mask = 1.-smoothstep(.32,.69,fwidth(stripe));
  float cut = .5+.5*cos(stripe*6.283);
  float rut = .5+.5*cos(6.283*(stripe*.181+fine*.142));
  float grain = .5+.5*cos(6.283*(stripe*3.+fine*.183));
  float harvest = smoothstep(1.5,1.7,cycle)*(1.-smoothstep(2.2,2.6,cycle));
  float windrow = smoothstep(.78,.97,cut)*mask;
  float chaff = .089+.473*windrow+.138*grain*mask;
  float strawLine = (.137+.657*plotsV.w+.421*worn)*(.86-.69*trampled+.24*clods);
  float tracks = abs(fract(.035*swath+.002*p.x+sin(p.x*.143)*.015)-.47);
  float mud = (1.-smoothstep(.015,.061,abs(tracks-.056)))*(.36+.64*cloud);
  vec3 stubble = mix(field,vec3(.299,.226,.131),chaff*strawLine);
  stubble = mix(stubble,vec3(.046,.042,.035),.76*mud+.231*(1.-clods));
  stubble *= .786 + .491*clods;
  field = mix(field,stubble,harvest);
  field *= .891+mask*(.114*cut+.13*grain)*(1.-harvest*.69)+.098*rut;
  if(cycle>.5&&cycle<1.5) {
    vec3 plot=vec3(.124,.115,.063)+vec3(.048,.051,.038)*worn;
    field=mix(plot,field,.22+.78*plotsV.w);
  }
  if(cycle < .5) {
    vec3 flood = vec3(.181,.206,.212) + vec3(.083,.092,.116)*cloud;
    field = mix(field,flood,smoothstep(.21,.91,plotsV.w));
  }
  vec3 meadow = mix(verge,field,plotsV.y);
  vec3 land = meadow * mix(lightness,1.,snow?.44:.039);
  diffuseColor.rgb *= mix(yard,land,plotsV.x);
`;function Th(i){return dt(i,{pattern:`
      vec2 laneP=housePoint.xz;
      float wear=smoothstep(-.83,5.6,abs(laneP.x));
      float speck=texture2D(map,.376*laneP).r;
      float rough=texture2D(map,1.39*laneP).g;
      float smear=texture2D(map,laneP*.156).b;
      float across=abs(vMapUv.y-.495+.016*sin(laneP.x*1.02)+.057*(speck-.367));
      float sides=smoothstep(.305,.473,across+.241*(rough-.361));
      float centre=1.-smoothstep(.001,.131,across-.048*smear+.069*(rough-.332));
      float grit=smoothstep(.181,.498,(rough*.62+speck*.58+smear*.213));
      vec3 roadTone=mix(vec3(1.086,1.184,1.319),vec3(.462,.431,.384),(.19+.77*grit)*max(sides,centre*.88));
      diffuseColor.rgb*=mix(vec3(1.),roadTone*(.769+.352*smear+.233*speck),wear);
    `}),i}function Ah(i){const e=Je(i?{color:4082766,roughness:.307,metalness:.118}:{color:3621703});return dt(e,{colour:`
      vec2 size=vColor.rg;
      vec2 p=(glazing-.5)*(size+.12);
      vec2 pixel=max(fwidth(p),vec2(.0001));
      vec2 opening=clamp(.5+(.5*size-abs(p))/pixel,0.,1.);
      float vertical=rail(p.x-(vColor.b-.5)*size.x,.067,pixel.x);
      if(size.x>4.)vertical+=rail(abs(p.x)-1.177,.119,pixel.x);
      float horizontal=size.y>1.55?rail(p.y+.139*size.y,.069,pixel.y):0.;
      float pane=opening.x*opening.y*(1.-vertical)*(1.-horizontal);
      diffuseColor.rgb=mix(vec3(.888,.863,.799),diffuseColor.rgb,pane);
      totalEmissiveRadiance*=pane;
    `}),e}function mx(i){const e={value:0},t={value:0};return i.onBeforeCompile=n=>{n.uniforms.windTime=e,n.uniforms.winterSnow=t,n.vertexShader=`uniform float windTime;
`+n.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       float breeze=sin(windTime*1.58+position.z*.78+position.x*.56)
         +.4*sin(windTime*2.24+position.y*1.71+position.x*.81);
       transformed.x+=breeze*uv.y*.032*smoothstep(-1.,6.,position.y);
       transformed.z+=breeze*uv.y*.012;
    `),n.fragmentShader=`uniform float winterSnow;
`+n.fragmentShader.replace("#include <map_fragment>",`
      vec4 leaf=texture2D(map,vMapUv);
      float value=dot(leaf.rgb,vec3(.285,.65,.065));
      float frost=smoothstep(.36,.68,value*.47+vMapUv.y*.64);
      diffuseColor*=vec4(vec3(.208+1.53*value),leaf.a);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.81,1.)*(.56+.95*value),frost*winterSnow);
    `).replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal *= faceDirection;
    `).replace("#include <emissivemap_fragment>",`
      totalEmissiveRadiance+=diffuseColor.rgb*.038;
    `)},i.shadowSide=Qe,i.userData.motion="breeze",{clock:e,winterSnow:t}}function Ss(i){const e={value:1},t=new Fp({map:i,vertexColors:!0,side:Qe,alphaTest:.34});return t.onBeforeCompile=n=>{n.uniforms.canopySpan=e,n.vertexShader=`uniform float canopySpan;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed*=canopySpan;`),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
      vec4 twig=texture2D(map,vMapUv);
      diffuseColor*=vec4(vec3(.221+1.52*dot(twig.rgb,vec3(.27,.68,.05))),twig.a);
    `).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal*=faceDirection;`)},t.userData.span=e,t}function gx(i){const e=Je({map:i,side:Qe});return dt(e,{map:`
      vec3 brick=texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=.383+dot(brick,vec3(.31,.44,.17));
    `}),e}function vx(){const i=Je({side:Qe}),e={value:0};return i.userData.motion="growth",dt(i,{uniforms:{growth:e}}),{material:i,growth:e}}function _x(){const i=po(384,76,e=>{e.fillStyle="#f7bc35",e.font="500 62px system-ui",e.textAlign="center",e.fillText("Sweet Love",192,57)});return new Wl({map:i,alphaTest:.42,roughness:.83})}function xx(i){const e={value:2},t=i.soil.clone();return t.onBeforeCompile=n=>{Object.assign(n.uniforms,{cycle:e,mossMat:{value:i.moss},frost:{value:i.snow.map},frostDye:{value:i.snow.map.userData.dye},soilTone:{value:i.soil.color}});const r=`varying vec4 plotsV; varying vec2 fieldPoint;
`;n.vertexShader=r+`attribute vec4 plots;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
plotsV=plots;fieldPoint=position.xz;`),n.fragmentShader=r+`uniform float cycle; uniform sampler2D frost, mossMat; uniform vec3 soilTone, frostDye;
`+ef+`vec3 linen(sampler2D s,vec2 uv){return openDye(texture2D(s,uv).r)*frostDye;}
`+n.fragmentShader.replace("#include <map_fragment>",px)},{soil:t,cycle:e}}const yx=[.749,1,.416,0],Mx=[[8547928,7702343,9667686,13621217],[7694410,5402166,7504709,13226459],[6706498,6910775,6706748,13029337]];function Sx(){const i=M_(),e=mx(i.leaves),t=xx(i),n=vx(),r=i.leaves.map,s=(h,u,d)=>Je({color:h,metalness:u,roughness:d,side:Qe}),o=()=>Je({roughness:.98}),a={...i,matte:$u,metal:Yu,gloss:ul,darkMetal:ju,both:Zu,contact:S_,bulb:new Sn({color:16774880}),field:t.soil,concrete:Th(i.pavement.clone()),lane:Th(i.lane),stalk:n.material,plastic:Je({roughness:.55,side:Qe}),bedA:o(),bedB:o(),bedC:o(),grove:Ss(r),pruned:Ss(r),verge:Ss(r),turf:Ss(r),farLit:Ah(!0),farUnlit:Ah(!1),farSlate:Je({map:i.shingle.map}),farRoof:Je({roughness:.716}),farBrick:gx(i.masonry.map),wire:new Cu({color:5593429,transparent:!0,opacity:.39,depthWrite:!1}),straw:Je({side:Qe}),cushionLabel:_x(),bluePaint:s(1142181,.43,.221),blueGlass:s(3163995,.36,.173),silverPaint:s(11318463,.38,.337),silverGlass:s(2634818,.29,.2),lettering:D_(),lcd:U_(),indicator:C1(.912),lens:Je({roughness:.2,transparent:!0,opacity:.764,depthWrite:!1}),print:dx()},c=i.soil.map;function l({season:h,time:u}){e.winterSnow.value=h===3?1:0,t.cycle.value=h,n.growth.value=h===1?1:0,n.material.color.setHex([8489802,9019959,10192221,11113587][h]);for(const[d,f]of[a.bedA,a.bedB,a.bedC].entries())f.color.setHex(Mx[d][h]);a.pruned.userData.span.value=yx[h],a.farLit.emissive.setHex(16758879).multiplyScalar([.003,.38,.87][u]),a.farSlate.color.setScalar(h===3?2.22:1),a.farRoof.color.setScalar(h===3?1.694:1),a.straw.color.setHex([13491350,16777215,15314801,14144463][h]),a.soil.map=h===3?a.snow.map:c,a.soil.color.setHex([13561522,11919770,16771016,12507647][h]),a.soil.color.multiplyScalar(h===3?1.72:.98)}return{m:a,season:l,breeze:e.clock}}const Sr=`
  vec3 p=housePoint;
  if(dusk>0. && openModel<.5 && (p.z>3.59||abs(p.x)>4.56)){
    float apron=falloff((p-vec3(0.,-.15,4.07))*vec3(.86,2.12,1.32));
    float projected=panelLight(p-vec3(2.82,-.18,4.1),vec3(.747,.0,.29),vec3(.568,.601,.83));
    projected+=panelLight(p-vec3(-2.818,-.18,4.1),vec3(.508,.0,.22),vec3(.53,.59,.74))*.72;
    projected+=panelLight(p-vec3(5.12,-.175,1.66),vec3(.37,.0,.86),vec3(.571,.55,.66))*.85;
    float lamp=falloff((p-vec3(-4.87,-2.61,10.30))*vec3(.438,.319,.475));
    float stair=falloff((p-vec3(-6.21,-1.337,7.83))*vec3(.816,.56,.46));
    float hearth=falloff((p-vec3(${tf(.59,-.167).join(",")}))*vec3(1.27,1.151,1.86));
    vec3 spill=vec3(1.0,.495,.148)*(.41*apron+.439*projected+.722*lamp+.482*stair)
      +vec3(1.196,.235,.043)*hearth;
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*spill*dusk;
  }
`,wx=`
  vec3 p=housePoint;
  float shade=1.-.29*smoothstep(2.177,2.616,p.y)-.23*(1.-smoothstep(-.18,.436,p.y));
  if(p.y>2.62)shade=.77+.23*smoothstep(2.62,3.32,p.y);
  reflectedLight.indirectDiffuse*=shade;
  if(dusk>0. && openModel<.5){
    float front=panelLight(p-vec3(2.82,1.56,3.66),vec3(1.048,.659,.04),vec3(.446,.555,.226));
    front+=panelLight(p-vec3(-2.818,1.5,3.66),vec3(.683,.546,.04),vec3(.395,.458,.226));
    float side=panelLight(p-vec3(4.64,1.55,1.66),vec3(.04,.651,1.189),vec3(.18,.512,.528));
    side+=panelLight(p-vec3(-4.64,1.676,-1.855),vec3(.04,.499,1.023),vec3(.18,.495,.538))*.78;
    reflectedLight.indirectDiffuse+=vec3(1.,.425,.096)*diffuseColor.rgb*dusk*(.307*front+.239*side);
  }
`,ai=`
  vec3 p=housePoint;
  float front=falloff((p-vec3(2.78,.83,3.39))*vec3(.633,.929,1.142));
  float side=falloff((p-vec3(4.36,.891,1.69))*vec3(1.13,.997,.561));
  float dining=falloff((p-vec3(-2.886,.89,3.44))*vec3(.696,.799,1.13));
  float bedroom=falloff((p-vec3(-4.372,1.375,-1.87))*vec3(1.29,.925,.624));
  float bath=falloff((p-vec3(-.414,1.851,-3.417))*vec3(1.414,.98,1.399));
  float indirect=front+side+.76*dining+.81*bedroom+.42*bath*daylight;
  float horizon=smoothstep(.065,.733,p.y)*(1.-smoothstep(1.79,2.596,p.y));
  float occlude=.79+.21*horizon;
  vec3 ambient=mix(mix(vec3(.588,.837,1.02),vec3(.678,.868,1.04),daylight)*skyLight,vec3(1.13,.428,.106)*.31,dusk);
  reflectedLight.indirectDiffuse*=mix(occlude,1.,openModel);
  reflectedLight.indirectDiffuse+=diffuseColor.rgb*ambient*indirect*(1.-.9*openModel);
`,oa=`
  vec3 eyeDir=normalize(p-cameraPosition);
  vec3 ray=vec3(eyeDir.x,abs(eyeDir.y),eyeDir.z);
  vec3 f=p+ray*(3.46-p.z)/max(ray.z,.001);
  vec3 s=p+ray*(4.48-p.x)/max(ray.x,.001);
  vec3 b=p+ray*(-4.48-p.x)/min(ray.x,-.001);
  float r=panelLight(f-vec3(2.82,1.564,3.46),vec3(.942,.53,.01),vec3(.372,.434,.21));
  r+=.71*panelLight(f-vec3(-2.818,1.5,3.46),vec3(.557,.385,.01),vec3(.495,.458,.21));
  r+=.84*panelLight(s-vec3(4.48,1.55,1.66),vec3(.03,.583,1.02),vec3(.16,.434,.431));
  r+=.37*panelLight(b-vec3(-4.48,1.676,-1.855),vec3(.03,.42,.892),vec3(.16,.519,.481));
  float glossiness=pow(1.-clamp(ray.y,.0,1.),1.58)*(.46+.21*daylight)+.05+.018*daylight;
  reflectedLight.indirectSpecular+=mix(vec3(.81,.906,1.),diffuseColor.rgb,.286)*r*glossiness*skyLight*(1.-openModel);
`,Ch=`
  if(daylight>.5 && p.x>.57 && p.z>-.25){
    float lamp=falloff((p-vec3(3.932,2.185,.208))*vec3(1.16,1.46,1.09));
    float transmission=falloff((p-vec3(4.09,1.261,1.71))*vec3(1.34,1.125,.699));
    float sideLight=falloff((p-vec3(2.71,.821,3.397))*vec3(.569,1.248,1.499));
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*(vec3(1.25,.514,.105)*lamp+
      vec3(.036,.184,.226)*transmission+vec3(.102,.205,.232)*sideLight);
  }
`,bx=`
  float x=(housePoint.x+housePoint.z)*282.75;
  float rib=1.-mix(.031,.012,daylight)*(1.-sin(x)*(1.-smoothstep(1.06,3.14,fwidth(x))));
  diffuseColor.rgb*=mix(1.,rib,smoothstep(.0,.001,fwidth(housePoint.y)));
`,Ex=`
  vec3 p=housePoint;
  float pane=panelLight(p-vec3(-4.35,1.69,-1.855),vec3(.167,.482,.996),vec3(.135,.049,.036));
  float rail=1.-.69*exp(-pow(abs(p.z+1.855)*20.,2.));
  float shaft=pane*rail*skyLight;
  vec3 lace=texture2D(map,vMapUv).rgb;
  totalEmissiveRadiance+=vec3(.87,1.004,1.106)*shaft*(vec3(.347)+lace*.928);
`,Tx=`
  vec2 q=glazing-.5;
  float region=1.-smoothstep(.008,.447,dot(q,q));
  float upper=smoothstep(.063,.85,glazing.y);
  totalEmissiveRadiance*=.256+region*(.474+upper*1.39);
  totalEmissiveRadiance+=vec3(1.41,.729,.182)*dusk*exp(-dot(q-vec2(.04,.29),q-vec2(.04,.29))*32.);
`,uf={dusk:{value:0},skyLight:{value:0},openModel:{value:0},winter:{value:0},daylight:{value:0}};function Ax(i){const{dusk:e,skyLight:t,openModel:n,winter:r,daylight:s}=uf,o=new Set([i.plaster,i.floors,i.rug,i.bathTiles,i.cotton,i.quilt,i.lace,i.sheer,i.woven,i.terry,i.drapes,i.worktop,i.enamel,i.ceramic,i.vent,i.stainless,i.basinSteel,i.mixer,i.bathChrome,i.red,i.refrigerator,i.hob,i.birch,i.wood,i.florals,i.runner,i.hide,$u,Zu,ul,Yu,ju]);for(const l of o)dt(l,{sheltered:!0});const a=(l,h,u="")=>{dt(l,{lights:h,...u?{pattern:(dt(l).pattern??"")+u}:{}})};a(i.pavement,Sr),a(i.lane,Sr),a(i.hearthFloor,Sr),a(i.weathered,Sr),a(i.soil,Sr,`
    float meadow=smoothstep(11.475,12.545,housePoint.z+.081*housePoint.x);
    vec3 grain=texture2D(map,vMapUv).rgb;
    diffuseColor.rgb*=mix(vec3(1.),(.462+grain.g*1.418)/max(grain,vec3(.032)),meadow);
    diffuseColor.rgb=mix(diffuseColor.rgb,grain.g*vec3(.924,1.117,1.264),winter*meadow*.88);
  `),a(i.masonry,wx,`
    diffuseColor.rgb=clamp((diffuseColor.rgb-vec3(.63,.602,.565))*1.263+vec3(.58,.548,.528),.038,1.);
  `),a(i.exteriorGlass,Tx),a(i.windows,`
    float grazing=1.-clamp(dot(normal,geometryViewDir),0.,1.);
    float sheen=smoothstep(.042,.55,grazing);
    float overhead=smoothstep(.625,1.,glazing.y);
    float reflection=daylight*(.09+.61*sheen+.335*overhead);
    diffuseColor.a+=reflection*.105;
    totalEmissiveRadiance+=vec3(.785,.951,1.087)*reflection*skyLight;
  `),a(i.plaster,ai+Ch+`
    float ceiling=smoothstep(2.18,2.56,p.y);
    float lightWell=falloff((p-vec3(-1.,1.7,.03))*vec3(.381,.792,.568));
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*daylight*vec3(.916,.963,1.043)*
      (.046+.133*ceiling+.071*lightWell);
    if(daylight>.5){
      float under=panelLight(p-vec3(2.824,.558,3.419),vec3(1.289,.168,.115),vec3(.204,.372,.184));
      reflectedLight.indirectDiffuse*=1.-.45*under*(1.-smoothstep(.695,.8,p.y));
    }
  `,bx),a(i.sheer,Ex);const c=`
    vec3 p=housePoint;
    float bedside=falloff((p-vec3(-4.24,.56,-2.05))*vec3(.791,.596,.596));
    float bathroom=falloff((p-vec3(-.45,1.512,-3.238))*vec3(1.512,.635,1.277));
    float edge=1.-clamp(dot(normal,geometryViewDir),0.,1.);
    float scatter=.218+.332*bedside+.371*bathroom+.109*edge*edge;
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*skyLight*vec3(.935,.971,1.)*scatter;
  `;return a(i.cotton,c),a(i.quilt,c),a(i.worktop,`
    float spill=falloff((housePoint-vec3(-4.32,1.153,2.154))*vec3(.936,1.,.94));
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.924,.958,1.)*skyLight*(.064+.143*spill);
  `),a(i.ceramic,`
    float ledge=smoothstep(1.352,1.612,housePoint.y);
    float spill=falloff((housePoint-vec3(-4.431,1.223,2.1))*vec3(1.,1.512,1.07));
    reflectedLight.indirectDiffuse*=1.-.21*ledge;
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*skyLight*vec3(.97,.983,1.)*(.049+.194*spill);
  `),a(i.stainless,`
    vec3 ray=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);
    float pane=pow(max(0.,ray.z),7.)+.56*pow(max(0.,-ray.x),12.);
    float edge=pow(max(0.,1.-dot(normal,geometryViewDir)),3.);
    float strip=exp(-pow(abs(ray.y-.41)*9.,2.));
    reflectedLight.indirectSpecular+=vec3(.979,.987,1.)*(.122+.232*pane+.115*edge+.32*strip)*(.39+.86*skyLight);
  `),a(i.vent,ai,`
    vec2 localShelf=vec2(housePoint.x+1.139,housePoint.z-3.104);
    vec2 cell=localShelf*vec2(127.,61.);
    vec2 extent=max(vec2(.012),fwidth(cell));
    if(abs(localShelf.x)<.17 && abs(localShelf.y)<.319){
      vec2 edge=abs(fract(cell)-.5)-vec2(.178,.384);
      vec2 slot=1.-smoothstep(-.55*extent,.55*extent,edge);
      float grid=mix(slot.x*slot.y,.274,smoothstep(.58,1.09,max(extent.x,extent.y)));
      diffuseColor.rgb*=1.-grid*.53;
    }
  `),a(i.bathChrome,`
    vec3 ray=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);
    vec3 skylight=housePoint+ray*(-3.446-housePoint.z)/min(ray.z,-.001);
    vec3 ceiling=housePoint+ray*(2.466-housePoint.y)/max(ray.y,.001);
    float windowLight=panelLight(skylight-vec3(-.414,1.905,-3.446),vec3(.344,.266,.01),vec3(.115,.123,.02));
    float strip=panelLight(ceiling-vec3(-.319,2.466,-2.361),vec3(.162,.01,.162),vec3(.058,.017,.064));
    float ambient=.061+.21*smoothstep(-.386,.639,ray.y)+.14*smoothstep(.76,.99,abs(ray.z));
    reflectedLight.indirectSpecular*=1.37;
    reflectedLight.indirectSpecular+=vec3(.998,.987,.973)*(windowLight*1.1*skyLight+strip*5.12+ambient);
  `),a(i.mixer,`
    vec3 ray=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);
    vec3 p=housePoint;
    vec3 left=p+ray*(3.45-p.z)/max(ray.z,.002);
    vec3 behind=p+ray*(-4.428-p.x)/min(ray.x,-.002);
    vec3 top=p+ray*(2.47-p.y)/max(ray.y,.002);
    float side=panelLight(left-vec3(-2.818,1.5,3.45),vec3(.685,.527,.01),vec3(.219,.216,.024));
    float pane=panelLight(behind-vec3(-4.428,1.39,2.064),vec3(.02,.129,.362),vec3(.012,.034,.042));
    float ceiling=panelLight(top-vec3(-2.432,2.47,1.589),vec3(.061,.01,.377),vec3(.104,.017,.119));
    float room=.018+.324*smoothstep(-.125,.472,ray.y)+.108*smoothstep(.425,.97,abs(ray.x));
    reflectedLight.indirectSpecular*=1.52;
    reflectedLight.indirectSpecular+=vec3(.976,.991,1.)*((side*3.6+pane*.837+room)*skyLight+ceiling*5.81);
  `),a(i.basinSteel,`
    vec3 ray=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);
    float side=pow(max(dot(ray,normalize(vec3(.85,.32,1.17))),0.),16.);
    float down=pow(max(ray.y,0.),3.);
    float reflection=.526*side+down*.146+.074*max(0.,ray.y+.286);
    reflectedLight.indirectSpecular+=vec3(.981,.984,1.)*reflection*skyLight;
  `,"diffuseColor.rgb=mix(diffuseColor.rgb,vColor.rgb*.7,.67);"),a(i.refrigerator,`
    float facing=smoothstep(.28,.87,abs(inverseTransformDirection(normal,viewMatrix).x));
    float light=smoothstep(.02,1.69,housePoint.y);
    reflectedLight.indirectSpecular+=vec3(.97,.96,.938)*(.047+.091*light)*facing;
  `),a(i.woven,`
    vec3 p=housePoint;
    float windowLight=falloff((p-vec3(-4.372,1.027,-1.926))*vec3(.86,.784,.556));
    windowLight+=.4*falloff((p-vec3(2.839,.89,3.263))*vec3(.716,.885,1.058));
    reflectedLight.indirectDiffuse+=vec3(.817,.93,1.036)*diffuseColor.rgb*windowLight*skyLight*(1.-openModel);
  `),a(i.terry,`
    vec3 p=housePoint;
    float bounce=falloff((p-vec3(-4.18,.34,-.57))*vec3(4.,3.,2.));
    reflectedLight.indirectDiffuse+=vec3(.79,.844,.921)*diffuseColor.rgb*bounce*skyLight;
  `),a(i.chrome,`
    vec3 reflected=reflect(-geometryViewDir,normal);
    float glint=pow(.5+.5*reflected.y,6.)+.5*pow(.5-.5*reflected.x,14.);
    reflectedLight.indirectSpecular+=vec3(.354,.357,.383)*(.21+glint)*(.62+.38*skyLight);
  `),a(i.blind,`
    totalEmissiveRadiance+=vec3(.92,1.,1.034)*skyLight;
  `),a(i.red,`
    reflectedLight.indirectSpecular*=.79;
    reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(1.188,.906,.907),daylight);
  `),a(i.enamel,ai+oa),a(i.seat,`
    vec3 light=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);
    float gloss=pow(max(0.,light.z),3.)+.577*pow(max(0.,light.x),5.);
    reflectedLight.indirectSpecular+=vec3(.227,.274,.284)*gloss*skyLight;
  `),a(i.desk,ai),a(i.birch,ai+`
    if(p.z>3.072 && p.y>.774 && p.y<.786 && p.x>1.38){
      ${oa}
    }
  `),a(i.floors,ai+oa,`
    if(daylight>.5) {
      vec3 softer=textureLod(map,vMapUv,4.47).rgb;
      diffuseColor.rgb=mix(diffuseColor.rgb,softer*vec3(.94,.83,.801),.424);
    }
  `),a(i.rug,ai,`
    float wine=1.-smoothstep(.019,.165,diffuseColor.g);
    diffuseColor.rgb+=daylight*wine*vec3(.082,.005,.022);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.866,.996,.989),daylight*(1.-wine));
  `),a(i.drapes,"vec3 p=housePoint;"+Ch),a(ul,`
    if(daylight>.5&&housePoint.x> -1.265&&housePoint.x<.541&&housePoint.z< -1.394){
      vec3 light=vec3(-.319,2.469,-2.361)-housePoint;
      vec3 ray=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);
      vec3 hit=ray*max(.0,light.y)/max(.015,ray.y)-light;
      float highlight=panelLight(hit,vec3(.158,.003,.158),vec3(.084,.01,.084));
      float glow=falloff(hit*vec3(1.63,1.,1.63));
      reflectedLight.indirectSpecular+=vec3(1.,.978,.957)*(.38*glow+.74*highlight);
    }
  `),l=>{s.value=l.time===0&&di(l.view)==="inside"?1:0,r.value=l.season===3?1:0,n.value=l.view==="plan"?1:0,e.value=[0,.581,1][l.time],t.value=[l.weather&&l.season===1?.389:.644,.33,.021][l.time]}}const Cx={approach:{eye:[-8.43,.53,14.02],at:[-3.45,-1.155,8.069],fov:69},porch:{eye:[-2.672,1.476,6.061],at:[-.309,.715,3.992],fov:70},fire:{eye:[5.115,1.182,tr+.29],at:[6.641,.377,tr+1.767],fov:64},living:{eye:[3.131,1.824,.229],at:[2.271,1.063,2.832],fov:76},window:{eye:[2.937,1.419,1.598],at:[2.873,1.252,3.663],fov:53},kitchen:{eye:[-.191,1.31,1.582],at:[-3.32,.984,1.984],fov:69,minHorizontal:82},bed:{eye:[-1.523,1.139,-.424],at:[-3.252,.524,-2.39],fov:71,minHorizontal:102},bath:{eye:[.067,1.357,-1.449],at:[-.502,1.08,-2.973],fov:83}},Rx={approach:{eye:[-9.864,2.128,15.85],at:[-3,-.82,8.66],fov:74},porch:{eye:[-1.501,1.465,6.069],at:[-.113,.736,3.961],fov:83},fire:{eye:[5.215,1.264,tr+.574],at:[6.332,.455,tr+2.193],fov:84},living:{eye:[2.959,1.757,.864],at:[2.827,1.201,3.075],fov:83},window:{eye:[2.968,1.476,1.769],at:[2.848,1.343,3.484],fov:81},kitchen:{eye:[-.2,1.365,1.62],at:[-3.25,.885,2.614],fov:76,minHorizontal:57},bed:{eye:[-1.521,1.422,-.383],at:[-2.946,.409,-2.94],fov:82,minHorizontal:68,maxVertical:117},bath:{eye:[.019,1.244,-1.446],at:[-.497,.957,-3.081],fov:95}},Px={approach:{eye:[5.646,-.464,12.611],at:[-1.903,-.461,7.849],fov:58},porch:{eye:[-6.548,1.442,5.541],at:[-.721,.789,4.011],fov:55},fire:{eye:[5.604,1.263,3.135],at:[6.766,.524,tr+.926],fov:64},living:{eye:[2.965,.976,.422],at:[3.289,.981,3.57],fov:39},window:{eye:[3.026,1.302,2.578],at:[2.946,1.266,4.72],fov:46},kitchen:{eye:[-1.197,1.23,1.971],at:[-3.994,1.081,1.732],fov:64,minHorizontal:58},bed:{eye:[-3.693,1.113,-1.489],at:[-1.689,1.024,-2.596],fov:58},bath:{eye:[.247,1.276,-2.344],at:[-1.181,1.062,-2.411],fov:77}},Lx={approach:{eye:[7.61,-.325,13.24],at:[-1.49,-.57,8.27],fov:65},bed:{eye:[-4.189,1.292,-1.399],at:[-1.427,.969,-2.772],fov:95},kitchen:{eye:[-1.201,1.233,1.923],at:[-3.978,1.05,2.211],fov:77,minHorizontal:42},living:{eye:[3.013,1.299,.87],at:[2.938,1.097,3.553],fov:70},window:{eye:[3.034,1.314,2.576],at:[2.922,1.266,4.837],fov:72}},[ws,bs,aa]=zs,[Rh,Ph,Lh]=ks,[Hi,Dx,Vi]=G_,Hs=(i,e,t)=>i.flatMap(n=>e.flatMap(r=>t.map(s=>[n,r,s]))),Vs={parking:{eye:[1.983,-.964,12.996],at:[14.021,-1.068,10.993],fov:54},controllers:{eye:[ws,bs+.004,aa+.38],at:[ws,bs,aa+.02],fov:37,minHorizontal:42,subject:Hs([ws-.114,ws+.112],[bs-.087,bs+.087],[aa+.022])},bedding:{eye:[-3.286,.571,-.534],at:[-3.55,.356,-2.549],fov:45,minHorizontal:66},disposer:{eye:[-1.488,.789,2.476],at:[-1.914,.245,3.192],fov:53,minHorizontal:67,subject:Hs([Rh-.183,Rh+.183],[Ph,Ph+.473],[Lh-.151,Lh+.151])},gas:{eye:[Hi+.763,1.17,Vi-.121],at:[Hi,1.064,Vi+.076],fov:43,subject:Hs([Hi-.032,Hi+.037],[V_-.012,Dx+.07],[Vi-.033,Vi+.065])},panel:{eye:[-1.479,1.119,-3.448],at:[-1.52,1.055,-2.38],fov:87},lounge:{eye:[-.548,1.211,1.321],at:[3.342,1.036,1.684],fov:66}},Ux={parking:{eye:[-.371,-.801,12.466],at:[14.054,-1.974,9.137],fov:85},controllers:{...Vs.controllers,fov:78},bedding:{eye:[-2.26,1.177,-1.227],at:[-3.576,.264,-2.426],fov:64,minHorizontal:51,subject:Hs([-3.59,-3.006],[.16,.411],[-3.081,-2.023])},disposer:{...Vs.disposer,eye:[-1.512,.811,2.487],at:[-1.93,.265,3.205],fov:79},gas:{...Vs.gas,eye:[Hi+.722,1.171,Vi-.056],at:[Hi,1.056,Vi+.036],fov:59},panel:{eye:[-1.485,1.127,-3.448],at:[-1.459,1.039,-2.39],fov:98},lounge:{eye:[-1.012,1.241,1.39],at:[3.651,1.003,1.41],fov:88}},ec=[];for(const i of[ut.left-.11,ut.right+.11])for(const e of[ut.back-.11,ut.front+.11])ec.push([i,Jl-.07,e],[i,e<0?7.145:3.503,e]);ec.push([-7.6,8.11,-6.3],[.24,8.49,-6.31],[7.6,8.1,-6.2],[-9.34,6.183,3.67],[9.67,5.19,2.88]);const ff=[];for(const i of[-4.69,4.69])for(const e of[-3.681,3.681])ff.push([i,-.26,e],[i,1.027,e]);function Dh(i,e){return i?{yaw:-.044,pitch:1.19,zoom:1}:e?{yaw:-.134,pitch:1.074,zoom:1}:{yaw:.362,pitch:.564,zoom:1}}class Ix{constructor(e){this.canvas=e,e.addEventListener("pointerdown",this.down),e.addEventListener("pointermove",this.move),e.addEventListener("pointerup",this.up),e.addEventListener("pointercancel",this.up),e.addEventListener("lostpointercapture",this.up),e.addEventListener("wheel",t=>{t.preventDefault();const n=t.deltaMode===1?t.deltaY*15:t.deltaY;this.zoom(Math.exp(-Gt(n,-160,160)*.00167))},{passive:!1}),e.addEventListener("dblclick",()=>this.reset()),e.addEventListener("contextmenu",t=>t.preventDefault())}canvas;camera=new Ut(35,1,.032,148);focus=yt();aim={yaw:0,pitch:0,zoom:1};ideal={...this.aim};defaultFar=0;startYaw=0;alternate=!1;detail;adjusted=!1;fov=40;width=1;height=1;pointers=new Map;distance=0;last=null;view="overview";reduced=!1;onGesture=()=>{};controlBounds;level=!1;down=e=>{this.canvas.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,new ce(e.clientX,e.clientY)),this.last=this.pointers.size>1?null:new ce(e.clientX,e.clientY),this.distance=0,this.canvas.classList.add("dragging")};move=e=>{const t=this.pointers.get(e.pointerId);if(t){if(t.set(e.clientX,e.clientY),this.pointers.size===2){const[n,r]=[...this.pointers.values()],s=n.distanceTo(r);this.distance>4&&s>4&&this.zoom(s/this.distance),this.distance=s}else if(this.last){const n=this.fov*at/180/this.height/this.aim.zoom,r=this.level?n*1.05:2.75/Math.min(this.width,this.height);this.rotate((t.x-this.last.x)*-r,(t.y-this.last.y)*r),this.last.copy(t)}}};up=e=>{this.pointers.delete(e.pointerId),this.last=this.pointers.size===1?[...this.pointers.values()][0].clone():null,this.distance=0,this.pointers.size||this.canvas.classList.remove("dragging")};resize(e,t){const n=this.width/this.height;this.width=e,this.height=t;const r=e/t;this.camera.aspect=r;const s=this.view==="approach"||this.view==="bed"||this.view==="kitchen"||this.view==="living"&&this.alternate&&!this.detail;this.level&&!this.adjusted&&(n<.84!=r<.84||s)?this.reset():this.reframe()}set(e,t=!1,n){this.view=e,this.alternate=t,this.detail=n,this.reset()}reset(){this.adjusted=!1;const e=this.view;this.level=e!=="plan"&&e!=="overview";const t=this.camera.aspect<.84;if(e==="overview"||e==="plan"){const n=e==="plan";this.focus.set(n?0:vi,n?.37:.592,n?0:go),this.fov=n?19:17.5,this.ideal=Dh(n,this.alternate)}else{const n=t&&this.alternate&&Lx[e],r=this.detail?(t?Ux:Vs)[this.detail]:n||this.alternate&&Px[e]||t&&Rx[e]||Cx[e];this.focus.set(...r.eye);const s=yt(...r.at).sub(this.focus).normalize();if(this.fov=!this.detail&&!n&&this.alternate&&t?Math.min(r.fov*1.27,98):r.fov,r.minHorizontal){const o=Math.tan(r.minHorizontal*at/360);this.fov=Gt(360/at*Math.atan(o/this.camera.aspect),r.fov,r.maxVertical??105)}if(r.subject&&this.controlBounds&&this.fitSubject(r.subject,s,this.controlBounds()),e==="living"&&this.alternate&&!this.detail){const o=360/at*Math.atan(Math.tan(45*at/360)/this.camera.aspect);this.fov=Math.max(this.fov,Math.min(96,o))}if(e==="approach"&&!this.detail){const o=this.alternate?48:t?60:78,a=Math.tan(o*at/360);this.fov=Gt(360/at*Math.atan(a/this.camera.aspect),r.fov,105)}this.ideal={yaw:Math.atan2(s.x,-s.z),pitch:Math.asin(s.y),zoom:1},this.startYaw=this.ideal.yaw}this.aim={...this.ideal},this.reframe(),this.onGesture()}fitSubject(e,t,n){const r=yt().crossVectors(t,yt(0,1,0)).normalize(),s=yt().crossVectors(r,t),o=e.map(g=>yt(...g).sub(this.focus)),a=g=>Math.max(.001,...o.map(v=>v.dot(g)/v.dot(t))),c=a(r),l=a(r.negate()),h=a(s),u=a(s.negate()),d=this.width/2,f=this.height/2;for(const g of n){if(!g.width||!g.height)continue;const v=Math.max((g.left-d-8)/c,(d-g.right-8)/l,(f-g.bottom-8)/h,(g.top-f-8)/u);v>0&&(this.fov=Gt(360/at*Math.atan(f/v),this.fov,105))}}reframe(){if(!this.level){const e=this.view==="plan";this.defaultFar=this.fit(e,Dh(e,this.alternate))}this.position()}fit(e,t){const n=this.direction(t),r=yt().crossVectors(yt(0,1),n).normalize(),s=yt().crossVectors(n,r),o=Math.tan(this.fov*at/360),a=o*this.camera.aspect,c=this.camera.aspect<.84,l=Gt((c?124:e?114:this.height<590?67:103)/this.height,.082,.193),h=c?.953:e?.78:.91,u=1-2*l;let d=0;for(const f of e?ff:ec){const g=yt(...f).sub(this.focus);d=Math.max(d,g.dot(n)+Math.max(Math.abs(g.dot(s))/(u*o),Math.abs(g.dot(r))/(h*a)))}return d}rotate(e,t){this.adjusted||=e!==0||t!==0,this.ideal.yaw+=e;const n=this.view==="approach";if(n||this.view==="porch"){const s=this.detail==="parking"?at:n?.624:1.257;this.ideal.yaw=Gt(this.ideal.yaw,this.startYaw-s,this.startYaw+s)}const r=this.view==="plan"?.55:.096;this.ideal.pitch=Gt(this.ideal.pitch+t,n?-.418:this.level?-1.35:r,n?.484:this.level?1.31:1.564),this.onGesture()}zoom(e){this.adjusted||=e!==1,this.ideal.zoom=Gt(this.ideal.zoom*e,this.level?.85:.74,this.level?2.37:2.85),this.onGesture()}get active(){const e=this.aim,t=this.ideal;return Math.abs(e.yaw-t.yaw)+Math.abs(e.pitch-t.pitch)+Math.abs(e.zoom-t.zoom)>45e-6}get orientation(){return{...this.aim}}step(e){if(!this.active)return!1;const t=this.reduced?1:1-Math.exp(-e*21.7);for(const n of["yaw","pitch","zoom"])this.aim[n]+=(this.ideal[n]-this.aim[n])*t;return this.position(),!0}direction({yaw:e,pitch:t}=this.aim){const n=Math.cos(t);return yt(Math.sin(e)*n,Math.sin(t),Math.cos(e)*n)}position(){const e=this.camera,t=di(this.view);if(e.fov=this.level?Math.min(Math.max(105,this.fov),this.fov/this.aim.zoom):this.fov,e.near=t==="inside"?.018:this.level?.035:.23,e.far=this.level?368:152,e.position.copy(this.focus),this.level){if(this.view==="window"||this.view==="living"&&!this.detail||this.detail==="parking"){const r=this.view==="living"?.11:.4,s=Math.hypot(1,Math.tan(e.fov*at/360)*Math.hypot(1,e.aspect));e.near=Gt(r/s,e.near,.12)}const n=this.direction();n.z*=-1,e.lookAt(n.add(this.focus))}else{const n=Math.max(this.defaultFar,this.fit(t==="plan",this.aim)*.982);e.far=Math.max(e.far,n*1.7),e.near=Math.max(.23,n/this.aim.zoom-(t==="plan"?8:26)),e.position.addScaledVector(this.direction(),n/this.aim.zoom),e.lookAt(this.focus)}e.updateProjectionMatrix(),e.updateMatrixWorld()}}const Nx=new Xl(-1,1,1,-1,0,1);class Fx extends _t{constructor(){super(),this.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ye([0,2,0,0,2,0],2))}}const Ox=new Fx;class Bx{constructor(e){this._mesh=new pt(Ox,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Nx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}function sr(i){const e=i.extensions;return e.has("EXT_color_buffer_float")?{format:oo,type:so}:{format:Zt,type:e.has("EXT_color_buffer_half_float")?Zn:mn}}function zx(i){const e=i.getContext(),t=a=>e.getInternalformatParameter(e.RENDERBUFFER,a,e.SAMPLES),{type:n}=sr(i),r=t(n===so?e.R11F_G11F_B10F:n===Zn?e.RGBA16F:e.RGBA8),s=t(e.DEPTH_COMPONENT24),o=Array.from(r).filter(a=>s.includes(a));return()=>{const a=devicePixelRatio>1||matchMedia("(pointer:coarse)").matches?2:4;return Math.max(0,...o.filter(c=>c<=a))}}const kx=`
  varying vec2 st;
  void main() {
    st=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }`;function Es(i,e){return new Bx(new Rt({vertexShader:kx,fragmentShader:`varying vec2 st;
`+i,uniforms:e,depthTest:!1,depthWrite:!1}))}const Hx=`
  uniform sampler2D zbuf;
  uniform vec2 pixel, frustum, range;
  uniform float reach;
  vec3 at(vec2 uv){
    float d=texture2D(zbuf,uv).r;
    float z=range.x*range.y/(range.y-(range.y-range.x)*d);
    return vec3((uv*2.-1.)*frustum*z,-z);
  }
  void main(){
    vec2 texel=1./vec2(textureSize(zbuf,0));
    vec2 center=(floor(st/texel)+.5)*texel;
    vec3 P=at(center);
    if(-P.z>range.y*.994){gl_FragColor=vec4(1.,0.,0.,1.);return;}
    vec3 dx=P-at(center-vec2(texel.x,0.)), dx2=at(center+vec2(texel.x,0.))-P;
    vec3 dy=P-at(center-vec2(0.,texel.y)), dy2=at(center+vec2(0.,texel.y))-P;
    vec3 N=normalize(cross(abs(dx.z)<abs(dx2.z)?dx:dx2,abs(dy.z)<abs(dy2.z)?dy:dy2));
    float r=clamp(reach/(-P.z*2.*frustum.y),pixel.y*6.,.117);
    float a=6.2832*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec2 d=vec2(cos(a),sin(a));
    float occ=0.;
    for(int i=0;i<12;i++){
      float k=(.51+float(i))/12.;
      vec2 delta = d*vec2(frustum.y/frustum.x,1.)*r*(.061+k*k*.939);
      vec3 V=at(center+delta)-P;
      float l=max(.00003,length(V));
      occ+=max(dot(N,V)/l-.143,0.)*(1.-smoothstep(.0,reach*1.39,l));
      d=mat2(-.73737,-.67549,.67549,-.73737)*d;
    }
    float occlusion=clamp(1.-occ*.215,.297,1.);
    gl_FragColor=vec4(occlusion,log2(1.-P.z)/8.,0.,1.);
  }`,Vx=`
  uniform sampler2D image;
  uniform vec2 px;
  void main(){
    vec3 sum=vec3(0.);
    for(int i=0;i<4;i++){
      vec2 uv=st+(vec2(float(i%2),float(i/2))-.5)*px;
      vec3 col=texture2D(image,uv).rgb;
      float br=max(max(col.x,col.y),col.z);
      sum+=min(col,vec3(12.))*smoothstep(1.,2.15,br);
    }
    gl_FragColor=vec4(sum*.25,1.);
  }`,Gx=`
  uniform sampler2D image;
  uniform vec2 direction;
  void main(){
    vec3 c=texture2D(image,st).rgb*.227027;
    c+=(texture2D(image,st+direction*1.384615).rgb + texture2D(image,st-direction*1.384615).rgb)*.316216;
    c+=(texture2D(image,st+direction*3.230769).rgb + texture2D(image,st-direction*3.230769).rgb)*.070270;
    gl_FragColor=vec4(c,1.);
  }`,Wx=`
  uniform sampler2D image, occlusion, glowMap;
  uniform vec2 px;
  uniform float bloom, intensity, exposure, vignette, saturation;
  void main(){
    vec3 c=texture2D(image,st).rgb;
    vec2 origin=texture2D(occlusion,st).rg;
    float shade=origin.x,total=1.;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
      vec2 q=texture2D(occlusion,st+vec2(float(x),float(y))*px).rg;
      float w=1.-smoothstep(.001,.012,abs(origin.y-q.y));
      shade+=w*q.r;
      total+=w;
    }
    c*=mix(1.,shade/total,intensity);
    c+=texture2D(glowMap,st).rgb*bloom;
    float r=dot(st-.5,st-.5);
    c*=exposure*(1.-r*vignette);
    c=ACESFilmicToneMapping(c);
    c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,saturation);
    gl_FragColor=vec4(max(c,vec3(0.)),1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.009;
  }`;class Xx{constructor(e){this.r=e,this.smoothing=zx(e);const t=sr(e),n=e.extensions.has("EXT_color_buffer_float"),r={...t,depthBuffer:!1};this.frame=new It(4,4,{...t,depthTexture:new Qi(4,4),samples:this.smoothing()}),this.occ=new It(4,4,{depthBuffer:!1,format:n?wl:Zt,type:n?Zn:t.type}),this.hot=new It(4,4,r),this.temp=new It(4,4,r),this.input={value:this.hot.texture};const s={value:this.frame.texture};this.aoPass=Es(Hx,{pixel:this.pixel,frustum:this.frustum,range:this.range,reach:this.reach,zbuf:{value:this.frame.depthTexture}}),this.glarePass=Es(Vx,{image:s,px:this.blurSize}),this.blurPass=Es(Gx,{image:this.input,direction:this.delta}),this.finish=Es(Wx,{image:s,occlusion:{value:this.occ.texture},glowMap:{value:this.hot.texture},bloom:this.glow,intensity:this.ao,px:this.pixel,exposure:this.brightness,vignette:this.vignette,saturation:this.saturation})}r;frame;occ;hot;temp;aoPass;glarePass;blurPass;finish;pixel={value:new ce};frustum={value:new ce};range={value:new ce};reach={value:1};glow={value:0};ao={value:1};brightness={value:1};vignette={value:0};saturation={value:1};input;delta={value:new ce};blurSize={value:new ce};smoothing;release(){for(const e of[this.frame,this.occ,this.hot,this.temp])e.dispose()}get passes(){return[[this.aoPass,this.occ],[this.glarePass,this.hot],[this.blurPass,this.temp],[this.finish,null]].map(([e,t])=>({material:e.material,target:t}))}size(e,t){const n=this.smoothing();n!==this.frame.samples&&(this.frame.samples=n,this.frame.dispose()),this.frame.setSize(e,t),this.occ.setSize(Math.ceil(e*.55),Math.ceil(t*.55)),this.hot.setSize(Math.ceil(e*.25),Math.ceil(t*.25)),this.temp.setSize(this.hot.width,this.hot.height),this.pixel.value.set(1/this.occ.width,1/this.occ.height),this.blurSize.value.set(1/this.hot.width,1/this.hot.height)}mood(e,t,n){const r=t==="inside"&&e===0;this.reach.value=n?.88:r?.214:t==="inside"?.266:.46,this.ao.value=n?.85:r?.763:.88,this.glow.value=t==="inside"?[.047,.151,.195][e]:[.033,.14,.225][e],this.brightness.value=t==="inside"?[1.144,1.033,1.085][e]:[.985,1.035,1.18][e],this.vignette.value=n?.196:r?.139:.386,this.saturation.value=r?1.008:1.046}copyTo(e,t,n){this.r.setRenderTarget(null),this.finish.render(this.r),e.drawImage(this.r.domElement,0,0,t,n)}draw(e,t){const n=this.r,r=Math.tan(t.fov*Math.PI/360);this.range.value.set(t.near,t.far),this.frustum.value.set(r*t.aspect,r),n.setRenderTarget(this.frame),n.render(e,t),n.setRenderTarget(this.occ),this.aoPass.render(n),n.setRenderTarget(this.hot),this.glarePass.render(n);const s=this.temp.height/200;for(const o of[1,2.78])this.input.value=this.hot.texture,this.delta.value.set(o*s/this.hot.width,0),n.setRenderTarget(this.temp),this.blurPass.render(n),this.input.value=this.temp.texture,this.delta.value.set(0,o/200),n.setRenderTarget(this.hot),this.blurPass.render(n);n.setRenderTarget(null),this.finish.render(n)}}const df=`
  float hash(vec3 p){
    p=fract(p*vec3(.1031,.11369,.13787));
    p+=dot(p,p.yzx+19.19);
    return fract((p.x+p.y)*p.z);
  }
  float noise3(vec3 p) {
    vec3 v=floor(p),u=fract(p);
    u=u*u*(3.-2.*u);
    return mix(mix(mix(hash(v),hash(v+vec3(1,0,0)),u.x),
                   mix(hash(v+vec3(0,1,0)),hash(v+vec3(1,1,0)),u.x),u.y),
               mix(mix(hash(v+vec3(0,0,1)),hash(v+vec3(1,0,1)),u.x),
                   mix(hash(v+vec3(0,1,1)),hash(v+vec3(1,1,1)),u.x),u.y),u.z);
  }
  float fbm(vec3 p) {
    return .653*noise3(p)+.234*noise3(p*2.1+vec3(.842,31.,8.))+.113*noise3(p*4.17+vec3(3.719));
  }`,Uh=`
  varying vec3 point,eye;
  void main(){
    point=position;
    eye=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,qx=`
  varying vec3 point,eye;
  uniform float tick;
  `+df+`
  void main(){
    vec3 ray=normalize(point-eye);
    vec3 origin=point;
    float r=hash(gl_FragCoord.xyy);
    origin+=ray*r*.019;
    float opacity=0.;
    vec3 flame=vec3(0.);
    for(int i=0;i<31;i++){
      vec3 p=origin+ray*.021*float(i);
      float y=(p.y+.21)/.42;
      if(abs(p.x)>.246||abs(p.z)>.252||y>1.||y<0.)break;
      float w=(.039*y+.009);
      vec2 q=p.xz-vec2(sin(y*6.-tick*5.23),cos(y*3.4-tick*6.1))*w;
      float core=length(q*vec2(1.25,1.));
      float n=fbm(vec3(q*16.,y*2.4-tick*2.832)+vec3(3.,4.,5.));
      float heat=.885-core*4.63-y*.669+(n-.509)*1.781;
      float v=smoothstep(.0,.364,heat)*smoothstep(.0,.095,y)*(1.-smoothstep(.81,1.,y));
      vec3 c=mix(vec3(2.11,.081,.004),vec3(9.53,1.47,.029),smoothstep(.051,.548,heat));
      c=mix(c,vec3(16.9,7.25,.863),smoothstep(.427,.953,heat));
      float a=v*.213*(1.-opacity);
      flame+=c*a;
      opacity+=a;
      if(opacity>.978)break;
    }
    if(opacity<.01)discard;
    gl_FragColor=vec4(flame*.716,1.);
  }`,$x=`
  varying vec3 point,eye;
  uniform float tick;
  `+df+`
  void main(){
    vec3 ray=normalize(point-eye);
    vec3 origin=point+ray*.104*hash(gl_FragCoord.xyy);
    float a=0.;
    for(int i=0;i<29;i++){
      vec3 p=origin+ray*.107*float(i);
      float y=p.y+1.72;
      if(y>3.44||y<0.||abs(p.x)>1.41||abs(p.z)>1.41)break;
      vec2 shift=vec2(-.204*y+.124*sin(y*1.95-tick)*y,-.123*y+.081*y*cos(4.39*y-tick*1.5));
      vec2 q=p.xz-shift;
      float width=.098+.191*y;
      float radius=length(q);
      if(radius>width*1.34)continue;
      vec3 sampleAt=vec3(p.x,y-tick*.729,p.z);
      float n=fbm(sampleAt*3.671+vec3(1.,3.,5.));
      float d=smoothstep(.12,.94,n)*(1.-smoothstep(.039,1.03,radius/width));
      a+=d*.37*(1.-a)*(1.-smoothstep(.09,3.311,y))*smoothstep(.0,.116,y);
    }
    if(a<.007)discard;
    gl_FragColor=vec4(vec3(.498,.481,.461),a*.951);
  }`;function Yx(i){const e=new Hu,t=new gn(1,1);e.setIndex(t.index),e.setAttribute("position",t.attributes.position),e.setAttribute("uv",t.attributes.uv);const n=[],r=Yl(7133);for(let a=0;a<73;a++)n.push(r(),r(),r(),r());e.setAttribute("seed",new jn(new Float32Array(n),4)),e.instanceCount=n.length/4;const s=new Rt({uniforms:{tick:i},transparent:!0,depthWrite:!1,blending:Ws,vertexShader:`
      uniform float tick;
      attribute vec4 seed;
      varying float life;
      varying vec2 st;
      void main(){
        float t=fract(tick*(.471+seed.y*.841)+seed.w);
        life=sin(t*3.14159);
        st=uv*2.-1.;
        vec3 pos=vec3((seed.x-.5)*.344,-.098,.192+.113*seed.w);
        pos.z+=.345*t+.037*sin(12.*t+seed.z*5.);
        pos.x+=.038*sin(14.*t+seed.x*17.)+.124*t;
        pos.y+=t*(.152+seed.y*.613)+t*t*seed.z*.284;
        vec4 center=modelViewMatrix*vec4(pos,1.);
        center.xy+=position.xy*vec2(.009,.018)*(.28+seed.y*life);
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      varying float life;
      varying vec2 st;
      void main(){
        float a=1.-smoothstep(.06,.986,dot(st,st));
        gl_FragColor=vec4(vec3(14.8,3.1,.052),a*life);
      }`}),o=new pt(e,s);return o.frustumCulled=!1,o}function jx(i){const e=new sn;e.name="장작불과 연기";const t={value:0},n=new pt(new wn(.482,.413,.489),new Rt({vertexShader:Uh,fragmentShader:qx,uniforms:{tick:t},transparent:!0,depthWrite:!1,blending:Ws})),r=new sn;r.position.set(on.x,0,on.z),r.rotation.y=on.yaw,n.position.set(0,.102,.132),n.renderOrder=3,r.add(n,Yx(t));const s=new pt(new wn(2.8,3.426,2.8),new Rt({vertexShader:Uh,fragmentShader:$x,uniforms:{tick:t},transparent:!0,depthWrite:!1}));s.position.set(7.47,2.472+1.72,on.z+.097),s.renderOrder=2;const o=new ao(new ho(.011,0),new Sn({color:new qe(3.85,.261,.018)}),47),a=Yl(968);for(let c=0;c<47;c++){const l=a(.399,1.361),h=new rt().makeScale(l,.486*l,l);h.setPosition(a(-.194,.197),a(-.168,-.142),a(.028,.319)),o.setMatrixAt(c,h)}return r.add(o),e.add(r,s),i.add(e),{mood(c){e.visible=c.time>0&&c.view!=="plan"},step(c){t.value=c}}}const Zx=""+new URL("house.bin",import.meta.url).href,Jx=[[16769007,7117882,15046694,14083054],[11392873,4162095,12143390,16054271],[16105424,9615183,16037690,15591391],[12377701,6459709,14511136,13096669],[7515989,3630895,10368292,12965342],[13297034,8167996,14393905,14870762],[6326084,3431473,6123578,4346951],[5536834,3040051,4609840,4412742]],Kx=[[7051590,4222002,4875823,5991507],[9352772,6657593,9078834,4675643],[6851128,4090669,6573350,6975843],[9481543,5476916,13400607,11979475],[14083440,9946953,14001466,15857399]],Qx=[3758649,2508845,4677187,3558465],ey=[...Jx,...Kx,Qx];function ty({palette:i,light:e,west:t,phase:n},r,s,o){const a=new qe,c=new qe(6577731);for(let l=0,h=0;l<s.length;l++){const u=s[l];a.setHex(ey[i[u]][r]).multiplyScalar(e[u]),r===2&&t[u]>0&&a.lerp(c,.742*t[u]);for(let d=0;d<4;d++){const f=(d>>1?.99:.68)*(d%2?n[u]:1);o[h++]=a.r*f,o[h++]=a.g*f,o[h++]=a.b*f}}}const ny=[[5667151,4483393,5728318,4412492],[8887895,4811575,9206075,9999241],[9942623,5404474,11830075,10328981],[7702859,4218161,9917489,7961713],[6919749,3695405,6643510,7107686],[10206571,5339961,12088622,10066068],[7704131,5929790,7697724,7435625],[4809786,3428660,4411190,4083785],[8230461,5598244,8483921,12897233],[7637075,5203261,7566155,6318177]];class iy{constructor(e){this.bytes=e}bytes;at=0;take(e){const t=this.bytes.subarray(this.at,this.at+e);if(t.length!==e)throw new Error("MODEL_UNREADABLE");return this.at+=e,t}count(){const e=this.take(4);return(e[0]|e[1]<<8|e[2]<<16|e[3]<<24)>>>0}raw(){return this.take(this.count())}column(e=!0){const t=this.count(),n=this.count(),[r]=this.take(1),s=this.take(t),o=r===2?this.take(t):void 0,a=this.take(4*n),c=new Int32Array(t),l=o?65535:255;for(let h=0,u=0,d=0;h<t;h++){let f=o?s[h]|o[h]<<8:s[h];f===l&&(f=(a[d]|a[n+d]<<8|a[2*n+d]<<16|a[3*n+d]<<24)>>>0,d++);const g=f>>>1^-(f&1);c[h]=u=e?u+g|0:g}return c}floats(){const e=this.raw(),t=e.length/4,n=new DataView(new ArrayBuffer(4)),r=new Float32Array(t);for(let s=0;s<t;s++){for(let o=0;o<4;o++)n.setUint8(o,e[o*t+s]);r[s]=n.getFloat32(0,!0)}return r}}const Ts=["stored","grid","BoxGeometry","RoundedBoxGeometry","CylinderGeometry","TubeGeometry","SphereGeometry","TorusGeometry","LatheGeometry","RingGeometry","CircleGeometry","PlaneGeometry","IcosahedronGeometry","DodecahedronGeometry","ExtrudeGeometry","ShapeGeometry"],pf=(i,e,t)=>Array.from({length:t},(n,r)=>new ce(i[e+2*r],i[e+2*r+1]));function Ih(i,e){const t=[];for(;e<i.length;)t.push(pf(i,e+1,i[e])),e+=1+2*i[e];const n=new Fl(t[0]);return n.holes=t.slice(1).map(r=>new al(r)),n}function ry(i,e){switch(i){case"BoxGeometry":return new wn(e[0],e[1],e[2],e[3],e[4],e[5]);case"RoundedBoxGeometry":return new $l(e[0],e[1],e[2],e[3],e[4]);case"CylinderGeometry":return new Ul(e[0],e[1],e[2],e[3],e[4],!!e[5],e[6],e[7]);case"SphereGeometry":return new Wr(e[0],e[1],e[2],e[3],e[4],e[5],e[6]);case"TorusGeometry":return new Vl(e[0],e[1],e[2],e[3],e[4]);case"RingGeometry":return new kl(e[0],e[1],e[2],e[3],e[4],e[5]);case"CircleGeometry":return new Dl(e[0],e[1],e[2],e[3]);case"PlaneGeometry":return new gn(e[0],e[1],e[2],e[3]);case"IcosahedronGeometry":return new Bl(e[0],e[1]);case"DodecahedronGeometry":return new ho(e[0],e[1]);case"LatheGeometry":return new zl(pf(e,3,(e.length-3)/2),e[0],e[1],e[2]);case"TubeGeometry":{const t=Array.from({length:(e.length-4)/3},(n,r)=>new U(e[4+3*r],e[5+3*r],e[6+3*r]));return new Gl(new Pu(t,!!e[3]),e[0],e[1],e[2],!!e[3])}case"ExtrudeGeometry":return new Ol(Ih(e,7),{depth:e[0],bevelEnabled:!!e[1],bevelThickness:e[2],bevelSize:e[3],bevelOffset:e[4],bevelSegments:e[5],steps:e[6],curveSegments:1});case"ShapeGeometry":return new Hl(Ih(e,0),1);default:throw new Error("MODEL_UNREADABLE")}}const sy=2**-12,Nh=255,zt=8,Fh=1,la=2,Oh=4,Bh=8;function oy(i,e,t,n,r,s){const o=n>0&&e[t-1],a=t>=r&&e[t-r];return o&&a&&e[t-r-1]?i[t-1]+i[t-r]-i[t-r-1]:o?n>1&&e[t-2]?2*i[t-1]-i[t-2]:i[t-1]:a?t>=2*r&&e[t-2*r]?2*i[t-r]-i[t-2*r]:i[t-r]:s}function ay(i,e){const t=new Int32Array(3*e).fill(-1),n=new Uint8Array(e),r=new Map;for(let s=0;s<i.length;s+=3){for(let o=0;o<3;o++){const a=i[s+o];if(n[a])continue;const c=i[s+(o+1)%3],l=i[s+(o+2)%3];if(n[c]&&n[l]){const h=r.get(l*e+c)??r.get(c*e+l);t[3*a]=c,h!==void 0&&(t[3*a+1]=l,t[3*a+2]=h)}else t[3*a]=n[c]?c:n[l]?l:a-1;n[a]=1}for(let o=0;o<3;o++)r.set(i[s+o]*e+i[s+(o+1)%3],i[s+(o+2)%3])}return t}const ly=(i,e,t)=>e[3*t]<0?0:e[3*t+1]<0?i[e[3*t]]:i[e[3*t]]+i[e[3*t+1]]-i[e[3*t+2]];function ml(i,e,t,n,r){const s=i[3*n],o=i[3*n+1],a=i[3*n+2],c=i[3*r]-s,l=i[3*r+1]-o,h=i[3*r+2]-a,u=i[3*t]-s,d=i[3*t+1]-o,f=i[3*t+2]-a,g=l*f-h*d,v=h*u-c*f,m=c*d-l*u;for(const p of[t,n,r])e[3*p]+=g,e[3*p+1]+=v,e[3*p+2]+=m}function mf(i){const e=new Float32Array(i.length);for(let t=0;t<i.length;t+=3){const n=Math.sqrt(i[t]*i[t]+i[t+1]*i[t+1]+i[t+2]*i[t+2]);n>0?(e[t]=i[t]/n,e[t+1]=i[t+1]/n,e[t+2]=i[t+2]/n):e[t+2]=1}return e}function cy(i,e){const t=new Float64Array(i.length);for(let n=0;n<e.length;n+=3)ml(i,t,e[n],e[n+1],e[n+2]);return mf(t)}function hy(i,e,t,n){const r=new Float64Array(i.length),s=t+1;for(let o=0;o<n;o++)for(let a=0;a<t;a++){const c=o*s+a,l=c+1,h=c+s,u=h+1;e[c]&&e[l]&&e[h]&&e[u]&&(ml(i,r,c,l,h),ml(i,r,l,u,h))}return mf(r)}function uy(i,e,t){const n=t<0?-1:1,r=-1/(n+t),s=i*e*r;return[1+n*i*i*r,n*s,-n*i,s,n+e*e*r,-e]}function fy(i,e,t,n){if(!t&&!n)return;const r=i[3*e],s=i[3*e+1],o=i[3*e+2],a=uy(r,s,o);let c=t/Nh,l=n/Nh;const h=1-Math.abs(c)-Math.abs(l);h<0&&([c,l]=[(1-Math.abs(l))*(c<0?-1:1),(1-Math.abs(c))*(l<0?-1:1)]);const u=1/Math.sqrt(c*c+l*l+h*h);i[3*e]=(c*a[0]+l*a[3]+h*r)*u,i[3*e+1]=(c*a[1]+l*a[4]+h*s)*u,i[3*e+2]=(c*a[2]+l*a[5]+h*o)*u}function dy(i,e,t,n){const r=t+1,s=new Uint8Array(r*(n+1)),o=Math.ceil(t/zt);for(let a=0;a<o*Math.ceil(n/zt);a++){if(!(i[e+(a>>3)]&1<<(a&7)))continue;const c=a%o*zt,l=Math.floor(a/o)*zt;for(let h=Math.max(0,l-1);h<=Math.min(n,l+zt+1);h++)s.fill(1,h*r+Math.max(0,c-1),h*r+Math.min(t,c+zt+1)+1)}return s}const py=(i,e)=>Math.ceil(Math.ceil(i/zt)*Math.ceil(e/zt)/8),zh=new Map,kh=new Map;function my(i,e,t){const n=i*65536+e;let r=kh.get(n);return r||kh.set(n,r=[]),r[t]??=gy(i,e,t)}function gy(i,e,t){const n=Math.ceil(i/zt),r=t%n*zt,s=Math.floor(t/n)*zt,o=Math.min(zt,i-r),a=Math.min(zt,e-s),c=i+1,l=new Uint32Array((o+1)*(a+1));for(let u=0,d=0;u<=a;u++)for(let f=0;f<=o;f++)l[d++]=(s+u)*c+r+f;let h=zh.get(o*16+a);if(!h){h=new Uint8Array(6*o*a);for(let u=0,d=0;u<a;u++)for(let f=0;f<o;f++,d+=6){const g=u*(o+1)+f;h.set([g,g+1,g+o+1,g+1,g+o+2,g+o+1],d)}zh.set(o*16+a,h)}return{ids:l,corners:h}}const gf={position:3,uv:2,colour:3,plots:4,normal:2},Hh=Object.keys(gf);class vy{count;kind;flags;step;vertices;numbers;numbersAt;topology;topologyAt;topologies;patternIds;patternIdsAt;patternCorners;patternCornersAt;mask;maskAt;sheets;loose;at;made;bounds;patterns;constructor(e){this.kind=e.column(!1);const t=this.count=this.kind.length;this.flags=e.column(!1),this.step=e.column(!1),this.vertices=e.column(!1);const n=s=>{const o=new Int32Array(s.length+1);for(let a=0;a<s.length;a++)o[a+1]=o[a]+s[a];return o};this.numbersAt=n(e.column(!1)),this.numbers=e.floats(),this.topology=e.column(!1),this.topologyAt=n(e.column(!1)),this.topologies=e.column(),this.patternIdsAt=n(e.column(!1)),this.patternIds=e.column(),this.patternCornersAt=n(e.column(!1)),this.patternCorners=e.raw(),this.maskAt=new Int32Array(t+1);for(let s=0;s<t;s++){const o=this.numbersAt[s];this.maskAt[s+1]=this.maskAt[s]+(Ts[this.kind[s]]==="grid"?py(this.numbers[o],this.numbers[o+1]):0)}this.mask=e.raw();const r=()=>Object.fromEntries(Hh.map(s=>[s,Array.from({length:gf[s]},()=>e.column(!1))]));this.sheets=r(),this.loose=r(),this.at=Object.fromEntries(Hh.map(s=>{const o=new Int32Array(t),a=[0,0];for(let c=0;c<t;c++){const l=this.kind[c];l>1||(o[c]=a[l],this.stores(c,s)&&(a[l]+=this.vertices[c]))}return[s,o]})),this.made=new Array(t),this.bounds=new Array(t),this.patterns=new Array(this.patternIdsAt.length-1)}stores(e,t){const n=this.flags[e];return t==="position"||t==="uv"&&!(n&Bh)||t==="colour"&&!!(n&Fh)||t==="plots"&&!!(n&la)||t==="normal"&&!!(n&Oh)}plotted(e){return!!(this.flags[e]&la)}chunk(e,t){if(Ts[this.kind[e]]==="grid"){const r=this.numbersAt[e];return my(this.numbers[r],this.numbers[r+1],t)}const n=this.topologies[this.topologyAt[this.topology[e]]+t];return this.patterns[n]??={ids:this.patternIds.subarray(this.patternIdsAt[n],this.patternIdsAt[n+1]),corners:this.patternCorners.subarray(this.patternCornersAt[n],this.patternCornersAt[n+1])}}form(e){return this.made[e]??=[this.loosened,this.sheet][this.kind[e]]?.call(this,e)??this.cooked(e)}reach(e,t,n){const r=this.bounds[e]??=new Float32Array(4*this.chunkCount(e)).fill(-1);if(r[4*t+3]<0){const{position:s}=this.form(e),{ids:o}=this.chunk(e,t),a=[1/0,1/0,1/0],c=[-1/0,-1/0,-1/0];for(let l=0;l<o.length;l++)for(let h=0;h<3;h++){const u=s[3*o[l]+h];u<a[h]&&(a[h]=u),u>c[h]&&(c[h]=u)}for(let l=0;l<3;l++)r[4*t+l]=(a[l]+c[l])/2;r[4*t+3]=Math.hypot(c[0]-a[0],c[1]-a[1],c[2]-a[2])/2}for(let s=0;s<4;s++)n[s]=r[4*t+s]}chunkCount(e){const t=this.numbersAt[e];if(Ts[this.kind[e]]==="grid")return Math.ceil(this.numbers[t]/zt)*Math.ceil(this.numbers[t+1]/zt);const n=this.topology[e];return this.topologyAt[n+1]-this.topologyAt[n]}cooked(e){const t=ry(Ts[this.kind[e]],this.numbers.subarray(this.numbersAt[e],this.numbersAt[e+1])),{position:n,normal:r,uv:s}=t.attributes;return{position:n.array,normal:r.array,uv:s.array}}loosened(e){const t=this.vertices[e],n=this.topology[e],r=[];for(let c=0;c<this.topologyAt[n+1]-this.topologyAt[n];c++){const l=this.chunk(e,c);for(let h=0;h<l.corners.length;h++)r.push(l.ids[l.corners[h]])}const s=ay(r,t),o=new Int32Array(t),a=(c,l)=>{if(!this.stores(e,c))return;const h=this.at[c][e];this.loose[c].forEach((u,d)=>{for(let f=0;f<t;f++)l(d,f,o[f]=u[h+f]+ly(o,s,f))})};return this.finish(e,t,a,c=>cy(c,r),this.loose,void 0)}sheet(e){const t=this.numbersAt[e],n=this.numbers[t],r=this.numbers[t+1],s=n+1,o=s*(r+1),a=dy(this.mask,this.maskAt[e],n,r),c=new Int32Array(o),l=(u,d)=>{this.stores(e,u)&&this.sheets[u].forEach((f,g)=>{let v=this.at[u][e],m=0;for(let p=0;p<o;p++)a[p]&&d(g,p,m=c[p]=f[v++]+oy(c,a,p,p%s,s,m))})},h=this.finish(e,o,l,u=>hy(u,a,n,r),this.sheets,a);if(this.flags[e]&Bh){const[u,d,f,g,v,m,p,w]=this.numbers.subarray(t+2);for(let y=0;y<o;y++){const _=y%s,E=(y-_)/s;h.uv[2*y]=u+d*_+f*E+g*_*E,h.uv[2*y+1]=v+m*_+p*E+w*_*E}}return h}finish(e,t,n,r,s,o){const a=new Float32Array(3*t),c=new Float32Array(2*t),l=2**-this.step[e],h=this.flags[e];n("position",(g,v,m)=>{a[3*v+g]=m*l}),n("uv",(g,v,m)=>{c[2*v+g]=m*sy});const u=r(a);if(h&Oh){const[g,v]=s.normal;for(let m=0,p=this.at.normal[e];m<t;m++)(!o||o[m])&&fy(u,m,g[p],v[p++])}const d=h&Fh?new Float32Array(3*t):void 0;if(d){n("colour",(g,v,m)=>{d[3*v+g]=m});for(let g=0;g<3*t;g+=3)d[g+1]+=d[g],d[g+2]+=d[g+1];for(let g=0;g<3*t;g++)d[g]=(d[g]/255)**2}const f=h&la?new Uint8Array(4*t):void 0;return f&&n("plots",(g,v,m)=>{f[4*v+g]=m}),{position:a,normal:u,uv:c,colour:d,plots:f}}}const no={width:336,height:256},_y=256,xy=1/64,yy=()=>new Pl(null,no.width,no.height,oo,Ml,Vr,Dn,Dn,jt,jt);function My(i){const e=no.width*no.height,t=new Uint32Array(e),n=[i.column(),i.column(),i.column()],r=s=>(2**(s/_y)-1)*xy;for(let s=0;s<e;s++){const o=n[1][s],a=o+n[0][s],c=o+n[2][s];t[s]=Sy(r(a),r(o),r(c))}return t}function Sy(i,e,t){const n=Math.max(i,e,t,152587890625e-16);let r=Math.max(-16,Math.floor(Math.log2(n)))+1;Math.round(n/2**(r-9))===512&&r++;const s=2**(9-r);return(Math.round(i*s)|Math.round(e*s)<<9|Math.round(t*s)<<18|r+15<<27)>>>0}const ca={room:{move:2**-18,turn:2**-20},land:{move:2**-13,turn:2**-13},far:{move:2**-8,turn:2**-10}},wy=i=>i==="far"?ca.far:i==="land"?ca.land:ca.room,ha=2**-9,Oi=2**-10,Vh=31,by=2**-7,Ey=2**-7,ua=2**-5,vf=32,Bi=8;function Ty(i,e){const t=i.column(),n=i.column(),r=n.length,s=(p=!0)=>[i.column(p),i.column(p),i.column(p)],o=s(),a=i.column(!1),c=s(!1),l=[i.floats(),i.floats(),i.floats()],h=s(),u=[i.floats(),i.floats()],d=i.column(!1),f=new Float32Array(12*r),g=new Float32Array(3*r),v=new Int32Array(r+1),m=[0,0,0,0];for(let p=0;p<e.length;p++){const{move:w,turn:y}=wy(e[p].space);for(let _=t[p];_<t[p+1];_++){let E=1;for(let B=0,k=0;B<4;B++)B!==a[_]&&(m[B]=c[k++][_]*y,E-=m[B]*m[B]);m[a[_]]=Math.sqrt(Math.max(0,E));const[T,b,A,M]=m,x=l[0][_],C=l[1][_],L=x*l[2][_],I=12*_;f[I]=(1-2*(b*b+A*A))*x,f[I+1]=2*(T*b+A*M)*x,f[I+2]=2*(T*A-b*M)*x,f[I+3]=2*(T*b-A*M)*C,f[I+4]=(1-2*(T*T+A*A))*C,f[I+5]=2*(b*A+T*M)*C,f[I+6]=2*(T*A+b*M)*L,f[I+7]=2*(b*A-T*M)*L,f[I+8]=(1-2*(T*T+b*b))*L;for(let B=0;B<3;B++)f[I+9+B]=o[B][_]*w,g[3*_+B]=(h[B][_]/255)**2}}for(let p=0;p<r;p++)v[p+1]=v[p]+d[p];return{batchAt:t,form:n,matrix:f,paint:g,scale:u,unitAt:v}}class Ay{header;forms;pieces;chunk;leaves;crowns;volume;studio;bits=new Map;unitCount;leafCount;constructor(e){const t=new iy(e);this.header=JSON.parse(new TextDecoder().decode(t.raw())),this.forms=new vy(t),this.pieces=Ty(t,this.header.batches),this.chunk=t.column();const n=()=>[t.column(),t.column(),t.column()],r=()=>Array.from(t.column(!1),c=>c/vf);this.leaves={batch:t.column(),vectors:[...n(),...n(),...n(),t.column(),t.column()],palette:Array.from(t.column()),light:r(),west:r(),phase:r(),winter:t.column()},this.crowns={batchAt:t.column(),at:n(),size:n(),turn:n(),species:t.column(),light:t.column()},this.unitCount=this.chunk.length,this.leafCount=this.leaves.palette.length;const s=Math.ceil((this.unitCount+Math.ceil(this.leafCount/Bi)+this.crowns.species.length)/8),o=t.column(!1),a=t.raw();this.header.keys.forEach((c,l)=>{const h=a.slice(l*s,(l+1)*s),u=o[l]<0?void 0:this.bits.get(this.header.keys[o[l]]);if(u)for(let d=0;d<s;d++)h[d]^=u[d];this.bits.set(c,h)});for(const c of["overview","plan"]){if(!this.header.keys.some(h=>h.startsWith(c+"@")))continue;const l=new Uint8Array(s);for(const[h,u]of this.bits)if(h.startsWith(c+"@"))for(let d=0;d<s;d++)l[d]|=u[d];this.bits.set(c,l)}this.volume=t.raw(),this.studio=My(t)}seen(e){return this.bits.get(e)}}async function Cy(i){const e=await fetch(i).catch(()=>null);if(!e?.ok||!e.body)throw new Error("ART_UNAVAILABLE model");const t=e.body.pipeThrough(new DecompressionStream("gzip")),n=new Uint8Array(await new Response(t).arrayBuffer().catch(()=>{throw new Error("MODEL_UNREADABLE")}));return new Ay(n)}const Ry=.0375,Py=63,Xn={x:128,y:40,z:104},Ly=new U(Xn.x,5.5,Xn.z);function Dy(){const i=new _u(null,Xn.x,Xn.y,Xn.z);return i.format=Gr,i.magFilter=jt,i.minFilter=Un,i.generateMipmaps=!0,{fill(e){i.image.data=Uint8Array.from(e,t=>t*255/Py),i.needsUpdate=!0},uniforms:{density:{value:i},cell:{value:new U(.5/Xn.x,.5/Xn.y,.5/Xn.z)},voxels:{value:1/Ry},originCell:{value:Ly}}}}const Uy=`
  uniform highp sampler3D density;
  uniform vec3 cell,originCell;
  uniform float voxels;
  float aperture(vec3 delta,vec3 n,float shape){
    float d=dot(delta,delta);
    float cosine=max(0.,dot(n,delta)*inversesqrt(.012+d));
    return (.117+.995*cosine)/(1.+shape*d);
  }
  float reflectedDay(vec3 p,vec3 n){
    if(p.z< -1.39&&p.x> -1.28)
      return .293*aperture(vec3(-.414,1.91,-3.39)-p,n,1.25);
    if(p.z< -.274&&p.x< -1.3)
      return .591*aperture(vec3(-4.331,1.67,-1.855)-p,n,.489);
    float dining=aperture(vec3(-2.818,1.5,3.39)-p,n,.651)+
        .296*aperture(vec3(-4.391,1.393,2.064)-p,n,1.119);
    float lounge=aperture(vec3(4.361,1.55,1.66)-p,n,.441)+
        aperture(vec3(2.82,1.563,3.391)-p,n,.525);
    return mix(dining,lounge,smoothstep(-.919,.772,p.x));
  }
  float shelter(vec3 p,vec3 n){
    vec3 uvw=(p*voxels+originCell)*cell;
    vec3 stepN=n*cell;
    float small=textureLod(density,uvw+stepN*2.29,0.).r;
    float mid=textureLod(density,uvw+stepN*4.32,.88).r;
    float large=textureLod(density,uvw+stepN*8.41,2.14).r;
    float contact=.386*small+.58*mid+.91*large;
    return .615*(1.-exp(-1.84*contact));
  }
`,Gh=["map","colour","pattern","lights","finish"],Iy=`
varying vec3 housePoint;
varying vec2 glazing;
uniform float dusk,skyLight,openModel,winter,daylight;
uniform int mapSkin,colourSkin,patternSkin,lightsSkin,finishSkin;
uniform bool sheltered;
uniform sampler2D dust,reflectedRoom,roadView;
uniform vec3 surfaceCenter;
uniform vec2 extent,roadSpan,roadCenter;
uniform float weight,blur,grazing,clockTime,wet;
float falloff(vec3 p){ return exp(-dot(p,p)); }
float panelLight(vec3 p,vec3 r,vec3 blur) {
  vec3 q=max(abs(p)-r,vec3(0.))/blur;
  return falloff(q);
}
float rail(float distanceToCentre,float width,float pixel){
  return clamp((.5*(width+pixel)-abs(distanceToCentre))/pixel,0.,min(1.,width/pixel));
}
vec2 splash(vec2 p) {
  vec2 cell=floor(p);
  vec3 seed=fract(cell.xyx*vec3(.3471,.1714,.3913));
  seed+=dot(seed,seed.yzx+12.51);
  vec2 center=fract(seed.xy*seed.zz);
  vec2 local=fract(p)-.44*center-.28;
  float phase=fract(clockTime*(1.7+center.y)+center.x*8.7);
  float d=length(local);
  float ring=(d-.254*phase)*47.;
  return local*(1.-phase)*exp(-.23*ring*ring)*sin(ring)*2.1;
}`,Ny=ef+`
uniform vec3 mapDye;
uniform float bumpDye;
vec4 dyed(sampler2D s,vec2 uv){
  vec4 c=texture2D(s,uv);
  return mapDye.g>0.?vec4(openDye(c.r)*mapDye,1.):c;
}
vec4 height(sampler2D s,vec2 uv){
  vec4 c=texture2D(s,uv);
  return bumpDye>0.?vec4(openDye(c.r)*bumpDye):c;
}
`,Fy=new U,Wh=i=>i?.userData.dye??Fy,Oy=`
if(sheltered&&daylight>.5){
  vec3 nRoom=inverseTransformDirection(normal,viewMatrix);
  float blocked=shelter(housePoint,nRoom);
  float available=reflectedDay(housePoint,nRoom);
  reflectedLight.indirectDiffuse*=.718;
  reflectedLight.indirectDiffuse+=material.diffuseColor*vec3(.763,.853,.972)*skyLight*available;
  reflectedLight.indirectDiffuse*=1.-blocked*1.134;
  reflectedLight.indirectSpecular*=1.-blocked*.836;
  reflectedLight.directDiffuse*=1.-blocked*.544;
}`,By=()=>({dust:{value:null},reflectedRoom:{value:null},roadView:{value:null},surfaceCenter:{value:new U},extent:{value:new ce(1,1)},roadSpan:{value:new ce(1,1)},roadCenter:{value:new ce},weight:{value:0},blur:{value:0},grazing:{value:0},clockTime:{value:0},wet:{value:0},growth:{value:0}});function Xh(i){const{state:e}=i,{setMaterial:t}=e;e.setMaterial=(n,...r)=>{t(n,...r),n.userData.closed&&e.enable(i.getContext().CULL_FACE)}}const _f=i=>i.userData.closed?Kt:i.side;function zy(i,e){const t=new Pl(new Uint8Array([255,255,255,255]),1,1);t.colorSpace=Bt,t.needsUpdate=!0;const n=Kn.prototype.onBeforeCompile,r=[...new Set(Object.values(i))].filter(l=>l instanceof Wl&&!l.alphaTest&&l.onBeforeCompile===n),s=Object.fromEntries(Gh.map(l=>[l,[]])),o=r.map(l=>{const h=l.userData.skin;return Object.fromEntries(Gh.map(u=>{const d=h?.[u];return d?(s[u].includes(d)||s[u].push(d),[u+"Skin",{value:s[u].indexOf(d)+1}]):[u+"Skin",{value:0}]}))}),a=(l,h="")=>`
switch(${l}Skin){
${s[l].map((u,d)=>`case ${d+1}:{${u}break;}`).join(`
`)}
default:{
${h}
}}`,c=[["#include <map_fragment>",a("map",$e.map_fragment)],["#include <color_fragment>",a("colour","#include <color_fragment>")+a("pattern")],["#include <normal_fragment_maps>",`if(bumpScale!=0.){
#include <normal_fragment_maps>
}`],["#include <lights_fragment_end>","#include <lights_fragment_end>"+a("lights")+Oy],["#include <opaque_fragment>",a("finish")+`
#include <opaque_fragment>`]];r.forEach((l,h)=>{l.side===Kt&&(l.userData.closed=!0,l.side=Qe),l.transparent?l.forceSinglePass=!0:l.blending=Fn,l.map??=t,l.bumpMap||(l.bumpMap=t,l.bumpScale=0);const u=l.userData.skin;l.customProgramCacheKey=()=>"house",l.onBeforeCompile=d=>{Object.assign(d.uniforms,uf,e,By(),{sheltered:{value:!!u?.sheltered}},o[h],u?.uniforms,{mapDye:{get value(){return Wh(l.map)}},bumpDye:{get value(){return Wh(l.bumpMap).x}}}),d.vertexShader=`varying vec3 housePoint;
varying vec2 glazing;
uniform float growth;
`+d.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float tip=uv.y*growth;
        transformed.y+=tip;
        transformed.x+=tip*(.18+.131*sin(1.7*position.z+.684*position.x));
      `).replace("#include <worldpos_vertex>",`
        #include <worldpos_vertex>
        housePoint=(modelMatrix*vec4(transformed,1.)).xyz;
        glazing=uv;
      `),d.fragmentShader=Iy+Ny+Uy+c.reduce((f,[g,v])=>f.replace(g,()=>v),d.fragmentShader).replaceAll(/texture2D\(\s*map\s*,/g,"dyed(map,").replace("#include <bumpmap_pars_fragment>",$e.bumpmap_pars_fragment.replaceAll("texture2D( bumpMap,","height( bumpMap,"))}})}function qh(i){if(i==="bed")return new Set(["envelope","core","bed","bedTall"]);if(i==="bath")return new Set(["envelope","core","bath","bathTall"]);if(di(i)==="plan")return new Set(["core","shared","bed","bath","plan"]);const e=["land","envelope","core","shared","sharedTall"];return new Set(i==="overview"?e:[...e,"far"])}const As=(i,e)=>"sun-"+(i==="bed"||i==="bath"||i==="plan"?i:"open")+"-"+e,Cs=16,ky=i=>i==="plan"?[[.55,1.05],[1.05,1.564]]:[[.096,.72],[.72,1.564]];function Hy(i,{yaw:e,pitch:t}){const n=Math.round(e/(2*Math.PI)*Cs);return i+"@"+(n%Cs+Cs)%Cs+(t>ky(i)[0][1]?"high":"low")}const $h=32767;function fa(i,e,t,n,r){const s=Math.abs(t)+Math.abs(n)+Math.abs(r)||1;let o=t/s,a=n/s;if(r<0){const c=o;o=(1-Math.abs(a))*(c<0?-1:1),a=(1-Math.abs(c))*(a<0?-1:1)}i[2*e]=Math.round(o*$h),i[2*e+1]=Math.round(a*$h)}function Rs(i,e,t,n,r){const s=Math.max(t,n,r),o=s>1?Math.ceil((s-1)*255/7):0,a=1+o*7/255;i[4*e]=Math.round(255*Math.sqrt(t/a)),i[4*e+1]=Math.round(255*Math.sqrt(n/a)),i[4*e+2]=Math.round(255*Math.sqrt(r/a)),i[4*e+3]=o}function Gs({position:i,uv:e,normal:t,ink:n,plots:r}){const s=new _t;return s.setAttribute("position",new Pt(i,3)),e&&s.setAttribute("uv",new Pt(e,2)),t&&s.setAttribute("normal",new Pt(t,2,!0)),n&&s.setAttribute("ink",new Pt(n,4,!0)),r&&s.setAttribute("plots",new Pt(r,4,!0)),s}const Vy=15e-6,Gy=9e-5;function xf(i,e,t,n,r,s,o){const a=i[e],c=i[e+1],l=i[e+2],h=i[t]-a,u=i[t+1]-c,d=i[t+2]-l,f=i[n]-a,g=i[n+1]-c,v=i[n+2]-l,m=o?o.x:r.x-a,p=o?o.y:r.y-c,w=o?o.z:r.z-l,y=(u*v-d*g)*m+(d*f-h*v)*p+(h*g-u*f)*w,_=Math.abs(m)+Math.abs(p)+Math.abs(w),E=Math.abs(h)+Math.abs(u)+Math.abs(d)+Math.abs(f)+Math.abs(g)+Math.abs(v);return y*s<-E*_*(o?Gy:Vy*_)}function Wy(i,e,t,n,r){const s=i[e],o=i[e+1],a=i[e+2],c=i[t]-s,l=i[t+1]-o,h=i[t+2]-a,u=i[n]-s,d=i[n+1]-o,f=i[n+2]-a;return(l*f-h*d)*(r.x-s)+(h*u-c*f)*(r.y-o)+(c*d-l*u)*(r.z-a)>0}const Ps=new U;class Xy{group=new sn;parts=[];select(e,t,n,r,s=!1){const o=e.clone(),a=Math.tan(e.fov*Math.PI/360),c=Math.min(1.5,Math.atan(a)+t),l=Math.min(1.5,Math.atan(a*e.aspect)+t);o.projectionMatrix.makePerspective(-Math.tan(l)*.01,Math.tan(l)*.01,Math.tan(c)*.01,-Math.tan(c)*.01,.01,e.far+n);const u=new lo().setFromProjectionMatrix(new rt().multiplyMatrices(o.projectionMatrix,e.matrixWorldInverse)).planes.flatMap(d=>[d.normal.x,d.normal.y,d.normal.z,d.constant]);for(const{mesh:d,spheres:f,tag:g,first:v,count:m,index:p,copies:w}of this.parts){const y=d.geometry.index,_=T=>{const b=g[T];if(r&&!(r[b>>3]&1<<(b&7)))return!1;const A=f[4*T],M=f[4*T+1],x=f[4*T+2],C=-f[4*T+3]-n;for(let L=0;L<24;L+=4)if(u[L]*A+u[L+1]*M+u[L+2]*x+u[L+3]<C)return!1;return!0};let E=0;if(w){const{instanceMatrix:T,instanceColor:b}=d;for(let A=0;A<g.length;A++)_(A)&&(T.array.set(w.matrix.subarray(16*A,16*A+16),16*E),b.array.set(w.colour.subarray(3*A,3*A+3),3*E++));d.count=E;for(const A of[T,b])A.clearUpdateRanges(),A.addUpdateRange(0,E*A.itemSize),A.needsUpdate=!0}else{const T=y.array,b=d.geometry.attributes.position.array,A=_f(d.material),M=s&&A!==Qe?A===At?-1:1:0,x=A===Qe&&d.material.transparent,C=[];for(let L=0;L<g.length;L++)if(_(L))for(let I=v[L],B=I+m[L];I<B;I+=3){const k=3*p[I],X=3*p[I+1],F=3*p[I+2];if(!(M&&xf(b,k,X,F,e.position,M))){if(x&&Wy(b,k,X,F,e.position)){C.push(p[I],p[I+1],p[I+2]);continue}T[E++]=p[I],T[E++]=p[I+1],T[E++]=p[I+2]}}for(const L of C)T[E++]=L;d.geometry.setDrawRange(0,E),y.clearUpdateRanges(),y.addUpdateRange(0,E),y.needsUpdate=!0}d.visible=E>0}}dispose(){this.group.removeFromParent();for(const{mesh:e}of this.parts)e.geometry.dispose(),e instanceof ao&&e.dispose();this.group.traverse(e=>{e instanceof Ll&&e.geometry.dispose()})}}class qy{constructor(e,t){this.pack=e,this.m=t}pack;m;*rest(){const{forms:e}=this.pack;for(let t=0;t<e.count;t+=8)yield()=>{for(let n=t;n<Math.min(e.count,t+8);n++)e.form(n)}}build(e,t,n,r={},s=!1){return hf(this.steps(e,t,n,r,s))}materials(e,t){const n=qh(e);return new Set(this.pack.header.batches.filter(r=>n.has(r.space)&&r.seasons&1<<t).map(r=>this.m[r.material]))}*steps(e,t,n,r={},s=!1){const{pack:o,m:a}=this,c=qh(t),l=e===void 0?void 0:o.seen(e),{batches:h}=o.header,{pieces:u,forms:d,chunk:f}=o,g=new Xy,v=[],m=new Map,p=[];let w=0;h.forEach((E,T)=>{if(!c.has(E.space)||!(E.seasons&1<<n)||s&&!E.cast)return;if(E.kind==="line"){const C=E.points;for(let L=0;L+5<C.length;L+=3)p.push(...C.slice(L,L+6));w=T;return}if(E.kind!=="solid")return;const b=a[E.material],A={batch:E,units:[],vertices:0,triangles:0,at:T},M=E.material+E.receive,x=b.transparent?A:m.get(M)??A;for(let C=u.batchAt[T];C<u.batchAt[T+1];C++)for(let L=u.unitAt[C];L<u.unitAt[C+1];L++){if(l&&!(l[L>>3]&1<<(L&7)))continue;const{ids:I,corners:B}=d.chunk(u.form[C],f[L]);x.units.push(L,C),x.vertices+=I.length,x.triangles+=B.length/3}x===A&&(v.push(A),b.transparent||m.set(M,A))});for(const{units:E}of v)for(let T=1;T<E.length;T+=2)d.form(u.form[E[T]]),T%64===1&&(yield);const y=v.filter(E=>E.units.length).map(E=>({at:E.at,make:()=>this.solid(E,r,s)}));h.forEach((E,T)=>{E.kind==="leaves"&&c.has(E.space)&&E.seasons&1<<n&&(!s||E.cast)&&y.push({at:T,make:()=>this.leaves(T,n,l)})});const _=new Map;s||h.forEach((E,T)=>{if(E.kind!=="crowns"||!c.has(E.space)||!(E.seasons&1<<n))return;const b=_.get(E.material)??[];b.length||_.set(E.material,b);const A=o.unitCount+Math.ceil(o.leafCount/Bi);for(let M=o.crowns.batchAt[T];M<o.crowns.batchAt[T+1];M++)(!l||l[A+M>>3]&1<<(A+M&7))&&b.push(M)});for(const[E,T]of _)T.length&&y.push({at:h.length,make:()=>this.crowns(E,T,n)});p.length&&y.push({at:w,make:()=>{g.group.add(this.wires(p,h[w]))}});for(const{at:E,make:T}of y.sort((b,A)=>b.at-A.at)){const b=T();b&&(b.mesh.receiveShadow=!s&&b.mesh.receiveShadow,b.mesh.castShadow=s,b.mesh.matrixAutoUpdate=!1,b.mesh.frustumCulled=s,b.mesh.geometry.boundingSphere=new Yn(new U(...h[E]?.centre??[0,0,0]),150),g.group.add(b.mesh),g.parts.push(b),yield)}return g.group.matrixAutoUpdate=!1,g}wires(e,{centre:t}){const n=new Ll(new _t().setAttribute("position",new Ye(e,3)),this.m.wire);return n.geometry.boundingSphere=new Yn(new U(...t),150),n.frustumCulled=!1,n.matrixAutoUpdate=!1,n}solid({batch:e,units:t,vertices:n,triangles:r},s,o){const a=this.m[e.material],{forms:c,pieces:l,chunk:h}=this.pack,u=t.length/2,d=new Float32Array(3*n),f=o?void 0:new Int16Array(2*n),g=o&&!a.alphaTest?void 0:new Float32Array(2*n),v=o?void 0:new Uint8Array(4*n),m=v&&new Uint32Array(v.buffer),p=!o&&c.plotted(l.form[t[1]])?new Uint8Array(4*n):void 0,w=n>65535?new Uint32Array(3*r):new Uint16Array(3*r),y=new Int32Array(u),_=new Float32Array(4*u),E=new Uint32Array(u),T=new Uint32Array(u),b=new Float32Array(4),A=_f(a),M=o?a.shadowSide??[At,Kt,Qe][A]:A,x=M===Kt?1:M===At?-1:0,{eye:C,light:L}=s,I=x!==0&&!!(C||L);let B=0,k=0;for(let F=0;F<u;F++){const z=y[F]=t[2*F],Y=t[2*F+1],se=l.form[Y],ae=l.matrix,ye=12*Y,Ie=c.form(se),{ids:Be,corners:ze}=c.chunk(se,h[z]),K=Be.length,ne=B,xe=ae[ye],Me=ae[ye+1],we=ae[ye+2],Te=ae[ye+3],_e=ae[ye+4],D=ae[ye+5],ee=ae[ye+6],H=ae[ye+7],j=ae[ye+8],Q=ae[ye+9],de=ae[ye+10],te=ae[ye+11],re=l.scale[0][Y],He=l.scale[1][Y];for(let N=0;N<K;N++,B++){const q=Be[N],$=Ie.position[3*q],W=Ie.position[3*q+1],me=Ie.position[3*q+2];d[3*B]=xe*$+Te*W+ee*me+Q,d[3*B+1]=Me*$+_e*W+H*me+de,d[3*B+2]=we*$+D*W+j*me+te}if(g)for(let N=0,q=ne;N<K;N++,q++){const $=Be[N];g[2*q]=Ie.uv[2*$]*re,g[2*q+1]=Ie.uv[2*$+1]*He}if(f&&v&&m){const N=_e*j-D*H,q=D*ee-Te*j,$=Te*H-_e*ee,W=we*H-Me*j,me=xe*j-we*ee,oe=Me*ee-xe*H,be=Me*D-we*_e,Ae=we*Te-xe*D,ue=xe*_e-Me*Te,Ee=xe*N+Me*q+we*$<0?-1:1,{colour:Ue}=Ie,pe=l.paint[3*Y],fe=l.paint[3*Y+1],Re=l.paint[3*Y+2];Rs(v,ne,pe,fe,Re);for(let O=0,le=ne;O<K;O++,le++){const ge=Be[O],Pe=Ee*Ie.normal[3*ge],he=Ee*Ie.normal[3*ge+1],ie=Ee*Ie.normal[3*ge+2];if(fa(f,le,N*Pe+W*he+be*ie,q*Pe+me*he+Ae*ie,$*Pe+oe*he+ue*ie),Ue?Rs(v,le,pe*Ue[3*ge],fe*Ue[3*ge+1],Re*Ue[3*ge+2]):m[le]=m[ne],p&&Ie.plots)for(let De=0;De<4;De++)p[4*le+De]=Ie.plots[4*ge+De]}}E[F]=k;for(let N=0;N<ze.length;N+=3){const q=ne+ze[N],$=ne+ze[N+1],W=ne+ze[N+2];I&&xf(d,3*q,3*$,3*W,C??Ps,x,L)||(w[k++]=q,w[k++]=$,w[k++]=W)}T[F]=k-E[F],c.reach(se,h[z],b);const[Fe,P,S]=b;_[4*F]=xe*Fe+Te*P+ee*S+Q,_[4*F+1]=Me*Fe+_e*P+H*S+de,_[4*F+2]=we*Fe+D*P+j*S+te,_[4*F+3]=b[3]*Math.sqrt(Math.max(xe*xe+Me*Me+we*we,Te*Te+_e*_e+D*D,ee*ee+H*H+j*j))+(a.userData.motion==="growth"?1.6:0)}const X=this.mesh(Gs({position:d,uv:g,normal:f,ink:v,plots:p}),a,w.subarray(0,k));return X.receiveShadow=e.receive,{mesh:X,spheres:_,tag:y,first:E,count:T,index:w.subarray(0,k)}}mesh(e,t,n){return e.setIndex(new Pt(n.slice(),1).setUsage(Ed)),new pt(e,t)}leaves(e,t,n){const{leaves:r,unitCount:s,leafCount:o}=this.pack,a=[],c=[],l=[];for(let F=0;F*Bi<o;F++){const z=s+F;if(n&&!(n[z>>3]&1<<(z&7)))continue;const Y=a.length;for(let se=F*Bi;se<Math.min(o,(F+1)*Bi);se++)r.batch[se]===e&&(t!==3||r.winter[se])&&a.push(se);a.length>Y&&(c.push(z),l.push(a.length-Y))}if(!a.length)return;const h=a.length,u=new Float32Array(12*h),d=new Int16Array(8*h),f=new Float32Array(8*h),g=new Float32Array(12*h),v=new Uint8Array(16*h),m=new Uint32Array(6*h),[p,w,y,_,E,T,b,A,M,x,C]=r.vectors;a.forEach((F,z)=>{const Y=p[F]*ha,se=w[F]*ha,ae=y[F]*ha,ye=_[F]*Oi,Ie=E[F]*Oi,Be=T[F]*Oi,ze=b[F]*Oi,K=A[F]*Oi,ne=M[F]*Oi;let xe=x[F]/Vh,Me=C[F]/Vh;const we=1-Math.abs(xe)-Math.abs(Me);if(we<0){const H=xe;xe=(1-Math.abs(Me))*(H<0?-1:1),Me=(1-Math.abs(H))*(Me<0?-1:1)}const Te=1/Math.hypot(xe,Me,we),_e=1/(Math.hypot(ye,Ie,Be)||1);for(let H=0;H<4;H++){const j=(H&1)*2-1,Q=(H>>1)*2-1,de=3*(4*z+H);u[de]=Y+ye*Q+ze*j,u[de+1]=se+Ie*Q+K*j,u[de+2]=ae+Be*Q+ne*j,fa(d,4*z+H,xe*Te+ze*j*.325+ye*_e*Q*.17,Me*Te+K*j*.325+Ie*_e*Q*.17,we*Te+ne*j*.325+Be*_e*Q*.17),f[2*(4*z+H)]=H&1,f[2*(4*z+H)+1]=H>>1}const D=4*z,ee=6*z;m[ee]=D,m[ee+1]=m[ee+4]=D+1,m[ee+2]=m[ee+3]=D+2,m[ee+5]=D+3}),ty(r,t,a,g);for(let F=0;F<4*h;F++)Rs(v,F,g[3*F],g[3*F+1],g[3*F+2]);const L=Gs({position:u,uv:f,normal:d,ink:v}),I=new Uint32Array(c.length),B=Uint32Array.from(l,F=>6*F),k=new Float32Array(4*c.length);for(let F=0,z=0;F<c.length;z+=l[F++]){I[F]=6*z;const Y=new Jn;for(let se=4*z;se<4*(z+l[F]);se++)Y.expandByPoint(Ps.set(u[3*se],u[3*se+1],u[3*se+2]));Y.getCenter(Ps).toArray(k,4*F),k[4*F+3]=Y.getSize(Ps).length()/2+.06}const X=this.mesh(L,this.m[this.pack.header.batches[e].material],m);return X.receiveShadow=this.pack.header.batches[e].receive,{mesh:X,spheres:k,tag:Int32Array.from(c),first:I,count:B,index:m}}crowns(e,t,n){const{crowns:r,header:s}=this.pack,o=this.pack.unitCount+Math.ceil(this.pack.leafCount/Bi),a=t.length,c=new Float32Array(16*a),l=new Float32Array(3*a),h=new Float32Array(4*a),u=new rt,d=new _i,f=new Wt,g=new qe,v=new U,m=new U,p=ny.map(A=>new qe(A[n]));t.forEach((A,M)=>{v.fromArray(r.at.map(x=>x[A]*by)),m.fromArray(r.size.map(x=>x[A]*Ey)),f.set(r.turn[0][A]*ua,r.turn[1][A]*ua,r.turn[2][A]*ua,"YXZ"),u.compose(v,d.setFromEuler(f),m).toArray(c,16*M),g.copy(p[r.species[A]]).multiplyScalar(r.light[A]/vf).toArray(l,3*M),v.toArray(h,4*M),h[4*M+3]=1.8*Math.max(m.x,m.y,m.z)});const{crown:w}=s,y=w.position.length/3,_=new Int16Array(2*y),E=new Uint8Array(4*y);for(let A=0;A<y;A++)fa(_,A,w.normal[3*A],w.normal[3*A+1],w.normal[3*A+2]),Rs(E,A,w.color[3*A],w.color[3*A+1],w.color[3*A+2]);const T=Gs({position:Float32Array.from(w.position),uv:Float32Array.from(w.uv),normal:_,ink:E});T.setIndex(w.index);const b=new ao(T,this.m[e],a);return b.instanceMatrix=new jn(c.slice(),16),b.instanceColor=new jn(l.slice(),3),b.receiveShadow=!0,{mesh:b,spheres:h,tag:Int32Array.from(t,A=>o+A),first:new Uint32Array(0),count:new Uint32Array(0),index:new Uint32Array(0),copies:{matrix:c,colour:l}}}}const Cr={near:.1,far:89,left:-22,right:22,top:22,bottom:-22},tc=yt(vi,0,go),yf=i=>[yt(-8.2,15.1,12.42),yt(12.54,6.413,13.85),yt(-9.8,13.38,5.54)][i].multiplyScalar(1.88).add(tc);function $y(i){const e={up:{value:new qe},down:{value:new qe},night:{value:0},season:{value:0},time:{value:0},land:{value:null}},t=new pt(new gn(2,2),new Rt({uniforms:e,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 st;
      void main(){st=uv;gl_Position=vec4(position.xy,1.,1.);}
    `,fragmentShader:`
      uniform vec3 up,down;
      uniform float night;
      varying vec2 st;
      float hash(vec2 p){
        vec3 p3=fract(vec3(p.xyx)*.1031);
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
      void main(){
        vec2 r=st-vec2(.48,.51);
        vec3 color=mix(down,up,smoothstep(.04,1.,st.y));
        color+=mix(down,up,.48)*exp(-4.7*dot(r,r))*.42;
        vec2 p=gl_FragCoord.xy/34.;
        float density=hash(floor(p));
        float star=(1.-smoothstep(.003,.028,length(fract(p)-.5)))*smoothstep(.799,.999,density);
        color+=star*night*smoothstep(.48,.84,st.y)*vec3(.24,.24,.38);
        gl_FragColor=vec4(color,1.);
      }`}));t.renderOrder=-200,t.frustumCulled=!1,i.add(t);const n=new pt(new Wr(94,48,24),new Rt({uniforms:e,side:At,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix * vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:`
      uniform sampler2D land;
      uniform float time,season;
      varying vec3 ray;
      void main(){
        vec3 d=normalize(ray);
        float u=abs(atan(d.x,d.z)/3.14159);
        float east=exp(-13.*(d.x+.613)*(d.x+.613));
        float ridge=.082+.081*east+.045*(1.-smoothstep(.12,.69,d.z))+.018*sin(7.4*d.x+.2);
        float v=asin(d.y)*.855+.493-ridge*(1.-smoothstep(.11,.61,d.y));
        float edge=max(max(.146-v,v-.854),0.);
        float mapV=clamp(v,.146,.854)+sign(v-.5)*.141*(1.-exp(-edge*6.86));
        float lod=5.*smoothstep(.026,.39,edge);
        vec3 field=texture2D(land,vec2(.004+u*.992,mapV),lod).rgb;
        float sky=smoothstep(.369,.486,v);
        float lum=dot(field,vec3(.26,.67,.07));
        float leaves=1.-sky;
        if (season<.5)field=mix(field,vec3(1.1,1.05,.96)*lum,leaves*.32);
        if (season>1.5&&season<2.5)field=mix(field,vec3(1.48,.93,.419)*lum,leaves*.66);
        if (season>2.5) field=mix(field,vec3(.69,.79,.96)*(.17+lum),leaves*.88);
        field=mix(field,field*.39,smoothstep(.93,1.49,v));
        field=mix(field,field*.39,1.-smoothstep(-.44,.04,v));
        if(time<.5) field*=mix(1.36,2.217,smoothstep(.343,.536,v));
        if(time>.5&&time<1.5){
          field*=vec3(.73,.38,.43);
          field+=vec3(.865,.208,.047)*exp(-abs(v-.482)*5.)*sky;
        }
        if(time>1.5) field=field*vec3(.038,.067,.18)*(.45+.72*sky);
        gl_FragColor=vec4(field,1.);
      }`}));n.renderOrder=-190,n.frustumCulled=!1,i.add(n);const r=new Rt({uniforms:{extent:{value:new ce(Zl/2,b_/2)},plan:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
      uniform vec2 extent;
      uniform float plan;
      varying vec2 p;
      void main(){
        vec2 q=abs(p-vec2(.22,-.33))-extent;
        float r=length(max(q,vec2(0.)));
        if (plan>.5) {
          vec2 v=p/2.4-vec2(.042,-.054);
          float room=length(max(abs(v-vec2(0.,-1.692))-vec2(4.45,1.78),vec2(0.)));
          float back=length(max(abs(v-vec2(-1.98,1.8))-vec2(2.51,1.7),vec2(0.)));
          r=min(room,back)*4.18;
        }
        float a=exp(-r*.96)*.28+exp(-r*4.)*.34+exp(-r*r*.058)*.104;
        gl_FragColor=vec4(.032,.015,.008,a);
      }`}),s=new pt(new gn(54,54),r);return s.rotation.x=-at/2,s.position.set(vi,Jl-.01,go),s.renderOrder=-120,i.add(s),{uniforms:e,shadow:s,horizon:n}}class Yy{constructor(e){this.scene=e,this.decor=$y(e),e.fog=this.fog,this.sky=new zp(16774109,12428952,1.2),this.sun=new jc(16774109,2.1),this.fill=new jc(15331327,.45),this.fill.position.set(-6,6,-13),e.add(this.sky,this.sun,this.sun.target,this.fill),this.sun.castShadow=!0;const t=this.sun.shadow;t.bias=-14e-5,t.normalBias=.024,t.radius=3,Object.assign(t.camera,Cr),t.camera.updateProjectionMatrix();const n=(r,s,o,a,c)=>{const l=new Hp(c,0,a,1.755);return l.position.set(r,s,o),e.add(l),l};this.lights.push(n(3.974,1.698,.332,3.654,16760690),n(2.664,2.192,1.67,4.05,16768940),n(-2.572,2.186,1.523,4.41,16769207),n(-1.562,.711,-2.033,3.031,16761471),n(-.392,2.115,-2.345,3.195,16774889),n(0,2.08,4.107,3.13,16757857),n(-4.807,2.228,10.276,6.18,16767638)),this.lampColors=this.lights.map(r=>r.color.clone()),this.fire=n(...tf(.349,.109),2.31,16743713)}scene;sky;sun;fill;decor;lights=[];lampColors=[];fog=new Rl(16777215,.004);fire;mood(e,t){const n=e.time,r=e.season,s=di(e.view),o=s==="inside",a=s==="plan",c=e.view==="overview"||a,l=r===1&&e.weather,h=o&&n===0,{uniforms:u,shadow:d}=this.decor,f=c?[13951715,7560049,594730]:[9292783,16030314,1913950],g=c?[16773338,15313527,1977418]:[16774108,16765327,4347771];u.up.value.setHex(f[n]),u.down.value.setHex(g[n]),c&&n===0&&(u.up.value.setHex([15982302,12968940,15851199,13294056][r]),u.down.value.setHex([16773862,16118245,15588802,15660287][r])),l&&n===0&&u.up.value.setHex(11124427),u.land.value=t.hills,u.time.value=n,this.decor.horizon.visible=!c,u.night.value=n===2?1:0,u.season.value=r,d.visible=c,d.position.set(a?0:vi,a?-.158:Jl-.012,a?0:go),d.scale.setScalar(a?.417:1),d.material.uniforms.plan.value=a?1:0;const v=this.sun;v.color.setHex([r===3?16774374:16772555,16758129,12769023][n]),v.intensity=[l?1.45:3.09,2.432,.563][n]*(o?.923:1),v.target.position.copy(tc),v.position.copy(yf(n)),this.sky.color.setHex([o?15003647:15134719,13818111,10402042][n]),this.sky.groundColor.setHex([o?16774121:11705996,11762528,7823242][n]),this.sky.intensity=o?[l?.967:1.091,.59,.362][n]:[1.321,.925,.405][n],this.scene.environmentIntensity=o?[.241,.154,.101][n]:[.274,.182,.084][n],this.fill.color.setHex([15265279,16555918,9020415][n]),this.fill.intensity=[.516,.551,.406][n];const m=n===0?0:1,p=[[.852,1.91,2.147],[1.351,3.96,4.351],[2.23,4.619,4.88],[.611,1.344,1.567],[1.315,2.024,2.334],[0,2.98,4.101],[0,5.94,13.124]],w=[16759908,16774374,16775923,16766373,16775670];this.lights.forEach((y,_)=>{h&&_<w.length?y.color.setHex(w[_]):y.color.copy(this.lampColors[_]),y.intensity=p[_][n]*(a?_>4?0:.18:1)}),t.exteriorGlass.opacity=[.498,.401,.54][n],t.exteriorGlass.emissive.setHex(16753730).multiplyScalar([0,.7,1.72][n]),t.exteriorGlass.color.setHex([5343124,8741698,11039561][n]),t.windows.opacity=h?.064:o?.049:.167,t.frosted.emissive.setHex([h?14742773:12696487,16760954,16759914][n]).multiplyScalar(o?.376:[.256,.75,1.07][n]),t.sheer.emissive.setHex([14937855,16767671,16767163][n]).multiplyScalar([.12,.086,.026][n]),t.drapes.emissive.setHex(h?16775149:16759152).multiplyScalar([h?.132:.089,.119,.075][n]),t.pavement.roughness=l?.335:.86,t.bulb.color.setHex(16768939).multiplyScalar([.814,3.61,8.834][n]),this.fire.intensity=m,this.fog.color.copy(u.down.value),!c&&n===0&&this.fog.color.setHex(l?11056314:13163494),this.fog.density=c?n===2?.00114:78e-5:l?.0067:.00249,!c&&l&&n===1&&(this.fog.color.setHex(8939381),this.fog.density=.0052),!c&&l&&n===2&&(this.fog.color.setHex(1650506),this.fog.density=.0054),a&&(this.fog.density=0)}tick(e,t){this.fire.intensity=t?2.575+.27*Math.sin(12.9*e)+.189*Math.sin(18.66*e):0}}function nc({position:i,w:e,h:t,turn:n=0,slope:r,offset:s=r===void 0?.003:.05}){const o=new wt;o.position.set(...i),n instanceof Wt?o.rotation.copy(n):r===void 0?o.rotation.y=n:o.rotation.set(-at/2,0,Math.atan(r),"ZXY"),o.updateMatrixWorld();const a=new Ut;return a.quaternion.copy(o.quaternion).multiply(new _i().setFromAxisAngle(yt(0,1,0),at)),{frame:o,camera:a,project(c){const l=o.worldToLocal(c.clone()),h=l.z;if(h<=.018)return!1;a.position.copy(o.localToWorld(yt(l.x,l.y,-h))),a.near=h+s,a.far=a.near+68;const u=a.near/h;return a.projectionMatrix.makePerspective((l.x-e/2)*u,(l.x+e/2)*u,(t/2-l.y)*u,(-t/2-l.y)*u,a.near,a.far),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.updateMatrixWorld(),!0}}}const{width:jy,wing:Zy,offset:Jy,angle:da}=I_,Yh=i=>({position:[-4.35+.021*Math.cos(da),.567,of-i*(Jy-.021*Math.sin(da))],w:Zy-.04,h:.536,turn:at/2-i*da,pixels:[176,384],views:["bed"]}),Ky={oven:{position:Ms.center,w:Ms.w,h:Ms.h,turn:Ms.yaw,pixels:[288,168],views:["kitchen"],tint:5460051},arcade:{position:X_,w:fn.w,h:fn.h,turn:new Wt(fn.tilt,0,0),pixels:[384,192],views:["kitchen","living"],tint:6974576},basin:{position:[-1.155,1.521,-2.384],w:.704,h:.656,turn:at/2,pixels:[512,512],views:["bath"]},vanity:{position:[-4.351,.678,of],w:jy-.042,h:.392,turn:at/2,pixels:[512,512],views:["bed"]},hall:{position:[1.145,1.07,3.41],w:.338,h:.575,turn:at,pixels:[512,512],views:["living","window"]},leftWing:Yh(-1),rightWing:Yh(1)},wr={slope:0,offset:.001,density:180},jh={turn:at/2,vertical:!0,offset:.001,density:90},Qy={desk:{...wr,material:"desk",position:[2.828,.7795,3.268],w:2.82,h:.398,blur:.18,amount:.084,grazing:.47,views:["living","window"]},lid:{...wr,material:"washerGlass",position:[.144,.984,-3.177],w:.442,h:.291,blur:.07,amount:.103,grazing:.198,density:283,views:["bath"]},table:{...wr,material:"enamel",position:O_,w:.802,h:1.272,blur:.27,amount:.128,grazing:.25,views:["kitchen"]},hob:{...wr,material:"hob",position:F_,w:.49,h:.612,blur:.68,amount:.33,grazing:.24,density:360,views:["kitchen"]},fridge:{...jh,material:"refrigerator",position:B_,w:.942,h:1.79,blur:2.1,amount:.114,grazing:.066,views:["kitchen"]},cabinet:{...jh,material:"red",position:z_,w:2.67,h:.68,blur:1.36,amount:.066,grazing:.131,density:148,views:["kitchen"]},wood:{...wr,material:"floors",position:[0,0,0],w:9.2,h:7.25,blur:1.58,amount:.079,grazing:.273,density:33.5,views:["kitchen","living","window","bed"],dayOnly:!0}},Mf=6.92,Zh={position:[vi,xi(vi),10.44],w:Zl*Math.hypot(1,Ks),h:Mf,slope:Ks},eM=[640,224],tM=i=>i.season===1&&i.weather&&(i.view==="approach"||i.view==="overview"),Sf=i=>Object.entries(i);function nM(i,e,t){const n=new gn(i.w,i.h),r=n.attributes.uv;for(let o=0;o<r.count;o++)r.setX(o,1-r.getX(o));const s=new pt(n,new Sn({map:t.texture,color:15923191}));return s.position.copy(e.position),s.quaternion.copy(e.quaternion),s.updateMatrixWorld(),s.visible=!1,s}function iM(i,e){const t=sr(e),n=Sf(Ky).map(([s,o])=>{const a=new It(...o.pixels,t),{frame:c,camera:l,project:h}=nc(o),u=nM(o,c,a);return o.tint!==void 0&&u.material.color.set(o.tint),i.add(u),{id:s,views:o.views,buffer:a,camera:l,project:h,glass:u}});n.find(s=>s.id==="oven").glass.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 cell=vMapUv*vec2(111.,64.);
      vec2 spread=fwidth(cell);
      float holes=1.-smoothstep(.19,.41,length(fract(cell)-.5));
      float mesh=1.-smoothstep(.21,.91,max(spread.x,spread.y));
      diffuseColor.rgb=diffuseColor.rgb*.793+vec3(.027,.025,.027)*(1.+(.286-holes)*mesh);
    `)};function r(s,o,a){for(const l of n)l.glass.visible=!1;const c=n.filter(l=>l.views.includes(s)&&l.project(o));for(const l of n)c.includes(l)||l.buffer.dispose();for(const l of c)a(l.id,l.camera.position,l.camera,l.buffer);for(const l of c)l.glass.visible=!0}return{update:r,release(){for(const s of n)s.buffer.dispose()}}}const Jh=(i,e)=>`
  vec3 dp=housePoint-surfaceCenter;
  vec3 n=inverseTransformDirection(normal,viewMatrix);
  float face=${i};
  if(weight>0. && face>.54){
    vec2 uv=.5+${e}/extent;
    float reflectivity=weight+grazing*pow(1.-clamp(dot(geometryViewDir,normal),0.,1.),3.);
    vec3 light=textureLod(reflectedRoom,uv,blur).rgb;
    outgoingLight=mix(outgoingLight,min(light,vec3(2.4)),reflectivity*smoothstep(.54,.98,face));
  }
`;function rM(i,e){const t=sr(i),n=Sf(Qy).map(([s,o])=>{const{w:a,h:c,position:l,vertical:h,density:u,blur:d,amount:f,grazing:g}=o,v=new It(Math.ceil(a*u),Math.ceil(c*u),{...t,generateMipmaps:!0,minFilter:Un}),m=e[o.material],p={value:0};return dt(m,{finish:h?Jh("n.x","dp.zy"):Jh("n.y","-dp.xz"),uniforms:{reflectedRoom:{value:v.texture},surfaceCenter:{value:yt(...l)},extent:{value:new ce(a,c)},weight:p,blur:{value:d},grazing:{value:g}}}),{id:s,pane:o,target:v,mat:m,weight:p,amount:f,...nc(o)}});function r(s,o,a,c){for(const h of n)h.weight.value=0;a();const l=n.filter(({pane:h,project:u})=>h.views.includes(s.view)&&(!h.dayOnly||s.time===0)&&u(o));for(const h of n)l.includes(h)||h.target.dispose();for(const{id:h,mat:u,target:d,camera:f,weight:g,amount:v}of l){u.visible=!1;try{c(h,f.position,f,d)}finally{u.visible=!0}g.value=v}}return{update:r,release(){for(const s of n)s.target.dispose()}}}const sM=`
  if(wet>.5){
    vec2 p=housePoint.xz;
    vec2 q=vec2(.5)-(p-roadCenter)/roadSpan;
    float stone=texture2D(map,p*vec2(.639,.767)).g;
    vec2 ripple=splash(p*1.18)+splash(p*1.74+23.7)*.733;
    float gloss=clamp(.65+.219*sin(p.y*6.012+p.x*1.85)+.265*cos(2.514*p.x-p.y*4.632)+.92*(stone-.32),.1,1.);
    vec2 uv=q+vec2(.031,.054)*ripple+vec2(.012,.044)*(stone-.36);
    vec3 mirrored=texture2D(roadView,uv).rgb*.478;
    vec2 blur=vec2(.0037,.0073)*(1.-gloss*.59);
    mirrored+=texture2D(roadView,uv+blur).rgb*.261+texture2D(roadView,uv-blur).rgb*.261;
    vec3 eye=normalize(cameraPosition-housePoint);
    float fresnel=pow(1.-clamp(eye.y,0.,1.),3.);
    float film=clamp(.129+gloss*.196+.27*fresnel,.0,.56);
    outgoingLight=mix(outgoingLight*.683,mirrored*vec3(.881,.939,.99),film);
    outgoingLight+=vec3(.051,.068,.084)*smoothstep(.016,.192,length(ripple));
  }
`;function oM(i,e){const t=new It(...eM,sr(i)),{camera:n,project:r}=nc(Zh),s={value:0},o={value:0},a={value:new ce(Zl,Mf)},c={value:new ce(vi,Zh.position[2])},l=e.lane;dt(l,{finish:sM,uniforms:{wet:s,clockTime:o,roadSpan:a,roadCenter:c,roadView:{value:t.texture}}});const h=yt();function u(d,f,g,v,m){const p=tM(d);if(o.value=g,p&&(!s.value||v||!h.equals(f))&&r(f)){h.copy(f),l.visible=!1;try{m(n.position,n,t)}finally{l.visible=!0}}!p&&s.value&&t.dispose(),s.value=p?1:0,l.roughness=p?.349:.86}return{update:u,release(){t.dispose()}}}const br=Math.min(screen.width,screen.height)<=760?.0215:.017,Kh=i=>new Rt({colorWrite:!1,uniforms:{picture:{value:null},least:{value:0}},side:Qe,vertexShader:`
    varying vec2 st;
    void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:i?`
    uniform sampler2D picture;
    uniform float least;
    varying vec2 st;
    void main(){if(texture2D(picture,st).a<least)discard;gl_FragColor=vec4(1.);}`:`
    void main(){gl_FragColor=vec4(1.);}`});function aM(i,e){const t=new Au,n=Kh(!1),r=Kh(!0),s=i.getContext(),o=new Map,a={texture:new Qi(1,1,pi),dispose(){}};e.shadow.map=a;function c(p,w){const y=new Qi(p,w,pi),_=new It(p,w);y.needsUpdate=!0,i.initTexture(y);const E=s.createFramebuffer();return i.state.bindFramebuffer(s.FRAMEBUFFER,E),s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,i.properties.get(y).__webglTexture,0),i.state.bindFramebuffer(s.FRAMEBUFFER,null),i.setRenderTargetFramebuffer(_,E),{depths:y,target:_,frame:E}}function l(p){const w=o.get(p);w&&(s.deleteFramebuffer(w.frame),w.depths.dispose(),o.delete(p))}function h(){for(const p of[...o.keys()])l(p)}function u(p){const w=new rt().lookAt(e.position,e.target.position,e.shadow.camera.up).invert(),y=w.elements;let _=1/0,E=-1/0,T=1/0,b=-1/0;for(const{mesh:C}of p.parts){const L=C.geometry.attributes.position.array;for(let I=0;I<L.length;I+=3){const B=L[I]-e.position.x,k=L[I+1]-e.position.y,X=L[I+2]-e.position.z,F=y[0]*B+y[4]*k+y[8]*X,z=y[1]*B+y[5]*k+y[9]*X;F<_&&(_=F),F>E&&(E=F),z<T&&(T=z),z>b&&(b=z)}}const A=4*br;_=Math.max(Cr.left,_-A),E=Math.min(Cr.right,E+A),T=Math.max(Cr.bottom,T-A),b=Math.min(Cr.top,b+A);const M=Math.ceil((E-_)/br),x=Math.ceil((b-T)/br);return{width:M,height:x,box:{left:_,right:_+M*br,bottom:T,top:T+x*br}}}function d({depths:p,box:w}){Object.assign(e.shadow.camera,w),e.shadow.camera.updateProjectionMatrix(),e.shadow.mapSize.set(p.image.width,p.image.height),e.updateMatrixWorld(),e.target.updateMatrixWorld(),e.shadow.updateMatrices(e),a.texture=p}let f;const g=({view:p,time:w,season:y})=>As(p,w)+y;function v(p,w){const{view:y,time:_,season:E}=p,T=As(y,_),b=g(p);if(f?.mark===b||o.get(As(y,0))?.mark===b)return;f?.casters.dispose();const A=w.build(T,y,E,{light:yf(_).sub(tc)},!0);for(const{mesh:M}of A.parts){const x=M.material;x.alphaTest&&x.map?(M.material=r,M.onBeforeRender=()=>{r.uniforms.picture.value=x.map,r.uniforms.least.value=x.alphaTest,r.uniformsNeedUpdate=!0}):M.material=n}f={mark:b,casters:A}}function m(p,w){const y=As(p.view,0),_=g(p);v(p,w);let E=o.get(y);if(E?.mark!==_){const{casters:T}=f,{width:b,height:A,box:M}=u(T);f=void 0;let x=E;(!E||E.target.width!==b||E.target.height!==A)&&(l(y),x=c(b,A)),E={...x,mark:_,box:M},d(E),t.add(T.group);try{i.setRenderTarget(E.target),i.render(t,e.shadow.camera)}finally{i.setRenderTarget(null),T.dispose()}o.set(y,E)}else d(E)}return{gather:v,update:m,stage:t,materials:[n,r],release:h}}const Qh=i=>Gs({position:new Float32Array(9),uv:new Float32Array(6),normal:new Int16Array(6),ink:new Uint8Array(12),plots:i?new Uint8Array(12):void 0}).setIndex([0,1,2]);function lM(i,e,t,n,r){const s=Qh(!1),o=Qh(!0),a=new Ut,c=e.getContext(),l=new Set([t.grove,t.pruned,t.verge,t.turf]),h=new sn,u=new sn;for(const C of new Set(Object.values(t))){if(!("isMaterial"in C))continue;let L;if(l.has(C)){const I=new ao(s,C,1);I.instanceColor=new jn(new Float32Array(3),3),L=I}else L=C===t.wire?new Ll(s,C):new pt(C===t.field?o:s,C);L.frustumCulled=!1,L.receiveShadow=!C.transparent,h.add(L)}const d=new sn;for(const C of r.materials)d.add(new pt(s,C));for(const{material:C}of n.passes)u.add(new pt(s,C));const f=C=>e.properties.get(C).programs,g=new Set;function v(C,L,I){e.setRenderTarget(C);for(const B of e.compile(L,a,I))for(const k of f(B)?.values()??[])g.add(k);e.setRenderTarget(null)}function m(){g.clear(),v(n.frame,h,i),v(n.frame,i,i),v(n.frame,d,r.stage);for(const{material:C,target:L}of n.passes){const I=u.children.find(B=>B.material===C);v(L,I,I)}}function p(C){const L=new Map;for(const I of h.children){const{material:B}=I;if(C&&!C.has(B))continue;const k=[...f(B)?.keys()??[]].join()+B.blending;L.has(k)||L.set(k,I)}return L}const w=sr(e),y=new Set;function _(C,L){const I=i.children.filter(k=>k.visible&&!(k instanceof uo)),B=new sn;for(const k of I)k.visible=!1;i.add(B.add(...C)),e.setRenderTarget(L);try{e.render(i,a)}finally{e.setRenderTarget(null),B.removeFromParent();for(const k of I)k.visible=!0}}const E=new Set;function T(C,L){const I=new It(4,4,{...w,samples:C,depthTexture:C?new Qi(4,4):null}),B=()=>{E.delete(B),I.dispose(),I.depthTexture?.dispose()};E.add(B);const k=L(I);if(!k){B();return}return k.finally(B)}let b;function A(){const{samples:C}=n.frame,L=[...p(b)].filter(([I,{material:B}])=>!y.has(I+C)&&[...f(B)?.values()??[]].every(k=>!g.has(k)));if(L.length){T(C,I=>_(L.map(([,B])=>B),I));for(const[I,B]of L)h.add(B),y.add(I+C)}}async function M(C){for(;;){if(C()||c.isContextLost())return;for(const L of g)if(L.isReady()){if(g.delete(L),!c.getProgramParameter(L.program,c.LINK_STATUS)&&!c.isContextLost())throw new Error("SHADER_REFUSED "+c.getProgramInfoLog(L.program));L.getUniforms(),L.getAttributes()}if(b&&A(),!g.size)return;await pl(4)}}async function x(C){for(const L of new Set([n.frame.samples,0]))await T(L,async I=>{for(const[B,k]of p()){if(y.has(B+L))continue;if(C())return;_([k],I),h.add(k),y.add(B+L);const X=c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE,0);for(c.flush();X&&!C()&&c.getSyncParameter(X,c.SYNC_STATUS)!==c.SIGNALED;)await pl(12);C()||c.deleteSync(X)}})}return{begin:m,linked:M,rest:x,expect(C){b=C},materials:()=>h.children.map(C=>C.material),forget(){y.clear(),b=void 0},release(){for(const C of E)C()}}}const cM=`
  uniform float tick, kind, wide, fade;
  attribute vec4 info;
  attribute vec4 seed;
  varying vec3 tint;
  varying float alpha;
  varying vec2 st;
  mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main(){
    bool rain=kind==1.;
    bool snow=kind==3.;
    bool spring=kind==0.;
    float speed=(rain?8.813:(snow?.746:(spring?.57:.979)))*seed.y;
    float height=info.w-info.y;
    float fall=fract(tick*speed/height+seed.x);
    float phase=seed.z+tick*(rain?.37:.913);
    float y=info.w-fall*height;
    vec3 base=vec3(info.x,y,info.z);
    if(rain){
      base.x+=.057*(3.2-y);
      base.z+=.018*y;
    }else{
      float flutter=(snow?.281:.527)*seed.y;
      base.x+=(sin(phase+1.98*fall)+.237*sin(tick*2.857+seed.z))*flutter;
      base.z+=cos(phase*1.493+.983*fall)*flutter*.813;
    }
    float floorY=info.y;
    if(abs(base.x)<4.99&&abs(base.z)<4.17)floorY=4.543-abs(base.z)*.45;
    if(base.x>4.61&&base.x<8.19&&base.z>-.94&&base.z<3.19)floorY=2.4-(base.x-5.77)*.164;
    if(abs(base.x)<1.16&&base.z>${Wn.z}&&base.z<${(Wn.z+Wn.depth+.05).toFixed(3)}){
      float t=clamp((base.z-${Wn.z})/${Wn.depth},0.,1.);
      float cover=${Wn.height}-t*(${Wn.fall}+${Wn.bow}*t*t);
      floorY=max(floorY,cover+(rain?.145:.025));
    }
    if(abs(base.x+.32)<2.19&&abs(base.z-${sf().z.toFixed(3)})<1.078)floorY=max(floorY,-1.023);
    vec2 offset=base.xz-vec2(${_r.x},${_r.z});
    vec2 body=rot(${_r.yaw})*offset;
    if(abs(body.x)<1.75&&abs(body.y)<.783)
      floorY=max(floorY,${_r.y}+${_r.slope}*offset.x+(body.x< -1.08?1.051:1.708));
    vec2 dist=min(base.xz-vec2(${ut.left},${ut.back}),vec2(${ut.right},${ut.front})-base.xz);
    float foot=min(dist.x,dist.y);
    float f=smoothstep(0.,rain?.22:.505,y-floorY)*(1.-smoothstep(info.w-1.04,info.w,y));
    f*=smoothstep(0.,.38,foot)*smoothstep(.364,1.42,distance(cameraPosition,base));
    float flutter=seed.z+(3.1+seed.x)*tick;
    vec3 p=position;
    st=uv*2.-1.;
    float size=(.67+.58*seed.w)*(1.+.31*wide);
    if(rain){
      vec3 right=normalize(vec3(viewMatrix[0].x,viewMatrix[1].x,viewMatrix[2].x));
      p=(right*p.x*.014*(1.+.65*wide)+vec3(-.059,1.,.025)*p.y*.296)*size;
      tint=vec3(.76,.875,1.143);
      alpha=f*(.283+.233*seed.x);
    }else if(snow) {
      p=vec3(mat3(viewMatrix)[0].x,mat3(viewMatrix)[1].x,mat3(viewMatrix)[2].x)*position.x+
        vec3(mat3(viewMatrix)[0].y,mat3(viewMatrix)[1].y,mat3(viewMatrix)[2].y)*position.y;
      p*=size*(.049+.041*wide);
      tint=vec3(1.69,1.86,2.14);
      alpha=f*(.568+.424*seed.w);
    }else{
      p*=size*(spring?.08:.121);
      p.xy=rot(flutter*.627)*p.xy;
      p.xz=rot(sin(phase)*2.02+seed.z)*p.xz;
      p.yz=rot(.41+.943*sin(flutter*.691))*p.yz;
      vec3 light=spring?vec3(1.81,1.348,1.586):vec3(1.513,.681,.085);
      vec3 deep=spring?vec3(1.541,.463,.581):vec3(.762,.072,.007);
      tint=mix(deep,light,seed.w)*(.756+.227*cos(flutter*1.14)+.119*st.y);
      alpha=f;
    }
    tint*=fade;
    gl_Position=projectionMatrix*viewMatrix*vec4(base+p,1.);
  }`,hM=`
  uniform float kind;
  varying vec3 tint;
  varying float alpha;
  varying vec2 st;
  void main(){
    float a=alpha;
    vec3 light=tint;
    if (kind==3.)a*=1.-smoothstep(.119,.95,dot(st,st));
    if (kind==1.)a*=1.-smoothstep(.017,1.,abs(st.x)+.173*abs(st.y));
    if (kind==0.||kind==2.)light+=vec3(.101,.062,.01)*(1.-smoothstep(.018,.072,abs(st.x)));
    if(a<.025)discard;
    gl_FragColor=vec4(light,a);
  }`;function Ls(i,e){const n=e===1||e===3?new gn(1,1):R1(4,7,(c,l)=>{const h=Math.sin(l*at)**(e===0?.474:.871),u=(c-.5)*h,d=l-.5,f=.23*Math.abs(u)+.317*d*d;return[u*(e===0?.74:.56),d,f]}),r=new Hu;r.index=n.index,r.setAttribute("position",n.attributes.position),r.setAttribute("uv",n.attributes.uv);const s=[],o=[],a=Yl(89332+e*53);for(let c=0;c<i;c++){const l=c<i*.453,h=a(l?-9.3:ut.left+.046,l?9.3:ut.right-.046),u=a(ut.back+.056,l?12.83:ut.front-.056);s.push(h,R_(h,u),u,a(6.89,10.14)),o.push(a(),a(.74,1.261),a(0,Xi),a())}return r.setAttribute("info",new jn(new Float32Array(s),4)),r.setAttribute("seed",new jn(new Float32Array(o),4)),r.instanceCount=i,r}function uM(i){const e={tick:{value:0},kind:{value:0},wide:{value:0},fade:{value:1}},t=new Rt({uniforms:e,vertexShader:cM,fragmentShader:hM,side:Qe,transparent:!0,depthWrite:!1});t.forceSinglePass=!0;const n=[Ls(793,0),Ls(4051,1),Ls(658,2),Ls(2641,3)],r=new pt(n[0],t);return r.name="바람과 사계절",r.frustumCulled=!1,r.renderOrder=4,i.add(r),{mood(s){r.visible=s.weather&&s.view!=="plan",e.kind.value=s.season,e.fade.value=[1.11,.944,.726][s.time],e.wide.value=s.view==="overview"?1:0,r.geometry=n[s.season]},step(s){e.tick.value=s}}}const fM=9e3,dM=1800,pM=.16,mM=.13,eu=.6;async function gM(i,e,t){const n=new Au,r=i.getContext("webgl2",{powerPreference:"high-performance",alpha:!1,antialias:!1,depth:!1,stencil:!1});if(!r)throw new Error("WEBGL_UNAVAILABLE");const s=Promise.all([Cy(Zx),y_()]);for(s.catch(()=>{});r.isContextLost();)await Ql(),await t.alive();let o=t.losses;const a=new T1({canvas:i,context:r,alpha:!1,antialias:!1});a.toneMapping=hu,a.toneMappingExposure=1,a.shadowMap.enabled=!0,a.shadowMap.type=cu,a.shadowMap.autoUpdate=!1,a.info.autoReset=!1,a.debug.checkShaderErrors=!1,Xh(a);const c=new Ix(i),l=new Xx(a),h=n.environment=yy(),u=new Yy(n),{m:d,season:f,breeze:g}=Sx(),v=Ax(d),m=aM(a,u.sun),p=new sn;n.add(p);const w=jx(p),y=uM(p),_=iM(n,a),E=rM(a,d),T=oM(a,d),b=Dy();zy(d,b.uniforms);const A=lM(n,a,d,l,m);let M,x,C="",L,I="",B=!1;const k=new Ut,X=new U,F=new U;let z=!0;const Y={intervals:[],calls:0,triangles:0,maxCalls:0,scale:1,frames:0};let se=-1,ae=0,ye=1,Ie=!0,Be=0,ze=0,K=performance.now(),ne=()=>{};function xe(){K=performance.now(),ne()}function Me(){Ie=!0,xe()}const we=$=>p.visible&&!e.reduced?Math.min(1,Math.max(0,1-($-K-fM)/dM)):0;function Te($=!1){const W=Math.max(1,i.clientWidth),me=Math.max(1,i.clientHeight);$||(c.resize(W,me),z=!0);const oe=W<=820,Ae=Math.min(devicePixelRatio,oe?2.35:1.65,Math.sqrt((oe?13e5:276e4)/(W*me)))*ye;a.setSize(Math.round(W*Ae),Math.round(me*Ae),!1),l.size(i.width,i.height),Y.scale=Ae,Me()}function _e($=!1){const W=di(e.view),me=W==="plan";p.visible=!me&&e.view!=="bed"&&e.view!=="bath",c.reduced=e.reduced,f(e),w.mood(e),y.mood(e),($||c.view!==e.view||c.alternate!==e.alternate||c.detail!==e.detail)&&c.set(e.view,e.alternate,e.detail),u.mood(e,d),v(e),l.mood(e.time,W,e.view==="overview"||me),z=!0,Me()}function*D(){const{view:$}=e,W=$==="overview"||$==="plan",me=c.camera.position;L=W?$:q.pack.header.eyes.find(be=>be.view===$&&me.distanceToSquared(X.fromArray(be.at))<1e-8)?.key;const oe=[L??me.toArray().join(),$,e.season].join("/");oe!==C&&(M?.dispose(),x?.dispose(),x=void 0,M=yield*q.steps(L,$,e.season,W?{}:{eye:me}),n.add(M.group),C=oe,I="")}const ee=()=>hf(D());function H($){const W=c.camera,me=e.view==="overview"||e.view==="plan",oe=me?Hy(e.view,c.orientation):"level";W.getWorldDirection(X);const be=oe!==I,Ae=W.fov!==k.fov||W.aspect!==k.aspect,ue=X.angleTo(F),Ee=W.position.distanceTo(k.position),Ue=!$&&!c.active;!be&&!Ae&&B===Ue&&ue<(Ue?1e-6:mM)&&Ee<(Ue?1e-6:eu)||(B=Ue,I=oe,F.copy(X),k.copy(W),M.select(W,Ue?.01:pM,me&&!Ue?eu:0,me&&L?q.pack.seen(oe):void 0,me&&Ue))}const j=($,W,me,oe)=>{const be=L+"/"+$,Ae=q.build(be,e.view,e.season,{eye:W});Q(Ae,me,oe),Ae.dispose()};function Q($,W,me){M.group.visible=!1,n.add($.group);try{a.setRenderTarget(me),a.render(n,W)}finally{a.setRenderTarget(null),$.group.removeFromParent(),M.group.visible=!0}}function de($){window.innerWidth>1024&&navigator.maxTouchPoints===0||$>78||$<=1||(Be=$>33.8?Be+1:Math.max(0,Be-1),ze=$<19.4?ze+1:0,(Be>32&&ye>.68||ze>185&&ye<1)&&(ye=Be>32?Math.max(.68,ye-.16):Math.min(1,ye+.08),Te(!0),ze=Be=0))}function te($){const W=se<0?16.667:$-se;se=$;const me=Math.min(.055,W*.001),oe=c.step(me),be=we($);if(!Ie&&!be&&!oe)return se=-1,!1;ae+=me*be,g.value=ae,w.step(ae),y.step(ae),u.tick(ae,e.time>0&&e.view!=="plan"),a.info.reset(),ee(),H(oe),m.update(e,q);const Ae=c.camera.position;return T.update(e,Ae,ae,z,(ue,Ee,Ue)=>{const pe=L+"/road";x??=q.build(pe,e.view,e.season,e.view==="overview"?{}:{eye:ue}),Q(x,Ee,Ue)}),z&&(E.update(e,Ae,()=>_.update(e.view,Ae,j),j),z=!1),l.draw(n,c.camera),Y.calls=a.info.render.calls,Y.maxCalls=Math.max(Y.calls,Y.maxCalls),Y.triangles=a.info.render.triangles,be===1&&!Ie&&W<400&&W>0&&(Y.intervals.push(W),Y.intervals.length>180&&Y.intervals.shift(),de(W)),Ie=!1,Y.frames++,!0}function re(){M?.dispose(),x?.dispose(),M=x=void 0,C="";for(const $ of[l,m,_,E,T,A])$.release()}i.addEventListener("webglcontextlost",re);function He(){const $=t.losses;return()=>$!==t.losses}async function Fe(){await t.alive(),o=t.losses,Xh(a),A.forget(),A.begin(),await A.linked(He()),z=!0,Me()}async function P(){const $=He(),W=[...q.rest(),...A.materials().flatMap(oe=>Object.values(oe).filter(be=>be instanceof Ct&&!!be.image).map(be=>()=>a.initTexture(be)))];let me=performance.now();for(const oe of W){if($())return;oe(),performance.now()-me>4&&(await pl(24),me=performance.now())}await A.rest($)}c.onGesture=Me,Te(),_e(!0),A.begin();const S=A.linked(He());S.catch(()=>{});const[N]=await s;await P1(),h.image.data=N.studio,h.needsUpdate=!0,b.fill(N.volume);const q=new qy(N,d);return Te(),A.expect(q.materials(e.view,e.season)),await rx(D()),m.gather(e,q),await S,Te(),{camera:c,metrics:Y,draw:te,apply:_e,restore:Fe,prepare:P,stir:xe,invalidate:Me,awake:()=>Ie||c.active||we(performance.now())>0,onWake($){ne=$},stale:()=>o!==t.losses,copyTo:l.copyTo.bind(l),resize:()=>Te()}}const pa=Df(),Dr=document.querySelector("#model"),pn=document.querySelector("#startup"),vM=pn.innerHTML;let Ln=!1;function io(i){if(Ln)return;Ln=!0,console.error(i);const e=i instanceof Error?i.message:"",t=e==="WEBGL_UNAVAILABLE"?"WebGL 2를 지원하는 브라우저에서 그래픽 가속을 켜 주세요.":e==="GRAPHICS_INTERRUPTED"?"브라우저가 그래픽 연결을 끊은 뒤 되돌려주지 않았어요. 다른 탭이나 앱을 닫고 다시 시도해 주세요.":e==="GRAPHICS_UNSTABLE"?"그래픽 연결이 짧은 사이에 여러 번 끊겨서 멈췄어요. 다른 탭이나 앱을 닫고 다시 시도해 주세요.":e.startsWith("ART_UNAVAILABLE")?"모형에 필요한 이미지를 읽지 못했어요. 파일이 모두 있는지 확인해 주세요.":"화면을 준비하다가 문제가 생겼어요. 다시 시도해 주세요.";document.body.classList.remove("ready"),document.querySelector("#sheet")?.close(),document.querySelector("#hud").inert=!0,Dr.inert=!0,pn.hidden=!1,pn.setAttribute("role","alert"),pn.innerHTML='<strong>입체 모형을 불러오지 못했어요</strong><p></p><button type="button">다시 시도</button>',pn.querySelector("p").textContent=t;const n=pn.querySelector("button");n.onclick=()=>location.reload(),n.focus({preventScroll:!0})}const _M=new lx(Dr,()=>{Ln||(pn.innerHTML=vM,pn.lastChild.textContent="그래픽 연결을 되살리고 있어요",pn.hidden=!1)},io);async function xM(){const i=await gM(Dr,pa,_M);if(Ln)return;const{change:e,resize:t,redraw:n}=tx(Dr,i,pa);Object.assign(window,{stay:{state:pa,change:e,world:i}}),window.addEventListener("resize",()=>{Ln||t()});let r=!0,s=0;const o=()=>{!s&&!Ln&&(s=requestAnimationFrame(c))},a=u=>{if(!(Ln||!r||i.stale()||document.hidden))try{i.draw(u)&&n(),i.awake()&&o()}catch(d){io(d)}},c=u=>{s=0,a(u)};async function l(){for(r=!1;i.stale();)await i.restore();r=!0}async function h(){r&&(await l(),!Ln&&(pn.hidden=!0,i.invalidate(),await i.prepare()))}Dr.addEventListener("webglcontextlost",()=>{h().catch(io)}),i.onWake(o);for(const u of["pointerdown","pointermove","touchstart","wheel","keydown"])window.addEventListener(u,i.stir,{passive:!0,capture:!0});document.addEventListener("visibilitychange",()=>{document.hidden||i.invalidate()});for(const u of["pageshow","focus"])window.addEventListener(u,i.invalidate);await l(),a(performance.now()),!Ln&&(pn.hidden=!0,document.body.classList.add("ready"),performance.mark("first-scene"),await i.prepare())}xM().catch(io);
