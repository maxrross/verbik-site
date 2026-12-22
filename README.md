# Verbik website

Standalone marketing site for Verbik, kept beside the native app in `../`.

```bash
pnpm install
pnpm dev
pnpm build
```

Production deployment is managed by the Vercel project connected to this repository. The site is intended to serve `https://verbik.app`.

## Release checks

Run `pnpm build` and `pnpm start -p 3987`. With Chrome and uv installed, run
`uv run scripts/check.py http://localhost:3987` then repeat against https://verbik.app
after production deployment. Include new public pages in src/config/product.ts
and the link and measurement tests. Recheck price, version, Hebrew entry count,
help and policy copy against the released build on each App Store update.

After a successful production deployment the IndexNow workflow verifies the
live revision, sitemap, canonicals, removals and public key. It submits changed
URLs and stores page fingerprints as a workflow artifact on success. Expired artifacts trigger a resync of all
URLs including the five discontinued dictionaries. Run the workflow manually
if a deployment event is missed. A successful notification says nothing about
indexing. Verify that separately in Search Console and Bing Webmaster Tools.
