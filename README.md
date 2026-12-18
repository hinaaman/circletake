<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/svg/circletake-lockup-on-dark.svg">
    <img src="docs/brand/svg/circletake-lockup-on-light.svg" alt="CircleTake" width="360">
  </picture>
</p>

<p align="center">
  Previs from a script: shot list → AI video takes → circle the best take → cut → NLE export.
</p>

---

On set, the script supervisor circles the director's chosen take. CircleTake brings that workflow to AI video: turn a script into a shot list, generate takes for each shot with the [Runway API](https://docs.dev.runwayml.com), review them side by side, circle the keeper, and export the assembled cut to Final Cut Pro, DaVinci Resolve or any OpenTimelineIO tool.

> **Status: early development.** The project scaffold is in place; the features below are being built in phases.

## What it will do

- **Script → shots.** Paste a screenplay; an LLM drafts scenes and shots (framing, description, prompt, duration) that you edit.
- **Takes you can trust.** Every generation is queued, tracked and archived to your own storage, so no take is lost when Runway's output links expire.
- **Cost before you click.** Every generate action shows its credit estimate; a per-project budget blocks overspend.
- **Review built around one action.** Keyboard-first: step through shots, play a take in context with its neighbours, trim, mark NG, circle.
- **Consistency.** Reference images for cast, places and looks; optional keyframe approval before video; last-frame chaining between shots.
- **Export.** FCPXML, CMX3600 EDL and OpenTimelineIO, bundled with the media.
- **Mock mode.** Develop and demo with zero credits: a mock Runway client returns sample clips.

## Quick start

Requires Node 22+, pnpm 10 and Docker.

```sh
git clone https://github.com/hinaaman/circletake.git && cd circletake
cp .env.example .env
docker compose up -d
pnpm install
pnpm dev
```

Open http://localhost:3000. Mock mode is the default, so nothing is sent to Runway.

If ports 3000, 5432 or 9000 are taken on your machine, run `pnpm dev -p <port>` and set `PG_PORT` / `MINIO_PORT` in `.env` (update `DATABASE_URL` and `S3_ENDPOINT` to match).

## Scripts

| Command                                        | What it does                                                    |
| ---------------------------------------------- | --------------------------------------------------------------- |
| `pnpm dev`                                     | Next.js dev server                                              |
| `pnpm lint` / `pnpm typecheck` / `pnpm format` | ESLint, TypeScript, Prettier                                    |
| `pnpm test`                                    | Unit tests (Vitest, no Docker needed)                           |
| `pnpm test:int`                                | Integration tests against the docker compose Postgres and MinIO |
| `pnpm test:e2e`                                | Playwright on a production build, desktop and mobile            |

## Stack

TypeScript · Next.js (App Router) · shadcn/ui on Base UI · Tailwind CSS · Postgres + Drizzle · S3-compatible storage (MinIO locally, Cloudflare R2 in production) · `@runwayml/sdk` · Vitest · Playwright

## Project layout

Some folders arrive in later phases.

```
src/
  app/          routes, layouts, route handlers
  components/   ui/ (shadcn) and layout/
  features/     UI per step: shots, review, cut
  server/       server-only code: env, database, storage, Runway client, LLM
  worker/       generation runner (separate Node process)
  lib/          pure helpers shared by client and server
tests/e2e/      Playwright
docs/brand/     logo, icons, colours
```

## Powered by Runway

Video generation uses the [Runway API](https://runway.com). CircleTake is an independent project and is not affiliated with or endorsed by Runway.

## License

[MIT](LICENSE)
