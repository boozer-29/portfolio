# Post a reel to @2x.poly through Instagram's official API (Instagram API with Instagram Login). Two steps, so nothing goes live without the owner's yes:
#   python3 kit/post_reel.py prepare <slug>     upload polygram-<slug>-1080p.mp4 + caption + cover, wait until Instagram has processed it, print the container id
#   python3 kit/post_reel.py swipe <slug>       the same for a swipe post: covers/<slug>_swipe/01.jpg ... + caption.txt (slides made by kit/tools/swipe.py)
#   python3 kit/post_reel.py publish <id>       make it live (only after the owner says yes)
#   python3 kit/post_reel.py check <slug>       validate the files and caption only (no network)
#   python3 kit/post_reel.py whoami x           confirm the stored token reaches @2x.poly
# Needs: the token in the Keychain (service "instagram"), and polygram-<slug>-1080p.mp4 + covers/<slug>_cover.jpg pushed to GitHub (Instagram fetches both from their public raw URLs).
import json, os, subprocess, sys, time, urllib.parse, urllib.request
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IG_ID = '17841447039221120'  # @2x.poly's Instagram account id (from the Meta app dashboard)
RAW = 'https://raw.githubusercontent.com/boozer-29/portfolio/claude/cool-bardeen-010lrr/videos/covers'

def files(slug):
    mp4, cap, cov = f'{V}/polygram-{slug}-1080p.mp4', f'{V}/covers/{slug}_caption.txt', f'{V}/covers/{slug}_cover.jpg'
    for p in (mp4, cap, cov): assert os.path.exists(p), f'missing {p}'
    caption = open(cap).read().strip()
    assert len(caption) <= 2200 and caption.count('#') <= 5, 'caption over 2,200 characters or 5 hashtags (Instagram\'s limit since Dec 2025)'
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

def account(t):
    # Instagram-login tokens (IG...) use graph.instagram.com; Meta's unified-login / system-user tokens (EAA...) use graph.facebook.com
    if t.startswith('IG'):
        api = 'https://graph.instagram.com/v22.0'; me = call('GET', f'{api}/me?fields=user_id,username&access_token={t}'); uid = me['user_id']
    else:
        api = 'https://graph.facebook.com/v22.0'; uid = IG_ID; me = call('GET', f'{api}/{uid}?fields=username&access_token={t}')
    assert me['username'] == '2x.poly', f"token is for @{me['username']}, not @2x.poly"
    return api, uid

def prepare(slug):
    mp4, caption, cover = files(slug); t = token()
    assert urllib.request.urlopen(urllib.request.Request(cover, method='HEAD'), timeout=30).status == 200, 'cover is not public yet: push it first'
    API, uid = account(t)
    # Instagram fetches the video from its public GitHub link: the resumable upload (rupload) fails for this app with ProcessingFailedError, 0 bytes received (14 Dec 2026)
    # shortcut: raw.githubusercontent.com only serves files up to 100 MB; use a GitHub release or other host for a bigger reel
    video = f"{RAW.rsplit('/', 1)[0]}/{os.path.basename(mp4)}"; h = urllib.request.urlopen(urllib.request.Request(video, method='HEAD'), timeout=60)
    assert int(h.headers['Content-Length']) == os.path.getsize(mp4), 'the public video is not this one: commit and push it first'
    c = call('POST', f'{API}/{uid}/media', {'media_type': 'REELS', 'video_url': video, 'caption': caption, 'cover_url': cover, 'share_to_feed': 'true', 'access_token': t})
    for _ in range(120):
        s = call('GET', f"{API}/{c['id']}?fields=status_code,status&access_token={t}")
        if s['status_code'] == 'FINISHED': print('READY', c['id']); return
        if s['status_code'] in ('ERROR', 'EXPIRED'): sys.exit(f'processing failed: {s}')
        time.sleep(10)
    sys.exit('still processing after 20 min; run publish later with ' + c['id'])

def slides(slug):
    import glob
    d = f'{V}/covers/{slug}_swipe'; fs = sorted(glob.glob(f'{d}/[0-9][0-9].jpg')); caption = open(f'{d}/caption.txt').read().strip()
    assert 2 <= len(fs) <= 10, f'a swipe post needs 2-10 slides, found {len(fs)}'
    assert len(caption) <= 2200 and caption.count('#') <= 5, 'caption over 2,200 characters or 5 hashtags'
    return fs, caption

def swipe(slug):
    fs, caption = slides(slug); t = token(); API, uid = account(t); urls = [f'{RAW}/{slug}_swipe/{os.path.basename(f)}' for f in fs]
    for u, f in zip(urls, fs): assert int(urllib.request.urlopen(urllib.request.Request(u, method='HEAD'), timeout=30).headers['Content-Length']) == os.path.getsize(f), f'the public {os.path.basename(f)} is not this one: commit and push it first'
    kids = [call('POST', f'{API}/{uid}/media', {'image_url': u, 'is_carousel_item': 'true', 'access_token': t})['id'] for u in urls]
    c = call('POST', f'{API}/{uid}/media', {'media_type': 'CAROUSEL', 'children': ','.join(kids), 'caption': caption, 'access_token': t})
    for _ in range(30):
        s = call('GET', f"{API}/{c['id']}?fields=status_code,status&access_token={t}")
        if s['status_code'] == 'FINISHED': print('READY', c['id'], len(kids), 'slides'); return
        if s['status_code'] in ('ERROR', 'EXPIRED'): sys.exit(f'processing failed: {s}')
        time.sleep(5)
    sys.exit('still processing; run publish later with ' + c['id'])

def publish(cid):
    t = token(); API, uid = account(t)
    m = call('POST', f'{API}/{uid}/media_publish', {'creation_id': cid, 'access_token': t})
    p = call('GET', f"{API}/{m['id']}?fields=permalink&access_token={t}")
    print('LIVE', p.get('permalink', m['id']))
    if not t.startswith('IG'): return  # system-user tokens never expire
    # Instagram-login tokens last 60 days; refresh on every publish so it never expires while the channel is active
    r = call('GET', f'{API.rsplit("/", 1)[0]}/refresh_access_token?grant_type=ig_refresh_token&access_token={t}')
    if r.get('access_token') and r['access_token'] != t and not os.environ.get('IG_TOKEN'):
        subprocess.run(['security', 'add-generic-password', '-U', '-a', os.environ['USER'], '-s', 'instagram', '-w', r['access_token']], check=True)

if __name__ == '__main__':
    if len(sys.argv) != 3 or sys.argv[1] not in ('prepare', 'swipe', 'publish', 'check', 'whoami'): sys.exit(__doc__ or 'usage: post_reel.py prepare|swipe|publish|check <slug|id>')
    {'prepare': prepare, 'swipe': swipe, 'publish': publish, 'check': lambda s: print('ok', files(s)[2]), 'whoami': lambda _: print('ok', account(token()))}[sys.argv[1]](sys.argv[2])
