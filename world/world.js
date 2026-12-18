/* KIDI WORLD — 방 화면 동작 */
(function(){
  const root = document.documentElement;
  const roomView = document.getElementById('roomView');
  const deskView = document.getElementById('deskView');
  const backBtn = document.getElementById('backBtn');
  const themeBtn = document.getElementById('themeBtn');
  const hint = document.getElementById('roomHint');
  const sheet = document.getElementById('contentSheet');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canHover = window.matchMedia('(hover: hover)');

  /* ---------- 낮 / 밤 ---------- */
  function syncThemeButton(){
    const night = root.dataset.theme === 'night';
    themeBtn.setAttribute('aria-pressed', String(night));
    themeBtn.querySelector('.theme-label').textContent = night ? '낮으로' : '밤으로';
    themeBtn.setAttribute('aria-label', night ? '낮으로 바꾸기' : '밤으로 바꾸기');
  }
  themeBtn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night';
    try { localStorage.setItem('kidiWorldTheme', root.dataset.theme); } catch(e){}
    syncThemeButton();
  });
  syncThemeButton();

  /* ---------- 방 ↔ 책상 전환 ---------- */
  let current = 'room';
  function show(next, {push = true} = {}){
    if(next === current) return;
    const from = next === 'desk' ? roomView : deskView;
    const to = next === 'desk' ? deskView : roomView;
    current = next;
    clearActive();
    hideBubble();

    const finish = () => {
      from.hidden = true;
      from.classList.remove('is-active', 'leaving');
      to.hidden = false;
      to.classList.add('is-active', 'entering');
      backBtn.hidden = next !== 'desk';
      const done = () => to.classList.remove('entering');
      if(reduceMotion.matches) done();
      else to.querySelector('.scene').addEventListener('animationend', done, {once:true});
    };

    if(reduceMotion.matches){ finish(); }
    else{
      from.classList.add('leaving');
      from.querySelector('.scene').addEventListener('animationend', finish, {once:true});
    }

    if(push){
      if(next === 'desk') history.pushState({view:'desk'}, '', '#desk');
      else history.pushState({view:'room'}, '', location.pathname + location.search);
    }
    if(next === 'desk') hint.classList.add('gone');
  }

  roomView.querySelectorAll('[data-enter]').forEach(btn => {
    btn.addEventListener('click', () => show('desk'));
  });
  backBtn.addEventListener('click', () => {
    if(history.state && history.state.view === 'desk') history.back();
    else show('room');
  });
  window.addEventListener('popstate', () => {
    show(location.hash === '#desk' ? 'desk' : 'room', {push:false});
  });
  // 주소에 #desk가 있으면 바로 책상에서 시작
  if(location.hash === '#desk'){
    roomView.hidden = true; roomView.classList.remove('is-active');
    deskView.hidden = false; deskView.classList.add('is-active');
    backBtn.hidden = false; current = 'desk';
    hint.classList.add('gone');
  }

  /* ---------- 물건 = 메뉴 ---------- */
  const CONTENTS = {
    typing:   {eyebrow:'KEYBOARD',      title:'타건 플레이룸',      desc:'짧은 문장을 따라 치면서 스위치 소리를 들어봐요.'},
    lab:      {eyebrow:'SWITCH TESTER', title:'스위치 연구소',      desc:'스위치를 찾아보고, 소리를 듣고, 내 키보드에 조합해서 저장해요.'},
    worldcup: {eyebrow:'MONITOR',       title:'소리 이상형 월드컵', desc:'이름과 사진은 가리고, 소리만 듣고 더 좋은 쪽을 골라요.'},
    canvas:   {eyebrow:'MOUSE',         title:'사운드 캔버스',      desc:'키를 누를 때마다 동그라미가 하나씩 생겨 그림이 돼요.'}
  };

  let activeSpot = null;
  function clearActive(){
    if(activeSpot){ activeSpot.classList.remove('is-active'); activeSpot = null; }
  }
  function openContent(key){
    const c = CONTENTS[key];
    if(!c) return;
    document.getElementById('sheetEyebrow').textContent = c.eyebrow;
    document.getElementById('sheetTitle').textContent = c.title;
    document.getElementById('sheetDesc').textContent = c.desc;
    hideBubble();
    sheet.showModal();
  }
  sheet.addEventListener('click', e => { if(e.target === sheet) sheet.close(); });
  sheet.addEventListener('close', clearActive);

  deskView.querySelectorAll('[data-content]').forEach(btn => {
    const label = btn.querySelector('.chip b').textContent + ', ' + CONTENTS[btn.dataset.content].title + ' 열기';
    btn.setAttribute('aria-label', label);
    btn.addEventListener('click', e => {
      // 마우스가 없는 기기: 첫 터치는 안내만, 한 번 더 누르면 들어가기
      const isTouch = !canHover.matches && e.detail > 0;
      if(isTouch && activeSpot !== btn){
        clearActive();
        activeSpot = btn;
        btn.classList.add('is-active');
        return;
      }
      openContent(btn.dataset.content);
    });
  });
  // 빈 곳을 누르면 안내 칩 닫기
  document.addEventListener('click', e => {
    if(activeSpot && !e.target.closest('.spot')) clearActive();
  });

  /* ---------- 연탄이 ---------- */
  const cat = document.getElementById('yeontan');
  const bubble = document.getElementById('catBubble');
  const LINES_CALM = ['어, 왔네.', '여기 내 자리인데.', '이게 나야.'];
  const LINES_GRUMPY = ['아까도 눌렀잖아.', '나 좀 자자.'];
  const STREAK_GAP = 2500;   // 이 시간 안에 또 누르면 연속 클릭
  const IGNORE_FOR = 6000;   // 등 돌리고 무시하는 시간

  let streak = 0, lastClick = 0, ignoreUntil = 0, bubbleTimer = null, lastLine = '';

  function pick(list){
    const options = list.filter(l => l !== lastLine);
    const line = options[Math.floor(Math.random() * options.length)];
    lastLine = line;
    return line;
  }
  function say(text, grumpy){
    clearTimeout(bubbleTimer);
    bubble.classList.remove('grumpy');
    bubble.textContent = text;
    void bubble.offsetWidth; // 애니메이션 다시 시작
    bubble.classList.add('show');
    if(grumpy) bubble.classList.add('grumpy');
    bubbleTimer = setTimeout(hideBubble, 2400);
  }
  function hideBubble(){
    clearTimeout(bubbleTimer);
    bubble.classList.remove('show', 'grumpy');
  }

  cat.addEventListener('click', () => {
    clearActive();
    const now = Date.now();
    if(now < ignoreUntil) return;                // 등 돌린 동안은 반응 없음
    streak = (now - lastClick < STREAK_GAP) ? streak + 1 : 1;
    lastClick = now;

    if(streak <= 2)      say(pick(LINES_CALM), false);
    else if(streak <= 4) say(pick(LINES_GRUMPY), true);
    else{
      say('…', true);                            // 등을 돌리고 무시
      ignoreUntil = now + IGNORE_FOR;
      streak = 0;
    }
  });
})();
