/* KIDI WORLD — 타건 플레이룸
   - 짧은 문장을 따라 치면 키를 누를 때마다 고른 스위치의 타건음이 나요.
   - 타수·순위 같은 기록은 일부러 보여주지 않아요.

   저장 위치 (브라우저 localStorage)
   - kidiLab.applied : 스위치 연구소에서 마지막으로 적용한 설정 {setting, at}  ← 연구소가 씀
   - kidiLab.presets : 연구소에 저장한 설정 목록 [{name, setting}]          ← 연구소가 씀
   - kidiPlay.setting: 플레이룸에서 마지막으로 고른 설정 {setting, at}       ← 여기서만 씀 (연구소 저장본은 건드리지 않음)
   - kidiPlay.volume : 음량 0~100

   setting 모양
   - {mode:'all',  switch:'오테뮤 피치 V3'}          모든 키가 같은 스위치
   - {mode:'random'}                                키마다 다른 스위치 (랜덤)
   - {mode:'keys', base:'…', keys:{KeyA:'…', …}}     키별로 정한 스위치 (연구소에서 만듦)
*/
(function(){
  const MANIFEST_URL = '../audio/hits/manifest.json';
  const DEFAULT_SWITCH = '오테뮤 피치 V3';

  const SENTENCES = [
    '별이 빛나는 밤에 작은 소리를 듣는다.',
    '창밖으로 따뜻한 바람이 분다.',
    '오늘은 천천히 걸어도 괜찮아.',
    '고양이가 책상 위에서 낮잠을 잔다.',
    '따뜻한 차 한 잔을 옆에 두었다.',
    '비 오는 날에는 창문 소리가 좋다.',
    '작은 화분에 새 잎이 돋아났다.',
    '키보드 소리가 방 안을 채운다.',
    '노란 불빛 아래에서 책을 읽는다.',
    '구름이 천천히 흘러간다.',
    '좋아하는 노래를 작게 틀어 둔다.',
    '새벽 공기는 조금 차갑다.',
    '오늘 할 일을 하나씩 적어 본다.',
    '주머니 속에 사탕 하나가 있었다.',
    '바다 냄새가 나는 바람이 불었다.',
    '달이 지붕 위에 걸려 있다.',
    '연필 끝을 뾰족하게 깎았다.',
    '햇살이 책상 끝까지 들어왔다.',
    '조용한 오후에 편지를 쓴다.',
    '작은 소리에도 마음이 편해진다.',
    '골목 끝에서 빵 굽는 냄새가 난다.',
    '눈이 소복소복 쌓이는 밤이다.',
    '하루의 끝에 이불을 덮는다.',
    '가로등 불빛이 하나둘 켜진다.',
    '오래된 사진을 꺼내 보았다.',
    '내일은 조금 더 일찍 일어나야지.',
    '창가에 앉아 노을을 바라본다.',
    '빗방울이 유리창을 두드린다.',
    '고양이가 꼬리를 살랑 흔든다.',
    '오늘도 수고했어, 푹 쉬자.'
  ];

  const $ = id => document.getElementById(id);
  const sentenceEl = $('sentence'), input = $('typeInput');
  const switchSelect = $('switchSelect'), presetSelect = $('presetSelect');
  const nowEl = $('nowSwitch'), volume = $('volume'), volumeValue = $('volumeValue');

  const store = {
    get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } },
    set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  };

  /* ---------- 소리 ---------- */
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx();
  const master = ctx.createGain(); master.connect(ctx.destination);
  let manifest = {};
  const buffers = {};      // 스위치 이름 → AudioBuffer[]
  const loading = {};

  function load(name){
    if(buffers[name]) return Promise.resolve(buffers[name]);
    if(loading[name]) return loading[name];
    const m = manifest[name];
    if(!m) return Promise.resolve([]);
    loading[name] = Promise.all(Array.from({length:m.count}, (_, i) =>
      fetch(`../${m.dir}/${i+1}.wav`).then(r => r.arrayBuffer()).then(b => new Promise((ok, no) => ctx.decodeAudioData(b, ok, no)))
    )).then(list => (buffers[name] = list));
    return loading[name];
  }
  function play(name){
    const list = buffers[name];
    if(!list || !list.length){ load(name); return; }   // 아직 안 불러왔으면 이번 타건은 조용히 넘어감
    if(ctx.state === 'suspended') ctx.resume();
    const src = ctx.createBufferSource();
    src.buffer = list[Math.floor(Math.random() * list.length)];
    src.playbackRate.value = 0.97 + Math.random() * 0.06;  // 같은 소리 반복이 어색하지 않게 아주 살짝 높낮이 변화
    src.connect(master);
    src.start();
  }
  function setVolume(v){
    volume.value = v; volumeValue.textContent = v + '%';
    master.gain.value = (v / 100) ** 1.6;                 // 귀에 자연스럽게 들리도록 곡선
    store.set('kidiPlay.volume', v);
  }

  /* ---------- 스위치 설정 ---------- */
  let setting = null;
  let randomMap = {};          // 전체 랜덤일 때: 키 → 스위치

  const names = () => Object.keys(manifest);
  const pickRandom = () => { const n = names(); return n[Math.floor(Math.random() * n.length)]; };

  function switchFor(code){
    if(!setting) return null;
    if(setting.mode === 'all') return setting.switch;
    if(setting.mode === 'keys') return (code && setting.keys && setting.keys[code]) || setting.base || DEFAULT_SWITCH;
    // random: 실제 키를 알 수 있으면 키마다 고정, 모를 때(모바일 자판 등)는 칠 때마다 랜덤
    if(!code) return pickRandom();
    return randomMap[code] || (randomMap[code] = pickRandom());
  }

  function describe(s, presetName){
    if(s.mode === 'all') return s.switch;
    if(s.mode === 'random') return '전체 랜덤 · 키마다 다른 스위치';
    return '연구소 설정' + (presetName ? ' · ' + presetName : '');
  }

  function apply(s, {from = 'play', presetName = ''} = {}){
    if(s.mode === 'all' && !manifest[s.switch]) s = {mode:'all', switch:DEFAULT_SWITCH};
    setting = s;
    randomMap = {};
    nowEl.textContent = describe(s, presetName);
    switchSelect.value = s.mode === 'random' ? '__random' : (s.mode === 'all' ? s.switch : '__lab');
    if(from === 'play') store.set('kidiPlay.setting', {setting:s, at:Date.now()});
    // 필요한 소리 미리 불러오기
    if(s.mode === 'all') load(s.switch);
    else if(s.mode === 'random') names().forEach(load);
    else new Set([s.base, ...Object.values(s.keys || {})].filter(Boolean)).forEach(load);
  }

  function buildSwitchSelect(){
    const groups = {};
    for(const name of names()){
      const brand = name.split(' ')[0];
      (groups[brand] = groups[brand] || []).push(name);
    }
    const opt = (v, t) => Object.assign(document.createElement('option'), {value:v, textContent:t});
    switchSelect.innerHTML = '';
    switchSelect.appendChild(opt('__random', '전체 랜덤 (키마다 다른 스위치)'));
    const lab = opt('__lab', '연구소 설정 사용 중'); lab.hidden = true; lab.disabled = true;
    switchSelect.appendChild(lab);
    for(const [brand, list] of Object.entries(groups)){
      const g = document.createElement('optgroup'); g.label = brand;
      list.forEach(n => g.appendChild(opt(n, n)));
      switchSelect.appendChild(g);
    }
    switchSelect.setAttribute('aria-label', '스위치 바꾸기');
  }

  function buildPresetSelect(){
    const presets = store.get('kidiLab.presets') || [];
    presetSelect.innerHTML = '';
    const head = document.createElement('option');
    head.value = ''; head.textContent = presets.length ? '연구소 설정 불러오기' : '연구소에 저장한 설정이 아직 없어요';
    presetSelect.appendChild(head);
    presets.forEach((p, i) => {
      const o = document.createElement('option'); o.value = String(i); o.textContent = p.name;
      presetSelect.appendChild(o);
    });
    presetSelect.disabled = !presets.length;
    presetSelect.setAttribute('aria-label', '연구소 설정 불러오기');
    return presets;
  }

  switchSelect.addEventListener('change', () => {
    const v = switchSelect.value;
    apply(v === '__random' ? {mode:'random'} : {mode:'all', switch:v});
    input.focus();
  });
  presetSelect.addEventListener('change', () => {
    const presets = store.get('kidiLab.presets') || [];
    const p = presets[Number(presetSelect.value)];
    if(p){ apply(p.setting, {presetName:p.name}); store.set('kidiPlay.setting', {setting:p.setting, at:Date.now(), presetName:p.name}); }
    presetSelect.value = '';
    input.focus();
  });

  /* ---------- 문장 ---------- */
  let target = '', recent = [], composing = false, finished = false;

  function nextSentence(){
    const pool = SENTENCES.filter(s => !recent.includes(s));
    target = pool[Math.floor(Math.random() * pool.length)];
    recent = [target, ...recent].slice(0, 6);
    finished = false;
    input.value = '';
    sentenceEl.classList.remove('done');
    sentenceEl.setAttribute('aria-label', target);
    render();
  }

  function render(){
    const typed = input.value;
    const frag = document.createDocumentFragment();
    for(let i = 0; i < target.length; i++){
      const span = document.createElement('span');
      span.textContent = target[i];
      span.setAttribute('aria-hidden', 'true');
      if(i < typed.length){
        // 한글을 조합하는 중인 마지막 글자는 아직 맞다 틀리다 하지 않음
        if(composing && i === typed.length - 1) span.className = 'wait';
        else span.className = typed[i] === target[i] ? 'ok' : 'bad';
      }
      frag.appendChild(span);
    }
    if(typed.length > target.length){
      const extra = document.createElement('span');
      extra.className = 'extra'; extra.textContent = typed.slice(target.length);
      extra.setAttribute('aria-hidden', 'true');
      frag.appendChild(extra);
    }
    sentenceEl.replaceChildren(frag);

    if(!composing && !finished && typed === target){
      finished = true;
      sentenceEl.classList.add('done');
      setTimeout(nextSentence, 650);                     // 다 치면 잠깐 뒤 다음 문장
    }
  }

  input.addEventListener('input', render);
  input.addEventListener('compositionstart', () => { composing = true; });
  input.addEventListener('compositionend', () => { composing = false; render(); });
  input.addEventListener('keydown', e => { if(e.key === 'Enter') e.preventDefault(); });
  $('nextBtn').addEventListener('click', () => { nextSentence(); input.focus(); });

  /* ---------- 키 누를 때 소리 ---------- */
  const SILENT_KEYS = new Set(['Tab', 'Meta', 'Control', 'Alt', 'OS', 'ContextMenu']);
  let lastKeyAt = 0;

  document.addEventListener('keydown', e => {
    if(e.repeat || SILENT_KEYS.has(e.key) || e.metaKey || e.ctrlKey) return;
    const tag = document.activeElement && document.activeElement.tagName;
    if(tag === 'SELECT') return;
    // 입력칸 밖에서 글자를 치면 입력칸으로 데려옴
    if(document.activeElement !== input && e.key.length === 1 && tag !== 'BUTTON' && tag !== 'INPUT') input.focus();
    lastKeyAt = performance.now();
    play(switchFor(e.code));
  });
  // 휴대폰 자판처럼 keydown이 안 오는 경우를 위한 예비
  input.addEventListener('beforeinput', () => {
    if(performance.now() - lastKeyAt > 80) play(switchFor(''));
  });

  volume.addEventListener('input', () => setVolume(Number(volume.value)));

  /* ---------- 시작 ---------- */
  (async function start(){
    try {
      manifest = await (await fetch(MANIFEST_URL)).json();
    } catch(e){
      nowEl.textContent = '소리를 불러오지 못했어요';
      return;
    }
    buildSwitchSelect();
    buildPresetSelect();
    setVolume(store.get('kidiPlay.volume') ?? 70);

    // 연구소에서 마지막으로 적용한 설정과 플레이룸에서 고른 설정 중 더 최근 것을 씀
    const lab = store.get('kidiLab.applied'), mine = store.get('kidiPlay.setting');
    if(lab && (!mine || lab.at > mine.at)) apply(lab.setting, {from:'lab', presetName:lab.presetName});
    else if(mine) apply(mine.setting, {from:'restore', presetName:mine.presetName});
    else apply({mode:'all', switch:DEFAULT_SWITCH}, {from:'restore'});

    nextSentence();
    if(window.matchMedia('(hover: hover)').matches) input.focus();   // 휴대폰에서는 자판이 갑자기 올라오지 않게
  })();
})();
