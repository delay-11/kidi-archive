
const META={
  "canvas": {
    "width": 1452,
    "height": 1083
  },
  "views": {
    "desk-front": {
      "base": "base-fixed.png",
      "nightAmbient": "ambient-night.png",
      "sprite": {
        "x": 852,
        "y": 576,
        "width": 207,
        "height": 246,
        "anchorX": 956,
        "anchorY": 804
      },
      "zOrder": [
        "base-fixed",
        "ambient-night (night only)",
        "lamp-glow-night (night only)",
        "window-{mode}",
        "monitor-{mode}",
        "lamp-on/off",
        "contact-shadow-{mode}",
        "cat-blink/yawn-{mode}"
      ],
      "originalCatBbox": [
        870,
        594,
        1041,
        804
      ]
    },
    "room-angle": {
      "base": "base-fixed.png",
      "nightAmbient": "ambient-night.png",
      "sprite": {
        "x": 832,
        "y": 606,
        "width": 212,
        "height": 205,
        "anchorX": 938,
        "anchorY": 793
      },
      "zOrder": [
        "base-fixed",
        "ambient-night (night only)",
        "lamp-glow-night (night only)",
        "window-{mode}",
        "monitor-{mode}",
        "lamp-on/off",
        "contact-shadow-{mode}",
        "cat-blink/yawn-{mode}"
      ],
      "originalCatBbox": [
        850,
        624,
        1026,
        793
      ]
    }
  }
};
const POSE_BOUNDS={"desk-front": {"rest": [17, 69, 199, 223], "eyes-closed": [18, 70, 197, 223], "yawn-peak": [14, 70, 193, 223], "head-down": [14, 104, 181, 223], "curl": [2, 114, 184, 223], "tail-1": [17, 69, 199, 223], "tail-2": [17, 69, 199, 223], "tail-3": [17, 69, 199, 223], "tail-4": [17, 69, 199, 223], "tail-5": [17, 69, 199, 223], "tail-6": [17, 69, 198, 223], "tail-7": [17, 69, 198, 223], "tail-8": [17, 69, 198, 223]}, "room-angle": {"rest": [4, 28, 186, 185], "eyes-closed": [5, 31, 182, 185], "yawn-peak": [2, 30, 169, 185], "head-down": [0, 59, 168, 185], "curl": [0, 75, 185, 185], "tail-1": [4, 28, 186, 185], "tail-2": [3, 28, 186, 185], "tail-3": [3, 28, 186, 185], "tail-4": [3, 28, 186, 185], "tail-5": [4, 28, 186, 185], "tail-6": [4, 28, 186, 185], "tail-7": [4, 28, 186, 185], "tail-8": [4, 28, 186, 185]}};
const $=id=>document.getElementById(id);
const root=document.documentElement;
const viewFromHash=()=>location.hash==='#desk'?'desk-front':'room-angle';
const st={view:viewFromHash(),mode:root.dataset.theme==='night'?'night':'day',motion:'auto',pose:'rest',action:'rest'};
let desired={...st};
const visible={window:true,monitor:true,lamp:true,glow:true,shadow:true,cat:true};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const label={rest:'편안하게 쉬는 중',blink:'눈을 깜빡이는 중',tail:'꼬리를 살짝 흔드는 중',yawn:'하품하는 중',settle:'웅크려 쉬려는 중',curl:'잠깐 쉬는 중',wake:'다시 편하게 쉬는 중'};
const frameKeys=Object.keys(POSE_BOUNDS['desk-front']);
const loaded=new Map(),pending=new Map();
const asset=(v,n)=>'diorama/'+v+'/'+n+'?v=9';
const atlasName=(key,m)=>'v6-'+key+'-'+m+'.webp';
const transitions={yawn:['rest','yawn-peak'],lower:['rest','head-down'],curl:['head-down','curl']};
const catName=(p,m)=>'v4-cat-'+p+'-'+m+'.png',shadowName=(p,m)=>'v4-shadow-'+p+'-'+m+'.png';
let seq=0,run=0,clicks=[],coolUntil=0,speechTimer,settling=false,blinkAmount=0,morph=null,reacting=false,lastLine='',restInteracted=false;
const eyeCache=new Map();
const greetings=['왔어? 보고 싶었어!','야옹! 나 좀 봐.','기다리고 있었어.','나랑 조금만 놀다 가.','안녕! 오늘도 쓰다듬어 줄 거지?','여기 있었어. 같이 놀자!'];
const affection=['한 번 더!','좋아. 계속해 줘.','야옹, 야옹!','나 여기 있어!','손 떼지 말고 조금만 더.','너 옆에 있는 게 좋아.','헤헤, 기분 좋다.','벌써 끝이야?','오늘도 내 옆에 있어 줘.','응! 바로 거기!'];
const guideLines=['나랑 놀다가 키보드 소리도 들어 봐.','스위치마다 소리가 다르더라. 같이 들어 볼래?','마음에 드는 스위치 찾으면 나한테도 알려 줘.'];
const yawnLines=['잠깐만, 하품 중이잖아.','아, 잠깐만…','지금 좀 졸려.','하품 끝나면 만져 줘.'];
const restLines=['나 자고 있잖아.','지금은 좀 내버려 둬.','조금 있다가 놀자.','건들지 마, 잘래.'];
function randomLine(pool){
 const options=pool.filter(x=>x!==lastLine);
 const msg=options[Math.floor(Math.random()*options.length)]||pool[0];lastLine=msg;return msg;
}
function load(v,n){
 const url=asset(v,n);
 if(loaded.has(url))return Promise.resolve(loaded.get(url));
 if(!pending.has(url))pending.set(url,new Promise((ok,fail)=>{const im=new Image();im.onload=()=>{loaded.set(url,im);pending.delete(url);ok(im)};im.onerror=()=>{pending.delete(url);fail(Error('Image load failed: '+n))};im.src=url}));
 return pending.get(url);
}
function files(s){
 const m=s.mode;
 return ['base-fixed.png',...(m==='night'?['ambient-night.png','lamp-glow-night.png']:[]),'window-'+m+'.png','monitor-'+m+'.png','lamp-on.png','lamp-off.png',catName(s.pose,m),shadowName(s.pose,m),...(['blink','yawn','settle','wake'].includes(s.action)?[catName('rest',m),catName('eyes-closed',m)]:[]),...(s.action==='yawn'?[atlasName('yawn',m),shadowName('rest',m),shadowName('yawn-peak',m)]:['settle','wake'].includes(s.action)?[atlasName('lower',m),atlasName('curl',m),shadowName('rest',m),shadowName('head-down',m),shadowName('curl',m)]:[])];
}
function image(id,n,show=true){const el=$(id),url=asset(st.view,n);if(el.getAttribute('src')!==url)el.src=url;el.classList.toggle('hidden',!show)}
function draw(id,name,w,h,show){
 const can=$(id),im=loaded.get(asset(st.view,name));
 if(can.width!==w||can.height!==h){can.width=w;can.height=h}
 const ctx=can.getContext('2d');
 // Only a single complete frame exists on the canvas. Never overlay an open eye and a closed eye.
 ctx.clearRect(0,0,w,h);
 if(im&&show)ctx.drawImage(im,0,0,w,h);
 can.classList.toggle('hidden',!show);
}
// Eyelid animation is local to the two eyes. The resting sprite, body silhouette,
// fur, ears, paws, tail and shadow remain identical through the entire blink.
const EYES={
 'desk-front':[[76.7,126.3,7.5,6.4,.09,0,0],[109.4,125.3,7.6,6.5,-.12,0,0]],
 'room-angle':[[146.6,82.9,7.7,6.7,.30,-3,-1],[172.0,79.9,5.6,7.1,-.42,-6,1]]
};
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
function eyeData(v,m){
 const key=v+'|'+m;
 if(eyeCache.has(key))return eyeCache.get(key);
 const a=loaded.get(asset(v,catName('rest',m))),c=loaded.get(asset(v,catName('eyes-closed',m)));
 if(!a||!c)return null;
 const {width:w,height:h}=META.views[v].sprite;
 const tmp=document.createElement('canvas');tmp.width=w;tmp.height=h;
 const g=tmp.getContext('2d',{willReadFrequently:true});
 g.drawImage(a,0,0,w,h);const open=g.getImageData(0,0,w,h);
 g.clearRect(0,0,w,h);g.drawImage(c,0,0,w,h);const shut=g.getImageData(0,0,w,h);
 const data={open,shut,w,h};eyeCache.set(key,data);return data
}
function paintBlink(amount){
 if(st.pose!=='rest'||!visible.cat)return;
 const v=st.view,m=st.mode,src=eyeData(v,m);
 if(!src)return;
 const {open,shut,w,h}=src,ctx=$('cat').getContext('2d');
 if(amount<=0){ctx.putImageData(open,0,0);return}
 const out=new ImageData(new Uint8ClampedArray(open.data),w,h),p=Math.max(0,Math.min(amount,1));
 for(const [cx,cy,rx,ry,tilt,dx,dy] of EYES[v]){
   const x0=Math.max(0,Math.floor(cx-rx-5)),x1=Math.min(w-1,Math.ceil(cx+rx+5));
   const y0=Math.max(0,Math.floor(cy-ry-8)),y1=Math.min(h-1,Math.ceil(cy+ry+8));
   for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){
    const x=X-cx,y=Y-cy-tilt*x;
    const r=Math.hypot(x/(rx+3.4),y/(ry+3.8));
    const patch=1-smooth(.74,1,r);
    if(patch<=0)continue;
    const arc=Math.sqrt(Math.max(0,1-(x/(rx+1.5))**2)),line=1.4*p;
    const upper=-(ry+1)*arc*(1-p)+line,lower=(ry+1)*arc*(1-p)+line;
    const cover=p>=.999?1:Math.max(1-smooth(upper-.55,upper+.55,y),smooth(lower-.55,lower+.55,y));
    const weight=patch*cover*Math.min(1,p*5);
    if(weight<=0)continue;
    let sx=Math.max(0,Math.min(w-1,X+dx)),sy=Math.max(0,Math.min(h-1,Y+dy));
    let k=(sy*w+sx)*4;
    if(shut.data[k+3]<230){sx=Math.max(sx-3,0);k=(sy*w+sx)*4}
    const i=(Y*w+X)*4;
    // Only iris-free eyelid pixels are revealed. No second iris is ever painted.
    for(let ch=0;ch<3;ch++)out.data[i+ch]=Math.round(out.data[i+ch]*(1-weight)+shut.data[k+ch]*weight);
   }
 }
 ctx.putImageData(out,0,0);
}
async function animateBlink(token,slow=false){
 if(run!==token||!visible.cat)return false;
 blinkAmount=0;
 await apply({pose:'rest',action:'blink'});
 if(run!==token||!visible.cat)return false;
 const down=slow?210:115,hold=slow?210:65,up=slow?270:165,total=down+hold+up;
 return new Promise(resolve=>{
  let start;
  const tick=now=>{
    if(run!==token||!visible.cat){resolve(false);return}
    if(start===undefined)start=now;
    const t=now-start;
    if(t>=total){blinkAmount=0;paintBlink(0);resolve(true);return}
    blinkAmount=t<down?smooth(0,down,t):t<down+hold?1:1-smooth(down+hold,total,t);
    paintBlink(blinkAmount);requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick)
 })
}

