## Project

Test task: a vacancy search web app built to a Figma design, at production quality.
The original brief (Ukrainian) is in `docs/TASK.md` and the API docs in `API.md`.

### Requirements

1. Vacancy list with search, filters and pagination.
2. Clicking a vacancy opens its details page.
3. A vacancy can be saved (heart) from both the list and the details page; state is persisted through the API.
4. Deliverables: repo link, deployed version (Vercel), README with how to run and what was deliberately not done and why.

### API

- Base URL comes from `NEXT_PUBLIC_BASE_URL` in `.env.local` (see `.env.example`). It is a personal
  token-bearing URL: never commit it or paste it anywhere outside `.env.local` / the Vercel env.
- CORS is open, no auth headers. JSON, UTF-8.
- `GET /vacancies?q&city&salaryFrom&remote=1&page` → `{ items: Vacancy[], total, page, pages }`, 10 per page, newest first.
  Vacancies without salary are excluded when `salaryFrom` is set.
- `GET /vacancies/:id` → `Vacancy`.
- `GET /cities` → `City[]`.
- `POST /favorites/:id` / `DELETE /favorites/:id` → `204`, both idempotent. Result surfaces as `Vacancy.isFavorite`.
- `Vacancy` fields: `id`, `title`, `company{name, logo|null}`, `city|null`, `salary{from?, to?}|null`, `remote`,
  `tags[]`, `description` (plain text, paragraphs split by `\n`), `publishedAt` (ISO), `isHot`, `isClosed`, `isFavorite`.

## Stack

- Next.js (App Router) + TypeScript, bun as package manager.
- Tailwind CSS v4: design tokens live in `@theme` in `src/_app/styles/globals.css`. Compose conditional
  classes with `clsx`.
- TanStack Query v5 for client fetching and mutations; server components prefetch and pass state
  through `HydrationBoundary`.
- nuqs for all URL search-param state (`q`, `city`, `salaryFrom`, `remote`, `page`). Parsers are defined
  once and shared by server loader and client hooks.
- Icons: custom icon font generated from Figma SVGs with fantasticon (`bun run icons`); use `<Icon name="…" />`,
  never inline SVG for UI icons.

## Architecture — Feature-Sliced Design v2.1

Follow the `feature-sliced-design` skill in `.claude/skills/`. Layout for the Next.js App Router:

```text
app/                      Next.js routing only: route files re-export from src/_pages
src/
  _app/                   providers (QueryClient, NuqsAdapter), global styles
  _pages/
    vacancies/            list page: filters + list
    vacancy-details/      details page
  widgets/
    vacancy-list/         list + pagination + empty/error/loading states
  features/
    toggle-favorite/      optimistic favorite mutation + heart button
    vacancy-filters/      search, city, salary, remote controls
  entities/
    vacancy/              types, list params (nuqs parsers), query factories, card, formatters
    city/                 cities query
  shared/
    api/                  fetch client, ApiError
    config/               env
    ui/                   Icon, Pagination, inputs, skeletons
    lib/
```

- Imports go only downward (app → pages → widgets → features → entities → shared). No cross-imports between
  slices of the same layer; entities expose slots (e.g. `favoriteSlot`) instead of importing features.
- Each slice exposes a public API via `index.ts`; import from the slice root, never from its internals.
  Server-only exports go in `index.server.ts`.
- Segments: `ui/`, `model/` (state, hooks, params), `api/` (requests, query factories), `lib/` (helpers),
  `config/` (constants shared across files in the slice).
- Route files contain no logic: `export { VacanciesPage as default, metadata } from '@/_pages/vacancies'`.

## Development Commands

```bash
bun install          # install dependencies
bun dev              # dev server
bun run build        # production build
bun start            # serve production build
bun run lint         # eslint + steiger + prettier --check
bun run format       # prettier --write
bun run test         # vitest
bun run icons        # regenerate the icon font from src/shared/ui/icon/svg
bunx tsc --noEmit    # type check
```

## Rules for Agent

### Rule 1 — Think Before Coding

State assumptions explicitly. Ask rather than guess.
Push back when a simpler approach exists. Stop when confused.

### Rule 2 — Simplicity First

Minimum code that solves the problem. Nothing speculative.
No abstractions for single-use code.

### Rule 3 — Surgical Changes

