/* KIDI WORLD — 스위치 연구소
   1) 스위치 고르기: 찾기 · 브랜드/타입 필터 · 랜덤 선택 · 카드 누르면 한 번 타건 · 자세히
   2) 키별 설정: 키 고르기 → 스위치 변경 → 선택 키에 적용, 전체 선택/선택 해제/전체 랜덤/되돌리기/저장/타건해 보기
   저장한 배치(kidiLab.layout)는 타건 플레이룸이 불러가요. 플레이룸은 이 값을 바꾸지 않아요. */
(function(){
  const $ = id => document.getElementById(id);
  const S = window.KIDI_SWITCHES, T = window.KIDI_TYPES;
  const byId = window.kidiSwitch, typeLabel = window.kidiTypeLabel;
  const {play, load} = window.KidiSound;
  const K = window.KidiStore;
  const lab = $('lab');
  const narrow = window.matchMedia('(max-width:719px)');

  /* ---------- 키보드 모양 (1칸 = 4) ---------- */
  const ROWS = [
    [['Backquote','`'],['Digit1','1'],['Digit2','2'],['Digit3','3'],['Digit4','4'],['Digit5','5'],['Digit6','6'],['Digit7','7'],['Digit8','8'],['Digit9','9'],['Digit0','0'],['Minus','-'],['Equal','='],['Backspace','Back',8]],
    [['Tab','Tab',6],['KeyQ','Q'],['KeyW','W'],['KeyE','E'],['KeyR','R'],['KeyT','T'],['KeyY','Y'],['KeyU','U'],['KeyI','I'],['KeyO','O'],['KeyP','P'],['BracketLeft','['],['BracketRight',']'],['Backslash','\\',6]],
    [['CapsLock','Caps',7],['KeyA','A'],['KeyS','S'],['KeyD','D'],['KeyF','F'],['KeyG','G'],['KeyH','H'],['KeyJ','J'],['KeyK','K'],['KeyL','L'],['Semicolon',';'],['Quote',"'"],['Enter','Enter',9]],
    [['ShiftLeft','Shift',9],['KeyZ','Z'],['KeyX','X'],['KeyC','C'],['KeyV','V'],['KeyB','B'],['KeyN','N'],['KeyM','M'],['Comma',','],['Period','.'],['Slash','/'],['ShiftRight','Shift',11]],
    [['ControlLeft','Ctrl',5],['MetaLeft','Win',5],['AltLeft','Alt',5],['Space','Space',25],['AltRight','Alt',5],['MetaRight','Win',5],['ContextMenu','Menu',5],['ControlRight','Ctrl',5]]
  ];
  const KEYS = ROWS.flat().map(([code, label, span]) => ({code, label, span: span || 4}));
  const keyEl = {};
  const labelOf = code => (KEYS.find(k => k.code === code) || {}).label || code;

  /* ---------- 상태 ---------- */
  const filter = {q:'', brands:new Set(), types:new Set()};
  let current = null;                        // 고른 스위치 id
  let layout = K.savedLayout() || {base:K.DEFAULT_ID, keys:{}};
  layout = {base:layout.base, keys:{...layout.keys}};
  let hasSaved = !!K.savedLayout();
  let savedJSON = JSON.stringify({base:layout.base, keys:layout.keys});   // 저장한 적 없으면 기본 배치와 비교
  const selected = new Set();
  const undoStack = [];
  let testing = false;

  /* ---------- 찾기 ---------- */
  const ALIAS = {'오테뮤':'outemu','카일':'kailh','게이트론':'gateron','TTC':'ttc'};
  const norm = s => s.toLowerCase().replace(/\s+/g, '');
  const haystack = s => norm([s.name, s.brand, ALIAS[s.brand] || '', typeLabel(s), s.badge].join(' '));

  function matches(s){
    if(filter.q && !haystack(s).includes(norm(filter.q))) return false;
    if(filter.brands.size && !filter.brands.has(s.brand)) return false;
    // 저소음은 따로 붙은 속성: 저소음 리니어는 '리니어'에도 '저소음'에도 나와요
    if(filter.types.size && ![...filter.types].some(t => t === 'silent' ? s.silent : s.type === t)) return false;
    return true;
  }
  const filtered = () => S.filter(matches);
  const filtering = () => !!(filter.q || filter.brands.size || filter.types.size);

  function chip(label, pressed, onClick){
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip-btn'; b.textContent = label;
    b.setAttribute('aria-pressed', String(pressed));
    b.addEventListener('click', () => { onClick(); });
    return b;
  }
  function buildChips(){
    const brandBox = $('brandChips'), typeBox = $('typeChips');
    brandBox.replaceChildren(...window.KIDI_BRANDS.map(br => chip(br, filter.brands.has(br), () => toggle(filter.brands, br))));
    const types = [['linear', T.linear], ['click', T.click], ['tactile', T.tactile], ['silent', '저소음']];
    typeBox.replaceChildren(...types.map(([k, l]) => chip(l, filter.types.has(k), () => toggle(filter.types, k))));
  }
  function toggle(set, v){ set.has(v) ? set.delete(v) : set.add(v); buildChips(); renderCards(); }
  function resetFilters(){
    filter.q = ''; filter.brands.clear(); filter.types.clear();
    $('search').value = '';
    buildChips(); renderCards();
  }

  /* ---------- 카드 ---------- */
  function renderCards(){
    const list = filtered();
    const box = $('cards');
    box.replaceChildren(...list.map(s => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'card'; b.dataset.id = s.id;
      b.setAttribute('aria-pressed', String(s.id === current));
      b.setAttribute('aria-label', `${s.name}, ${typeLabel(s)}. 누르면 소리가 나요`);
      b.innerHTML = `<img alt="" loading="lazy" width="200" height="200">
        <span class="c-brand"></span><span class="c-name"></span><span class="c-type"></span>`;
      b.querySelector('img').src = s.photo;
      b.querySelector('.c-brand').textContent = s.brand;
      const name = b.querySelector('.c-name');
      name.textContent = s.product;
      if(s.badge){ const g = document.createElement('span'); g.className = 'badge'; g.textContent = s.badge; name.append(' ', g); }
      b.querySelector('.c-type').textContent = typeLabel(s);
      return b;
    }));
    $('empty').hidden = list.length > 0;
    $('resetFilters').hidden = !filtering();
    $('randomPick').disabled = list.length === 0;
  }

  function choose(id, {sound = true, scroll = false} = {}){
    const s = byId(id); if(!s) return;
    current = id;
    document.querySelectorAll('.card').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.id === id)));
    const card = document.querySelector(`.card[data-id="${id}"]`);
    if(card){
      card.classList.remove('playing'); void card.offsetWidth; card.classList.add('playing');
      if(scroll) card.scrollIntoView({block:'nearest', behavior:'smooth'});
    }
    if(sound) play(id, {wait:true});
    showDetail(s);
    showCurrent();
  }

  function showDetail(s){
    $('detailEmpty').hidden = true;
    $('detailBody').hidden = false;
    $('dPhoto').src = s.photo; $('dPhoto').alt = s.name + ' 사진';
    $('dBrand').textContent = s.brand;
    $('dName').textContent = s.product;
    $('dBadge').hidden = !s.badge; $('dBadge').textContent = s.badge;
    $('dType').textContent = typeLabel(s);
    const dl = $('dSpecs'); dl.replaceChildren();
    for(const [k, v] of s.specs){
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = v;
      dl.append(dt, dd);
    }
    // 제품별 주소가 확인된 것만 버튼을 보여 줘요 (지어내지 않아요)
    $('dLink').hidden = !s.url; if(s.url) $('dLink').href = s.url;
    $('pickBar').hidden = false;
    $('barDot').style.background = s.color;
    $('barName').textContent = s.name.replace(/ \(방진축\)$/, '');
  }

  function openSheet(){ $('detail').classList.add('is-open'); $('detailClose').focus(); }
  function closeSheet(){ $('detail').classList.remove('is-open'); }

  /* ---------- 단계 (휴대폰) ---------- */
  function setStep(step){
    lab.dataset.step = step;
    $('tabPick').setAttribute('aria-selected', String(step === 'pick'));
    $('tabKeys').setAttribute('aria-selected', String(step === 'keys'));
    closeSheet();
    if(narrow.matches) window.scrollTo({top:0});
  }

  /* ---------- 키별 설정 ---------- */
  function buildKeyboard(){
    const kb = $('kb');
    kb.replaceChildren(...KEYS.map(k => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'key'; b.dataset.code = k.code;
      b.style.setProperty('--span', k.span);
      b.innerHTML = '<span class="k-label"></span><i class="k-line"></i>';
      b.querySelector('.k-label').textContent = k.label;
      keyEl[k.code] = b;
      return b;
    }));
  }

  function renderKeys(){
    for(const k of KEYS){
      const s = byId(K.idFor(layout, k.code));
      const b = keyEl[k.code];
      b.querySelector('.k-line').style.background = s.color;
      b.setAttribute('aria-pressed', String(selected.has(k.code)));
      b.setAttribute('aria-label', `${k.label} 키, ${s.name}`);
      b.title = s.name;
    }
    renderLegend();
    renderButtons();
  }

  function renderLegend(){
    const count = {};
    for(const k of KEYS){ const id = K.idFor(layout, k.code); count[id] = (count[id] || 0) + 1; }
    const ids = Object.keys(count).sort((a, b) => count[b] - count[a]);
    $('legend').replaceChildren(...ids.map(id => {
      const s = byId(id), li = document.createElement('li');
      li.innerHTML = '<i></i><span></span><small></small>';
      li.querySelector('i').style.background = s.color;
      li.querySelector('span').textContent = s.name;
      li.querySelector('small').textContent = count[id] + '키';
      return li;
    }));
  }

  function renderButtons(){
    $('applySelected').disabled = !current || selected.size === 0;
    $('selectNone').disabled = selected.size === 0;
    $('undo').disabled = undoStack.length === 0;
    const dirty = JSON.stringify({base:layout.base, keys:layout.keys}) !== savedJSON;
    $('save').disabled = hasSaved && !dirty;
    if(dirty) $('saveState').textContent = '저장하지 않은 변경이 있어요.';
    else if(hasSaved) $('saveState').textContent = '저장한 배치예요. 타건 플레이룸에서 이 배치로 칠 수 있어요.';
    else $('saveState').textContent = '';
    $('openPlayroom').hidden = dirty || !hasSaved;
    info();
  }

  function info(text){
    const el = $('keyInfo');
    if(text){ el.innerHTML = text; return; }
    if(testing) el.textContent = '실제 키보드나 화면의 키를 눌러 소리를 들어 보세요.';
    else if(selected.size) el.innerHTML = `키 <b>${selected.size}개</b>를 골랐어요.` + (current ? ` '선택 키에 적용'을 누르면 바뀌어요.` : ` 넣을 스위치를 먼저 골라 주세요.`);
    else el.textContent = '바꾸고 싶은 키를 눌러 고르세요.';
  }

  function showCurrent(){
    const s = current && byId(current), el = $('curName');
    el.replaceChildren();
    if(!s){ el.textContent = '아직 고르지 않았어요'; }
    else { const i = document.createElement('i'); i.style.background = s.color; el.append(i, s.name); }
    renderButtons();
  }

  const snapshot = () => ({base:layout.base, keys:{...layout.keys}});
  function remember(){ undoStack.push(snapshot()); if(undoStack.length > 40) undoStack.shift(); }

  function setKey(code, id){
    if(id === layout.base) delete layout.keys[code]; else layout.keys[code] = id;
  }

  let toastTimer;
  function toast(msg){
    let t = document.querySelector('.toast');
    if(!t){ t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
  }

  function hitKey(code){
    const b = keyEl[code];
    if(b){ b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 110); }
    const id = K.idFor(layout, code);
    play(id);
    info(`<b>${labelOf(code)}</b> · ${byId(id).name}`);
  }

  function preloadLayout(){
    new Set([layout.base, ...Object.values(layout.keys)]).forEach(load);
  }

  /* ---------- 이벤트 ---------- */
  $('search').addEventListener('input', e => { filter.q = e.target.value.trim(); renderCards(); });
  $('resetFilters').addEventListener('click', resetFilters);
  $('emptyReset').addEventListener('click', resetFilters);
  $('randomPick').addEventListener('click', () => {
    const list = filtered().filter(s => s.sound);
    if(!list.length) return;
    let pick = list[Math.floor(Math.random() * list.length)];
    if(list.length > 1 && pick.id === current) pick = list[(list.indexOf(pick) + 1) % list.length];
    choose(pick.id, {scroll:true});
  });
  $('cards').addEventListener('click', e => {
    const c = e.target.closest('.card'); if(c) choose(c.dataset.id);
  });
  $('dListen').addEventListener('click', () => current && play(current, {wait:true}));
  $('dPlay').addEventListener('click', () => {
    if(!current) return;
    // 연구소 저장값은 그대로 두고, 플레이룸에서만 이 스위치로 잠깐 쳐 봐요
    K.set('kidiPlay.setting', {mode:'single', id:current, at:Date.now()});
    window.kidiEmbed.open('typing');
  });
  $('barMore').addEventListener('click', openSheet);
  $('detailClose').addEventListener('click', closeSheet);
  $('barNext').addEventListener('click', () => setStep('keys'));
  $('tabPick').addEventListener('click', () => setStep('pick'));
  $('tabKeys').addEventListener('click', () => setStep('keys'));
  $('changeSwitch').addEventListener('click', () => {
    if(narrow.matches) setStep('pick');
    else { $('stepPick').scrollIntoView({behavior:'smooth', block:'start'}); setTimeout(() => $('search').focus({preventScroll:true}), 350); }
  });

  $('kb').addEventListener('click', e => {
    const b = e.target.closest('.key'); if(!b) return;
    const code = b.dataset.code;
    if(testing){ hitKey(code); return; }
    selected.has(code) ? selected.delete(code) : selected.add(code);
    renderKeys();
    info(`<b>${labelOf(code)}</b> · 지금은 ${byId(K.idFor(layout, code)).name}` + (selected.size ? ` · 고른 키 ${selected.size}개` : ''));
  });

  $('applySelected').addEventListener('click', () => {
    if(!current || !selected.size) return;
    remember();
    const all = selected.size === KEYS.length;
    if(all){ layout.base = current; layout.keys = {}; }
    else selected.forEach(code => setKey(code, current));
    const n = selected.size;
    selected.clear();
    renderKeys(); load(current);
    toast(`키 ${n}개에 ${byId(current).name}을(를) 넣었어요`);
  });
  $('selectAll').addEventListener('click', () => { KEYS.forEach(k => selected.add(k.code)); renderKeys(); });
  $('selectNone').addEventListener('click', () => { selected.clear(); renderKeys(); });
  $('randomAll').addEventListener('click', () => {
    remember();
    layout.base = K.randomId(); layout.keys = {};
    KEYS.forEach(k => setKey(k.code, K.randomId()));
    selected.clear(); renderKeys(); preloadLayout();
    toast('키마다 다른 스위치를 넣었어요');
  });
  $('undo').addEventListener('click', () => {
    const prev = undoStack.pop(); if(!prev) return;
    layout = prev; renderKeys();
  });
  $('save').addEventListener('click', () => {
    K.saveLayout(layout);
    savedJSON = JSON.stringify({base:layout.base, keys:layout.keys});
    hasSaved = true;
    // 저장하면 플레이룸은 다음에 열 때 이 배치를 써요
    K.set('kidiPlay.setting', {mode:'lab', at:Date.now()});
    renderButtons();
    toast('저장했어요');
  });
  $('openPlayroom').addEventListener('click', () => {
    K.set('kidiPlay.setting', {mode:'lab', at:Date.now()});
    window.kidiEmbed.open('typing');
  });
  $('testMode').addEventListener('click', () => {
    testing = !testing;
    $('testMode').setAttribute('aria-pressed', String(testing));
    $('testMode').textContent = testing ? '타건 그만하기' : '타건해 보기';
    $('kb').classList.toggle('test', testing);
    if(testing){ selected.clear(); renderKeys(); preloadLayout(); }
    info();
  });

  // 실제 키보드: '타건해 보기' 중일 때만 소리
  document.addEventListener('keydown', e => {
    if(!testing || e.repeat || e.metaKey || e.ctrlKey || e.isComposing) return;
    if(e.key === 'Escape' || e.key === 'Tab') return;
    const tag = document.activeElement && document.activeElement.tagName;
    if(tag === 'INPUT' || tag === 'TEXTAREA') return;
    if(e.code === 'Space' || e.key === 'Enter' || e.key === "'" || e.key === '/') e.preventDefault();
    hitKey(e.code);
  });

  // 휴대폰 '자세히' 창이 열려 있으면 Esc는 그 창만 닫아요
  window.addEventListener('keydown', e => {
    if(e.key === 'Escape' && $('detail').classList.contains('is-open')){ e.preventDefault(); e.stopPropagation(); closeSheet(); }
  }, true);
  document.addEventListener('pointerdown', e => {
    if($('detail').classList.contains('is-open') && !e.target.closest('#detail, #barMore')) closeSheet();
  });
  narrow.addEventListener('change', closeSheet);

  /* ---------- 시작 ---------- */
  buildChips();
  renderCards();
  buildKeyboard();
  renderKeys();
  showCurrent();
})();
