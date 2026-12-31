/* KIDI WORLD — 이동과 콘텐츠 창
   주소
     (없음)          방 전체
     #desk           정면 책상
     #desk/typing    정면 책상 + 콘텐츠 창 (typing, play, lab, art, worldcup, rhythm)
   모니터(스토어)는 링크라서 새 탭으로 바로 열려요. */
(function(){
  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const scene = window.kidiScene;

  /* 콘텐츠 목록: 준비가 끝나면 src만 바꾸면 돼요 */
  const SECTIONS = {
    typing:   {title:'타건 플레이룸',            src:'typing.html'},
    play:     {title:'사운드 플레이존',          playzone:true},
    lab:      {title:'스위치 연구소',            src:'soon.html?c=lab'},
    art:      {title:'타건 아트',                src:'soon.html?c=art'},
    worldcup: {title:'스위치 소리 이상형 월드컵', src:'soon.html?c=worldcup'},
    rhythm:   {title:'탄이의 리듬교실',          src:'soon.html?c=rhythm'}
  };

  const section = $('section'), panel = section.querySelector('.section-panel');
  const frame = $('sectionFrame'), playzone = $('playzone');
  const stage = $('stage');
  let openKey = null, opener = null, origin = null;

  function parse(){
    const m = location.hash.match(/^#desk(?:\/(\w+))?/);
    if(!m) return {view:'room-angle', key:null};
    return {view:'desk-front', key: SECTIONS[m[1]] ? m[1] : null};
  }
  function route(){
    const r = parse();
    scene.setView(r.view);
    if(r.key) openSection(r.key); else closeSection();
  }

  /* ---------- 콘텐츠 창 ---------- */
  function withEmbed(src){ return src + (src.includes('?') ? '&' : '?') + 'embed=1'; }
  // 창 안 화면을 바꿀 때 브라우저 뒤로가기 기록이 쌓이지 않게 replace로 이동
  let frameUrl = '';
  function loadFrame(url){
    if(frameUrl === url) return;
    frameUrl = url;
    try{ frame.contentWindow.location.replace(url ? new URL(url, location.href).href : 'about:blank'); }
    catch(e){ frame.src = url || 'about:blank'; }
  }
  function openSection(key){
    const s = SECTIONS[key];
    if(openKey === key) return;
    const first = openKey === null;
    openKey = key;
    scene.silence();
    $('sectionTitle').textContent = s.title;
    section.dataset.key = key;
    section.classList.toggle('is-compact', !!s.playzone);
    playzone.hidden = !s.playzone;
    frame.hidden = !!s.playzone;
    if(s.src){
      frame.title = s.title;
      loadFrame(withEmbed(s.src));
    }else{
      loadFrame('');
    }
    if(first){
      opener = document.activeElement;
      section.hidden = false;
      const pr = panel.getBoundingClientRect();
      panel.style.transformOrigin = origin ? (origin[0] - pr.left) + 'px ' + (origin[1] - pr.top) + 'px' : '50% 50%';
      origin = null;
      stage.inert = true;
      root.classList.add('section-open');
      requestAnimationFrame(() => section.classList.add('is-open'));
    }
    if(s.playzone) playzone.querySelector('.play-card').focus({preventScroll:true});
    else section.querySelector('.section-close').focus({preventScroll:true});
  }
  function closeSection(){
    if(openKey === null) return;
    openKey = null;
    section.classList.remove('is-open');
    stage.inert = false;
    root.classList.remove('section-open');
    const done = () => {
      if(openKey !== null) return;
      section.hidden = true;
      loadFrame('');                         // 소리와 입력을 멈춤
    };
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) done();
    else setTimeout(done, 220);
    if(opener && document.contains(opener)) opener.focus({preventScroll:true});
    opener = null;
  }
  // 창 안 내용이 다 불러와지면 키보드 입력이 바로 그 안으로 가게
  frame.addEventListener('load', () => {
    if(openKey && !frame.hidden && frameUrl) frame.focus();
  });

  /* ---------- 이동 ---------- */
  function go(key, {replace = false} = {}){
    if(!SECTIONS[key]) return;
    const url = '#desk/' + key;
    if(replace) history.replaceState({section:true, from: history.state && history.state.from}, '', url);
    else history.pushState({section:true, from:'desk'}, '', url);
    route();
  }
  function close(){
    if(history.state && history.state.section && history.state.from === 'desk') history.back();
    else { history.replaceState({view:'desk'}, '', '#desk'); route(); }
  }
  function toDesk(){
    history.pushState({view:'desk'}, '', '#desk');
    route();
  }
  function toRoom(){
    if(history.state && history.state.view === 'desk' && history.state.from === 'room') history.back();
    else { history.pushState({view:'room'}, '', location.pathname + location.search); route(); }
  }

  // 콘텐츠 창의 위치 기준: 누른 물건에서 커지듯 열리게
  function setOrigin(el){
    const r = el.getBoundingClientRect();
    origin = [r.left + r.width / 2, r.top + r.height / 2];
  }

  document.querySelectorAll('[data-go]').forEach(el => {
    if(el.dataset.go === 'store') return;           // 링크가 새 탭으로 열어 줌
    el.addEventListener('click', e => {
      e.preventDefault();
      const inPlayzone = !!el.closest('#playzone');
      if(!inPlayzone) setOrigin(el);
      go(el.dataset.go, {replace: inPlayzone});
    });
  });
  document.querySelectorAll('[data-enter]').forEach(el => el.addEventListener('click', () => {
    history.pushState({view:'desk', from:'room'}, '', '#desk');
    route();
  }));
  $('viewHit').addEventListener('click', toRoom);
  document.querySelectorAll('[data-view-btn]').forEach(b => b.addEventListener('click', () => {
    b.dataset.viewBtn === 'desk-front' ? toDesk() : toRoom();
  }));

  section.addEventListener('click', e => { if(e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && openKey !== null){ e.preventDefault(); close(); }
  });
  window.addEventListener('message', e => {
    if(e.origin !== location.origin || !e.data || !e.data.kidi) return;
    if(e.data.kidi === 'close') close();
    if(e.data.kidi === 'open') go(e.data.key, {replace:true});
  });
  window.addEventListener('popstate', route);

  /* ---------- 하단 바로가기 (PC는 '메뉴 보기'로 펼침) ---------- */
  const toggle = $('menuToggle');
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '메뉴 닫기' : '메뉴 보기';
    toggle.parentElement.classList.toggle('is-open', open);
  });

  route();
})();
