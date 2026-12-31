/* KIDI WORLD — 스위치 소리와 저장 (연구소·플레이룸·게임이 같이 씀)
   data/switches.js 다음에 불러와요.

   저장 위치 (이 브라우저에만, 로그인 없음)
   - kidiLab.layout   연구소에서 '저장'한 키 배치 {v:2, base:스위치id, keys:{KeyA:스위치id…}, savedAt}
                      ← 연구소만 씀. 플레이룸에서 소리를 잠깐 바꿔도 덮어쓰지 않아요.
   - kidiPlay.setting 플레이룸에서 지금 쓰는 소리 {mode:'single', id} | {mode:'random'} | {mode:'lab'}
   - kidiWorld.volume 음량 0~100
   타이핑한 글은 저장하지 않아요. */
(function(){
  const store = {
    get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } },
    set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  };
  const DEFAULT_ID = 'outemu-peach-v3';
  const byId = id => window.kidiSwitch(id);
  const withSound = () => window.KIDI_SWITCHES.filter(s => s.sound);

  /* ---------- 소리 ---------- */
  const Ctx = window.AudioContext || window.webkitAudioContext;
  let ctx = null, master = null;
  let volume = store.get('kidiWorld.volume');
  if(typeof volume !== 'number') volume = 70;
  const buffers = {}, loading = {}, lastIndex = {};

  function audio(){
    if(!ctx){
      ctx = new Ctx();
      master = ctx.createGain();
      master.gain.value = curve(volume);
      master.connect(ctx.destination);
    }
    return ctx;
  }
  const curve = v => (v / 100) ** 1.6;      // 귀에 자연스럽게 들리는 곡선

  function load(id){
    const s = byId(id);
    if(!s || !s.sound) return Promise.resolve([]);
    if(buffers[id]) return Promise.resolve(buffers[id]);
    if(loading[id]) return loading[id];
    const c = audio();
    loading[id] = Promise.all(Array.from({length:s.sound.count}, (_, i) =>
      fetch(`${s.sound.dir}/${i + 1}.wav`)
        .then(r => r.arrayBuffer())
        .then(b => new Promise((ok, no) => c.decodeAudioData(b, ok, no)))
    )).then(list => (buffers[id] = list))
      .catch(() => { delete loading[id]; return []; });
    return loading[id];
  }
  function playNow(id){
    const list = buffers[id];
    if(!list || !list.length) return false;
    const c = audio();
    if(c.state === 'suspended') c.resume();
    // 같은 소리가 연달아 나오지 않게
    let i = Math.floor(Math.random() * list.length);
    if(list.length > 1 && i === lastIndex[id]) i = (i + 1) % list.length;
    lastIndex[id] = i;
    const src = c.createBufferSource();
    src.buffer = list[i];
    src.playbackRate.value = 0.97 + Math.random() * 0.06;   // 아주 살짝 높낮이 변화
    src.connect(master);
    src.start();
    return true;
  }
  /* 바로 칠 수 있으면 바로, 아직 못 불러왔으면 불러온 뒤 한 번 (카드 눌러 듣기용) */
  function play(id, {wait = false} = {}){
    if(playNow(id)) return Promise.resolve(true);
    const p = load(id);
    if(!wait) return Promise.resolve(false);   // 타자 칠 때는 늦게 울리면 어색해서 이번 한 번은 건너뜀
    return p.then(() => playNow(id));
  }
  function setVolume(v){
    volume = v;
    if(master) master.gain.value = curve(v);
    store.set('kidiWorld.volume', v);
  }
  // 휴대폰 브라우저는 첫 터치 때 소리를 켜야 해요
  const unlock = () => { audio(); if(ctx.state === 'suspended') ctx.resume(); };
  addEventListener('pointerdown', unlock, {once:true, capture:true});
  addEventListener('keydown', unlock, {once:true, capture:true});

  /* ---------- 키 배치 ---------- */
  function savedLayout(){
    const l = store.get('kidiLab.layout');
    if(!l || l.v !== 2 || !byId(l.base)) return null;
    const keys = {};
    for(const [code, id] of Object.entries(l.keys || {})) if(byId(id)) keys[code] = id;
    return {v:2, base:l.base, keys, savedAt:l.savedAt || 0};
  }
  function saveLayout(layout){
    store.set('kidiLab.layout', {v:2, base:layout.base, keys:layout.keys, savedAt:Date.now()});
  }
  const idFor = (layout, code) => (code && layout.keys[code]) || layout.base;
  const randomId = () => { const l = withSound(); return l[Math.floor(Math.random() * l.length)].id; };

  window.KidiSound = {load, play, playNow, setVolume, get volume(){ return volume; }};
  window.KidiStore = {get:store.get, set:store.set, savedLayout, saveLayout, idFor, randomId, DEFAULT_ID, withSound};
})();
