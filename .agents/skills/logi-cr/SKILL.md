---
name: logi-cr
description: >-
  Code review checklist and workflow tailored to the logi-server repository,
  distilled from all previous PR review comments in logi-server (PRs #7, #10,
  #11, #12, #14), lost-and-found (PR #1), and CLAUDE.md. Activate whenever the
  user asks for a CR, code review, pre-PR check, or "תעשה לי סיאר" on their
  branch or uncommitted changes.
---

# Logi-Server Code Review (CR) Skill

Use this skill whenever reviewing a branch, PR, or uncommitted changes in `logi-server`.
Every rule below comes directly from recurring reviewer feedback on past PRs in this repo.

## Review Workflow

1. **Gather the diff** (excluding generated files unless schema changed):
   - Uncommitted changes: `git status -s` and `git diff -- . ':!src/prisma/contract.d.ts' ':!src/prisma/contract.json'`
   - Branch vs development: `git diff origin/development...HEAD -- . ':!src/prisma/contract.d.ts' ':!src/prisma/contract.json'`
2. **Run a quick TypeScript check**: `npm run build` (note any errors in touched files).
3. **Run API smoke tests (Schemathesis)**: If the local server is running (`http://localhost:3000/api-json`), run `npm run test:api:quick` (or `npm run test:api:endpoint -- <entity>` for the touched entity) and summarize any 500s / schema mismatches / failures.
4. **Audit every changed/added file** against the checklist below.
5. **Write the full report to `cr-report.md`** at the repository root (overwriting any previous report) so it is easy to read in an editor instead of the CLI, grouped by:
   - **API Smoke Test (`npm run test:api:quick`)**
   - **Critical (Bugs / Security / Runtime)**
   - **DTOs & Validation**
   - **Controllers & Services / Prisma**
   - **Cleanup & Naming**
     Include exact clickable file links with line numbers and concrete fix suggestions. In the chat reply, give only a brief summary and link to `cr-report.md`.

---

## Checklist (Learned from Past PRs)

### 1. Authorization, Guards & Interceptors

- **No unprotected endpoints**: Verify every endpoint has the right guard (`PermissionsGuard`, `IsBiGuard`) or authorization decorator (`@IsUserInSpace()`).
- **Interceptor pairing**: Any endpoint using a decorator that reads `context.user` (like `@IsUserInSpace()`) MUST have `@UseInterceptors(AddUserToContext)`.
- **Guard input sources & types**:
  - If a guard reads `params.spaceId`, verify every guarded route actually has `:spaceId` in the path (or that the guard also checks `body.spaceId` for `POST`).
  - Guards run **before** `ValidationPipe`, so `params.*` are still `string` at runtime — convert with `Number(...)`.
- **Cross-tenant / IDOR**: On routes taking both `:id` and `:spaceId`, verify the target record `id` actually belongs to `spaceId`.
- **Immutable ownership fields on update**: `Update*Dto` should use `OmitType(Create*Dto, ["spaceId"])` (or `"userId"`) so an update cannot move an entity to another space/user.

### 2. DTOs, Validation & Swagger

- **DTO isolation & naming**:
  - Never declare inline DTOs in controllers or services — put them in `dto/request/` or `dto/response/`.
  - Use `[kebab-case].dto.ts` and never put `request`/`response` in the filename (the folder says it).
  - No `delete-[entity].dto.ts` — deletes reuse `Get[Entity]Dto`.
- **Context as data loader**: Validation decorators (`@EntityExists`, `@IsUserInSpace`) load entities into `dto.context`. Return `context.<entity>` directly in `GET /:id` instead of re-querying; strip `context` (`{ context, ...dto }`) before passing to Prisma. Don't throw manual `NotFoundException` for existence checks handled by `ValidationPipe`.
- **ID validation**: Use `@IsId()` / `@IsPositive()` (never plain `@IsNumber()`). For ID arrays: `@IsArray()` + `@IsId({ each: true })` + `@EntityExists(...)`.
- **Non-empty strings**: Always add `@IsNotEmpty()` on required `@IsString()` fields (e.g. `name`, `urlName`).
- **Foreign keys**: Validate with `@EntityExists("ModelName")`.
- **No duplicate `Get*Dto`s**: If two `Get*Dto` classes have the same includes/checks, merge them into one DTO using a typed `I*Context` interface.
- **Route param ↔ DTO match**: The property name in `@Param()` DTOs must match the route param (`:spaceId` ↔ `spaceId`, `:id` ↔ `id`) and `@ApiParam({ name: "..." })`.
- **Response DTOs**:
  - Always put `@Exclude()` on the class and `@ExposeProperty()` on each exposed field for full control.
  - Extend `MetaFieldsDto` for shared meta fields (`createdAt`, `createdBy`, `updatedAt`, `updatedBy`).
  - Mark optional Prisma relations as `@ExposeProperty({ type: XDto, nullable: true })` and `x?: XDto | null`.
  - Keep Entities and DTOs strictly separate.
- **No unnecessary `!`**: Avoid definite assignment assertions (`field!: string`) on DTO fields.
- **Spacing**: Leave a blank line between fields in DTOs (keep decorators attached directly to their field).
- **`@CurrentUser()` import**: Always use **`import type { UserDto }`** in controllers! Value-importing `UserDto` causes global `ValidationPipe({ whitelist: true, validateCustomDecorators: true })` to strip all properties (including `id`) from `req.user`.
- **Booleans**: Use `@TransformToBoolean()` + `@IsBoolean()` where query/body booleans are accepted.

### 3. Controllers

- **Decorator order**: Put the HTTP method decorator (`@Get`, `@Post`, `@Patch`, `@Delete`) **first**, followed by guards/interceptors, then Swagger decorators (`@ApiBody`, `@ApiParam`, `@ApiOperation`, `@ApiResponseDecorator`).
- **No duplicate routes**: Never have two handlers with the same HTTP method + path (breaks Swagger and Express routing).
- **`operationId`**: Always `camelCase` (`createX`, `listXs`, `getXById`, `updateX`, `deleteX`).
- **Thin controllers**: Never implement business logic inside controllers — move it to the service.
- **No redundant return types**: Let TypeScript infer return types on controller/service methods; rely on response DTOs via `@ApiResponseDecorator` in controllers.
- **Clean signatures**:
  - `constructor(private readonly xService: XService) {}` — camelCase name, no `@Inject(...)`.
  - Destructure `@Param() { id, context }` / `@Body() updates` directly in the function signature; avoid vague names like `dto` or `body` (use `permission`, `updates`, etc.).
  - Don't `await` synchronous values (e.g. `return context.space`, not `return await context.space`).
- **REST conventions**: `POST` takes creation fields in `@Body()`, not path params. `createdById` / `updatedById` always come from `@CurrentUser()`, never from client input.

### 4. Services & Prisma 8

- **Timestamps**: Never manually set `createdAt` / `updatedAt` — rely on `@onCreate(now())` and `@onUpdate(now())`.
- **Async & Prisma ownership**: Services own all business logic and Prisma calls; always `async` and `return await this.prisma...`.
- **Helper placement**: Pure reshaping helpers should be `static` on the service; internal helpers using `this.prisma` should be `private`.
- **Module exports**: Export services (`exports: [XService]`) from `[entity].module.ts` when needed by other modules, and register the module in `AppModule`.
- **Env vars**: Never read `process.env` directly outside `src/common/consts/env.ts` — add a named export there and import it.
- **Transactions & relation updates**:
  - Use `return await this.prisma.db.transaction(async (tx) => { ... })`.
  - Never do `const update = {}; Object.assign(...)` across multiple queries.
  - Ensure `.include(...)` is on the final returned query so the response shape is consistent even when only disconnecting/updating relations.
- **Unique constraints**: Check `@unique` constraints (e.g., 1-to-1 `spaceId` on `Inventory` → throw `ConflictException`).
- **Clean JS/TS**:
  - Use conditional spread `...(parentSpaceId && { parentSpaceId })` and object spread instead of manual field copying when safe.
  - Prefer nullish coalescing (`??`) over `||` or verbose null checks.
  - Use `.reduce((acc, rel) => acc.include(rel), orm)` for dynamic includes.
  - Watch for `=` vs `===` in `.find()`/`.filter()` and hardcoded IDs in raw SQL.

### 5. Prisma Schema (`*.prisma`)

- **Formatting**: Group fields logically with blank lines (`id` → domain fields → `// Meta Fields` (`createdAt`, `createdBy`, `updatedAt`, `updatedBy`, `deletedAt`) → relations → `@@map`).
- **Naming & Relations**:
  - `PascalCase` models, `camelCase` fields; every multi-word field gets `@map("snake_case")` and every model gets `@@map("plural_snake_case")`.
  - Enums live in the same `.prisma` file as the owning model with `@@map("snake_case")`.
  - Explicit `@relation("...")` names matching both sides.
  - No leftover names from cloned entities (e.g., `group_*` inside `space.prisma`).
  - No `@map` on relation fields (unsupported in Prisma 8).

### 6. Hygiene, Spacing & Cleanup

- Remove unused imports, unused variables/methods, `console.log`, and dead/commented-out code. Keep `// FIX <note>` comments.
- Sort imports alphabetically by path (IDE organize-imports order).
- Maintain clean blank-line spacing between fields, methods, and logical blocks.
- Use full, descriptive names (no unnecessary abbreviations like `checkPerms` → `checkPermissions`), strict `camelCase` in TS and `snake_case` in DB columns.
- Check spelling in filenames, classes, interfaces (`I*`), and variables (e.g. `username` not `useName`, `permissions` not `premissions`, `hierarchy` not `hierarachy`, `exists` not `exsist`, `oldVariants`, `spaceId`).
