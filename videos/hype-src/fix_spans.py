# Re-time caption words to the Scribe transcript of the final mix and rebuild audible spans (hold through pauses < 0.34 s).
import json, os
D=json.load(open('dialogue.json'))
S=[w for w in json.load(open('mix_stt.json'))['words'] if w['type']=='word']
for c in D:
    if c['kind']=='shout': continue
    nxt=min([d['spans'][0][0] for d in D if d['spans'][0][0]>c['spans'][0][0]+0.05] or [1e9])
    a,b=c['spans'][0][0]-0.3,c['spans'][-1][1]+0.5
    own=any(k in ' '.join(x['w'] for x in c['words']).lower() for k in ('ombo','claat'))   # Dougie's own BOMBOCLAAT is his line; anyone else's is a shout bleeding in
    ws=[w for w in S if a<=w['start']<=min(b,nxt-0.05) and (own or not any(k in w['text'].lower() for k in ('ombo','umbo','umba')))]
    n=len(c['words'])
    if n>len(ws) and any(w['w'].lower().startswith('bombo') and len(w['w'])<9 for w in c['words']):   # a split 'bombo... claat' comes back as one word: split it back at its middle
        ws=[x for w in ws for x in ([dict(w,end=(w['start']+w['end'])/2),dict(w,start=(w['start']+w['end'])/2)] if 'claat' in w['text'].lower() and len(w['text'])>8 else [w])]
    # patois vs Scribe: 'enuh' comes back as 'you know' (extra words: the last caption word spans them all); an unvoiced 'Shh!' is not heard (missing leading words sit just before the first heard one)
    if len(ws)>n:   # extras merge into the last word only while they run on without a gap (> 0.4 s gap = the next cue's words)
        k=n
        while k<len(ws) and ws[k]['start']-ws[k-1]['end']<0.4: k+=1
        T=[(w['start'],w['end']) for w in ws[:n-1]]+[(ws[n-1]['start'],ws[k-1]['end'])]
    elif n-2<=len(ws)<n and ws: m=n-len(ws); T=[(ws[0]['start']-0.2*(m-k),ws[0]['start']-0.2*(m-k)+0.15) for k in range(m)]+[(w['start'],w['end']) for w in ws]
    elif len(ws)==n: T=[(w['start'],w['end']) for w in ws]
    else: print('COUNT MISMATCH',c['speaker'],[w['w'] for w in c['words']],[w['text'] for w in ws]); continue
    for cw,(s,e) in zip(c['words'],T): cw['t']=round(s,3); cw['e']=round(e,3)
    sp=[]
    for s,e in T:
        if sp and s-sp[-1][2]<0.34: sp[-1][1]=e+0.12; sp[-1][2]=e
        else: sp.append([s-0.06,e+0.12,e])
    c['spans']=[[round(x,3),round(y,3)] for x,y,_ in sp]
    print(f"{c['speaker']:9}",c['spans'],' '.join(w['w'] for w in c['words']))
json.dump(D,open('dialogue.json','w'),indent=1)

# shouts: spans only where the voice stem is really sounding (>= -40 dB and 10 dB over the bed), gaps > 0.15 s left uncaptioned
import subprocess, numpy as np
# speech band only (300 Hz-4 kHz): AURA's bass would otherwise hide a clearly heard shout (MASTER_PROMPT 9.18)
def ld(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-af','highpass=f=300,lowpass=f=4000','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
VS,BS=ld('stem_voice.wav'),ld('stem_bg.wav'); lv=lambda x,i: 20*np.log10(np.sqrt(np.mean(x[max(0,i-320):i+320]**2))+1e-12)   # same window as verify_captions.py
for c in D:
    if c['kind']!='shout': continue
    # frame by frame, the same test verify_captions.py uses; runs shorter than 0.2 s are dropped, silent gaps stay uncaptioned
    a,b=c['spans'][0][0]-0.1,c['spans'][-1][1]+0.1; sp=[]
    for k in range(int(a*30),int(b*30)+1):
        O=k/30; i=int(O*16000)
        if lv(VS,i)>-38 and lv(VS,i)>lv(BS,i)+6:
            if sp and k-sp[-1][1]==1: sp[-1][1]=k
            else: sp.append([k,k])
    c["spans"]=[[round(x/30-0.01,3),round(y/30,3)] for x,y in sp if y-x>=5]
    # a muffled start (the open-jaw 'Bbmmbo') can sit under the speech-band test but Scribe still hears it: start the caption at the first heard word
    hw=[w['start'] for w in S if c['spans'] and a<=w['start']<c['spans'][0][0]-0.1 and any(k in w['text'].lower() for k in ('omb','umb','mbo'))]
    if hw: c['spans'][0][0]=round(min(hw)-0.03,3)
    print('shout',c['file'],c['spans'])
# Scribe merges the layered crowd chants (and runs the sea chant into Kevin's next line): pin those words to the measured audio (MASTER_PROMPT 9.26)
PIN = {'Bum-bum-bum-bum...': [('Bum-bum-bum-bum...', 29.96, 31.05), ('BOMBOCLAAT!', 31.72, 32.66)],
       'Bombo...': [('Bombo...', 60.8, 61.85), ('claaat...', 61.9, 63.6)],
       'Mi just did want': [('Mi', 64.14, 64.34), ('just', 64.42, 64.58), ('did', 64.62, 64.76), ('want', 64.82, 65.06), ('a', 65.08, 65.14), ('likkle', 65.18, 65.38), ('encouragement.', 65.44, 66.38)]}
for c in D:
    key=next((k for k in PIN if ' '.join(w['w'] for w in c['words']).startswith(k)),None)
    if key and c['words'][0]['t']>29:
        c['words']=[{'w':w,'t':t,'e':e} for w,t,e in PIN[key]]; c['spans']=[[PIN[key][0][1]-0.06,PIN[key][-1][2]+0.1]] if key!='Bum-bum-bum-bum...' else [[29.9,31.08],[31.66,32.76]]   # the silent beat before the heave stays uncaptioned; print('pinned',key,c['spans'])
json.dump(D,open('dialogue.json','w'),indent=1)
