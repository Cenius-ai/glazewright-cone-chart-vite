# Install

Step-by-step setup guide for this project. Every prerequisite, command, and environment variable referenced here is derived from files actually present in this repo (manifests like `package.json` / `pyproject.toml` / `build.gradle.kts` / `pom.xml` / `pubspec.yaml` / `Cargo.toml` / `go.mod` / `composer.json` and the source itself).

## 1. Prerequisites

- Node.js 22 or later (declared as `>=22.12.0`)
- Package manager: **npm** (use `which` to confirm it's on your PATH)
- **Git** (to clone the repo)

## 2. Get the code

```bash
git clone <repo-url> && cd <project>
```

The repo's top-level project is named **glazewright-cone-chart**.

## 3. Install dependencies

This project uses **npm** as the package manager — dependency files: `package.json`.

Run:

```bash
npm install
```

## 4. Configure environment variables

The source code references **1** environment variables. Copy the bundled `.env.example` to `.env` and fill in the real values:

```bash
cp .env.example .env
$EDITOR .env  # fill in real values
```

**Variable reference**:

| Variable | Required? | Provider | Where to obtain |
|----------|-----------|----------|-----------------|
| `PORT` | no | Runtime config | Standard runtime configuration; not secret |

Secrets should NEVER be committed. `.env` is in your `.gitignore` by default; verify with `git check-ignore .env`.

## 5. Run in development

```bash
npm run dev
```

_This runs `vite` (declared in `package.json` `scripts.dev`)._

## 6. Run tests

```bash
npm run test
```

## 7. Build for production

```bash
npm run build
```

## 8. Common pitfalls + troubleshooting

| Symptom | Likely cause | Fix |
|---------|--------------|-----|
| `EACCES` permission errors during install | Global npm install path not writable | Use a node-version manager (nvm / fnm / volta) instead of system Node; never `sudo npm install`. |
| `Module not found` for `next` / `react` after install | Wrong package manager — lockfile says one, you ran another | Stick to `npm` (the lockfile in this repo). Delete `node_modules` + rerun `npm install` if you accidentally mixed. |
| Dev server fails: `Address already in use` | Another process holding the port | `lsof -i :<port>` to find the PID, then `kill <pid>`. Or set `PORT=<free_port>` before the dev command. |
| App boots but crashes immediately with `KeyError` / `undefined env var` | Required variable missing from `.env` | Cross-check the variable name against `.env.example` — every variable without a `Default` line is required. |
