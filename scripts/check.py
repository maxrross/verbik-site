# /// script
# dependencies = ["playwright", "beautifulsoup4"]
# ///
"""Run with uv run scripts/check.py http://localhost:3987 or https://verbik.app."""
from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
from urllib.parse import urlsplit
from xml.etree import ElementTree
from concurrent.futures import ThreadPoolExecutor
import sys, json, subprocess, os
origin = sys.argv[1].rstrip("/")
host = "https://verbik.app"
def fetch(path,agent="Mozilla/5.0"):
    data = subprocess.check_output(["curl","-sS","--max-time","20","--retry","2","-A",agent,"-w","%{http_code}",origin+path])
    return int(data[-3:]),data[:-3].decode()
paths = [urlsplit(node.text).path for node in ElementTree.fromstring(fetch("/sitemap.xml")[1]).findall(".//{*}loc")]
assert len(paths)==len(set(paths)) and {"/","/hebrew-verb-dictionary","/pricing","/about","/privacy","/help","/terms"}<=set(paths)
def check(path):
    titles=[]
    for ua in ["Mozilla/5.0","Googlebot","bingbot","Claude-SearchBot","PerplexityBot","OAI-SearchBot"]:
        code,doc=fetch(path,ua)
        page=BeautifulSoup(doc,'html.parser')
        assert code==200 and len(page.select('h1'))==1 and len(page.get_text())>450,(path,ua,code)
        assert page.select_one('link[rel=canonical]')['href'].rstrip('/')==(host+path).rstrip('/'),path
        assert not page.select('meta[content*=noindex]') and page.select('meta[property="og:image"]') and page.select('meta[name="twitter:image"]'),path
        for tag in page.select('script[type="application/ld+json"]'):json.loads(tag.string)
        titles.append((page.title.text, page.get_text(" ",strip=True)))
    assert len(set(titles))==1,path
    print(path, titles[0][0],len(titles[0][1]),"6 HTML responses match",flush=True)
    return page
with ThreadPoolExecutor(4) as executor:
    docs=dict(zip(paths,executor.map(check,paths)))
for path,doc in docs.items():
    for link in doc.select('a[href]'):
        target=urlsplit(link['href'])
        if target.hostname=="apps.apple.com":
            assert "ct=verbik_web" in target.query and "id6788358735" in target.path
        if target.scheme: continue
        dest=target.path or path
        assert dest in docs and (not target.fragment or docs[dest].find(id=target.fragment)),(path,link['href'])
assert set(paths)<={urlsplit(link['href']).path for link in docs['/'].select('a[href]')}
assert "כתבתי" in docs["/hebrew-verb-dictionary"].get_text() and docs["/pricing"].select("table")
for lang in ['russian','french','spanish','italian','portuguese']:
    assert fetch('/'+lang+'-verb-dictionary')[0]==410
for path in ['/llms.txt','/llms-full.txt']:
    code,body=fetch(path)
    assert code==200 and "1.10.0" in body and "1.9.6" not in body
assert fetch('/missing-verb-test')[0]==404
print("Links, fragments, removals and text resources passed")
with sync_playwright() as playwright:
    browser=playwright.chromium.launch(channel="chrome",headless=True)
    for width in [320,390,1440]:
        tab=browser.new_page(viewport={"width":width,"height":900})
        errors=[]
        tab.on("pageerror",lambda e:errors.append(str(e)))
        # Keep the audit out of production traffic counts.
        tab.route("**/metrics/**", lambda route:route.fulfill(status=204))
        for path in paths:
            tab.goto(origin+path,wait_until="load")
            tab.locator("h1").wait_for()
            assert tab.evaluate("document.documentElement.scrollWidth<=innerWidth"),(width,path,tab.evaluate("document.documentElement.scrollWidth"))
            if path=="/hebrew-verb-dictionary":
                section=tab.locator("#practice")
                section.scroll_into_view_if_needed()
                if os.getenv("SHOTS"):
                    section.screenshot(path=os.environ["SHOTS"]+str(width)+".png")
                for i,word in enumerate(["לכתוב","ללמוד","לדבר","לאכול","להזמין"]):
                    section.get_by_role("button",name=word,exact=True).click(timeout=4500)
                    section.get_by_text("Correct!",exact=False).wait_for(timeout=2000)
                    if i==4: section.get_by_text("You got 5 of 5.",exact=False).wait_for(timeout=2000)
                    section.get_by_role("button",name="Try again" if i==4 else "Next form").click()
                section.get_by_role("button",name="להזמין").click()
                section.get_by_text("The answer is",exact=False).wait_for(timeout=2000)
        assert not errors,errors
        print(width,'px passed',flush=True)
        tab.close()
    browser.close()
