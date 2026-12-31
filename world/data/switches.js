/* KIDI WORLD — 공통 스위치 목록 (모든 콘텐츠가 이 파일 하나를 같이 써요)

   ■ 스위치를 더하거나 고칠 때
   - id: 한 번 정하면 바꾸지 않아요. 저장한 키 배치가 id로 기억돼요. (목록 순서는 바꿔도 괜찮아요)
   - name: 키디아카이브와 같은 정확한 이름. 이름과 버전을 임의로 합치지 않아요.
   - brand / product: 화면에 나눠 보여 줄 브랜드와 제품명
   - badge: 제품명 옆 작은 표시 (예: 방진축)
   - type: linear(리니어) · tactile(택타일) · click(클릭)
   - silent: 저소음이면 true → '저소음' 필터와 원래 타입 필터 둘 다에 나와요
   - color: 키 아래 짧은 밑줄 색
   - photo: 실물 사진 경로
   - sound: 한 번 누른 타건음 폴더(dir)와 개수(count). 파일 이름은 1.wav, 2.wav … 
            음원을 바꿀 때는 같은 이름으로 덮어쓰면 돼요. 없으면 null
   - specs: 확인된 스펙만 [항목, 값]. 모르는 값은 넣지 않아요.
   - url: 제품별 구매 주소. 아직 보류라 비워 둠 → 비어 있으면 '상품 보러 가기' 버튼이 안 보여요.
*/
window.KIDI_SWITCHES = [
 {
  "id": "outemu-blue",
  "name": "오테뮤 청축",
  "brand": "오테뮤",
  "product": "청축",
  "badge": "",
  "type": "click",
  "silent": false,
  "color": "#3D7BE0",
  "photo": "../images/Outemu Blue.png",
  "sound": {
   "dir": "../audio/hits/outemu-blue",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "3핀"
   ],
   [
    "작동압",
    "50±10gf"
   ],
   [
    "구분압",
    "60gf"
   ],
   [
    "입력 지점",
    "2.2±0.6mm"
   ],
   [
    "총 이동거리",
    "4.0mm"
   ]
  ],
  "url": ""
 },
 {
  "id": "outemu-blue-dustproof",
  "name": "오테뮤 청축 (방진축)",
  "brand": "오테뮤",
  "product": "청축",
  "badge": "방진축",
  "type": "click",
  "silent": false,
  "color": "#2B4F9A",
  "photo": "../images/Outemu Dustproof Blue.png",
  "sound": {
   "dir": "../audio/hits/outemu-dustproof-blue",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "3핀"
   ],
   [
    "작동압",
    "50±10gf"
   ],
   [
    "구분압",
    "60gf"
   ],
   [
    "입력 지점",
    "2.2±0.6mm"
   ],
   [
    "총 이동거리",
    "4.0mm"
   ]
  ],
  "url": ""
 },
 {
  "id": "outemu-red",
  "name": "오테뮤 적축",
  "brand": "오테뮤",
  "product": "적축",
  "badge": "",
  "type": "linear",
  "silent": false,
  "color": "#E0483D",
  "photo": "../images/Outemu Red.png",
  "sound": {
   "dir": "../audio/hits/outemu-red",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "3핀"
   ],
   [
    "작동압",
    "45±10gf"
   ],
   [
    "구분압",
    "60gf"
   ],
   [
    "입력 지점",
    "2.0±0.6mm"
   ],
   [
    "총 이동거리",
    "4.0mm"
   ]
  ],
  "url": ""
 },
 {
  "id": "outemu-brown",
  "name": "오테뮤 갈축",
  "brand": "오테뮤",
  "product": "갈축",
  "badge": "",
  "type": "tactile",
  "silent": false,
  "color": "#9A6236",
  "photo": "../images/Outemu Brown.png",
  "sound": {
   "dir": "../audio/hits/outemu-brown",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "3핀"
   ],
   [
    "작동압",
    "45±10gf"
   ],
   [
    "구분압",
    "65gf"
   ],
   [
    "입력 지점",
    "2.0±0.6mm"
   ],
   [
    "총 이동거리",
    "4.0mm"
   ]
  ],
  "url": ""
 },
 {
  "id": "outemu-peach-v3",
  "name": "오테뮤 피치 V3",
  "brand": "오테뮤",
  "product": "피치 V3",
  "badge": "",
  "type": "linear",
  "silent": true,
  "color": "#F2978A",
  "photo": "../images/Outemu Peach V3.png",
  "sound": {
   "dir": "../audio/hits/outemu-peach-v3",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "5핀"
   ],
   [
    "작동압",
    "40±10gf"
   ],
   [
    "구분압",
    "50±10gf"
   ],
   [
    "입력 지점",
    "2.0±0.6mm"
   ],
   [
    "총 이동거리",
    "3.3mm"
   ]
  ],
  "url": ""
 },
 {
  "id": "outemu-lime-v3",
  "name": "오테뮤 라임 V3",
  "brand": "오테뮤",
  "product": "라임 V3",
  "badge": "",
  "type": "tactile",
  "silent": true,
  "color": "#9DC23A",
  "photo": "../images/Outemu Lime V3.png",
  "sound": {
   "dir": "../audio/hits/outemu-lime-v3",
   "count": 8,
   "note": "원본 녹음 잡음이 커서 소리가 흐릴 수 있음"
  },
  "specs": [
   [
    "핀",
    "5핀"
   ],
   [
    "작동압",
    "35±10gf"
   ],
   [
    "구분압",
    "50±10gf"
   ],
   [
    "입력 지점",
    "1.8±0.6mm"
   ],
   [
    "총 이동거리",
    "3.3mm"
   ]
  ],
  "url": ""
 },
 {
  "id": "kailh-box-v2-brown",
  "name": "카일 BOX V2 갈축",
  "brand": "카일",
  "product": "BOX V2 갈축",
  "badge": "",
  "type": "tactile",
  "silent": false,
  "color": "#6E4126",
  "photo": "../images/Kailh BOX V2 Brown.png",
  "sound": {
   "dir": "../audio/hits/kailh-box-v2-brown",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "5핀"
   ],
   [
    "작동압",
    "45gf"
   ],
   [
    "구분압",
    "68gf"
   ],
   [
    "입력 지점",
    "1.8±0.4mm"
   ],
   [
    "총 이동거리",
    "3.6±0.3mm"
   ]
  ],
  "url": ""
 },
 {
  "id": "kailh-marshmallow-tactile",
  "name": "카일 마시멜로우 택타일",
  "brand": "카일",
  "product": "마시멜로우 택타일",
  "badge": "",
  "type": "tactile",
  "silent": false,
  "color": "#F2A9C8",
  "photo": "../images/Kailh Marshmallow Tactile.png",
  "sound": {
   "dir": "../audio/hits/kailh-marshmallow-tactile",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "5핀"
   ],
   [
    "작동압",
    "38±10gf"
   ],
   [
    "구분압",
    "55±10gf"
   ],
   [
    "입력 지점",
    "2.0±0.4mm"
   ],
   [
    "총 이동거리",
    "3.4±0.3mm"
   ]
  ],
  "url": ""
 },
 {
  "id": "kailh-box-v2-white",
  "name": "카일 BOX V2 백축",
  "brand": "카일",
  "product": "BOX V2 백축",
  "badge": "",
  "type": "click",
  "silent": false,
  "color": "#B7C0CE",
  "photo": "../images/Kailh BOX V2 White.png",
  "sound": {
   "dir": "../audio/hits/kailh-box-v2-white",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "5핀"
   ],
   [
    "작동압",
    "45gf"
   ],
   [
    "구분압",
    "55gf"
   ],
   [
    "입력 지점",
    "1.8±0.4mm"
   ],
   [
    "총 이동거리",
    "3.6±0.3mm"
   ]
  ],
  "url": ""
 },
 {
  "id": "kailh-marshmallow-click",
  "name": "카일 마시멜로우 클릭",
  "brand": "카일",
  "product": "마시멜로우 클릭",
  "badge": "",
  "type": "click",
  "silent": false,
  "color": "#B996E6",
  "photo": "../images/Kailh Marshmallow Click.png",
  "sound": {
   "dir": "../audio/hits/kailh-marshmallow-click",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "5핀"
   ],
   [
    "작동압",
    "50±10gf"
   ],
   [
    "구분압",
    "55±10gf"
   ],
   [
    "입력 지점",
    "1.8±0.4mm"
   ],
   [
    "총 이동거리",
    "3.6±0.3mm"
   ]
  ],
  "url": ""
 },
 {
  "id": "kailh-box-navy",
  "name": "카일 BOX 네이비축",
  "brand": "카일",
  "product": "BOX 네이비축",
  "badge": "",
  "type": "click",
  "silent": false,
  "color": "#1F3A6B",
  "photo": "../images/Kailh BOX Navy.png",
  "sound": {
   "dir": "../audio/hits/kailh-box-navy",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "3핀"
   ],
   [
    "작동압",
    "65±15gf"
   ],
   [
    "구분압",
    "95±15gf"
   ],
   [
    "입력 지점",
    "1.8±0.3mm"
   ],
   [
    "총 이동거리",
    "3.6+0/-0.3mm"
   ]
  ],
  "url": ""
 },
 {
  "id": "kailh-box-jade",
  "name": "카일 BOX 제이드축",
  "brand": "카일",
  "product": "BOX 제이드축",
  "badge": "",
  "type": "click",
  "silent": false,
  "color": "#2E9E77",
  "photo": "../images/Kailh BOX Jade.png",
  "sound": {
   "dir": "../audio/hits/kailh-box-jade",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "3핀"
   ],
   [
    "작동압",
    "50±15gf"
   ],
   [
    "구분압",
    "75±15gf"
   ],
   [
    "입력 지점",
    "1.8±0.3mm"
   ],
   [
    "총 이동거리",
    "3.6+0/-0.3mm"
   ]
  ],
  "url": ""
 },
 {
  "id": "kailh-box-v2-red",
  "name": "카일 BOX V2 적축",
  "brand": "카일",
  "product": "BOX V2 적축",
  "badge": "",
  "type": "linear",
  "silent": false,
  "color": "#A8302A",
  "photo": "../images/Kailh BOX V2 Red.png",
  "sound": {
   "dir": "../audio/hits/kailh-box-v2-red",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "5핀"
   ],
   [
    "작동압",
    "40gf"
   ],
   [
    "구분압",
    "50gf"
   ],
   [
    "입력 지점",
    "1.8±0.4mm"
   ],
   [
    "총 이동거리",
    "3.6±0.3mm"
   ]
  ],
  "url": ""
 },
 {
  "id": "gateron-brown-pro-3",
  "name": "게이트론 갈축 Pro 3.0",
  "brand": "게이트론",
  "product": "갈축 Pro 3.0",
  "badge": "",
  "type": "tactile",
  "silent": false,
  "color": "#C78F55",
  "photo": "../images/Gateron Brown Pro 3.0.png",
  "sound": {
   "dir": "../audio/hits/gateron-brown-pro-3-0",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "3핀"
   ],
   [
    "작동압",
    "60±15gf"
   ],
   [
    "입력 지점",
    "2.3±0.6mm"
   ],
   [
    "총 이동거리",
    "4.0mm (max)"
   ]
  ],
  "url": ""
 },
 {
  "id": "gateron-blue-pro-3",
  "name": "게이트론 청축 Pro 3.0",
  "brand": "게이트론",
  "product": "청축 Pro 3.0",
  "badge": "",
  "type": "click",
  "silent": false,
  "color": "#74B6F0",
  "photo": "../images/Gateron Blue Pro 3.0.png",
  "sound": {
   "dir": "../audio/hits/gateron-blue-pro-3-0",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "3핀"
   ],
   [
    "작동압",
    "60±15gf"
   ],
   [
    "입력 지점",
    "2.3±0.6mm"
   ],
   [
    "총 이동거리",
    "4.0mm (max)"
   ]
  ],
  "url": ""
 },
 {
  "id": "gateron-white-pro-3",
  "name": "게이트론 백축 Pro 3.0",
  "brand": "게이트론",
  "product": "백축 Pro 3.0",
  "badge": "",
  "type": "linear",
  "silent": false,
  "color": "#DCD6C8",
  "photo": "../images/Gateron White Pro 3.0.png",
  "sound": {
   "dir": "../audio/hits/gateron-white-pro-3-0",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "3핀"
   ],
   [
    "스프링",
    "더블 스프링"
   ],
   [
    "작동압",
    "38±15gf"
   ],
   [
    "입력 지점",
    "2.0±0.6mm"
   ],
   [
    "총 이동거리",
    "4.0mm (max)"
   ]
  ],
  "url": ""
 },
 {
  "id": "gateron-silver-pro-3",
  "name": "게이트론 은축 Pro 3.0 (방진축)",
  "brand": "게이트론",
  "product": "은축 Pro 3.0",
  "badge": "방진축",
  "type": "linear",
  "silent": false,
  "color": "#98A2AD",
  "photo": "../images/Gateron Silver Pro 3.0.png",
  "sound": {
   "dir": "../audio/hits/gateron-silver-pro-3-0",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "3핀"
   ],
   [
    "스프링",
    "더블 스프링"
   ],
   [
    "작동압",
    "45±15gf"
   ],
   [
    "입력 지점",
    "1.2±0.6mm"
   ],
   [
    "총 이동거리",
    "3.4mm (max)"
   ]
  ],
  "url": ""
 },
 {
  "id": "gateron-red-pro-3",
  "name": "게이트론 홍축 Pro 3.0",
  "brand": "게이트론",
  "product": "홍축 Pro 3.0",
  "badge": "",
  "type": "linear",
  "silent": false,
  "color": "#F27C84",
  "photo": "../images/Gateron Red Pro 3.0.png",
  "sound": {
   "dir": "../audio/hits/gateron-red-pro-3-0",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "3핀"
   ],
   [
    "작동압",
    "45±15gf"
   ],
   [
    "입력 지점",
    "2.0±0.6mm"
   ],
   [
    "총 이동거리",
    "4.0mm (max)"
   ]
  ],
  "url": ""
 },
 {
  "id": "gateron-yellow-pro-3",
  "name": "게이트론 황축 Pro 3.0",
  "brand": "게이트론",
  "product": "황축 Pro 3.0",
  "badge": "",
  "type": "linear",
  "silent": false,
  "color": "#F2C230",
  "photo": "../images/Gateron Yellow Pro 3.0.png",
  "sound": {
   "dir": "../audio/hits/gateron-yellow-pro-3-0",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "3핀"
   ],
   [
    "스프링",
    "더블 스프링"
   ],
   [
    "작동압",
    "50±15gf"
   ],
   [
    "입력 지점",
    "2.0±0.6mm"
   ],
   [
    "총 이동거리",
    "4.0mm (max)"
   ]
  ],
  "url": ""
 },
 {
  "id": "gateron-yellow-pro-2",
  "name": "게이트론 황축 Pro 2.0",
  "brand": "게이트론",
  "product": "황축 Pro 2.0",
  "badge": "",
  "type": "linear",
  "silent": false,
  "color": "#C29A1E",
  "photo": "../images/Gateron Yellow Pro 2.0.png",
  "sound": {
   "dir": "../audio/hits/gateron-yellow-pro-2-0",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "3핀"
   ],
   [
    "작동압",
    "50±15gf"
   ],
   [
    "입력 지점",
    "2.0±0.6mm"
   ],
   [
    "총 이동거리",
    "4.0mm (max)"
   ]
  ],
  "url": ""
 },
 {
  "id": "ttc-ice-frozen-v2",
  "name": "TTC 아이스프로즌 V2",
  "brand": "TTC",
  "product": "아이스프로즌 V2",
  "badge": "",
  "type": "linear",
  "silent": true,
  "color": "#79CFDD",
  "photo": "../images/TTC Ice Frozen V2.png",
  "sound": {
   "dir": "../audio/hits/ttc-ice-frozen-v2",
   "count": 8
  },
  "specs": [
   [
    "핀",
    "3핀"
   ],
   [
    "작동압",
    "39gf"
   ],
   [
    "구분압",
    "43gf"
   ],
   [
    "입력 지점",
    "2.0mm"
   ],
   [
    "총 이동거리",
    "3.5mm"
   ]
  ],
  "url": ""
 }
];

window.KIDI_TYPES = {linear:'리니어', tactile:'택타일', click:'클릭'};
window.KIDI_BRANDS = ['오테뮤','카일','게이트론','TTC'];
/* 화면에 보일 타입 이름 (예: 저소음 리니어) */
window.kidiTypeLabel = s => (s.silent ? '저소음 ' : '') + window.KIDI_TYPES[s.type];
window.kidiSwitch = id => window.KIDI_SWITCHES.find(s => s.id === id) || null;
