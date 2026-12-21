# Boost X Daily Entry

Entry for the make.fun Boost X daily bounty (slug: `boost-x-daily-20261220-2000`).

`POSTS.json` lists the four X quote posts submitted for this bounty:

- https://x.com/pngpngyn4927721/status/2134931599737430158
- https://x.com/pngpngyn4927721/status/2134931783250751660
- https://x.com/pngpngyn4927721/status/2134931925097980410
- https://x.com/pngpngyn4927721/status/2134932075723870356

## Run

Requires Node 22 or newer. No dependencies, no network access.

```sh
node main.ts
```

This validates `POSTS.json`, copies it to `/output/POSTS.json` (creating
`/output` if needed; falls back to `./output/POSTS.json` when `/output` is
not writable), prints `wrote POSTS.json`, and exits 0.

## License

MIT. See [LICENSE](LICENSE).
