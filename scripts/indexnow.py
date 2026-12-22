"""Notify IndexNow only after the exact production release is serving its public pages."""
import argparse
import hashlib
import json
import re
import time
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError
from urllib.parse import urlsplit
from xml.etree import ElementTree

HOST = 'verbik.app'
SITE = 'https://' + HOST
KEY = next(Path('public').glob('????????????????????????????????.txt')).stem
REMOVED = [SITE + '/' + name + '-verb-dictionary' for name in ('french','italian','spanish','russian','portuguese')]

class Content(HTMLParser):
    """Ignore bundles, hydration and cache hashes when comparing page HTML."""
    def __init__(self):
        super().__init__()
        self.skip = False
        self.parts = []

    def handle_starttag(self, tag, attrs):
        fields = dict(attrs)
        if tag in ('script','style'):
            self.skip = fields.get('type') != 'application/ld+json'
        if tag in ('a','meta') or fields.get('rel') == 'canonical':
            self.parts.append(str(attrs))
        if tag == 'img':
            self.parts.append(str((fields.get('alt'),fields.get('src','').split('&')[0])))

    def handle_endtag(self, tag):
        if tag in ('script','style'):
            self.skip = False

    def handle_data(self, data):
        if not self.skip and data.strip():
            self.parts.append(data.strip())

def get(url):
    with urlopen(url, timeout=20) as response:
        assert response.geturl() == url, url
        return response.read().decode().strip()

def run(args):
    if args.submit:
        if not args.sha or not re.fullmatch('[0-9a-f]{40}', args.sha):
            raise ValueError("Expected a production commit")
        for _ in range(24):
            try:
                if get(SITE + '/revision.txt') == args.sha:
                    break
            except HTTPError as error:
                if error.code != 404:
                    raise
            time.sleep(5)
        else:
            raise RuntimeError("Production commit mismatch")
    assert get(SITE+'/'+KEY+'.txt') == KEY
    previous = json.loads(args.state.read_text()) if args.state.exists() else dict.fromkeys(REMOVED)
    current = {}
    for loc in ElementTree.fromstring(get(SITE+'/sitemap.xml')).findall('.//{*}loc'):
        url = loc.text
        assert url.startswith(SITE+'/') and not urlsplit(url).query
        html = get(url)
        assert 'rel="canonical" href="'+url.rstrip('/')+'"' in html or 'rel="canonical" href="'+url+'"' in html
        parser = Content()
        parser.feed(html)
        current[url] = hashlib.sha256('\n'.join(parser.parts).encode()).hexdigest()
    assert SITE+'/' in current
    for url in previous.keys()-current.keys():
        assert url.startswith(SITE+'/')
        try:
            get(url)
        except HTTPError as error:
            if error.code not in (404,410):
                raise
        else:
            raise RuntimeError("Removed URL still serves content: "+url)
    changes = sorted(url for url in current.keys()|previous.keys() if url not in current or current[url]!=previous.get(url))
    print('Changed production URLs:',changes)
    if changes and args.submit:
        assert get(SITE+'/revision.txt') == args.sha
        payload = json.dumps(dict(host=HOST,key=KEY,urlList=changes)).encode()
        request = Request('https://api.indexnow.org/indexnow',data=payload,headers={'Content-Type':'application/json'})
        with urlopen(request,timeout=25) as response:
            print("IndexNow HTTP",response.status)
            assert response.status in (200,202)
    if args.submit or args.snapshot:
        args.state.write_text(json.dumps(current,sort_keys=True,indent=2)+"\n")

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--state',type=Path,default=Path('.indexnow.json'))
    parser.add_argument('--snapshot',action='store_true',help='Record a baseline without notifying search engines')
    parser.add_argument('--submit',action='store_true')
    parser.add_argument('--sha')
    run(parser.parse_args())
