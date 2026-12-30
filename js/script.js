/* ---------- keyboard detail photo slots ----------
   실사 이미지는 저작권 문제로 임의로 가져올 수 없어서,
   나중에 실제 촬영/구매한 사진 URL을 넣을 수 있도록 자리만 만들어둠.
   photoSrc가 있으면 그 이미지를, 없으면 placeholder를 보여줌. */
const photoSrc = {}; // 예: photoSrc['기계식'] = 'https://.../mechanical.jpg';
photoSrc['키캡·스위치 리무버'] = 'images/keycapswitch puller.jpg';
photoSrc['키캡 보관함'] = 'images/Storage Box.jpg';
photoSrc['키보드 진열대'] = 'images/Display Stand.jpg';
photoSrc['팜레스트'] = 'images/Palm Rest.jpg';
photoSrc['오테뮤 갈축'] = 'images/Outemu Brown.png';
photoSrc['오테뮤 적축'] = 'images/Outemu Red.png';
photoSrc['오테뮤 청축'] = 'images/Outemu Blue.png';
photoSrc['오테뮤 피치 V3'] = 'images/Outemu Peach V3.png';
photoSrc['오테뮤 라임 V3'] = 'images/Outemu Lime V3.png';
photoSrc['TTC 아이스프로즌 V2'] = 'images/TTC Ice Frozen V2.png';
photoSrc['카일 BOX V2 백축'] = 'images/Kailh BOX V2 White.png';
photoSrc['카일 BOX V2 갈축'] = 'images/Kailh BOX V2 Brown.png';
photoSrc['카일 마시멜로우 클릭'] = 'images/Kailh Marshmallow Click.png';
photoSrc['카일 마시멜로우 택타일'] = 'images/Kailh Marshmallow Tactile.png';
photoSrc['카일 BOX 네이비축'] = 'images/Kailh BOX Navy.png';
photoSrc['카일 BOX 제이드축'] = 'images/Kailh BOX Jade.png';
photoSrc['카일 BOX V2 적축'] = 'images/Kailh BOX V2 Red.png';
photoSrc['게이트론 갈축 Pro 3.0'] = 'images/Gateron Brown Pro 3.0.png';
photoSrc['게이트론 백축 Pro 3.0'] = 'images/Gateron White Pro 3.0.png';
photoSrc['게이트론 은축 Pro 3.0 (방진축)'] = 'images/Gateron Silver Pro 3.0.png';
photoSrc['게이트론 홍축 Pro 3.0'] = 'images/Gateron Red Pro 3.0.png';
photoSrc['게이트론 청축 Pro 3.0'] = 'images/Gateron Blue Pro 3.0.png';
photoSrc['게이트론 황축 Pro 3.0'] = 'images/Gateron Yellow Pro 3.0.png';
photoSrc['게이트론 황축 Pro 2.0'] = 'images/Gateron Yellow Pro 2.0.png';
photoSrc['오테뮤 청축 (방진축)'] = 'images/Outemu Dustproof Blue.png';
photoSrc['HMX 마티니'] = 'images/HMX Martini.png';
photoSrc['우미어 민트 블리자드'] = 'images/Mint Blizzard.png';
photoSrc['우미어 로즈 위스퍼'] = 'images/Rose Whisper.png';
photoSrc['우미어 스카이'] = 'images/Womier Sky.png';
photoSrc['우미어 커피'] = 'images/Womier Coffee.png';
photoSrc['기계식'] = 'images/Mechanical.png';
photoSrc['멤브레인'] = 'images/Membrane.webp';
photoSrc['팬터그래프'] = 'images/Pantograph.png';
photoSrc['CHERRY'] = 'images/CHERRY.jpg';
photoSrc['OEM'] = 'images/OEM.jpg';
photoSrc['SA'] = 'images/SA.jpg';
photoSrc['XDA'] = 'images/XDA.jpg';
photoSrc['CBSA'] = 'images/CBSA.jpg';
photoSrc['MDA'] = 'images/MDA.jpg';
photoSrc['MOA'] = 'images/MOA.jpg';
photoSrc['MAO'] = 'images/MAO.jpg';
photoSrc['108키 · 풀사이즈'] = 'images/108 layout.svg';
photoSrc['106키 · 한국형 풀사이즈'] = 'images/106 layout.svg';
photoSrc['104키 · ANSI 풀사이즈'] = 'images/104 layout.svg';
photoSrc['98키 · 컴팩트 풀사이즈'] = 'images/98 layout.svg';
photoSrc['96% · 컴팩트 풀사이즈'] = 'images/96 layout.svg';
photoSrc['87키 · TKL'] = 'images/TKL layout.svg';
photoSrc['75%'] = 'images/75 layout.svg';
photoSrc['65%'] = 'images/65 layout.svg';
photoSrc['60% · 61키'] = 'images/60 layout.svg';
photoSrc['40%'] = 'images/40 layout.svg';
photoSrc['Numpad'] = 'images/Numpad layout.svg';
photoSrc['Alice'] = 'images/Alice layout.svg';
photoSrc['Split'] = 'images/Split layout.svg';

function photoSlot(name){
  const src = photoSrc[name];
  if(src){
    return `<div class="d-photo"><img src="${src}" alt="${name}" loading="lazy" decoding="async"/></div>`;
  }
  return `<div class="d-photo placeholder"><span>사진<br>준비 중</span></div>`;
}

/* ---------- switch sound preview ----------
   실제 타건음 오디오 파일이 준비되면 soundSrc에 연결해서 재생하면 됨.
   지금은 자리만 만들어두고 눌러도 준비중 안내만 표시. */
const soundSrc = {}; // 예: soundSrc['리니어'] = 'https://.../linear.mp3';
soundSrc['오테뮤 갈축'] = 'audio/Outemu Brown.mp4';
soundSrc['오테뮤 적축'] = 'audio/Outemu Red.mp4';
soundSrc['오테뮤 청축'] = 'audio/Outemu Blue.mp4';
soundSrc['오테뮤 피치 V3'] = 'audio/Outemu Peach V3.mp4';
soundSrc['오테뮤 라임 V3'] = 'audio/Outemu Lime V3.mp4';
soundSrc['TTC 아이스프로즌 V2'] = 'audio/TTC Ice Frozen V2.mp4';
soundSrc['카일 BOX V2 백축'] = 'audio/Kailh BOX V2 White.mp4';
soundSrc['카일 BOX V2 갈축'] = 'audio/Kailh BOX V2 Brown.mp4';
soundSrc['카일 마시멜로우 클릭'] = 'audio/Kailh Marshmallow Click.mp4';
soundSrc['카일 마시멜로우 택타일'] = 'audio/Kailh Marshmallow Tactile.mp4';
soundSrc['카일 BOX 네이비축'] = 'audio/Kailh BOX Navy.mp4';
soundSrc['카일 BOX 제이드축'] = 'audio/Kailh BOX Jade.mp4';
soundSrc['카일 BOX V2 적축'] = 'audio/Kailh BOX V2 Red.mp4';
soundSrc['게이트론 갈축 Pro 3.0'] = 'audio/Gateron Brown Pro 3.0.mp4';
soundSrc['게이트론 백축 Pro 3.0'] = 'audio/Gateron White Pro 3.0.mp4';
soundSrc['게이트론 은축 Pro 3.0 (방진축)'] = 'audio/Gateron Silver Pro 3.0.mp4';
soundSrc['게이트론 홍축 Pro 3.0'] = 'audio/Gateron Red Pro 3.0.mp4';
soundSrc['게이트론 청축 Pro 3.0'] = 'audio/Gateron Blue Pro 3.0.mp4';
soundSrc['게이트론 황축 Pro 3.0'] = 'audio/Gateron Yellow Pro 3.0.mp4';
soundSrc['게이트론 황축 Pro 2.0'] = 'audio/Gateron Yellow Pro 2.0.mp4';
soundSrc['오테뮤 청축 (방진축)'] = 'audio/Outemu Dustproof Blue.mp4';
soundSrc['HMX 마티니'] = 'audio/HMX Martini.mp4';
soundSrc['우미어 민트 블리자드'] = 'audio/Mint Blizzard.mp4';
soundSrc['우미어 로즈 위스퍼'] = 'audio/Rose Whisper.mp4';
soundSrc['우미어 스카이'] = 'audio/Womier Sky.mp4';
soundSrc['우미어 커피'] = 'audio/Womier Coffee.mp4';

/* 미리듣기 버튼 아이콘 (이모지 대신 글자색을 따르는 SVG) */
const ICON_SPEAKER = '<svg class="ico" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';

/* 타건음 파일이 없는 스위치는 버튼을 '준비 중'으로 비활성 표시 */
function previewBtn(name){
  if(!soundSrc[name]) return `<button class="vi-play pending" disabled>${ICON_SPEAKER}준비 중</button>`;
  return `<button class="vi-play" onclick="playPreview('${name}')">${ICON_SPEAKER}미리듣기</button>`;
}
function playPreview(name){
  const src = soundSrc[name];
  if(src){
    const audio = document.getElementById('switchPreviewAudio');
    audio.pause();
    audio.src = src;
    audio.currentTime = 0;
    audio.play().catch(() => {
      alert('타건음 재생에 실패했어요. 기기 볼륨을 확인해주세요.');
    });
  } else {
    alert(`${name} 타건음 미리듣기는 준비 중이에요`);
  }
}

function stopSwitchPreview(){
  const audio = document.getElementById('switchPreviewAudio');
  if(audio && !audio.paused){
    audio.pause();
    audio.currentTime = 0;
  }
}