// Each frame is a single silhouette, anatomically aligned before interpolation.
// Mouth opens progressively; head and tail tuck in separate transitions.
// Atlas cells share fixed dimensions and the same chair contact anchor.
function paintMorph(){
 if(!morph||!visible.cat)return;
 const {key,amount}=morph,v=st.view,m=st.mode,{width:w,height:h}=META.views[v].sprite;
 const atlas=loaded.get(asset(v,atlasName(key,m)));
 if(!atlas)return;
 const c=$('cat').getContext('2d'),index=Math.round(Math.min(1,Math.max(0,amount))*20);
 c.clearRect(0,0,w,h);
 c.drawImage(atlas,(index%7)*w,Math.floor(index/7)*h,w,h,0,0,w,h);
 if(!visible.shadow)return;
 const [a,b]=transitions[key],sh=$('shadow').getContext('2d');
 const A=loaded.get(asset(v,shadowName(a,m))),B=loaded.get(asset(v,shadowName(b,m)));
 if(A&&B){
   const {width:W,height:H}=META.canvas;
   sh.clearRect(0,0,W,H);
   sh.save();sh.globalCompositeOperation='lighter';
   sh.globalAlpha=1-amount;sh.drawImage(A,0,0,W,H);
   sh.globalAlpha=amount;sh.drawImage(B,0,0,W,H);sh.restore();
 }
}
function tween(token,duration,paint){
 if(run!==token||!visible.cat)return Promise.resolve(false);
 if(reduce){paint(1);return Promise.resolve(true)}
 return new Promise(resolve=>{
   let start;
   function tick(now){
     if(run!==token||!visible.cat){resolve(false);return}
     if(start===undefined)start=now;
     const t=Math.min(1,(now-start)/duration);
     paint(smooth(0,1,t));
     if(t>=1)resolve(true);else requestAnimationFrame(tick)
   }
   requestAnimationFrame(tick)
 })
}
async function eyeTo(token,action,from,to,ms){
 if(run!==token||!visible.cat)return false;
 morph=null;blinkAmount=from;await apply({pose:'rest',action});
 if(run!==token||!visible.cat)return false;
 return tween(token,ms,t=>{blinkAmount=from+(to-from)*t;paintBlink(blinkAmount)})
}
async function morphTo(token,action,key,from,to,ms){
 if(run!==token||!visible.cat)return false;
 const [a,b]=transitions[key];
 morph={key,amount:from};blinkAmount=0;
 await apply({pose:from===0?a:b,action});
 if(run!==token||!visible.cat)return false;
 const ok=await tween(token,ms,t=>{
    morph={key,amount:from+(to-from)*t};paintMorph()
 });
 if(!ok)return false;
 // Keep the exact final atlas cell while loading and committing the end pose.
 const last=to===1?b:a;
 if(last==='rest')blinkAmount=1;
 morph=null;
 await apply({pose:last,action});
 return run===token&&visible.cat
}
async function yawnMotion(token){
 if(!await eyeTo(token,'yawn',0,1,350))return false;
 if(!await morphTo(token,'yawn','yawn',0,1,560))return false;
 await pause(420);
 if(run!==token)return false;
 if(!await morphTo(token,'yawn','yawn',1,0,740))return false;
 await pause(160);
 return eyeTo(token,'yawn',1,0,380)
}
async function settleMotion(token){
 if(!await eyeTo(token,'settle',0,1,400))return false;
 await pause(120);
 if(!await morphTo(token,'settle','lower',0,1,820))return false;
 await pause(120);
 return morphTo(token,'settle','curl',0,1,1000)
}
async function wakeMotion(token){
 if(!await morphTo(token,'wake','curl',1,0,880))return false;
 if(!await morphTo(token,'wake','lower',1,0,780))return false;
 return eyeTo(token,'wake',1,0,480)
}

