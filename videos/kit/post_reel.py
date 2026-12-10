# Post a reel to @2x.poly through Instagram's official API (Instagram API with Instagram Login). Two steps, so nothing goes live without the owner's yes:
#   python3 kit/post_reel.py prepare <slug>     upload polygram-<slug>-1080p.mp4 + caption + cover, wait until Instagram has processed it, print the container id
#   python3 kit/post_reel.py publish <id>       make it live (only after the owner says yes)
#   python3 kit/post_reel.py check <slug>       validate the files and caption only (no network)
# Needs: the token in the Keychain (service "instagram"), and covers/<slug>_cover.jpg pushed to GitHub (Instagram fetches the cover from its public raw URL).
import json, os, subprocess, sys, time, urllib.parse, urllib.request
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = 'https://graph.instagram.com/v22.0'
RAW = 'https://raw.githubusercontent.com/boozer-29/portfolio/claude/cool-bardeen-010lrr/videos/covers'

def files(slug):
    mp4, cap, cov = f'{V}/polygram-{slug}-1080p.mp4', f'{V}/covers/{slug}_caption.txt', f'{V}/covers/{slug}_cover.jpg'
    for p in (mp4, cap, cov): assert os.path.exists(p), f'missing {p}'
    caption = open(cap).read().strip()
    assert len(caption) <= 2200 and caption.count('#') <= 30, 'caption over 2,200 characters or 30 hashtags'
    return mp4, caption, f'{RAW}/{slug}_cover.jpg'

def token():
    t = os.environ.get('IG_TOKEN') or subprocess.run(['security', 'find-generic-password', '-a', os.environ['USER'], '-s', 'instagram', '-w'], capture_output=True, text=True).stdout.strip()
    assert t, 'no token: store it with  security add-generic-password -a "$USER" -s instagram -w'
    return t

def call(method, url, data=None, headers=None, body=None):
    if data is not None: body = urllib.parse.urlencode(data).encode()
    r = urllib.request.Request(url, data=body, method=method, headers=headers or {})
    try:
        with urllib.request.urlopen(r, timeout=600) as f: return json.load(f)
    except urllib.error.HTTPError as e: sys.exit(f'{method} {url.split("?")[0]} -> {e.code}: {e.read().decode()[:500]}')

def prepare(slug):
    mp4, caption, cover = files(slug); t = token()
    assert urllib.request.urlopen(urllib.request.Request(cover, method='HEAD'), timeout=30).status == 200, 'cover is not public yet: push it first'
    me = call('GET', f'{API}/me?fields=user_id,username&access_token={t}'); uid = me['user_id']
    assert me['username'] == '2x.poly', f"token is for @{me['username']}, not @2x.poly"
    c = call('POST', f'{API}/{uid}/media', {'media_type': 'REELS', 'upload_type': 'resumable', 'caption': caption, 'cover_url': cover, 'share_to_feed': 'true', 'access_token': t})
    size = os.path.getsize(mp4)
    up = call('POST', c['uri'], headers={'Authorization': f'OAuth {t}', 'offset': '0', 'file_size': str(size)}, body=open(mp4, 'rb').read())
    assert up.get('success'), up
    for _ in range(120):
        s = call('GET', f"{API}/{c['id']}?fields=status_code,status&access_token={t}")
        if s['status_code'] == 'FINISHED': print('READY', c['id']); return
        if s['status_code'] in ('ERROR', 'EXPIRED'): sys.exit(f'processing failed: {s}')
        time.sleep(10)
    sys.exit('still processing after 20 min; run publish later with ' + c['id'])

def publish(cid):
    t = token(); uid = call('GET', f'{API}/me?fields=user_id&access_token={t}')['user_id']
    m = call('POST', f'{API}/{uid}/media_publish', {'creation_id': cid, 'access_token': t})
    p = call('GET', f"{API}/{m['id']}?fields=permalink&access_token={t}")
    print('LIVE', p.get('permalink', m['id']))
    # tokens last 60 days; refresh on every publish so it never expires while the channel is active
    r = call('GET', f'{API.rsplit("/", 1)[0]}/refresh_access_token?grant_type=ig_refresh_token&access_token={t}')
    if r.get('access_token') and r['access_token'] != t and not os.environ.get('IG_TOKEN'):
        subprocess.run(['security', 'add-generic-password', '-U', '-a', os.environ['USER'], '-s', 'instagram', '-w', r['access_token']], check=True)

if __name__ == '__main__':
    if len(sys.argv) != 3 or sys.argv[1] not in ('prepare', 'publish', 'check'): sys.exit(__doc__ or 'usage: post_reel.py prepare|publish|check <slug|id>')
    {'prepare': prepare, 'publish': publish, 'check': lambda s: print('ok', files(s)[2])}[sys.argv[1]](sys.argv[2])
