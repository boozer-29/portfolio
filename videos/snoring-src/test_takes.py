import json,os,sys,subprocess,base64,concurrent.futures as cf
# usage: tts.py cands.json : {key:[voice,text]} -> audio_cand/key.mp3 ; key starting 'fx' -> [prompt, seconds]
K=os.environ['ELEVENLABS_API_KEY']; J=json.load(open(sys.argv[1]))
def one(k):
    v,t=J[k]
    if os.path.exists(f'audio_cand/{k}.mp3'): return k+' skip'
    if k.startswith('fx'):
        subprocess.run(['curl','-sS','-H','xi-api-key: '+K,'-H','Content-Type: application/json','-d',json.dumps({'text':v,'duration_seconds':t,'prompt_influence':0.5}),'https://api.elevenlabs.io/v1/sound-generation','-o',f'audio_cand/{k}.mp3']); return k+' fx'
    r=subprocess.run(['curl','-sS','-H','xi-api-key: '+K,'-H','Content-Type: application/json','-d',json.dumps({'text':t,'model_id':'eleven_v3'}),f'https://api.elevenlabs.io/v1/text-to-speech/{v}/with-timestamps?output_format=mp3_44100_128'],capture_output=True,text=True); j=json.loads(r.stdout)
    if 'audio_base64' not in j: return k+' ERR '+r.stdout[:200]
    open(f'audio_cand/{k}.mp3','wb').write(base64.b64decode(j['audio_base64'])); json.dump(j['alignment'],open(f'audio_cand/{k}.json','w')); return k+' ok'
with cf.ThreadPoolExecutor(2) as p: print(*p.map(one,J),sep='\n')
def scribe(k):
    r=subprocess.run(['curl','-sS','-H','xi-api-key: '+K,'-F','model_id=scribe_v1','-F','tag_audio_events=true','-F',f'file=@audio_cand/{k}.mp3','https://api.elevenlabs.io/v1/speech-to-text'],capture_output=True,text=True); j=json.loads(r.stdout); d=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio_cand/{k}.mp3'],capture_output=True,text=True).stdout.strip()
    return f"{k:12} {float(d):5.2f}s  {j.get('text')}"
with cf.ThreadPoolExecutor(2) as p: print(*p.map(scribe,[k for k in J if os.path.exists(f'audio_cand/{k}.mp3')]),sep='\n')
