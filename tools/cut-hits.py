"""타건음 자르기
audio/*.mp4 타건 영상에서 한 번씩 친 소리를 잘라 audio/hits/<스위치>/1~8.wav 로 저장하고
audio/hits/manifest.json (한글 스위치 이름 → 폴더) 을 만든다.
한글 이름과 영상 파일 연결은 js/script.js 의 soundSrc 를 그대로 따른다.

사용법 (저장소 맨 위 폴더에서):  python3 tools/cut-hits.py
필요한 것: python3, numpy, ffmpeg
"""
import sys, os, re, json, wave, subprocess, tempfile, numpy as np
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
SND=tempfile.mkdtemp(prefix='kidi-hits-')+'/'
for sub in ('wav','clean','det'): os.makedirs(SND+sub,exist_ok=True)
def prep(base):
    src=REPO+'audio/'+base+'.mp4'
    run=lambda af,out: subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-vn','-ac','1','-ar','44100']+(['-af',af] if af else [])+[out],check=True)
    run(None, SND+'wav/'+base+'.wav')
    run('highpass=f=90:poles=2,afftdn=nr=12:nf=-45:tn=1', SND+'clean/'+base+'.wav')   # 저음 웅웅거림·잡음 줄이기
    run('highpass=f=1200:poles=2,lowpass=f=9000', SND+'det/'+base+'.wav')              # 타건 순간 찾기용
OUT=REPO+'audio/hits/'
N_KEEP=8
def load(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768; return x,w.getframerate()
def slug(s): return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
# 한글 이름 ↔ 파일 이름 (기존 사이트의 soundSrc 그대로)
src=open(REPO+'js/script.js',encoding='utf-8').read()
pairs=re.findall(r"soundSrc\['([^']+)'\]\s*=\s*'audio/([^']+)\.mp4'",src)
manifest={}; report=[]
os.makedirs(OUT,exist_ok=True)
for ko,base in pairs:
    prep(base)
    # y: 저음 웅웅거림·잡음을 줄인 소리 (잘라서 쓸 것)
    # z: 타건 순간을 찾기 쉽게 높은 음만 남긴 소리 (찾기에만 씀)
    y,sr=load(SND+'clean/'+base+'.wav'); z,_=load(SND+'det/'+base+'.wav')
    # 잡음 줄이기 필터가 소리를 약 25ms 늦게 내보내서, 원본과 맞춰 당겨줌
    raw,_=load(SND+'wav/'+base+'.wav'); m=min(len(raw),len(y)); L=1<<int(np.ceil(np.log2(2*m)))
    cc=np.fft.irfft(np.fft.rfft(y[:m],L)*np.conj(np.fft.rfft(raw[:m],L)),L)
    lag=int(np.argmax(cc[:4000]))
    y=np.concatenate([y[lag:],np.zeros(lag,np.float32)])
    hop=int(sr*0.002); n=len(z)//hop
    e=np.sqrt((z[:n*hop].reshape(n,hop)**2).mean(1))
    floor=np.median(e); top=np.percentile(e,99.7)
    th=max(floor*4, floor+(top-floor)*0.22)
    # 봉우리 찾기 (60ms 안에서 가장 큰 것)
    gap=int(0.06/0.002); peaks=[]
    for i in range(1,n-1):
        if e[i]>=th and e[i]==e[max(0,i-gap):i+gap].max(): peaks.append(i)
    # 소리 시작점: 봉우리 앞으로 바닥 소음 수준까지 거슬러 올라감
    cands=[]
    for pk in peaks:
        # 시작점: 봉우리 크기의 25%를 처음 넘는 순간 (최대 12ms 앞까지)
        s=pk
        while s>0 and pk-s<int(0.012/0.002) and e[s-1]>e[pk]*0.25: s-=1
        prev=[q for q in peaks if 0<pk-q<int(0.09/0.002)]
        if prev and max(e[q] for q in prev)>e[pk]*0.5: continue   # 바로 앞에 큰 소리가 있으면 꼬리라서 제외
        # 끝점: 소리가 바닥 소음 가까이 줄어들어 15ms 동안 유지되면 끝 (60~160ms)
        lo=floor*1.6; end=pk; quiet=0
        while end<n-1 and end-s<int(0.16/0.002):
            end+=1; quiet = quiet+1 if e[end]<lo else 0
            if quiet>=int(0.015/0.002) and end-s>=int(0.06/0.002): break
        nxt=[q for q in peaks if 0<q-pk<int(0.16/0.002)]
        if nxt: end=min(end, min(nxt)-int(0.004/0.002))
        if (end-s)*0.002<0.045: continue                         # 너무 짧으면 제외
        cands.append((e[pk]/floor, s*hop, end*hop))
    cands.sort(reverse=True); keep=sorted(cands[:N_KEEP],key=lambda c:c[1])
    sl=slug(base); d=OUT+sl+'/'; os.makedirs(d,exist_ok=True)
    for f in os.listdir(d): os.remove(d+f)
    peak_all=max(np.abs(y[s0:e0]).max() for _,s0,e0 in keep)
    for k,(snr,s0,e0) in enumerate(keep,1):
        s0=max(0,s0-int(sr*0.003)); seg=y[s0:e0].copy()
        fi=int(sr*0.002); fo=min(int(sr*0.025),len(seg)//3)
        seg[:fi]*=np.linspace(0,1,fi); seg[-fo:]*=np.linspace(1,0,fo)**2
        seg=seg/peak_all*0.89     # 스위치 안에서는 크기 차이를 그대로, 스위치끼리는 가장 큰 타건 기준으로 맞춤
        # WAV로 저장: MP3는 앞에 짧은 무음이 붙어서 타건 반응이 늦어짐
        w=wave.open(d+f'{k}.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((seg*32767).astype(np.int16).tobytes()); w.close()
    snr=float(np.median([c[0] for c in keep]))
    manifest[ko]={'dir':'audio/hits/'+sl,'count':len(keep)}
    if snr<15: manifest[ko]['note']='원본 녹음 잡음이 커서 소리가 흐릴 수 있음'
    report.append((ko,lag,len(keep),round(float(np.median([c[0] for c in keep])),1)))
json.dump(manifest,open(OUT+'manifest.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
for r in report: print(r)