function render(){
 const v=st.view,m=st.mode,s=META.views[v].sprite,b=POSE_BOUNDS[v][st.pose]||POSE_BOUNDS[v].rest;
 root.dataset.theme=m;
 $('scene').dataset.view=v;
 document.querySelectorAll('[data-view-btn]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.viewBtn===v));
 document.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.mode===m));
 $('viewHit').setAttribute('aria-label',v==='room-angle'?'책상 앞으로 가기':'방 전체 보기');
 $('modeHit').setAttribute('aria-label',m==='day'?'밤으로 바꾸기':'낮으로 바꾸기');
 $('motionSelect').value=st.motion;
 $('motionStatus').textContent=label[st.action]||label.rest;
 image('base','base-fixed.png');
 image('ambient','ambient-night.png',m==='night');
 image('glow','lamp-glow-night.png',m==='night'&&visible.glow&&visible.lamp);
 image('window','window-'+m+'.png',visible.window);
 image('monitor','monitor-'+m+'.png',visible.monitor);
 image('lamp',m==='day'||!visible.lamp?'lamp-off.png':'lamp-on.png');
 draw('shadow',shadowName(st.pose,m),META.canvas.width,META.canvas.height,visible.shadow&&visible.cat);
 draw('cat',catName(st.pose,m),s.width,s.height,visible.cat);
 if(morph)paintMorph();else if(blinkAmount>0&&st.pose==='rest')paintBlink(blinkAmount);
 const cat=$('cat'),hit=$('catClick');
 Object.assign(cat.style,{left:s.x/META.canvas.width*100+'%',top:s.y/META.canvas.height*100+'%',width:s.width/META.canvas.width*100+'%',height:s.height/META.canvas.height*100+'%',transformOrigin:((b[0]+b[2])/2/s.width*100)+'% '+b[3]/s.height*100+'%'});
 cat.classList.toggle('breathing',st.pose==='curl'&&!morph&&st.action==='curl'&&!reduce&&visible.cat);
 // Keep click target stable over the whole resting cat even when the head lowers or the tail curls.
 const base=POSE_BOUNDS[v].rest,p=9;
 Object.assign(hit.style,{left:(s.x+base[0]-p)/META.canvas.width*100+'%',top:(s.y+base[1]-p)/META.canvas.height*100+'%',width:(base[2]-base[0]+2*p)/META.canvas.width*100+'%',height:(base[3]-base[1]+2*p)/META.canvas.height*100+'%'});
 hit.classList.toggle('hidden',!visible.cat);
 $('speech').style.left=(s.x+(base[0]+base[2])/2)/META.canvas.width*100+'%';
 $('speech').style.top=(s.y+base[1]-8)/META.canvas.height*100+'%';
}
async function apply(patch){
 desired={...desired,...patch};const next={...desired},token=++seq;
 try{
  await Promise.all(files(next).map(n=>load(next.view,n)));
  if(token!==seq)return false;
  Object.assign(st,next);render();return true
 }catch(e){console.error(e);if(token===seq){desired={...st};say('이미지를 불러오지 못했어. 다시 눌러줘.')}return false}
}
function say(msg,ms=2800){
 if(!visible.cat)return;
 $('speech').textContent=msg;$('speech').classList.remove('hidden');
 clearTimeout(speechTimer);speechTimer=setTimeout(()=>$('speech').classList.add('hidden'),ms)
}
function silence(){clearTimeout(speechTimer);$('speech').classList.add('hidden')}
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function warm(){
 const v=desired.view,m=desired.mode;
 await Promise.allSettled([...frameKeys.flatMap(p=>[load(v,catName(p,m)),load(v,shadowName(p,m))]),...Object.keys(transitions).map(k=>load(v,atlasName(k,m)))]);
}
function cancel(){run++;settling=false;blinkAmount=0;morph=null;reacting=false;return run}
async function play(steps,action,token){
 for(const [pose,ms] of steps){
  if(run!==token||!visible.cat)return false;
  await apply({pose,action});
  if(run!==token||!visible.cat)return false;
  if(ms)await pause(ms);
 }
 return run===token&&visible.cat
}
const tail=[['rest',190],...Array.from({length:8},(_,i)=>['tail-'+(i+1),82]),['rest',300]];
function motion(name,token,slow=false){return name==='blink'?animateBlink(token,slow):name==='yawn'?yawnMotion(token):play(tail,name,token)}
async function goRest(token,animated=true){
 if(run!==token)return false;
 if(st.pose==='curl'&&animated&&!reduce)return wakeMotion(token);
 return apply({pose:'rest',action:'rest'});
}
async function autoLoop(token,delay=3300){
 if(reduce||desired.motion!=='auto')return;
 while(run===token&&visible.cat&&desired.motion==='auto'){
  await pause(delay);
  if(run!==token||!visible.cat||desired.motion!=='auto')return;
  if(Date.now()<coolUntil){delay=Math.max(coolUntil-Date.now()+100,250);continue}
  if(st.pose==='curl'){
   await goRest(token);
   delay=3500;continue
  }
  const r=Math.random();
  if(r>=.94){await sleepCurl(token,true);return}
  const name=r<.56?'blink':r<.85?'tail':'yawn';
  if(!await motion(name,token))return;
  if(run!==token)return;
  await apply({pose:'rest',action:'rest'});
  delay=3400+Math.random()*4800;
 }
}
async function sleepCurl(token,automatic){
 if(run!==token)return;
 restInteracted=false;settling=true;await apply({motion:automatic?'auto':'curl',action:'settle'});
 if(reduce)await apply({pose:'curl',action:'curl'});
 else if(st.pose!=='curl')await settleMotion(token);
 if(run!==token)return;
 settling=false;await apply({pose:'curl',action:'curl'});
 if(!automatic)return;
 // Natural random nap. A tap does not wake Tani or prolong the nap.
 coolUntil=Date.now()+9000+Math.random()*6000;
 while(run===token&&visible.cat&&Date.now()<coolUntil)await pause(Math.min(500,Math.max(coolUntil-Date.now(),50)));
 if(run!==token||!visible.cat)return;
 clicks=[];coolUntil=0;const greeted=restInteracted;await goRest(token);
 if(run===token){await apply({action:'rest'});if(greeted)say('다 쉬었어. 다시 놀자!',2400);autoLoop(token,3300)}
}
async function chooseMotion(name){
 const token=cancel();silence();clicks=[];coolUntil=0;
 await apply({motion:name});
 if(name==='curl'){await sleepCurl(token,false);return}
 await goRest(token);
 if(run!==token)return;
 if(name==='auto'){await apply({action:'rest'});autoLoop(token,2000);return}
 if(name==='rest'){await apply({action:'rest'});return}
 do{
  if(!await motion(name,token,true))return;
  if(run!==token)return;
  await apply({pose:'rest',action:'rest'});
  await pause(1050);
 }while(run===token&&visible.cat&&desired.motion===name&&!reduce);
}
async function changeScene(key,val,push=true){
 silence();clearActive();
 if(key==='mode'){try{localStorage.setItem('kidiWorldTheme',val)}catch(e){}}
 if(key==='view'&&push&&val!==viewFromHash()){
  if(val==='desk-front')history.pushState({view:'desk'},'','#desk');
  else history.pushState({view:'room'},'',location.pathname+location.search);
 }
 await apply({[key]:val});warm()
}
document.querySelectorAll('[data-view-btn]').forEach(b=>b.onclick=()=>changeScene('view',b.dataset.viewBtn));
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>changeScene('mode',b.dataset.mode));
$('motionSelect').onchange=()=>chooseMotion($('motionSelect').value);
document.querySelectorAll('[data-layer]').forEach(b=>b.onchange=async()=>{
 visible[b.dataset.layer]=b.checked;
 if(b.dataset.layer==='cat'){
  silence();const token=cancel();clicks=[];coolUntil=0;
  await apply({pose:'rest',action:'rest',motion:'auto'});
  if(b.checked&&run===token)autoLoop(token)
 }else{render()}
});
$('viewHit').onclick=()=>{
 if(desired.view==='desk-front'&&history.state&&history.state.view==='desk'){history.back();return}
 changeScene('view',desired.view==='room-angle'?'desk-front':'room-angle');
};
addEventListener('popstate',()=>changeScene('view',viewFromHash(),false));
$('modeHit').onclick=()=>changeScene('mode',desired.mode==='day'?'night':'day');
$('catClick').onclick=async()=>{
 clearActive();
 if(!visible.cat)return;
 const now=Date.now();
 // The mood depends on what Tani is doing, never on an arbitrary click count.
 // Do not interrupt an approved motion to display a reaction.
 if(st.action==='yawn'||desired.action==='yawn'){
  say(randomLine(yawnLines),2100);return
 }
 if(settling||st.pose==='curl'||['settle','curl'].includes(st.action)||['settle','curl'].includes(desired.action)){
  restInteracted=true;say(randomLine(restLines),2300);return
 }
 if(st.action==='wake'||desired.action==='wake'){
  say('잠깐만, 일어나는 중이야.',1800);return
 }
 clicks=clicks.filter(t=>now-t<8000);clicks.push(now);
 const count=clicks.length;
 const msg=randomLine(count===1?(Math.random()<.12?guideLines:greetings):affection);
 say(msg,2800);
 // Update the message immediately, but do not restart a motion with every tap.
 if(reacting||(desired.motion==='auto'&&['blink','tail','yawn','wake'].includes(st.action)))return;
 const token=cancel();reacting=true;
 try{
  await apply({motion:'auto'});if(run!==token)return;
  if(st.pose==='curl'){
   await goRest(token);if(run!==token)return;
  }
  const name=Math.random()<.23?'tail':'blink';
  if(!reduce)await motion(name,token,true);
  if(run!==token)return;
  await apply({pose:'rest',action:'rest'});
  if(run===token)autoLoop(token,3200);
 }finally{if(run===token)reacting=false}
};
(async()=>{await apply(st);warm();autoLoop(run,3500)})();