/* ---------- category detail data ---------- */
const categoryData = {
  keyboard:{
    title:'키보드',
    sections:[
      { label:'키보드 종류', items:[
        {name:'기계식', desc:'키마다 독립된 기계식 스위치를 사용하는 방식이에요. 다양한 축과 타건감을 선택할 수 있어 커스텀 키보드에 많이 쓰여요.'},
        {name:'멤브레인', desc:'고무 돔이 회로 시트를 눌러 입력을 인식하는 방식이에요. 구조가 단순하고 일반 키보드에 많이 쓰여요.'},
        {name:'정전용량 무접점', desc:'물리적인 접점 없이 정전용량의 변화를 감지해 입력을 인식해요. 부드러운 타건감이 특징이에요.'},
        {name:'광축', desc:'빛의 변화를 센서로 감지해 입력을 인식하는 방식이에요. 빠른 입력 구현이 가능해 게이밍 키보드에 많이 쓰여요.'},
        {name:'자석축(홀 이펙트)', desc:'자석과 센서로 키의 눌린 깊이를 감지하는 방식이에요. 입력 지점을 세밀하게 조절할 수 있어요.'},
        {name:'팬터그래프', desc:'가위 형태의 지지 구조로 키를 안정적으로 눌러주는 방식이에요. 키 높이가 낮고 노트북 키보드에 많이 쓰여요.'},
        {name:'로우프로파일', desc:'일반 키보드보다 스위치와 키캡 높이를 낮춘 형태예요. 얇고 짧은 키 이동거리가 특징이에요.'}
      ]},
      { label:'키보드 배열', items:[
        {name:'108키 · 풀사이즈', desc:'숫자패드와 기능키까지 갖춘 풀사이즈 배열이에요.', check:'추가 기능키 위치·크기 확인'},
        {name:'106키 · 한국형 풀사이즈', desc:'한/영·한자 키가 포함된 한국형 풀사이즈 배열이에요.', check:'한/영·한자 키와 하단열 확인'},
        {name:'104키 · ANSI 풀사이즈', desc:'숫자패드까지 포함된 대표적인 ANSI 풀사이즈 배열이에요.', check:'Enter, Shift, 스페이스바 규격 확인'},
        {name:'98키 · 컴팩트 풀사이즈', desc:'숫자패드는 유지하면서 전체 폭을 줄인 배열이에요.', check:'오른쪽 Shift, 숫자패드 0, 하단키 확인'},
        {name:'96% · 컴팩트 풀사이즈', desc:'풀사이즈 기능을 대부분 유지한 압축형 배열이에요.', check:'오른쪽 Shift, 숫자패드 0, 1U 키 확인'},
        {name:'87키 · TKL', desc:'풀사이즈에서 숫자패드를 제외한 배열이에요.', check:'주요 특수키 규격 확인'},
        {name:'75%', desc:'기능키와 방향키를 유지한 컴팩트 배열이에요.', check:'짧은 오른쪽 Shift, 오른쪽 1U 키 확인'},
        {name:'65%', desc:'기능키 줄은 생략하고 방향키는 유지한 배열이에요.', check:'짧은 오른쪽 Shift, 1U 하단키 확인'},
        {name:'60% · 61키', desc:'기능키와 전용 방향키를 줄인 소형 배열이에요.', check:'변형 배열이면 Shift와 하단열 확인'},
        {name:'40%', desc:'숫자열까지 줄인 초소형 배열이에요.', check:'특수 modifier 키와 스페이스바 확인'},
        {name:'Numpad', desc:'숫자패드 부분만 따로 분리한 배열이에요.', check:'0, +, Enter 키 크기 확인'},
        {name:'Alice', desc:'양손 각도를 벌린 인체공학형 배열이에요.', check:'분할 스페이스바, B키, Shift 확인'},
        {name:'Split', desc:'좌우가 분리되어 배치를 조절할 수 있는 배열이에요.', check:'분할 스페이스바와 하단 특수키 구성 확인'}
      ]}
    ]
  },
  switch:{
    title:'스위치',
    sections:[
      { label:'타입', items:[
        {name:'리니어', accent:'--linear', desc:'누르는 내내 걸림 없이 부드럽게 눌려요. <br class="br-web">상대적으로 조용한 편이에요.', variants:['오테뮤 적축','오테뮤 피치 V3','TTC 아이스프로즌 V2','HMX 마티니','우미어 민트 블리자드','우미어 로즈 위스퍼','우미어 스카이','우미어 커피','카일 BOX V2 적축','게이트론 홍축 Pro 3.0','게이트론 황축 Pro 3.0','게이트론 황축 Pro 2.0','게이트론 백축 Pro 3.0','게이트론 은축 Pro 3.0 (방진축)']},
        {name:'택타일', accent:'--tactile', desc:'누르는 중간에 턱 걸리는 느낌이 있어요. <br class="br-web">손끝으로 입력을 확인하기 좋아요.', variants:['오테뮤 갈축','오테뮤 라임 V3','카일 BOX V2 갈축','카일 마시멜로우 택타일','게이트론 갈축 Pro 3.0']},
        {name:'클릭', accent:'--clicky', desc:'택타일 느낌에 또렷한 클릭 소리까지 <br class="br-web">더해진 타입이에요.', variants:['오테뮤 청축','카일 마시멜로우 클릭','카일 BOX V2 백축','오테뮤 청축 (방진축)','카일 BOX 네이비축','카일 BOX 제이드축','게이트론 청축 Pro 3.0']}
      ]}
    ]
  },
  keycap:{
    title:'키캡',
    sections:[
      { label:'프로파일', note:'※ 높이는 제조사에 따라 차이가 있을 수 있어요.', items:[
        {name:'CHERRY', desc:'낮고 완만한 곡선을 이루며, 행마다 높이와 각도가 달라지는 조각형 프로파일이에요.'},
        {name:'OEM', desc:'CHERRY보다 조금 높고, 행마다 높이와 각도가 달라지는 조각형 프로파일이에요.'},
        {name:'MAO', desc:'행마다 높이가 일정하며, 양쪽이 살짝 올라간 독특한 상단이 특징인 균일형 프로파일이에요.'},
        {name:'SA', desc:'높고 깊게 파인 둥근 상단이 특징이며, 행마다 높이와 각도가 달라지는 조각형 프로파일이에요.'},
        {name:'XDA', desc:'낮고 넓은 상단이 특징이며, 행마다 높이와 각도가 같은 균일형 프로파일이에요.'},
        {name:'CBSA', desc:'SA와 비슷한 둥근 상단을 가지면서 높이는 조금 낮춘 조각형 프로파일이에요.'},
        {name:'MDA', desc:'중간 높이의 넓고 둥근 상단이 특징이며, 행마다 높이와 각도가 달라지는 조각형 프로파일이에요.'},
        {name:'MOA', desc:'둥글고 볼륨감 있는 상단이 특징이며, 행마다 높이와 각도가 같은 균일형 프로파일이에요.'}
      ]},
      { label:'호환성', items:[
        {step:'1단계', name:'스위치 모양 확인하기', desc:'대부분의 기계식·커스텀 키보드는 <mark class="hl">십자(+) 형태의 MX 계열 스템</mark>을 사용해요. 정전용량 무접점이나 일부 로우프로파일 키보드는 체결 구조가 달라 전용 키캡이 필요할 수 있어요. 헷갈리면 키캡을 하나 빼 스위치 모양을 직접 확인하거나, 모델명으로 호환 여부를 확인해보세요.'},
        {step:'2단계', name:'특수 키 크기(U) 확인하기', desc:'Shift, Ctrl, Enter, 스페이스바 같은 키는 제조사와 배열에 따라 크기가 달라요. 일반 문자키 1개의 너비를 1U라고 하며, 1.25U, 1.75U, 2.25U, 2.75U, 6.25U처럼 다양한 규격이 있어요. <mark class="hl">내 키보드의 키 크기와 구매하려는 세트의 구성품을 함께 확인</mark>해주세요.'},
        {step:'3단계', name:'ANSI / ISO 배열 확인하기', desc:'<mark class="hl">ANSI는 가로형 Enter와 긴 왼쪽 Shift</mark>를, <mark class="hl">ISO는 세로로 큰 Enter와 짧은 왼쪽 Shift</mark>를 사용해요. 구매하려는 키캡 세트가 내 키보드 배열을 지원하는지 확인해주세요.'},
        {step:'4단계', name:'로우프로파일 여부 확인하기', desc:'로우프로파일 키보드는 일반 키보드보다 <mark class="hl">스위치와 키캡 높이가 낮아요.</mark> 제품에 따라 체결 구조와 키캡 규격이 달라 일반 키캡과 호환되지 않을 수 있으니, 구매 전 <mark class="hl">로우프로파일 전용 여부를 확인</mark>해주세요.'}
      ]}
    ]
  },
  custom:{
    title:'커스텀',
    sections:[
      { label:'커스텀 주문', items:[
        {name:'승화전사', desc:'열을 이용해 염료를 키캡 표면층에 스며들게 하는 방식이에요.<br>다양한 색상과 섬세한 이미지 표현이 가능해 캐릭터·패턴 커스텀에 잘 어울려요.', orderLink:true},
        {name:'레이저 각인', desc:'레이저로 키캡 표면에 문자나 무늬를 새기는 방식이에요.<br>선명하고 깔끔한 표현이 가능하며, 심플한 이니셜이나 로고 각인에 잘 어울려요.', orderLink:true}
      ]},
      { label:'기성품', items:[
        {name:'이중사출', desc:'서로 다른 색상의 플라스틱을 두 번 사출해 문자와 키캡을 만드는 방식이에요.<br>문자가 별도의 플라스틱으로 이루어져 오래 사용해도 쉽게 지워지지 않아요.'},
        {name:'승화전사', desc:'열을 이용해 염료를 키캡 표면층에 스며들게 하는 방식이에요.<br>인쇄가 쉽게 벗겨지지 않고 다양한 색상과 패턴을 표현할 수 있어요.'},
        {name:'UV인쇄', desc:'UV 잉크를 키캡 표면에 인쇄한 뒤 자외선으로 굳히는 방식이에요.<br>다양한 색상과 그라데이션 표현이 가능하지만, 표면 인쇄라 장기간 사용하면 마모될 수 있어요.'},
        {name:'포인트키캡', desc:'키보드의 일부 키에 포인트를 주기 위해 사용하는 키캡이에요.<br>캐릭터나 오브제를 입체적으로 표현한 아티산 키캡부터 인쇄·레진·실리콘·금속 등 다양한 소재와 방식으로 제작돼요.', buyUrl:'https://mkt.shopping.naver.com/link/6a9521b9aeac3553bb292240'}
      ]}
    ]
  },
  accessories:{
    title:'용품',
    sections:[
      { label:'왜 필요한가요?', items:[
        {name:'키캡·스위치 리무버', desc:'키캡이나 스위치를 손으로 억지로 빼지 않고 안전하게 분리할 때 사용하는 도구예요.<br>교체나 청소를 자주 한다면 하나쯤 준비해두면 편리해요.', buyUrl:'https://mkt.shopping.naver.com/link/6aa36fa68a20a72cfec88678'},
        {name:'키보드 진열대', desc:'키보드를 세워 보관하거나 전시할 수 있는 용품이에요.<br>책상 공간을 효율적으로 활용하고 여러 대의 키보드를 깔끔하게 정리하기 좋아요.', buyUrl:'https://mkt.shopping.naver.com/link/6aa36fb1a6c15e1319580bc0'},
        {name:'키캡 보관함', desc:'여분 키캡이나 교체한 키캡을 종류별로 나누어 보관할 수 있는 용품이에요.<br>필요한 키를 찾기 쉽고 분실이나 섞임을 줄이는 데 도움이 돼요.', buyUrl:'https://mkt.shopping.naver.com/link/6aa36fbd7c3acb4dfa6f3cd7'},
        {name:'팜레스트', desc:'키보드 앞에 놓아 손목을 받쳐주는 용품이에요.<br>키보드 높이에 맞는 제품을 사용하면 손목이 과하게 꺾이는 것을 줄이고 보다 편안하게 타이핑할 수 있어요.', buyUrl:'https://mkt.shopping.naver.com/link/6aa36fc8cc78491a7acb608f'}
      ]}
    ]
  }
};

/* ---------- horizontal scroll row arrows ---------- */
let rowIdCounter = 0;
function nextRowId(){ return 'scrollrow-' + (rowIdCounter++); }
function scrollRowBy(id, dir){
  const el = document.getElementById(id);
  if(!el) return;
  const amount = Math.max(el.clientWidth * 0.8, 200);
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollBy({left: dir * amount, behavior: smooth ? 'smooth' : 'auto'});
}

function renderCategory(key){
  const data = categoryData[key];
  let html = `<h1 class="category-title">${data.title}</h1>`;
  data.sections.forEach((sec, idx)=>{
    if(key==='custom' && idx>0){ html += `<div class="section-divider"></div>`; }
    const isCompat = key==='keycap' && sec.label==='호환성';
    html += isCompat ? `<h2 class="sub-label" id="compatAnchor">${sec.label}</h2>` : `<h2 class="sub-label">${sec.label}</h2>`;
    if(sec.note){ html += `<div class="section-note">${sec.note}</div>`; }
    const isCarousel = key==='keyboard' && sec.label==='키보드 종류';
    const isLayoutGrid = key==='keyboard' && sec.label==='키보드 배열';
    const isSwitchGrid = key==='switch' && sec.label==='타입';
    const isPhotoList = key==='keycap' && sec.label==='프로파일';
    if(isCarousel){
      const rowId = nextRowId();
      html += `<div class="scroll-wrap">
        <button class="scroll-arrow left" onclick="scrollRowBy('${rowId}',-1)" aria-label="이전"><span class="scroll-arrow-icon"></span></button>
        <div class="card-row" id="${rowId}">`;
      sec.items.forEach(it=>{
        const cardClass = sec.label==='키보드 배열' ? 'h-card h-card-layout' : 'h-card';
        const check = it.check ? `<div class="kc"><p class="kc-text"><span class="kc-label">키캡 확인</span> ${it.check}</p></div>` : '';
        html += `<div class="${cardClass}" data-item="${it.name}">${photoSlot(it.name)}<div class="h-body"><div class="d-name">${it.name}</div><div class="d-desc">${it.desc}</div>${check}</div></div>`;
      });
      html += `</div>
        <button class="scroll-arrow right" onclick="scrollRowBy('${rowId}',1)" aria-label="다음"><span class="scroll-arrow-icon"></span></button>
      </div>`;
    } else if(isLayoutGrid){
      // 배열은 종류가 많아서 넘기는 대신 한눈에 보이게 그리드로
      html += `<div class="layout-grid">`;
      sec.items.forEach(it=>{
        const check = it.check ? `<div class="kc"><p class="kc-text"><span class="kc-label">키캡 확인</span> ${it.check}</p></div>` : '';
        html += `<div class="h-card h-card-layout" data-item="${it.name}">${photoSlot(it.name)}<div class="h-body"><div class="d-name">${it.name}</div><div class="d-desc">${it.desc}</div>${check}</div></div>`;
      });
      html += `</div>`;
    } else if(isSwitchGrid){
      html += `<div class="switch-grid">`;
      sec.items.forEach(it=>{
        html += `<div class="switch-card" style="border-color:var(${it.accent})">
          <div class="sc-body">
            <div class="d-name" style="color:var(${it.accent})">${it.name}</div>
            <div class="d-desc">${it.desc}</div>
            <button class="variant-toggle" data-type="${it.name}" onclick="toggleVariantPanel('${it.name}')">축 종류 보기</button>
          </div>
        </div>`;
      });
      html += `</div><div id="variantPanel"></div>`;
    } else if(isPhotoList){
      html += `<div class="profile-list">`;
      sec.items.forEach(it=>{
        html += `<div class="compat-item" data-item="${it.name}">${photoSlot(it.name)}<div class="compat-body"><div class="d-name">${it.name}</div><div class="d-desc">${it.desc}</div></div></div>`;
      });
      html += `</div>`;
    } else if(isCompat){
      const rowId = nextRowId();
      html += `<div class="scroll-wrap">
        <button class="scroll-arrow left" onclick="scrollRowBy('${rowId}',-1)" aria-label="이전"><span class="scroll-arrow-icon"></span></button>
        <div class="compat-slider" id="${rowId}">`;
      sec.items.forEach(it=>{
        html += `<div class="compat-item compat-slide"><div class="compat-body"><div class="compat-step">${it.step}</div><div class="d-name">${it.name}</div><div class="d-desc">${it.desc}</div></div></div>`;
      });
      html += `</div>
        <button class="scroll-arrow right" onclick="scrollRowBy('${rowId}',1)" aria-label="다음"><span class="scroll-arrow-icon"></span></button>
      </div>`;
    } else {
      sec.items.forEach(it=>{
        const border = it.accent ? `border-left:3px solid var(${it.accent});` : '';
        const orderUrl = it.orderLink ? CUSTOM_ORDER_URLS[it.name] : '';
        const ctaBtn = !it.orderLink ? '' : orderUrl
          ? `<a class="detail-cta" href="${orderUrl}" target="_blank" rel="noopener">커스텀 바로가기 <span class="chev" aria-hidden="true"></span></a>`
          : `<button class="detail-cta" onclick="goCustomOrder('${it.name}')">커스텀 바로가기 <span class="chev" aria-hidden="true"></span></button>`;
        const buyBtn = it.buyUrl ? `<a class="detail-cta" href="${it.buyUrl}" target="_blank" rel="noopener">구매하기 <span class="chev" aria-hidden="true"></span></a>` : '';
        const hasPhoto = !!photoSrc[it.name];
        const photo = hasPhoto ? photoSlot(it.name) : '';
        const itemClass = hasPhoto ? 'detail-item has-icon' : 'detail-item';
        html += `<div class="${itemClass}" style="${border}">${photo}<div class="d-body"><div class="d-name">${it.name}</div><div class="d-desc">${it.desc}</div>${ctaBtn}${buyBtn}</div></div>`;
      });
    }
  });
  document.getElementById('categoryContent').innerHTML = html;
}

