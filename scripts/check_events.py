from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit
with sync_playwright() as p:
    browser=p.chromium.launch(channel="chrome")
    tab=browser.new_page()
    events=[]
    def redirect(route):
        req=route.request
        path=urlsplit(req.url).path
        if path.startswith('/metrics/'):
            assert not req.post_data and not req.headers.get("referer") and not req.headers.get("cookie")
            events.append(path)
        if req.url.startswith("https://verbik.app/"):
            result=route.fetch(url=req.url.replace("https://verbik.app","http://localhost:3987"))
            if path.startswith('/metrics/'):assert result.status==204
            route.fulfill(response=result)
        else: route.abort()
    tab.context.route('**/*', redirect)
    tab.goto('https://verbik.app/hebrew-verb-dictionary?utm_source=youtube&test=private',wait_until='networkidle')
    section=tab.locator('#practice')
    for i,word in enumerate(['לכתוב','ללמוד','לדבר','לאכול','להזמין']):
        section.get_by_role('button',name=word,exact=True).click()
        if i<4: section.get_by_role('button',name='Next form').click()
    tab.locator('header a[href*="apps.apple.com"]').click()
    tab.wait_for_timeout(400)
    print(events)
    assert events==['/metrics/'+e+'/dictionary/youtube' for e in ['view','start','finish','store']]
    browser.close()
