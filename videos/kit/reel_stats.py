# Log every reel's numbers to stats.csv (one row per reel per run), so each reel can be compared with the others.
#   python3 kit/reel_stats.py log                          read what the Instagram API allows and append a row per reel; prints the insights page of every reel it could not read in full
#   python3 kit/reel_stats.py fill <code> views=1418 ...   add numbers read from that page to the reel's newest row
#   python3 kit/reel_stats.py table                        newest numbers per reel, as rates per 1,000 views
# Views, shares, skip rate and watch time need the token to have instagram_manage_insights; without it they come back blank (14 Dec 2026).
import csv, datetime as dt, os, re, sys
from post_reel import V, account, call, token
CSV = f'{V}/stats.csv'
API = {'views': 'views', 'reach': 'reach', 'saves': 'saved', 'shares': 'shares', 'avg_watch': 'ig_reels_avg_watch_time', 'skip_rate': 'reels_skip_rate'}
COLS = ['read_at', 'code', 'reel', 'posted', 'hours', 'followers', 'views', 'reach', 'likes', 'comments', 'saves', 'shares', 'follows', 'avg_watch', 'skip_rate']
B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'

def rows(): return list(csv.DictReader(open(CSV))) if os.path.exists(CSV) else []
def save(rs):
    with open(CSV, 'w', newline='') as f: w = csv.DictWriter(f, COLS); w.writeheader(); w.writerows(rs)
def page(code):
    n = 0
    for ch in code: n = n * 64 + B64.index(ch)
    return f'https://www.instagram.com/insights/media/{n}/'

def log():
    t = token(); api, uid = account(t); old = rows(); names = {r['code']: r['reel'] for r in old}; now = dt.datetime.now(dt.timezone.utc)
    fol = call('GET', f'{api}/{uid}?fields=followers_count&access_token={t}')['followers_count']
    for m in call('GET', f'{api}/{uid}/media?limit=100&fields=id,media_type,timestamp,permalink,like_count,comments_count,caption&access_token={t}')['data']:
        code = m['permalink'].rstrip('/').split('/')[-1]; posted = dt.datetime.strptime(m['timestamp'], '%Y-%m-%dT%H:%M:%S%z'); hit = re.match(r'What if your (.+?) doubled', m.get('caption') or '')
        r = {'read_at': now.strftime('%Y-%m-%dT%H:%MZ'), 'code': code, 'reel': names.get(code) or (hit[1] if hit else code) + (' (swipe)' if m['media_type'] == 'CAROUSEL_ALBUM' else ''), 'posted': posted.strftime('%Y-%m-%dT%H:%MZ'), 'hours': round((now - posted).total_seconds() / 3600, 1), 'followers': fol, 'likes': m.get('like_count'), 'comments': m.get('comments_count')}
        for col, metric in API.items():
            try: d = call('GET', f"{api}/{m['id']}/insights?metric={metric}&access_token={t}")['data']; r[col] = d[0]['values'][0]['value'] if d else ''
            except SystemExit: r[col] = ''
        old.append(r)
        if '' in (r['views'], r['shares']): print('fill', code, r['reel'], page(code))
    save(old)

def fill(code, *kv):
    rs = rows(); r = [x for x in rs if x['code'] == code][-1]
    for p in kv: k, v = p.split('='); assert k in COLS, f'unknown column {k}'; r[k] = v
    save(rs)

def table():
    last = {r['code']: r for r in rows() if r['views']}
    print(f"{'reel':<14}{'hours':>7}{'views':>8}" + ''.join(f'{c + "/1k":>13}' for c in ('likes', 'shares', 'saves', 'follows')) + f"{'plays/viewer':>14}{'avg_watch':>11}{'skip_rate':>11}")
    for r in sorted(last.values(), key=lambda r: r['posted']):
        v = int(r['views']); k = lambda c: f"{int(r[c]) / v * 1000:.1f}" if r[c] and v else '-'
        print(f"{r['reel']:<14}{r['hours']:>7}{v:>8}" + ''.join(f'{k(c):>13}' for c in ('likes', 'shares', 'saves', 'follows')) + f"{f'{v / int(r['reach']):.2f}' if r['reach'] else '-':>14}{r['avg_watch'] or '-':>11}{r['skip_rate'] or '-':>11}")

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd not in ('log', 'fill', 'table'): sys.exit('usage: reel_stats.py log | fill <code> views=1 ... | table')
    {'log': log, 'fill': fill, 'table': table}[cmd](*sys.argv[2:])