function showCategory(key){
  stopSwitchPreview();
  openVariantType = null;
  closeSpecModal();
  closeCompare();
  renderCategory(key);
  currentCategory = key;
  syncCompareUI();
  document.getElementById('homeView').classList.add('hidden');
  document.getElementById('quizView').classList.add('hidden');
  document.getElementById('compatCheckView').classList.add('hidden');
  document.getElementById('categoryView').classList.remove('hidden');
  setTopBack(true);
  window.scrollTo(0,0);
  setHash(key);
  document.title = `${categoryData[key].title} · KIDI ARCHIVE`;
}

/* ---------- switch variant panel (축 종류 보기) ---------- */
let openVariantType = null;
/* ---------- 축 종류별 상세 스펙 (엑셀 자료 기준) ---------- */
const SWITCH_SPECS = {
  '오테뮤 갈축': [['타입','택타일'],['핀','3핀'],['작동압','45±10gf'],['구분압','65gf'],['입력 지점','2.0±0.6mm'],['총 이동거리','4.0mm']],
  '오테뮤 적축': [['타입','리니어'],['핀','3핀'],['작동압','45±10gf'],['구분압','60gf'],['입력 지점','2.0±0.6mm'],['총 이동거리','4.0mm']],
  '오테뮤 청축': [['타입','클릭'],['핀','3핀'],['작동압','50±10gf'],['구분압','60gf'],['입력 지점','2.2±0.6mm'],['총 이동거리','4.0mm']],
  '오테뮤 피치 V3': [['타입','저소음 리니어'],['핀','5핀'],['작동압','40±10gf'],['구분압','50±10gf'],['입력 지점','2.0±0.6mm'],['총 이동거리','3.3mm']],
  '오테뮤 라임 V3': [['타입','저소음 택타일'],['핀','5핀'],['작동압','35±10gf'],['구분압','50±10gf'],['입력 지점','1.8±0.6mm'],['총 이동거리','3.3mm']],
  'TTC 아이스프로즌 V2': [['타입','저소음 리니어'],['핀','3핀'],['작동압','39gf'],['구분압','43gf'],['입력 지점','2.0mm'],['총 이동거리','3.5mm']],
  '카일 BOX V2 백축': [['타입','클릭'],['핀','5핀'],['작동압','45gf'],['구분압','55gf'],['입력 지점','1.8±0.4mm'],['총 이동거리','3.6±0.3mm']],
  '카일 BOX V2 갈축': [['타입','택타일'],['핀','5핀'],['작동압','45gf'],['구분압','68gf'],['입력 지점','1.8±0.4mm'],['총 이동거리','3.6±0.3mm']],
  '카일 마시멜로우 클릭': [['타입','클릭'],['핀','5핀'],['작동압','50±10gf'],['구분압','55±10gf'],['입력 지점','1.8±0.4mm'],['총 이동거리','3.6±0.3mm']],
  '카일 마시멜로우 택타일': [['타입','택타일'],['핀','5핀'],['작동압','38±10gf'],['구분압','55±10gf'],['입력 지점','2.0±0.4mm'],['총 이동거리','3.4±0.3mm']],
  '오테뮤 청축 (방진축)': [['타입','클릭'],['핀','3핀'],['작동압','50±10gf'],['구분압','60gf'],['입력 지점','2.2±0.6mm'],['총 이동거리','4.0mm']],
  'HMX 마티니': [['타입','리니어'],['핀','5핀'],['작동압','42±5gf'],['구분압','48±5gf'],['입력 지점','-'],['총 이동거리','4.0±0.2mm']],
  '우미어 민트 블리자드': [['타입','리니어'],['핀','5핀'],['작동압','42±5gf'],['구분압','50±5gf'],['입력 지점','2.0±0.5mm'],['총 이동거리','3.8±0.3mm']],
  '우미어 로즈 위스퍼': [['타입','리니어'],['핀','5핀'],['작동압','42±5gf'],['구분압','50±5gf'],['입력 지점','2.0±0.5mm'],['총 이동거리','3.8±0.3mm']],
  '우미어 스카이': [['타입','리니어'],['핀','3핀'],['작동압','47±5gf'],['구분압','-'],['입력 지점','2.0±0.5mm'],['총 이동거리','3.8±0.3mm']],
  '우미어 커피': [['타입','리니어'],['핀','3핀'],['작동압','40±5gf'],['구분압','-'],['입력 지점','2.0±0.5mm'],['총 이동거리','3.8±0.3mm']],
  '카일 BOX V2 적축': [['타입','리니어'],['핀','5핀'],['작동압','40gf'],['구분압','50gf'],['입력 지점','1.8±0.4mm'],['총 이동거리','3.6±0.3mm']],
  '카일 BOX 네이비축': [['타입','클릭'],['핀','3핀'],['작동압','65±15gf'],['구분압','95±15gf'],['입력 지점','1.8±0.3mm'],['총 이동거리','3.6+0/-0.3mm']],
  '카일 BOX 제이드축': [['타입','클릭'],['핀','3핀'],['작동압','50±15gf'],['구분압','75±15gf'],['입력 지점','1.8±0.3mm'],['총 이동거리','3.6+0/-0.3mm']],
  '게이트론 갈축 Pro 3.0': [['타입','택타일'],['핀','3핀'],['작동압','60±15gf'],['구분압','-'],['입력 지점','2.3±0.6mm'],['총 이동거리','4.0mm (max)']],
  '게이트론 백축 Pro 3.0': [['타입','리니어'],['핀','3핀'],['스프링','더블 스프링'],['작동압','38±15gf'],['구분압','-'],['입력 지점','2.0±0.6mm'],['총 이동거리','4.0mm (max)']],
  '게이트론 은축 Pro 3.0 (방진축)': [['타입','리니어'],['핀','3핀'],['스프링','더블 스프링'],['작동압','45±15gf'],['구분압','-'],['입력 지점','1.2±0.6mm'],['총 이동거리','3.4mm (max)']],
  '게이트론 청축 Pro 3.0': [['타입','클릭'],['핀','3핀'],['작동압','60±15gf'],['구분압','-'],['입력 지점','2.3±0.6mm'],['총 이동거리','4.0mm (max)']],
  '게이트론 홍축 Pro 3.0': [['타입','리니어'],['핀','3핀'],['작동압','45±15gf'],['구분압','-'],['입력 지점','2.0±0.6mm'],['총 이동거리','4.0mm (max)']],
  '게이트론 황축 Pro 3.0': [['타입','리니어'],['핀','3핀'],['스프링','더블 스프링'],['작동압','50±15gf'],['구분압','-'],['입력 지점','2.0±0.6mm'],['총 이동거리','4.0mm (max)']],
  '게이트론 황축 Pro 2.0': [['타입','리니어'],['핀','3핀'],['작동압','50±15gf'],['구분압','-'],['입력 지점','2.0±0.6mm'],['총 이동거리','4.0mm (max)']],
};

/* 화면에 보일 이름: 내부 이름 끝의 ' (방진축)'은 빼고 배지로 따로 보여줌 */
function switchLabel(name){ return name.replace(/ \(방진축\)$/, ''); }
function showSpecModal(name){
  const rows = SWITCH_SPECS[name];
  if(!rows) return;
  const modal = document.getElementById('specModal');
  modal.innerHTML = `
    <div class="spec-modal-head">
      <span id="specModalTitle" translate="no">${switchLabel(name)}</span>
      <button class="spec-modal-close" onclick="closeSpecModal()" aria-label="닫기">✕</button>
    </div>
    <div class="spec-modal-body">
      ${rows.map(([k,v])=>`<div class="vi-spec-row"><span>${k}</span><span>${v}</span></div>`).join('')}
    </div>
  `;
  modal.classList.remove('hidden');
  document.getElementById('specModalBackdrop').classList.remove('hidden');
  snapToPixel(modal);
  openDialog(modal, closeSpecModal);
}
/* 팝업을 화면 가운데 정수 px 좌표에 놓기.
   translate(-50%,-50%)로 두면 높이가 266.5px처럼 반픽셀일 때 소수점 위치에 그려져서
   윈도우 배율 화면에서 뒤 사진 경계가 팝업 안에 세로선처럼 비쳐 보였음. */
window.addEventListener('resize', ()=>{
  ['specModal','compareSheet'].forEach(id=>{
    const el = document.getElementById(id);
    if(el && !el.classList.contains('hidden')) snapToPixel(el);
  });
});
function snapToPixel(el){
  el.style.left = Math.round((window.innerWidth - el.offsetWidth) / 2) + 'px';
  el.style.top = Math.max(0, Math.round((window.innerHeight - el.getBoundingClientRect().height) / 2)) + 'px';
}
function closeSpecModal(){
  const modal = document.getElementById('specModal');
  modal.classList.add('hidden');
  document.getElementById('specModalBackdrop').classList.add('hidden');
  releaseDialog(modal);
}

/* ---------- 팝업·메뉴 공통: Esc로 닫기, 포커스를 안으로 옮기고 닫으면 되돌리기, Tab 가두기 ---------- */
const dialogStack = [];
const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])';
function openDialog(el, closeFn, focusEl){
  if(dialogStack.some(d=>d.el===el)) return;
  dialogStack.push({el, closeFn, opener: document.activeElement});
  const target = focusEl || el.querySelector(FOCUSABLE) || el;
  target.focus({preventScroll:true});
}
function releaseDialog(el){
  const i = dialogStack.findIndex(d=>d.el===el);
  if(i < 0) return;
  const [d] = dialogStack.splice(i, 1);
  if(d.opener && d.opener !== document.body && document.contains(d.opener) && d.opener.offsetParent !== null){
    d.opener.focus({preventScroll:true});
  }
}
document.addEventListener('keydown', e=>{
  const top = dialogStack[dialogStack.length - 1];
  if(!top) return;
  if(e.key === 'Escape'){ e.preventDefault(); top.closeFn(); return; }
  if(e.key !== 'Tab') return;
  const items = [...top.el.querySelectorAll(FOCUSABLE)].filter(x=>x.offsetParent !== null);
  if(!items.length) return;
  const first = items[0], last = items[items.length - 1];
  if(!top.el.contains(document.activeElement)){ e.preventDefault(); first.focus(); }
  else if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
  else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
});

