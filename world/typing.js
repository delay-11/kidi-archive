/* KIDI WORLD — 타건 플레이룸
   - 짧은 문장을 따라 치면 키를 누를 때마다 고른 스위치의 타건음이 나요.
   - 타수·순위 같은 기록은 일부러 보여주지 않아요. 친 글은 저장하지 않아요.
   - 스위치 목록과 소리는 data/switches.js, kidi-switch.js를 같이 써요.

   지금 쓰는 소리 kidiPlay.setting (플레이룸·연구소 '이 스위치로 타건하기'가 씀)
   - {mode:'single', id}  모든 키가 같은 스위치
   - {mode:'random'}      키마다 다른 스위치 (랜덤)
   - {mode:'lab'}         연구소에 저장한 키 배치(kidiLab.layout)를 그대로 — 여기서는 읽기만 해요
*/
(function(){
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
  const switchSelect = $('switchSelect');
  const nowEl = $('nowSwitch'), volume = $('volume'), volumeValue = $('volumeValue');
  const K = window.KidiStore, Sound = window.KidiSound;
  const byId = window.kidiSwitch;

  /* ---------- 소리 설정 ---------- */
  let setting = null, labLayout = null;
  let randomMap = {};          // 전체 랜덤일 때: 키 → 스위치

  function switchFor(code){
    if(setting.mode === 'single') return setting.id;
    if(setting.mode === 'lab') return K.idFor(labLayout, code);
    // random: 실제 키를 알 수 있으면 키마다 고정, 모를 때(휴대폰 자판 등)는 칠 때마다 랜덤
    if(!code) return K.randomId();
    return randomMap[code] || (randomMap[code] = K.randomId());
  }

  function apply(s, {remember = true} = {}){
    labLayout = K.savedLayout();
    if(s.mode === 'lab' && !labLayout) s = {mode:'single', id:K.DEFAULT_ID};
    if(s.mode === 'single' && !byId(s.id)) s = {mode:'single', id:K.DEFAULT_ID};
    setting = s; randomMap = {};
    nowEl.textContent = s.mode === 'single' ? byId(s.id).name : s.mode === 'random' ? '전체 랜덤 · 키마다 다른 스위치' : '연구소에 저장한 배치';
    switchSelect.value = s.mode === 'single' ? s.id : '__' + s.mode;
    if(remember) K.set('kidiPlay.setting', {...s, at:Date.now()});   // 연구소 저장값(kidiLab.layout)은 건드리지 않음
    if(s.mode === 'single') Sound.load(s.id);
    else if(s.mode === 'random') K.withSound().forEach(x => Sound.load(x.id));
    else new Set([labLayout.base, ...Object.values(labLayout.keys)]).forEach(Sound.load);
  }

  function buildSwitchSelect(){
    const opt = (v, t) => Object.assign(document.createElement('option'), {value:v, textContent:t});
    switchSelect.innerHTML = '';
    const labOpt = opt('__lab', K.savedLayout() ? '연구소에 저장한 배치' : '연구소에 저장한 배치 (아직 없어요)');
    labOpt.disabled = !K.savedLayout();
    switchSelect.append(labOpt, opt('__random', '전체 랜덤 (키마다 다른 스위치)'));
    for(const brand of window.KIDI_BRANDS){
      const g = document.createElement('optgroup'); g.label = brand;
      K.withSound().filter(x => x.brand === brand).forEach(x => g.appendChild(opt(x.id, x.name)));
      switchSelect.appendChild(g);
    }
    switchSelect.setAttribute('aria-label', '스위치 바꾸기');
  }

  // 스위치를 바꿔도 치던 글은 그대로 둬요
  switchSelect.addEventListener('change', () => {
    const v = switchSelect.value;
    apply(v === '__random' ? {mode:'random'} : v === '__lab' ? {mode:'lab'} : {mode:'single', id:v});
    input.focus();
  });

  function setVolume(v){
    volume.value = v; volumeValue.textContent = v + '%';
    Sound.setVolume(v);
  }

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
  const SILENT_KEYS = new Set(['Tab', 'Meta', 'Control', 'Alt', 'OS', 'ContextMenu', 'Escape']);
  let lastKeyAt = 0;

  document.addEventListener('keydown', e => {
    if(e.repeat || SILENT_KEYS.has(e.key) || e.metaKey || e.ctrlKey) return;
    const tag = document.activeElement && document.activeElement.tagName;
    if(tag === 'SELECT') return;
    // 입력칸 밖에서 글자를 치면 입력칸으로 데려옴
    if(document.activeElement !== input && e.key.length === 1 && tag !== 'BUTTON' && tag !== 'INPUT') input.focus();
    lastKeyAt = performance.now();
    Sound.play(switchFor(e.code));     // 한글 조합 중에도 키 한 번에 소리 한 번
  });
  // 휴대폰 자판처럼 keydown이 오지 않을 때만 대신 소리 (같은 키에 두 번 나지 않게)
  input.addEventListener('beforeinput', () => {
    if(performance.now() - lastKeyAt > 80) Sound.play(switchFor(''));
  });

  volume.addEventListener('input', () => setVolume(Number(volume.value)));

  /* ---------- 시작 ---------- */
  buildSwitchSelect();
  setVolume(Sound.volume);
  const saved = K.get('kidiPlay.setting');
  const layout = K.savedLayout();
  // 연구소에서 더 최근에 저장했으면 그 배치로 시작
  if(layout && (!saved || layout.savedAt > (saved.at || 0))) apply({mode:'lab'}, {remember:false});
  else if(saved && saved.mode) apply(saved, {remember:false});
  else apply({mode:'single', id:K.DEFAULT_ID}, {remember:false});

  nextSentence();
  if(window.matchMedia('(hover: hover)').matches) input.focus();   // 휴대폰에서는 자판이 갑자기 올라오지 않게
})();