/* ---------- 물건 = 메뉴 (운영용) ---------- */
const CONTENTS={
 typing:{eyebrow:'KEYBOARD',title:'타건 플레이룸',href:'typing.html'},
 lab:{eyebrow:'SWITCH TESTER',title:'스위치 연구소',desc:'스위치를 찾아보고, 소리를 듣고, 내 키보드에 조합해서 저장해요.'},
 worldcup:{eyebrow:'MONITOR',title:'소리 이상형 월드컵',desc:'이름과 사진은 가리고, 소리만 듣고 더 좋은 쪽을 골라요.'},
 ripple:{eyebrow:'MOUSE',title:'타입별 원형 반응',desc:'스위치 종류마다 다른 모양의 동그라미가 퍼져요.'}
};
const canHover=matchMedia('(hover: hover)');
let activeSpot=null;
function clearActive(){if(activeSpot){activeSpot.classList.remove('is-active');activeSpot=null}}
const sheet=$('contentSheet');
function openContent(key){
 const c=CONTENTS[key];if(!c)return;
 if(c.href){location.href=c.href;return}
 $('sheetEyebrow').textContent=c.eyebrow;$('sheetTitle').textContent=c.title;$('sheetDesc').textContent=c.desc;
 silence();sheet.showModal();
}
sheet.addEventListener('click',e=>{if(e.target===sheet)sheet.close()});
sheet.addEventListener('close',clearActive);
function touchFirst(btn,e){
 // 마우스가 없는 기기: 첫 터치는 외곽선과 안내만, 한 번 더 누르면 들어가기
 if(!canHover.matches&&e.detail>0&&activeSpot!==btn){clearActive();activeSpot=btn;btn.classList.add('is-active');return true}
 return false;
}
document.querySelectorAll('[data-content]').forEach(btn=>{
 btn.setAttribute('aria-label',btn.querySelector('.chip b').textContent+', '+CONTENTS[btn.dataset.content].title+' 열기');
 btn.addEventListener('click',e=>{if(!touchFirst(btn,e))openContent(btn.dataset.content)});
});
document.querySelectorAll('[data-enter]').forEach(btn=>btn.addEventListener('click',()=>changeScene('view','desk-front')));
document.addEventListener('click',e=>{if(activeSpot&&!e.target.closest('.spot'))clearActive()});
