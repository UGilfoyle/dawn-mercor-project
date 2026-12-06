# Brownfield reference

Look at this repo on the other computer. Type the code on the recording computer. Do not open this repo in Cursor during the recording.

## What is here

| Folder | Use it for |
|---|---|
| `docs/TASK-GOAL.md` | The exact sentence to paste into TaskRecorder and read out loud at the start. |
| `brownfield/` | The broken starter. Tax bug, flaky order ids, Node 18 Docker image, CI that only runs `npm test`. |
| `docs/write-this/` | The code to type, one file at a time. |
| `docs/01-what-to-type.docx` | The same code, plus the terminal commands, in order. |
| `docs/02-narration.docx` | What to say out loud. Every line names the control and where it is on screen. |
| `docs/NARRATION.md` | The same narration, readable in the browser. |
| `docs/WHAT-TO-DO-AND-SAY.md` | The retake steps: type the code, say where and why, use Chrome and Terminal, then zip by hand. |
| `docs/DELIVERABLES.md` | How to create the PDF and the three zip files on camera, and what comes back if you delete them. |
| `docs/RELEASE-READINESS.md` | The summary text to type, then export as `final output 2.pdf`. |

## Order to type

1. `src/services/orderService.ts` — tax is subtotal times `taxRate`. `now` and `random` can be injected.
2. `src/config/env.ts` — Zod. Production refuses to boot without `API_KEY`.
3. `src/routes/orders.ts` — thin `POST /orders` route.
4. `src/server.ts` — boot through `loadEnv`. Do not print the API key.
5. `package.json` — add `zod`, `typecheck`, and Node 20. Then run `npm install`.
6. `tsconfig.json` — set `strict` to `true`.
7. `tests/orders.test.ts` — keep the test. Freeze the clock. Tax expectation stays 12.
8. `tests/env.test.ts` — production boot fails without `API_KEY`.
9. `Dockerfile` — Node 20 slim, three stages, non-root user.
10. `.github/workflows/ci.yml` — typecheck, test, then Docker. Each job times out at 10 minutes.
11. `.gitignore` — `node_modules` and `dist`.

Save with File, then Save. Do not press Command+S.

## Commands, in the bottom terminal

```bash
cd ~/Desktop/Dawn-Task-7kxbfa51/recording-work/dawn-order-api
npm install
npm test
npm test
```

After `package.json` changes:

```bash
npm install
npx tsc --noEmit
npm test
```

Push:

```bash
git init
git add src tests package.json package-lock.json tsconfig.json Dockerfile .github .gitignore
git commit -m "fix: tax defect, env validation, deterministic tests, and CI Docker budget"
git remote add origin https://github.com/UGilfoyle/dawn-mercor-project.git
git branch -M main
git push -u origin main
```

If `origin` already exists:

```bash
git remote set-url origin https://github.com/UGilfoyle/dawn-mercor-project.git
```

Then open that repo’s Actions tab in Chrome and wait until the quality job and the Docker job are green in under 10 minutes.

## Zip, after the PDF exists

```bash
bash ~/Desktop/Dawn-Task-7kxbfa51/deliverables-live/make-deliverables.sh
```

`Deliverables.zip` must contain `input 1.zip`, `final output 1.zip`, and `final output 2.pdf`.
