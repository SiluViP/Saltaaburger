# salta-api — the orders API, the owner panel and the site's order endpoints

The Cloudflare Worker behind the Salta panel (`/admin`), the site's order endpoints (`/api/order`,
`/api/order/add`, `/api/track`, `/api/menu`) and the menu photos (`/img/*`).

- Worker `salta-api` on the Cloudflare account `29a39a2f159e4b7aa35d142768195299`, served at
  https://salta-api.silum775.workers.dev
- Database D1 `salta-db` (`1b293ec4-d6de-4a5b-9313-da468788720f`), bound as `DB`
- `worker.js` is the whole Worker, panel HTML included (`PANEL_HTML`). One file, no build step.

Committed on 26 Dec 2026 byte-for-byte as it was deployed: 116033 bytes, sha256
`6c728ec88fe45ef297b1c564eff2c37a0be1962c1fd9dbe3d7c55727ccaca000`. The panel HTML inside it hashes the
same as the bytes `/admin` was serving when it was committed.

## Deploying

`.github/workflows/deploy-worker.yml` runs only when started by hand. It uses the repo secrets
`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, the same ones the Pages workflows use. Start it from
the Actions tab when a Worker change should go live.

Local equivalent, from this folder:

    npx --yes wrangler@3.99.0 deploy

Before deploying, check that the diff holds only the intended change, and that `wrangler.toml` still points
at `salta-db`.

## Data

Orders, the menu (published and draft), snapshots, photos, panel sessions and the audit log live in D1, not
in this repo. Take a dump through the D1 export endpoint when needed, but do not commit dumps here: they
hold customer names, phones and addresses.
