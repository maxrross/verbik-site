export function GET(request: Request) {
    const path = new URL(request.url).pathname;
    const retired = /^\/(spanish|russian|italian|french|portuguese)-verb-dictionary$/.test(path);
    const message = retired ? "This dictionary was discontinued in Verbik 1.10.0. Verbik now focuses on Hebrew." : "We couldn’t find that page.";
    return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
        <title>Dictionary support — Verbik</title><main style="max-width:32em;margin:10vh auto;padding:1em;font:1.2em/1.6 system-ui">
        <a href="/" style="color:#5A00F5;font-weight:bold">Verbik</a><h1>${retired ? 'Dictionary discontinued' : 'Page unavailable'}</h1>
        <p>${message}</p><a href="/help#languages">Language changes and support</a></main></html>`,
        {status: retired ? 410 : 404, headers: {"Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex"}});
}