function toggleVariantPanel(typeName){
  const panel = document.getElementById('variantPanel');
  if(!panel) return;
  stopSwitchPreview();
  if(openVariantType === typeName){
    openVariantType = null;
    panel.innerHTML = '';
    syncVariantButtons();
    return;
  }
  openVariantType = typeName;
  const typeItem = categoryData.switch.sections[0].items.find(it=>it.name===typeName);
  let html = `<h2 class="sub-label">${typeName} 축 종류</h2><div class="preview-tip">미리듣기는 이어폰으로 들으면 더 선명해요</div><div class="variant-list">`;
  (typeItem.variants||[]).forEach(name=>{
    const specRows = SWITCH_SPECS[name];
    const isQuiet = specRows && specRows[0][1].includes('저소음');
    const quietBadge = isQuiet ? `<span class="vi-quiet">저소음</span>` : '';
    const isDustproof = / \(방진축\)$/.test(name);
    const dustBadge = isDustproof ? `<span class="vi-dust">방진축</span>` : '';
    const displayName = isDustproof ? name.replace(/ \(방진축\)$/, '') : name;
    const specFab = specRows ? `<button class="vi-spec-fab" onclick="showSpecModal('${name}')">스펙</button>` : '';
    html += `<div class="variant-item">
      <div class="vi-photo-wrap">${photoSlot(name)}${specFab}</div>
      <div class="vi-row"><span class="d-name" translate="no">${displayName}${quietBadge}${dustBadge}</span><div class="vi-actions">${previewBtn(name)}${specRows ? `<button class="vi-compare" data-name="${name}" onclick="toggleCompare('${name}')">＋ 비교</button>` : ''}</div></div>
    </div>`;
  });
  html += `</div>`;
  panel.innerHTML = html;
  syncVariantButtons();
  syncCompareUI();
}
function syncVariantButtons(){
  document.querySelectorAll('.variant-toggle').forEach(btn=>{
    const t = btn.dataset.type;
    const open = openVariantType === t;
    btn.textContent = open ? '축 종류 접기' : '축 종류 보기';
    btn.classList.toggle('active', open);
  });
}

/* ---------- switch compare (스위치 비교하기) ----------
   축 종류 카드에서 "＋ 비교"로 담고, 아래 바에서 비교 화면을 열어요.
   휴대폰은 2개, 넓은 화면은 3개까지 나란히 볼 수 있어요. */
let currentCategory = null;
let compareList = [];
const COMPARE_BAR_MAX = {'작동압':100, '구분압':100, '입력 지점':4, '총 이동거리':4.5};
const TYPE_FEEL = {'리니어':'걸림 없이 부드러워요', '택타일':'중간에 걸림이 느껴져요', '클릭':'걸림과 함께 딸깍 소리가 나요'};

function compareMax(){ return window.innerWidth >= 700 ? 3 : 2; }
function specOf(name, key){ const row = (SWITCH_SPECS[name]||[]).find(r=>r[0]===key); return row ? row[1] : '-'; }
function specNum(name, key){ return parseFloat(specOf(name, key)); }
function baseType(t){ return ['리니어','택타일','클릭'].find(k=>t.includes(k)) || t; }
function typeAccent(t){ return {'리니어':'--linear','택타일':'--tactile','클릭':'--clicky'}[baseType(t)] || '--accent'; }

function toggleCompare(name){
  const i = compareList.indexOf(name);
  if(i >= 0){
    compareList.splice(i, 1);
  } else {
    if(compareList.length >= compareMax()){
      alert(`한 번에 ${compareMax()}개까지 비교할 수 있어요. 담긴 스위치를 하나 빼주세요.`);
      return;
    }
    compareList.push(name);
  }
  syncCompareUI();
}
function syncCompareUI(){
  document.querySelectorAll('.vi-compare').forEach(btn=>{
    const on = compareList.includes(btn.dataset.name);
    btn.classList.toggle('on', on);
    btn.textContent = on ? '✓ 비교' : '＋ 비교';
  });
  const bar = document.getElementById('compareBar');
  const show = currentCategory === 'switch' && compareList.length > 0;
  document.getElementById('categoryView').classList.toggle('has-compare-bar', show);
  if(!show){ bar.classList.add('hidden'); return; }
  const n = compareList.length;
  bar.innerHTML = `
    <div class="cmp-chips">${compareList.map(name=>`<button class="cmp-chip" onclick="toggleCompare('${name}')" aria-label="${switchLabel(name)} 빼기">${switchLabel(name)}<span>✕</span></button>`).join('')}</div>
    <button class="btn primary cmp-go" onclick="openCompare()" ${n < 2 ? 'disabled' : ''}>비교하기</button>`;
  bar.classList.remove('hidden');
}

function compareSummary(names){
  const lines = [];
  const types = names.map(n=>baseType(specOf(n,'타입')));
  if(new Set(types).size > 1){
    names.forEach((n,i)=>lines.push(`<b>${n}</b> ${TYPE_FEEL[types[i]]}`));
  }
  const facts = [];
  const lowest = key => {
    const vals = names.map(n=>specNum(n,key));
    const min = Math.min(...vals);
    if(vals.every(v=>v===min)) return null;
    return names.filter((n,i)=>vals[i]===min);
  };
  const light = lowest('작동압');
  if(light) facts.push(`제일 가벼운 축 · <b>${light.map(switchLabel).join(', ')}</b> (${specOf(light[0],'작동압')})`);
  const fast = lowest('입력 지점');
  if(fast) facts.push(`제일 빨리 입력되는 축 · <b>${fast.map(switchLabel).join(', ')}</b> (${specOf(fast[0],'입력 지점')})`);
  const quiet = names.filter(n=>specOf(n,'타입').includes('저소음'));
  if(quiet.length && quiet.length < names.length) facts.push(`조용한 축 · <b>${quiet.map(switchLabel).join(', ')}</b> (저소음)`);
  return {lines, facts};
}

function openCompare(){
  const names = compareList.slice(0, compareMax());
  if(names.length < 2) return;
  stopSwitchPreview();
  // 스위치마다 있는 항목이 다를 수 있어서(예: 더블 스프링만 '스프링' 항목) 고른 스위치들의 항목을 합쳐서 보여줌
  const ORDER = ['타입','핀','스프링','작동압','구분압','입력 지점','총 이동거리'];
  const rows = ORDER.filter(k=>names.some(n=>(SWITCH_SPECS[n]||[]).some(r=>r[0]===k)));
  const cols = `style="--n:${names.length}"`;
  let grid = `<div class="cmp-grid" ${cols}><div class="cmp-label"></div>`;
  names.forEach(n=>{
    const t = specOf(n,'타입');
    grid += `<div class="cmp-col-head">
      ${photoSlot(n)}
      <div class="cmp-name" translate="no">${switchLabel(n)}${n!==switchLabel(n) ? `<span class="vi-dust">방진축</span>` : ''}</div>
      <span class="cmp-type" style="color:var(${typeAccent(t)}); border-color:var(${typeAccent(t)})">${t}</span>
      ${previewBtn(n)}
    </div>`;
  });
  rows.filter(k=>k!=='타입').forEach((k,ri)=>{
    const first = ri===0 ? ' first' : '';
    grid += `<div class="cmp-label${first}">${k}</div>`;
    names.forEach((n,i)=>{
      const max = COMPARE_BAR_MAX[k];
      const num = specNum(n,k);
      // 값이 '-'(정보 없음)면 막대를 비워 둠 (NaN이면 꽉 찬 막대로 보였음)
      const bar = max ? `<div class="cmp-bar"><i style="width:${isNaN(num) ? 0 : Math.min(100, num/max*100)}%; background:var(${typeAccent(specOf(n,'타입'))})"></i></div>` : '';
      // '스프링'처럼 일부 스위치에만 있는 항목은, 없는 스위치 칸을 '-' 없이 비워 둠
      const has = (SWITCH_SPECS[n]||[]).some(r=>r[0]===k);
      const val = has ? specOf(n,k) : (k==='스프링' ? '' : '-');
      grid += `<div class="cmp-val${first}"><span>${val}</span>${bar}</div>`;
    });
  });
  grid += `</div>`;
  const {lines, facts} = compareSummary(names);
  const summary = lines.length || facts.length ? `<div class="cmp-summary"><div class="cmp-summary-title">한눈에 보기</div>
        ${lines.map(l=>`<p>${l}</p>`).join('')}
        ${facts.length ? `<div class="cmp-facts">${facts.map(l=>`<p>${l}</p>`).join('')}</div>` : ''}</div>` : '';
  document.getElementById('compareSheet').innerHTML = `
    <div class="spec-modal-head"><span>스위치 비교</span><button class="spec-modal-close" onclick="closeCompare()" aria-label="닫기">✕</button></div>
    <div class="cmp-body">
      ${summary}
      ${grid}
      <p class="cmp-foot">※ 막대가 길수록 무겁거나 깊게 눌려요.</p>
    </div>`;
  document.getElementById('compareSheet').classList.remove('hidden');
  document.getElementById('compareBackdrop').classList.remove('hidden');
  snapToPixel(document.getElementById('compareSheet'));
  openDialog(document.getElementById('compareSheet'), closeCompare);
}
function closeCompare(){
  const sheet = document.getElementById('compareSheet');
  if(!sheet) return;
  stopSwitchPreview();
  sheet.classList.add('hidden');
  document.getElementById('compareBackdrop').classList.add('hidden');
  releaseDialog(sheet);
}

function setTopBack(show){
  document.getElementById('topBackBtn').classList.toggle('hidden', !show);
}

function goHome(){
  stopSwitchPreview();
  closeSpecModal();
  closeCompare();
  document.getElementById('categoryView').classList.add('hidden');
  document.getElementById('quizView').classList.add('hidden');
  document.getElementById('compatCheckView').classList.add('hidden');
  document.getElementById('homeView').classList.remove('hidden');
  setTopBack(false);
  window.scrollTo(0,0);
  setHash('');
  document.title = 'KIDI ARCHIVE';
}
const backHome = goHome; // 카테고리 페이지의 "← 홈으로" 버튼에서 계속 사용

/* ---------- URL 해시 라우팅 (뒤로가기·새로고침·링크 공유 지원) ---------- */
let routingInternal = false;
function setHash(h){
  if(routingInternal) return;
  const curHash = location.hash.replace('#', '');
  if(curHash === h) return;
  const url = h ? '#' + h : location.pathname + location.search;
  try{
    history.pushState(null, '', url);
  }catch(e){
    /* 샌드박스 미리보기 등 History API가 막힌 환경에서도 나머지 기능은 계속 동작하도록 무시 */
  }
}
function routeFromHash(){
  const h = location.hash.replace('#', '');
  routingInternal = true;
  try{
    if(h === 'quiz'){ startQuiz(); }
    else if(h === 'compat'){ startCompatCheck(); }
    else if(['keyboard','switch','keycap','custom','accessories'].includes(h)){ showCategory(h); }
    else { goHome(); }
  } finally {
    routingInternal = false;
  }
}
window.addEventListener('popstate', routeFromHash);

