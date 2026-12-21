/* KIDI WORLD — 낮/밤 버튼 (모든 페이지 공통)
   처음 테마는 각 페이지 <head>의 짧은 스크립트가 정함 (깜빡임 방지) */
(function(){
  const root = document.documentElement;
  const btn = document.getElementById('themeBtn');
  if(!btn) return;
  function sync(){
    const night = root.dataset.theme === 'night';
    btn.setAttribute('aria-pressed', String(night));
    btn.querySelector('.theme-label').textContent = night ? '불 켜기' : '불 끄기';
    btn.setAttribute('aria-label', night ? '불 켜서 낮으로 바꾸기' : '불 꺼서 밤으로 바꾸기');
  }
  btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night';
    try { localStorage.setItem('kidiWorldTheme', root.dataset.theme); } catch(e){}
    sync();
  });
  sync();
})();