Touch only what you must. Don't improve adjacent code.
Match existing style. Don't refactor what isn't broken.

### Rule 4 — Goal-Driven Execution

Define success criteria. Loop until verified.
Strong success criteria let Claude loop independently.

### Rule 5 — Surface conflicts, don't average them

If two patterns contradict, pick one (more recent / more tested).
Explain why. Flag the other for cleanup.
Don't blend conflicting patterns.

### Rule 6 — Read before you write

Before adding code, read exports, immediate callers, shared utilities.
If unsure why existing code is structured a certain way, ask.

### Rule 7 — Tests verify intent, not just behavior

Tests must encode WHY behavior matters, not just WHAT it does.
A test that can't fail when business logic changes is wrong.

### Rule 8 — Checkpoint after every significant step

Summarize what was done, what's verified, what's left.
Don't continue from a state you can't describe back.
If you lose track, stop and restate.

### Rule 9 — Match the codebase's conventions, even if you disagree

Conformance > taste inside the codebase.
If you think a convention is harmful, surface it. Don't fork it silently.

### Rule 10 — Fail loud

"Completed" is wrong if anything was skipped silently.
"Tests pass" is wrong if any were skipped.
Default to surfacing uncertainty, not hiding it.

### Rule 11 — Verify after every change

Before claiming work is done, run:

```bash
bunx tsc --noEmit
bun run lint        # eslint + steiger (FSD linter) + prettier --check
bun run test
```

Any tsc error blocks the claim — fix it.
If lint reports issues, run `bun run lint --fix` to auto-fix. Whatever
remains on lines you touched (including warnings) must be fixed manually
before claiming done. Pre-existing warnings on lines you did not change
are out of scope per Rule 3 — note them, don't fix them.

### Rule 12 — Conventional commits

Commit subjects follow Conventional Commits: `<type>(optional scope): <summary>`,
e.g. `feat(catalogue): render boxes as 3D models`, `fix: correct lid hinge pivot`.
Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.
Summary is lowercase, imperative, no trailing period.

## Code Style Rules

Comments are sparse, one-liner by default, and explain _why_ — never _what_.
Well-named identifiers carry the _what_. Reach for prose only when the
reason is non-obvious from the code itself.

### Rules

1. **JSDoc on functions, classes, and non-obvious type members.** One-line
   summary covering what goes in and what comes out. Also use JSDoc on
   exported interface fields, optional options, and callbacks where the
   _when_ / _contract_ isn't obvious from the type — document when a
   callback fires, what invariant a flag protects, or what a default
   covers. Skip JSDoc on trivial getters, one-line wrappers, and fields
   whose name already says it. Add `@param` / `@returns` only when the
   type alone is ambiguous. Multi-paragraph JSDoc is reserved for genuine
   semantic subtlety (intentional trade-off, race condition, divergence
   from a sibling).

2. **Inline comments are one-liners, placed at non-obvious points.**
   Default to a single line. Use 2–6 lines only when there is a real
   trade-off, an invariant the reader could violate, a TODO with context,
   or a subtle external-API quirk. If a comment merely paraphrases the
   next line, delete it.

3. **No history references.** Do not write "previously", "pre-refactor",
   "PR N", "absorbed verbatim", "legacy design". Comments describe the
   code as it is. Refactor history belongs in `git log`.

4. **No `Step 1 / Step 2 / …` walkthroughs.** If the code is so opaque
   it needs numbered steps, the code is the problem — restructure or
   rename rather than narrate.

5. **Section dividers (`// ── Name ──`) are fine** as visual chunking
   inside long files. They are anchors, not narration — keep them
   short.

6. **File-top headers are optional and short.** A one-line module
   summary if the filename doesn't already say it. Skip the
   "what imports it / what it imports" prose — the imports section says
   that.

## Component Structure Rules

1. **One component per file.** Sub-components get their own file in the slice's `ui/` segment.
2. **The page file only composes.** It keeps data prefetching, loading/error/empty states and layout.
3. **Big or complex logic goes into a hook** in the slice's `model/` or `lib/`, file named after the
   domain in kebab-case (e.g. `model/toggle-favorite.ts` → `useToggleFavorite`).
4. **Don't split what is already small.** No one-use extractions just to shrink files.
5. Styling is Tailwind utility classes using theme tokens; no hardcoded hex colors or magic px values
   that exist as tokens.
