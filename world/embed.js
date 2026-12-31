/* KIDI WORLD — 콘텐츠 화면이 책상 위 창 안에 열렸을 때의 연결
   - Esc 또는 '책상으로' 링크 → 책상 화면에 닫아 달라고 알림
   - 책상에서 낮/밤을 바꾸면 이 화면도 같이 바뀜 */
(function(){
  const root = document.documentElement;
  const embedded = root.classList.contains('embed') && window.parent !== window;
  function close(){ window.parent.postMessage({kidi:'close'}, location.origin); }
  window.kidiEmbed = { embedded, close,
    open(key){ if(embedded) window.parent.postMessage({kidi:'open', key}, location.origin); else location.href = './#desk/' + key; }
  };
  if(!embedded) return;
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && !e.defaultPrevented && !e.isComposing) close();
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-to-desk]');
    if(a){ e.preventDefault(); close(); }
  });
  window.addEventListener('storage', e => {
    if(e.key === 'kidiWorldTheme' && e.newValue) root.dataset.theme = e.newValue;
  });
})();