/* ---------- hamburger menu ---------- */
/* 닫힌 메뉴는 inert로 Tab·화면 낭독기에서 빠지게 함 */
function setMenuOpen(open){
  const menu = document.getElementById('navMenu');
  const btn = document.querySelector('.hamburger-btn');
  menu.classList.toggle('open', open);
  document.getElementById('menuBackdrop').classList.toggle('open', open);
  btn.classList.toggle('open', open);
  menu.inert = !open;
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  if(open){ openDialog(menu, closeMenu); } else { releaseDialog(menu); }
}
function toggleMenu(){
  setMenuOpen(!document.getElementById('navMenu').classList.contains('open'));
}
function closeMenu(){
  setMenuOpen(false);
}
document.addEventListener('click', e=>{
  const a = e.target.closest('a[data-route], a[data-jump-kind]');
  if(!a) return;
  if(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if(a.dataset.jumpKind){ goToResultItem(a.dataset.jumpKind, a.dataset.jumpValue); return; }
  navGo(a.dataset.route);
});

function navGo(dest){
  closeMenu();
  if(dest==='home'){ goHome(); }
  else if(dest==='quiz'){ startQuiz(); }
  else if(dest==='compat'){ startCompatCheck(); }
  else { showCategory(dest); }
}

/* ---------- compat checker: 키보드 이름 검색 → 호환 판정 ----------
   실제로는 훨씬 많은 모델이 필요해서, 지금은 대표 모델 몇 개만 넣어둠.
   나중에 이 객체에 계속 추가하면 됨. */
const OK_REASON = '기계식이라 일반 키캡과 잘 맞아요.';
const LP_REASON = '로우프로파일 전용 스위치라 일반 키캡이 맞지 않아요.';

const keyboardCompatDB = {
  /* ---------- Keychron / Lemokey ---------- */
  'Keychron K8': {brand:'Keychron(키크론)', verdict:'ok', reason:OK_REASON, alias:['키크론 k8']},
  'Keychron Q1': {brand:'Keychron(키크론)', verdict:'ok', reason:OK_REASON, alias:['키크론 q1']},
  'Keychron Q2': {brand:'Keychron(키크론)', verdict:'ok', reason:OK_REASON, alias:['키크론 q2']},
  'Keychron Q3': {brand:'Keychron(키크론)', verdict:'ok', reason:OK_REASON, alias:['키크론 q3']},
  'Keychron Q4': {brand:'Keychron(키크론)', verdict:'ok', reason:OK_REASON, alias:['키크론 q4']},
  'Keychron K15 Pro SE ZMK': {brand:'Keychron(키크론)', verdict:'ok', reason:OK_REASON, alias:['키크론 k15 pro se zmk']},
  'Keychron K10 PRO SE2': {brand:'Keychron(키크론)', verdict:'ok', reason:OK_REASON, alias:['키크론 k10 pro se2']},
  'Keychron Q13 PRO MAX': {brand:'Keychron(키크론)', verdict:'ok', reason:OK_REASON, alias:['키크론 q13 pro max']},
  'Lemokey X3': {brand:'Keychron(키크론)', verdict:'ok', reason:OK_REASON, alias:['레모키 x3', '키크론 레모키 x3']},
  'Lemokey L1': {brand:'Keychron(키크론)', verdict:'ok', reason:OK_REASON, alias:['레모키 l1', '키크론 레모키 l1']},
  'Keychron B1 Pro': {brand:'Keychron(키크론)', verdict:'no', reason:'팬터그래프 방식이라 키캡 교체가 어려워요.', alias:['키크론 b1 pro']},
  'Keychron K5 SE': {brand:'Keychron(키크론)', verdict:'no', reason:LP_REASON, alias:['키크론 k5 se']},
  'Keychron K5 SE ZMK': {brand:'Keychron(키크론)', verdict:'no', reason:LP_REASON, alias:['키크론 k5 se zmk']},
  'Keychron Extreme eX75': {brand:'Keychron(키크론)', verdict:'no', reason:LP_REASON, alias:['키크론 익스트림 ex75']},
  'Keychron Extreme eX99': {brand:'Keychron(키크론)', verdict:'no', reason:LP_REASON, alias:['키크론 익스트림 ex99']},
  'Keychron Extreme eX67': {brand:'Keychron(키크론)', verdict:'no', reason:LP_REASON, alias:['키크론 익스트림 ex67']},
  'Keychron K2 HE': {brand:'Keychron(키크론)', verdict:'no', reason:LP_REASON, alias:['키크론 k2 he']},
  'Keychron K4 HE': {brand:'Keychron(키크론)', verdict:'no', reason:LP_REASON, alias:['키크론 k4 he']},
  'Keychron K10 HE': {brand:'Keychron(키크론)', verdict:'no', reason:LP_REASON, alias:['키크론 k10 he']},
  'Keychron K8 HE': {brand:'Keychron(키크론)', verdict:'no', reason:LP_REASON, alias:['키크론 k8 he']},
  'Keychron K6 HE': {brand:'Keychron(키크론)', verdict:'no', reason:LP_REASON, alias:['키크론 k6 he']},

  /* ---------- Glorious ---------- */
  'GMMK Pro': {brand:'GLORIOUS(글로리어스)', verdict:'ok', reason:OK_REASON, alias:['글로리어스 gmmk pro']},
  'GMMK3 Pro': {brand:'GLORIOUS(글로리어스)', verdict:'ok', reason:OK_REASON, alias:['글로리어스 gmmk3 pro']},
  'GMMK3 HE': {brand:'GLORIOUS(글로리어스)', verdict:'ok', reason:OK_REASON, alias:['글로리어스 gmmk3 he']},
  'GMMK': {brand:'GLORIOUS(글로리어스)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['글로리어스 gmmk']},

  /* ---------- Logitech ---------- */
  'Logitech Alto Keys K98M': {brand:'Logitech(로지텍)', verdict:'ok', reason:OK_REASON, alias:['로지텍 알토 키즈 k98m', '로지텍 k98m']},
  'Logitech G Pro': {brand:'Logitech(로지텍)', verdict:'ok', reason:OK_REASON, alias:['로지텍 g pro']},
  'Logitech G PRO GX Blue Clicky': {brand:'Logitech(로지텍)', verdict:'ok', reason:OK_REASON, alias:['로지텍 g pro gx blue clicky']},
  'Logitech G316': {brand:'Logitech(로지텍)', verdict:'ok', reason:OK_REASON, alias:['로지텍 g316']},
  'Logitech G316 X': {brand:'Logitech(로지텍)', verdict:'ok', reason:OK_REASON, alias:['로지텍 g316 x']},
  'Logitech G512': {brand:'Logitech(로지텍)', verdict:'ok', reason:OK_REASON, alias:['로지텍 g512']},
  'Logitech G413 SE': {brand:'Logitech(로지텍)', verdict:'ok', reason:OK_REASON, alias:['로지텍 g413 se']},
  'Logitech G913': {brand:'Logitech(로지텍)', verdict:'no', reason:LP_REASON, alias:['로지텍 g913']},
  'Logitech G915': {brand:'Logitech(로지텍)', verdict:'no', reason:'G913과 같은 로우프로파일(GL) 라인이라 일반 키캡이 맞지 않아요.', alias:['로지텍 g915']},
  'Logitech G515': {brand:'Logitech(로지텍)', verdict:'no', reason:'마그네틱·택타일·리니어 全 라인업이 로우프로파일(22mm)이라 일반 키캡이 맞지 않아요.', alias:['로지텍 g515']},
  'Logitech MX Mechanical': {brand:'Logitech(로지텍)', verdict:'no', reason:LP_REASON, alias:['로지텍 mx 미케니컬']},
  'Logitech MX Mechanical Mini': {brand:'Logitech(로지텍)', verdict:'no', reason:LP_REASON, alias:['로지텍 mx 미케니컬 미니']},
  'Logitech MX Mechanical Mini for Mac': {brand:'Logitech(로지텍)', verdict:'no', reason:LP_REASON, alias:['로지텍 mx 미케니컬 미니 for mac']},
  'Logitech MX Keys Mini': {brand:'Logitech(로지텍)', verdict:'no', reason:'시저(팬터그래프) 방식이라 키캡 교체가 어려워요.', alias:['로지텍 mx 키즈 미니']},
  'Logitech MX Keys S': {brand:'Logitech(로지텍)', verdict:'no', reason:'시저(팬터그래프) 방식이라 키캡 교체가 어려워요.', alias:['로지텍 mx 키즈 s']},
  'Logitech MX Keys S for Mac': {brand:'Logitech(로지텍)', verdict:'no', reason:'시저(팬터그래프) 방식이라 키캡 교체가 어려워요.', alias:['로지텍 mx 키즈 s for mac']},
  'Logitech K580': {brand:'Logitech(로지텍)', verdict:'no', reason:'시저(팬터그래프) 방식이라 키캡 교체가 어려워요.', alias:['로지텍 k580']},
  'Logitech POP ICON Keys': {brand:'Logitech(로지텍)', verdict:'no', reason:'시저(팬터그래프) 방식이라 키캡 교체가 어려워요.', alias:['로지텍 팝 아이콘 키즈']},
  'Logitech Pebble K380s': {brand:'Logitech(로지텍)', verdict:'no', reason:'시저(팬터그래프) 방식이라 키캡 교체가 어려워요.', alias:['로지텍 페블 k380s']},
  'Logitech K780': {brand:'Logitech(로지텍)', verdict:'no', reason:'시저(팬터그래프) 방식이라 키캡 교체가 어려워요.', alias:['로지텍 k780']},
  'Logitech K120': {brand:'Logitech(로지텍)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['로지텍 k120']},

  /* ---------- LEOPOLD(레오폴드) ---------- */
  'LEOPOLD FC750': {brand:'LEOPOLD(레오폴드)', verdict:'ok', reason:OK_REASON, alias:['레오폴드 fc750']},
  'LEOPOLD FC900': {brand:'LEOPOLD(레오폴드)', verdict:'ok', reason:OK_REASON, alias:['레오폴드 fc900']},
  'LEOPOLD FC980': {brand:'LEOPOLD(레오폴드)', verdict:'ok', reason:OK_REASON, alias:['레오폴드 fc980']},
  'LEOPOLD FC630': {brand:'LEOPOLD(레오폴드)', verdict:'ok', reason:OK_REASON, alias:['레오폴드 fc630']},
  'LEOPOLD FC730': {brand:'LEOPOLD(레오폴드)', verdict:'ok', reason:OK_REASON, alias:['레오폴드 fc730']},
  'LEOPOLD FC650': {brand:'LEOPOLD(레오폴드)', verdict:'ok', reason:OK_REASON, alias:['레오폴드 fc650']},
  'LEOPOLD FC660': {brand:'LEOPOLD(레오폴드)', verdict:'ok', reason:OK_REASON, alias:['레오폴드 fc660']},
  'LEOPOLD R3TL': {brand:'LEOPOLD(레오폴드)', verdict:'no', reason:'정전용량 무접점(토프레) 방식이라 일반 키캡이 맞지 않아요.', alias:['레오폴드 r3tl']},
  'LEOPOLD R4 TKL': {brand:'LEOPOLD(레오폴드)', verdict:'no', reason:'정전용량 무접점(토프레) 방식이라 일반 키캡이 맞지 않아요.', alias:['레오폴드 r4 tkl']},
  'LEOPOLD R4 BT': {brand:'LEOPOLD(레오폴드)', verdict:'no', reason:'정전용량 무접점(토프레) 방식이라 일반 키캡이 맞지 않아요.', alias:['레오폴드 r4 bt']},
  'LEOPOLD R3TLM': {brand:'LEOPOLD(레오폴드)', verdict:'no', reason:'정전용량 무접점(토프레) 방식이라 일반 키캡이 맞지 않아요.', alias:['레오폴드 r3tlm']},
  'LEOPOLD R3TLS': {brand:'LEOPOLD(레오폴드)', verdict:'no', reason:'정전용량 무접점(토프레) 방식이라 일반 키캡이 맞지 않아요.', alias:['레오폴드 r3tls']},

  /* ---------- Apple ---------- */
  'Apple Magic Keyboard': {brand:'Apple(애플)', verdict:'no', reason:'팬터그래프 방식이라 키캡 교체가 어려워요.', alias:['애플 매직 키보드']},

  /* ---------- Acer(에이서) ---------- */
  'Acer OKW244': {brand:'Acer(에이서)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['에이서 okw244']},

  /* ---------- 한성 ---------- */
  '한성 TFG Magnetox': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 TFG Magnetox 2XL': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 TFG Cloud Max': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 TFG Cloud Max CF': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 GK798PRO': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 GK797PRO': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 TFG Cloud': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 GK204': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 TFG ART WL V2': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 GK903B': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 GK787SE': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 GK777SE': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 TFX GTO Wireless': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 GK993B': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 archon K75': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 archon K77': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 GK898B PRO': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 GK896B PRO': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 GK893B PRO': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 GK868B PRO': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 TFX GTO': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 GK989B': {brand:'한성컴퓨터', verdict:'ok', reason:OK_REASON},
  '한성 GK698': {brand:'한성컴퓨터', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.'},
  '한성 GK104': {brand:'한성컴퓨터', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.'},
  '한성 GK101': {brand:'한성컴퓨터', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.'},
  '한성 HKM1000K': {brand:'한성컴퓨터', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.'},
  '한성 TFG ARF Optik LP': {brand:'한성컴퓨터', verdict:'no', reason:LP_REASON},

  /* ---------- ABKO(앱코) ---------- */
  'ABKO A108K': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 a108k']},
  'ABKO K561': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 k561']},
  'ABKO AS104': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 as104']},
  'ABKO ACH105 오피스워커': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 ach105', '앱코 ach105 오피스워커']},
  'ABKO KN30BT': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 kn30bt']},
  'ABKO ACH108': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 ach108']},
  'ABKO AF108PRO': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 af108pro']},
  'ABKO AO98': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 ao98']},
  'ABKO APK82BT': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 apk82bt']},
  'ABKO AN94BT': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 an94bt']},
  'ABKO AR108G': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 ar108g']},
  'ABKO AK87': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 ak87']},
  'ABKO K562': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 k562']},
  'ABKO KN35BT': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 kn35bt']},
  'ABKO KN03BT': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 kn03bt']},
  'ABKO LKN99': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 lkn99']},
  'ABKO AK84': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 ak84']},
  'ABKO AK94': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 ak94']},
  'ABKO AS87': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 as87']},
  'ABKO LKN84': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 lkn84']},
  'ABKO AG75W': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 ag75w']},
  'ABKO K660': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 k660']},
  'ABKO MK108': {brand:'ABKO(앱코)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['앱코 mk108']},
  'ABKO CK580': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 ck580']},
  'ABKO K580': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 k580']},
  'ABKO MK98': {brand:'ABKO(앱코)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['앱코 mk98']},
  'ABKO AK10': {brand:'ABKO(앱코)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['앱코 ak10']},
  'ABKO WKM40': {brand:'ABKO(앱코)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['앱코 wkm40']},
  'ABKO AMK108': {brand:'ABKO(앱코)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['앱코 amk108']},
  'ABKO ACM105': {brand:'ABKO(앱코)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['앱코 acm105']},
  'ABKO MK108W': {brand:'ABKO(앱코)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['앱코 mk108w']},
  'ABKO NTP84': {brand:'ABKO(앱코)', verdict:'no', reason:LP_REASON, alias:['앱코 ntp84']},
  'ABKO K150': {brand:'ABKO(앱코)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['앱코 k150']},
  'ABKO MK87': {brand:'ABKO(앱코)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['앱코 mk87']},
  'ABKO KM400': {brand:'ABKO(앱코)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['앱코 km400']},
  'ABKO KN01C': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 kn01c']},
  'ABKO COX 엠프리스': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 cox 엠프리스']},
  'ABKO COX CFL101': {brand:'ABKO(앱코)', verdict:'ok', reason:OK_REASON, alias:['앱코 cox cfl101']},

  /* ---------- AULA(독거미) ---------- */
  'AULA F108 Pro': {brand:'AULA(독거미)', verdict:'ok', reason:OK_REASON, alias:['아울라 f108 pro']},
  'AULA F87 Pro': {brand:'AULA(독거미)', verdict:'ok', reason:OK_REASON, alias:['아울라 f87 pro']},
  'AULA F75': {brand:'AULA(독거미)', verdict:'ok', reason:OK_REASON, alias:['아울라 f75']},
  'AULA F75Max': {brand:'AULA(독거미)', verdict:'ok', reason:OK_REASON, alias:['아울라 f75max', '독거미 f75max']},
  'AULA F87': {brand:'AULA(독거미)', verdict:'ok', reason:OK_REASON, alias:['아울라 f87']},
  'AULA F99': {brand:'AULA(독거미)', verdict:'ok', reason:OK_REASON, alias:['아울라 f99']},
  'AULA F65': {brand:'AULA(독거미)', verdict:'ok', reason:OK_REASON, alias:['아울라 f65']},
  'AULA S102': {brand:'AULA(독거미)', verdict:'no', reason:'스위치 모양이 달라 일반 키캡이 맞지 않아요.', alias:['아울라 s102']},
  'AULA HERO 84HE': {brand:'AULA(독거미)', verdict:'ok', reason:OK_REASON, alias:['아울라 히어로 84he']},
  'AULA F108': {brand:'AULA(독거미)', verdict:'ok', reason:OK_REASON, alias:['아울라 f108']},
  'AULA AG75': {brand:'AULA(독거미)', verdict:'ok', reason:OK_REASON, alias:['아울라 ag75']},
  'AULA MK108': {brand:'AULA(독거미)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['아울라 mk108']},
  'AULA S75 Pro': {brand:'AULA(독거미)', verdict:'ok', reason:OK_REASON, alias:['아울라 s75 pro', '독거미 s75 pro']},

  /* ---------- GEEKSTAR(긱스타) ---------- */
  'GEEKSTAR GKG108': {brand:'GEEKSTAR(긱스타)', verdict:'ok', reason:OK_REASON, alias:['긱스타 gkg108']},
  'GEEKSTAR GKG87': {brand:'GEEKSTAR(긱스타)', verdict:'ok', reason:OK_REASON, alias:['긱스타 gkg87']},
  'GEEKSTAR JK08': {brand:'GEEKSTAR(긱스타)', verdict:'ok', reason:OK_REASON, alias:['긱스타 jk08']},
  'GEEKSTAR 파운데이션': {brand:'GEEKSTAR(긱스타)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['긱스타 파운데이션']},
  'GEEKSTAR GK03 PRO': {brand:'GEEKSTAR(긱스타)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['긱스타 gk03 pro']},
  'GEEKSTAR GK108FE': {brand:'GEEKSTAR(긱스타)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['긱스타 gk108fe']},
  'GEEKSTAR GK02': {brand:'GEEKSTAR(긱스타)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['긱스타 gk02']},
  'GEEKSTAR GK01': {brand:'GEEKSTAR(긱스타)', verdict:'no', reason:'멤브레인 방식이라 스위치 모양이 달라요.', alias:['긱스타 gk01']},
  'GEEKSTAR GKG108R': {brand:'GEEKSTAR(긱스타)', verdict:'ok', reason:OK_REASON, alias:['긱스타 gkg108r']},

  /* ---------- Rainy (WOB) ---------- */
  'Rainy75': {brand:'Rainy(레이니)', verdict:'ok', reason:OK_REASON, alias:['레이니75']},
  'Rainy87': {brand:'Rainy(레이니)', verdict:'ok', reason:OK_REASON, alias:['레이니87']},

  /* ---------- PREFLOW(프리플로우) ---------- */
  'PREFLOW Archon AK74': {brand:'PREFLOW(프리플로우)', verdict:'ok', reason:OK_REASON, alias:['프리플로우 아콘 ak74']},
  'PREFLOW MCHOSE Ace68': {brand:'PREFLOW(프리플로우)', verdict:'ok', reason:OK_REASON, alias:['프리플로우 mchose ace68']},
  'PREFLOW Archon REAL HX': {brand:'PREFLOW(프리플로우)', verdict:'ok', reason:OK_REASON, alias:['프리플로우 아콘 real hx', '프리플로우 archon real hx']},
  'PREFLOW Archon M1 PRO 2': {brand:'PREFLOW(프리플로우)', verdict:'ok', reason:OK_REASON, alias:['프리플로우 아콘 m1 pro 2', '프리플로우 archon m1 pro 2']},
  'PREFLOW Archon M1 PRO 2 MAX': {brand:'PREFLOW(프리플로우)', verdict:'ok', reason:OK_REASON, alias:['프리플로우 아콘 m1 pro 2 max', '프리플로우 archon m1 pro 2 max']},
  'PREFLOW Archon FX ULTRA': {brand:'PREFLOW(프리플로우)', verdict:'ok', reason:OK_REASON, alias:['프리플로우 아콘 fx ultra', '프리플로우 archon fx ultra']},

  /* ---------- Dareu ---------- */
  'Dareu COOL68 8K': {brand:'DAREU(다얼유)', verdict:'ok', reason:OK_REASON, alias:['다얼유 cool68 8k']},

  /* ---------- Lofree ---------- */
  'Lofree Flow 2': {brand:'LOFREE(로프리)', verdict:'ok', reason:OK_REASON, alias:['로프리 플로우 2']},

  /* ---------- YUNZII ---------- */
  'YUNZII X71': {brand:'YUNZII(윤지)', verdict:'ok', reason:OK_REASON, alias:['윤지 x71']},
  'YUNZII X98': {brand:'YUNZII(윤지)', verdict:'ok', reason:OK_REASON, alias:['윤지 x98']},

  /* ---------- Wooting(우팅) ---------- */
  'Wooting 60HE': {brand:'Wooting(우팅)', verdict:'ok', reason:OK_REASON, alias:['우팅 60he']},

  /* ---------- SWAGKEY ---------- */
  'SWAGKEY QK80MK2': {brand:'SWAGKEY(스웨그키)', verdict:'ok', reason:OK_REASON, alias:['스웨그키 qk80mk2']},
  'SWAGKEY NAJA68 래피드트리거 자석축 8K': {brand:'SWAGKEY(스웨그키)', verdict:'ok', reason:OK_REASON, alias:['스웨그키 naja68 래피드트리거 자석축 8k']},
  'SWAGKEY EVO80': {brand:'SWAGKEY(스웨그키)', verdict:'ok', reason:OK_REASON, alias:['스웨그키 evo80']},

  /* ---------- VARO ---------- */
  'VARO V104': {brand:'VARO(바로)', verdict:'ok', reason:OK_REASON, alias:['바로 v104']},

  /* ---------- QSENN(큐센) ---------- */
  'QSENN Q108': {brand:'QSENN(큐센)', verdict:'ok', reason:OK_REASON, alias:['큐센 q108']},
  'QSENN DT35 104': {brand:'QSENN(큐센)', verdict:'ok', reason:OK_REASON, alias:['큐센 dt35 104']},
  'QSENN Q104': {brand:'QSENN(큐센)', verdict:'ok', reason:OK_REASON, alias:['큐센 q104']},

  /* ---------- MONSTARGEAR(몬스타기어) ---------- */
  'MONSTARGEAR 가츠 닌자87 SE': {brand:'MONSTARGEAR(몬스타기어)', verdict:'ok', reason:OK_REASON, alias:['몬스타 가츠 닌자87 se']},

  /* ---------- ATK ---------- */
  'ATK RS7 Air': {brand:'ATK', verdict:'ok', reason:OK_REASON},

  /* ---------- CHERRY(체리) ---------- */
  'CHERRY MX BOARD 2.0S': {brand:'CHERRY(체리)', verdict:'ok', reason:OK_REASON, alias:['체리 mx board 2.0s']},

  /* ---------- g-clicker(지클릭커) ---------- */
  'g-clicker GTR87': {brand:'g-clicker(지클릭커)', verdict:'ok', reason:OK_REASON, alias:['지클릭커 gtr87']},
  'g-clicker OFFICEPRO EK600': {brand:'g-clicker(지클릭커)', verdict:'ok', reason:OK_REASON, alias:['지클릭커 officepro ek600']},

  /* ---------- Gravastar(그라바스타) ---------- */
  'Gravastar Mercury K98 Pro': {brand:'Gravastar(그라바스타)', verdict:'ok', reason:OK_REASON, alias:['그라바스타 머큐리 k98 pro']},
  'Gravastar V60 Pro': {brand:'Gravastar(그라바스타)', verdict:'ok', reason:OK_REASON, alias:['그라바스타 v60pro', '그라바스타 v60 pro']},

  /* ---------- Razer ---------- */
  'Razer BlackWidow V4 75': {brand:'Razer(레이저)', verdict:'ok', reason:OK_REASON, alias:['레이저 블랙위도우 v4 75']},
  'Razer BlackWidow V4 Pro 75': {brand:'Razer(레이저)', verdict:'ok', reason:OK_REASON, alias:['레이저 블랙위도우 v4 프로 75']},
  'Razer BlackWidow V4 Tenkeyless HyperSpeed': {brand:'Razer(레이저)', verdict:'ok', reason:OK_REASON, alias:['레이저 블랙위도우 v4 텐키리스 하이퍼스피드']},
  'Razer Huntsman V3 Pro 8KHz': {brand:'Razer(레이저)', verdict:'ok', reason:OK_REASON, alias:['레이저 헌츠맨 v3 pro 8khz']},

  /* ---------- GDEVIL(지데빌) ---------- */
  'GDEVIL G917 SCUD': {brand:'GDEVIL(지데빌)', verdict:'ok', reason:OK_REASON, alias:['지데빌 g917 scud']},
  'GDEVIL G812 METEOR': {brand:'GDEVIL(지데빌)', verdict:'ok', reason:OK_REASON, alias:['지데빌 g812 meteor']},

  /* ---------- Womier ---------- */
  'Womier WK98': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 wk98']},
  'Womier L98': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 l98']},
  'Womier X98': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 x98']},
  'Womier M98': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 m98']},
  'Womier M99': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 m99']},
  'Womier WD99': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 wd99']},
  'Womier DUO87': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 duo87']},
  'Womier M87 Pro': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 m87 pro']},
  'Womier QK87': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 qk87']},
  'Womier SK75 TMR': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 sk75 tmr']},
  'Womier RD75': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 rd75']},
  'Womier SK75': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 sk75']},
  'Womier WD75': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 wd75']},
  'Womier L75': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 l75']},
  'Womier WK75': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 wk75']},
  'Womier ERA75': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 era75']},
  'Womier SK71 Pro': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 sk71 pro']},
  'Womier Q75': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 q75']},
  'Womier SK80': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 sk80']},
  'Womier MT75': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 mt75']},
  'Womier K80': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 k80']},
  'Womier L80': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 l80']},
  'Womier Q61 V2': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 q61 v2']},
  'Womier VK66 Pro': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 vk66 pro']},
  'Womier SK65 V2': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 sk65 v2']},
  'Womier M68 HE V2': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 m68 he v2']},
  'Womier M68 HE PRO': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 m68 he pro']},
  'Womier L65': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 l65']},
  'Womier SK61 HE': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 sk61 he']},
  'Womier Q61 Pro': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 q61 pro']},
  'Womier WK61': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 wk61']},
  'Womier SK30': {brand:'Womier(우미어)', verdict:'ok', reason:OK_REASON, alias:['우미어 sk30']},

  /* ---------- Gigabyte(기가바이트) ---------- */
  'Gigabyte AORUS K7': {brand:'Gigabyte(기가바이트)', verdict:'ok', reason:OK_REASON, alias:['기가바이트 aorus k7', '기가바이트 어로스 k7']},

  /* ---------- Thinkway(씽크웨이) ---------- */
  'Thinkway 토체프101': {brand:'Thinkway(씽크웨이)', verdict:'ok', reason:OK_REASON, alias:['씽크웨이 토체프101', '씽크웨이 토체프 101']},

  /* ---------- WEIKAV ---------- */
  'WEIKAV NUT65': {brand:'WEIKAV(웨이카브)', verdict:'ok', reason:OK_REASON, alias:['웨이카브 nut65']},

  /* ---------- CORSAIR(커세어) ---------- */
  'CORSAIR Vanguard Pro 96': {brand:'CORSAIR(커세어)', verdict:'ok', reason:OK_REASON, alias:['커세어 뱅가드 pro 96']},
  'CORSAIR K70 MAX': {brand:'CORSAIR(커세어)', verdict:'ok', reason:OK_REASON, alias:['커세어 k70 max']},

  /* ---------- JOYTRON(조이트론) ---------- */
  'JOYTRON JTMK-200L': {brand:'JOYTRON(조이트론)', verdict:'ok', reason:OK_REASON, alias:['조이트론 jtmk-200l', '조이트론 jtmk200l']},

  /* ---------- atto ---------- */
  'atto QKBD10': {brand:'atto', verdict:'no', reason:LP_REASON, alias:['아토 qkbd10']}
};

function startCompatCheck(){
  stopSwitchPreview();
  document.getElementById('homeView').classList.add('hidden');
  document.getElementById('categoryView').classList.add('hidden');
  document.getElementById('quizView').classList.add('hidden');
  document.getElementById('compatCheckView').classList.remove('hidden');
  setTopBack(true);
  window.scrollTo(0,0);
  setHash('compat');
  document.title = '호환 가능 여부 · KIDI ARCHIVE';
  setCompatMode('search');
  document.getElementById('compatSearchInput').value = '';
  renderCompatSearch('');
  // 휴대폰에서는 화면 키보드가 갑자기 올라오지 않게, 마우스 환경에서만 자동 포커스
  if(window.matchMedia('(pointer: fine)').matches){
    setTimeout(()=>document.getElementById('compatSearchInput').focus(), 200);
  }
}

const VERDICT_META = {
  ok:{label:'호환 가능'},
  warn:{label:'확인 요망'},
  no:{label:'호환 불가'}
};

/* 한글 → 영문 → 숫자 순 정렬 */
function charRank(ch){
  if(/[가-힣]/.test(ch)) return 0;
  if(/[a-zA-Z]/.test(ch)) return 1;
  if(/[0-9]/.test(ch)) return 2;
  return 3;
}
function koSort(a, b){
  const ra = charRank(a.charAt(0)), rb = charRank(b.charAt(0));
  if(ra !== rb) return ra - rb;
  return a.localeCompare(b, 'ko');
}

/* ---------- 문의 채널 (네이버 톡톡) ----------
   주소는 index.html 상단의 "문의하기" 링크(id="topEyebrow") 한 곳에서만 관리해요.
   주소를 바꿀 때는 index.html의 그 href만 고치면 모델 등록 요청에도 같이 적용돼요. */
const TALKTALK_URL = (document.getElementById('topEyebrow') || {}).href || '';

/* ---------- 키캡 커스텀 주문 링크 설정 ----------
   항목 이름별로 실제 주문 페이지 URL을 넣어두면 버튼 누를 때 그 링크로 연결돼요.
   링크가 없는 항목은 눌러도 "준비 중" 안내만 떠요. */
const CUSTOM_ORDER_URLS = {
  '승화전사': 'https://mkt.shopping.naver.com/link/696efb2c33b09901146a01d8',
  '레이저 각인': 'https://mkt.shopping.naver.com/link/696efb3e354f1231a4e06603',
};

function goCustomOrder(name){
  const url = CUSTOM_ORDER_URLS[name];
  if(url){
    window.open(url, '_blank');
  } else {
    alert(`“${name}” 커스텀 주문 페이지를 준비 중이에요. 조금만 기다려주세요!`);
  }
}

/* ---------- 클립보드 복사: 성공 여부를 돌려줌 ---------- */
function copyText(text){
  const fallback = ()=>{
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try{ ok = document.execCommand('copy'); }catch(e){ ok = false; }
    ta.remove();
    return ok;
  };
  if(navigator.clipboard && window.isSecureContext){
    return navigator.clipboard.writeText(text).then(()=>true, ()=>fallback());
  }
  return Promise.resolve(fallback());
}

/* ---------- 모델 등록 요청 ----------
   복사 → 톡톡 열기 → 결과를 검색 결과 자리에 남겨서, 톡톡에서 돌아와도 안내가 보이게 함 */
function requestModelAdd(name){
  if(!name) return;
  const box = document.querySelector('.compat-empty-actions');
  if(!TALKTALK_URL){
    alert('등록 요청 접수 채널을 준비 중이에요. 조금만 기다려주세요!');
    return;
  }
  const msg = `[KIDI ARCHIVE] 모델 등록 요청: ${name}`;
  copyText(msg).then(copied=>{
    const win = window.open(TALKTALK_URL, '_blank');
    if(win){ try{ win.opener = null; }catch(e){} }
    const safeMsg = escapeHtml(msg);
    const openLink = `<a class="btn" href="${escapeHtml(TALKTALK_URL)}" target="_blank" rel="noopener">톡톡 열기</a>`;
    const html = copied
      ? `<p class="request-status ok" role="status">요청 문구를 복사했어요. 톡톡 대화창에 붙여넣어 보내주세요.</p>`
      : `<p class="request-status warn" role="status">문구를 자동으로 복사하지 못했어요. 톡톡 대화창에 아래 문구를 직접 입력해주세요.</p>
         <p class="request-msg" translate="no">${safeMsg}</p>`;
    if(box){
      box.querySelectorAll('.request-status, .request-msg, .request-open').forEach(el=>el.remove());
      box.insertAdjacentHTML('beforeend', html + (win ? '' : `<div class="request-open">${openLink}</div>`));
    }
  });
}

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}

function renderCompatSearch(query){
  const box = document.getElementById('compatSearchResults');
  const q = query.trim().toLowerCase();

  const status = document.getElementById('compatStatus');
  if(!q){
    box.innerHTML = `<div class="compat-empty">제품명이나 브랜드를 입력해주세요.</div>`;
    if(status) status.textContent = '';
    return;
  }

  const matches = Object.keys(keyboardCompatDB)
    .filter(name => {
      if(name.toLowerCase().includes(q)) return true;
      const aliases = keyboardCompatDB[name].alias;
      return !!aliases && aliases.some(a => a.toLowerCase().includes(q));
    })
    .sort(koSort);

  if(matches.length === 0){
    const safe = escapeHtml(query.trim());
    if(status) status.textContent = '검색 결과가 없어요. 등록 요청을 보낼 수 있어요.';
    box.innerHTML = `<div class="compat-empty">
      아직 데이터가 없는 모델이에요.
      <div class="compat-empty-actions">
        <button class="btn primary" data-model="${safe}" onclick="requestModelAdd(this.dataset.model)">“${safe}” 등록 요청하기</button>
      </div>
    </div>`;
    return;
  }

  const rows = matches.map(name=>{
    const data = keyboardCompatDB[name];
    const v = VERDICT_META[data.verdict];
    return `<li class="compat-result-row">
      <div class="cr-main"><span class="compat-result-name" translate="no">${name}</span><span class="bm-badge ${data.verdict}">${v.label}</span></div>
      <p class="compat-result-reason">${data.reason}</p>
    </li>`;
  }).join('');
  box.innerHTML = `<p class="compat-count">${matches.length}개 모델</p><ul class="compat-result-list">${rows}</ul>`;
  if(status) status.textContent = `${matches.length}개 모델을 찾았어요.`;
}

/* ---------- 브랜드별 보기 ---------- */
function setCompatMode(mode){
  const isSearch = mode === 'search';
  document.getElementById('compatSearchPane').classList.toggle('hidden', !isSearch);
  document.getElementById('compatBrandPane').classList.toggle('hidden', isSearch);
  document.getElementById('tabSearch').classList.toggle('active', isSearch);
  document.getElementById('tabBrand').classList.toggle('active', !isSearch);
  document.getElementById('tabSearch').setAttribute('aria-pressed', isSearch ? 'true' : 'false');
  document.getElementById('tabBrand').setAttribute('aria-pressed', isSearch ? 'false' : 'true');
  if(!isSearch) renderCompatBrandView();
}

function renderCompatBrandView(){
  const box = document.getElementById('compatBrandResults');
  const byBrand = {};
  Object.keys(keyboardCompatDB).forEach(name=>{
    const item = keyboardCompatDB[name];
    const brand = item.brand || '기타';
    const displayName = name.startsWith(brand) ? name.slice(brand.length).trim() : name;
    if(!byBrand[brand]) byBrand[brand] = [];
    byBrand[brand].push({displayName, ...item});
  });

  const brands = Object.keys(byBrand).sort(koSort);

  const groups = brands.map((brand, i)=>{
    const models = byBrand[brand].sort((a,b)=>koSort(a.displayName, b.displayName));
    const rows = models.map(m=>`
      <div class="brand-model-row">
        <span class="bm-name" translate="no">${m.displayName}</span>
        <span class="bm-badge ${m.verdict}">${VERDICT_META[m.verdict].label}</span>
      </div>
    `).join('');
    return `
      <div class="brand-group" id="brand-${brand}" data-initial="${brandInitial(brand)}" style="order:${i}">
        <button class="brand-header" onclick="toggleBrandGroup('${brand}')">
          <span>${brand}</span>
          <span class="brand-count">${models.length}개</span>
          <span class="brand-chevron"></span>
        </button>
        <div class="brand-models">${rows}</div>
      </div>
    `;
  });
  // 웹: 3열을 각각 따로 쌓아서, 펼친 브랜드가 자기 열 안에서만 아래로 늘어나게 함
  // 모바일: 열 구분 없이 order 순서대로 1열로 보여줌 (CSS)
  const cols = [[], [], []];
  groups.forEach((g, i)=>cols[i % 3].push(g));
  box.innerHTML = cols.map(c=>`<div class="brand-col">${c.join('')}</div>`).join('');
  renderBrandIndex(brands);
}

/* ---------- 브랜드 초성·알파벳 인덱스 (연락처 앱처럼 밀어서 찾기) ---------- */
const INDEX_KO = ['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const INDEX_EN = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const CHOSEONG = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const DOUBLE_TO_SINGLE = {'ㄲ':'ㄱ','ㄸ':'ㄷ','ㅃ':'ㅂ','ㅆ':'ㅅ','ㅉ':'ㅈ'};

function brandInitial(brand){
  const ch = brand.trim().charAt(0);
  const code = ch.charCodeAt(0) - 0xAC00;
  if(code >= 0 && code <= 11171){
    const cho = CHOSEONG[Math.floor(code / 588)];
    return DOUBLE_TO_SINGLE[cho] || cho;
  }
  return /[a-z]/i.test(ch) ? ch.toUpperCase() : '#';
}

function renderBrandIndex(brands){
  const el = document.getElementById('brandIndex');
  const have = new Set(brands.map(brandInitial));
  el.innerHTML = [...INDEX_KO, ...INDEX_EN].map(l=>
    `<span data-letter="${l}" class="${have.has(l) ? '' : 'empty'}">${l}</span>`
  ).join('');
  if(!el.dataset.bound){
    el.dataset.bound = '1';
    el.addEventListener('pointerdown', e=>{ el.setPointerCapture(e.pointerId); jumpToIndexAt(e); });
    el.addEventListener('pointermove', e=>{ if(el.hasPointerCapture(e.pointerId)) jumpToIndexAt(e); });
    const end = ()=>document.getElementById('brandIndexBubble').classList.add('hidden');
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }
}

function jumpToIndexAt(e){
  e.preventDefault();
  const spans = [...document.querySelectorAll('#brandIndex span')];
  // 손가락 위치에서 가장 가까운 글자 찾기
  const span = spans.reduce((best, s)=>{
    const r = s.getBoundingClientRect();
    const d = Math.abs(e.clientY - (r.top + r.height / 2));
    return d < best.d ? {s, d} : best;
  }, {s:null, d:Infinity}).s;
  if(!span) return;
  const letters = spans.map(s=>s.dataset.letter);
  // 해당 글자로 시작하는 브랜드가 없으면 다음 글자로
  let target = null;
  for(let i = letters.indexOf(span.dataset.letter); i < letters.length && !target; i++){
    const groups = [...document.querySelectorAll(`.brand-group[data-initial="${letters[i]}"]`)];
    target = groups.sort((a,b)=>a.style.order - b.style.order)[0] || null;
  }
  const bubble = document.getElementById('brandIndexBubble');
  bubble.textContent = span.dataset.letter;
  bubble.classList.remove('hidden');
  if(!target) return;
  // 이동한 브랜드를 잠깐 강조 (목록이 짧아 스크롤이 덜 움직일 때도 위치가 보이게)
  document.querySelectorAll('.brand-group.flash').forEach(g=>{ if(g !== target) g.classList.remove('flash'); });
  target.classList.add('flash');
  clearTimeout(target._flashTimer);
  target._flashTimer = setTimeout(()=>target.classList.remove('flash'), 1200);
  const topbar = document.querySelector('.topbar');
  const offset = (topbar ? topbar.offsetHeight : 0) + 12;
  window.scrollTo({top: target.getBoundingClientRect().top + window.scrollY - offset, behavior:'instant'});
}

function toggleBrandGroup(brand){
  const el = document.getElementById('brand-' + brand);
  if(!el) return;
  const wasOpen = el.classList.contains('open');
  document.querySelectorAll('.brand-group.open').forEach(g => g.classList.remove('open'));
  if(!wasOpen) el.classList.add('open');
}

/* ---------- quiz data ---------- */
const questions = [
  {
    id:'q1', eyebrow:'01 / 06',
    title:'주로 어디서 사용하실 예정인가요?',
    options:[
      {label:'책상이 넓어서 여유있게', effects:{layout:{fullsize:2, tkl:1, '75':1}}},
      {label:'책상이 좁거나 들고 다닐 일이 많음', effects:{layout:{'60':2, '65':1, '40':1}}}
    ]
  },
  {
    id:'q2', eyebrow:'02 / 06',
    title:'숫자패드(넘패드)를 자주 쓰시나요?',
    options:[
      {label:'네, 숫자 많이 입력해요', effects:{layout:{fullsize:2, tkl:1}}},
      {label:'아니요, 거의 안 써요', effects:{layout:{'65':1, '60':1}}}
    ]
  },
  {
    id:'q3', eyebrow:'03 / 06',
    title:'타이핑할 때 소리는 어떤 게 좋으세요?',
    options:[
      {label:'조용한 게 좋아요', effects:{sw:{linear:2}}},
      {label:'상관없어요', effects:{sw:{tactile:2}}},
      {label:'경쾌한 소리가 좋아요', effects:{sw:{clicky:2}}}
    ]
  },
  {
    id:'q4', eyebrow:'04 / 06',
    title:'손끝에 느껴지는 감각은요?',
    options:[
      {label:'끝까지 부드럽게 눌리는 느낌', effects:{sw:{linear:1}}},
      {label:'누를 때 턱 걸리는 느낌이 있으면 좋음', effects:{sw:{tactile:1, clicky:1}}}
    ]
  },
  {
    id:'q5', eyebrow:'05 / 06',
    title:'키캡을 눌렀을 때 손끝 느낌은?',
    options:[
      {label:'낮고 평평한 게 좋음', effects:{profile:{CHERRY:2, OEM:1}}},
      {label:'손끝을 오목하게 감싸는 느낌', effects:{profile:{SA:2, MDA:1}}},
      {label:'높고 또렷한 타건감', effects:{profile:{XDA:2, MOA:1}}}
    ]
  },
  {
    id:'q6', eyebrow:'06 / 06',
    title:'키보드 입문 정도는요?',
    options:[
      {label:'이번이 처음이에요', effects:{drive:{'기계식':2}}},
      {label:'이미 하나 이상 써봤어요', effects:{drive:{'기계식':1, '광축':1, '정전용량 무접점':1}}}
    ]
  }
];

// R1~R4 (참고용 상대 높이, 실측 스펙 아님)
const profileRowHeights = {
  CHERRY:[5,6,7,7], OEM:[6,7,8,8], MAO:[6,6,7,7], SA:[10,12,13,12],
  MDA:[9,9,9,9], MOA:[7,8,8,7], XDA:[8,8,8,8], CBSA:[9,10,11,10]
};

let current = 0;
let answers = {};
let scores = { layout:{}, sw:{}, profile:{}, drive:{} };

function startQuiz(){
  stopSwitchPreview();
  document.getElementById('homeView').classList.add('hidden');
  document.getElementById('categoryView').classList.add('hidden');
  document.getElementById('compatCheckView').classList.add('hidden');
  document.getElementById('quizView').classList.remove('hidden');
  setTopBack(true);
  window.scrollTo(0,0);
  setHash('quiz');
  document.title = '나에게 맞는 조합 찾기 · KIDI ARCHIVE';
  renderQuestion();
}

function resetQuiz(){
  current = 0; answers = {}; scores = { layout:{}, sw:{}, profile:{}, drive:{} };
  document.getElementById('resultWrap').classList.add('hidden');
  document.getElementById('questionsWrap').classList.remove('hidden');
  renderQuestion();
  window.scrollTo(0,0);
}

function renderQuestion(moveFocus){
  const q = questions[current];
  const wrap = document.getElementById('questionsWrap');
  const filledDots = Array.from({length:questions.length}, (_,i)=>
    `<div class="dot ${i<=current?'filled':''}"></div>`).join('');
  const progressLabel = `${questions.length}개 질문 중 ${current+1}번째`;

  wrap.innerHTML = `
    <div class="progress" role="progressbar" aria-label="${progressLabel}" aria-valuemin="1" aria-valuemax="${questions.length}" aria-valuenow="${current+1}">${filledDots}</div>
    <div class="q-card">
      <h1 class="q-title" id="qTitle" tabindex="-1">${q.title}</h1>
      <div id="optsWrap">
        ${q.options.map((o,i)=>`
          <button class="opt ${answers[q.id]===i?'selected':''}" onclick="selectOpt(${i})">${o.label}</button>
        `).join('')}
      </div>
      <div class="quiz-nav">
        <button onclick="prevQ()" ${current===0?'disabled':''}><span class="chev left" aria-hidden="true"></span> 이전</button>
      </div>
    </div>
  `;
  if(moveFocus){ const t = document.getElementById('qTitle'); if(t) t.focus({preventScroll:true}); }
}

function computeScores(){
  scores = { layout:{}, sw:{}, profile:{}, drive:{} };
  questions.forEach(q=>{
    const i = answers[q.id];
    if(i===undefined) return;
    const eff = q.options[i].effects;
    for(const cat in eff){
      for(const key in eff[cat]){
        scores[cat][key] = (scores[cat][key]||0) + eff[cat][key];
      }
    }
  });
}

function selectOpt(i){
  const q = questions[current];
  answers[q.id] = i;
  renderQuestion(); // instant highlight
  const picked = document.querySelectorAll('#optsWrap .opt')[i]; if(picked) picked.focus({preventScroll:true});
  setTimeout(()=>{
    computeScores();
    if(current < questions.length-1){
      current++;
      renderQuestion(true);
    } else {
      showResult();
    }
  }, 280);
}

function prevQ(){ if(current>0){ current--; renderQuestion(true); } }

function top2(obj, fallbackList){
  let entries = Object.entries(obj);
  fallbackList.forEach(f=>{ if(!obj[f]) entries.push([f,0]); });
  entries.sort((a,b)=>b[1]-a[1]);
  return entries.slice(0,2).map(e=>e[0]);
}

function profileRowsSvg(name, colorVar){
  const rows = profileRowHeights[name] || [7,8,8,9];
  const barW=20, gap=8, scale=3.2, baseY=48;
  const color = `var(${colorVar||'--accent'})`;
  let bars = '', labels = '';
  rows.forEach((h,i)=>{
    const x = i*(barW+gap);
    const barH = h*scale;
    const y = baseY - barH;
    bars += `<rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="3" fill="none" stroke="${color}" stroke-width="2"/>`;
    labels += `<text x="${x+barW/2}" y="${baseY+16}" font-size="9" fill="var(--paper-dim)" text-anchor="middle" font-family="'Space Grotesk',monospace">R${i+1}</text>`;
  });
  const width = rows.length*(barW+gap)-gap;
  return `<svg width="${width}" height="${baseY+22}" viewBox="0 0 ${width} ${baseY+22}">${bars}${labels}</svg>`;
}

function showResult(){
  document.getElementById('questionsWrap').classList.add('hidden');
  const rw = document.getElementById('resultWrap');
  rw.classList.remove('hidden');

  const layouts = top2(scores.layout, ['65','60']);
  const sws = top2(scores.sw, ['tactile','linear']);
  const profiles = top2(scores.profile, ['OEM','CHERRY']);
  const drives = top2(scores.drive, ['기계식']);

  const layoutLabel = {fullsize:'풀사이즈', tkl:'TKL', '75':'75%', '65':'65%', '60':'60%', '40':'40%'};
  const swLabel = {linear:'리니어', tactile:'택타일', clicky:'클릭'};
  const swVar = {linear:'--linear', tactile:'--tactile', clicky:'--clicky'};

  const cards = [0].map(rank=>{
    const layout = layoutLabel[layouts[rank]] || layouts[rank];
    const sw = sws[rank];
    const profile = profiles[rank];
    const drive = drives[Math.min(rank, drives.length-1)];
    lastResult = { drive, layout, sw: swLabel[sw], profile };
    return `
      <div class="result-card">
        <div class="result-grid">
          <div class="result-item"><div class="label">키보드 종류</div>${resultLink('drive', drive, drive, '키보드')}</div>
          <div class="result-item"><div class="label">배열</div>${resultLink('layout', layout, layout, '키보드')}</div>
          <div class="result-item"><div class="label">스위치</div>${resultLink('sw', swLabel[sw], swLabel[sw], '스위치', swVar[sw])}</div>
          <div class="result-item"><div class="label">프로파일</div>${resultLink('profile', profile, profile, '키캡')}</div>
        </div>
        <div class="profile-viz">
          ${photoSlot(profile)}
        </div>
      </div>
      <p class="result-hint">항목을 누르면 자세한 설명으로 이동해요.</p>
    `;
  }).join('');

  document.getElementById('resultCards').innerHTML = cards;
  const rt = document.getElementById('resultTitle'); if(rt) rt.focus({preventScroll:true});
}

let lastResult = null;

/* ---------- 결과 항목 → 카테고리 이동 ---------- */
function resultLink(kind, value, text, where, colorVar){
  const style = colorVar ? ` style="color:var(${colorVar})"` : '';
  const cat = {drive:'keyboard', layout:'keyboard', sw:'switch', profile:'keycap'}[kind];
  return `<a class="value value-link"${style} href="#${cat}" data-jump-kind="${kind}" data-jump-value="${escapeHtml(value)}" aria-label="${text}, ${where} 화면에서 자세히 보기">${text}<span class="chev" aria-hidden="true"></span></a>`;
}
// 결과에 쓰는 이름 → 카테고리 화면의 카드 이름
const RESULT_LAYOUT_ITEM = {'풀사이즈':'108키 · 풀사이즈', 'TKL':'87키 · TKL', '60%':'60% · 61키'};
function goToResultItem(kind, value){
  const cat = {drive:'keyboard', layout:'keyboard', sw:'switch', profile:'keycap'}[kind];
  if(!cat) return;
  showCategory(cat);
  let el = null;
  if(kind === 'sw'){
    toggleVariantPanel(value);
    const toggle = document.querySelector(`.variant-toggle[data-type="${value}"]`);
    el = toggle ? toggle.closest('.switch-card') : null;
  } else {
    const name = kind === 'layout' ? (RESULT_LAYOUT_ITEM[value] || value) : value;
    el = [...document.querySelectorAll('#categoryContent [data-item]')].find(e=>e.dataset.item === name) || null;
  }
  if(!el) return;
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  requestAnimationFrame(()=>{
    el.scrollIntoView({block:'center', inline:'center', behavior: smooth ? 'smooth' : 'auto'});
    el.setAttribute('tabindex', '-1');
    el.focus({preventScroll:true});
    el.classList.add('jump-flash');
    clearTimeout(el._flashTimer);
    el._flashTimer = setTimeout(()=>el.classList.remove('jump-flash'), 1800);
  });
}

let html2canvasLoadPromise = null;
function loadHtml2Canvas(){
  if(window.html2canvas) return Promise.resolve();
  if(html2canvasLoadPromise) return html2canvasLoadPromise;
  html2canvasLoadPromise = new Promise((resolve, reject)=>{
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('load failed'));
    document.head.appendChild(s);
  });
  return html2canvasLoadPromise;
}

function saveResultImage(){
  const el = document.querySelector('#resultCards .result-card');
  if(!el) return;
  loadHtml2Canvas().then(()=>{
    const panelColor = getComputedStyle(document.documentElement).getPropertyValue('--panel').trim();
    return window.html2canvas(el, { backgroundColor: panelColor, scale: 2 });
  }).then(canvas=>{
    const link = document.createElement('a');
    link.download = 'kidi-archive-result.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }).catch(()=>{
    alert('이미지 저장에 실패했어요. 스크린샷으로 저장해주세요!');
  });
}

/* 페이지 로드시 현재 URL 해시에 맞는 화면으로 진입 (링크 공유·새로고침 대응) */
routeFromHash();