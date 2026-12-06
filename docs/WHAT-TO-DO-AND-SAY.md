# What to do and what to say

Read this on the other computer. Type on the recording computer. Do not open this repo in Cursor during the recording.

The last take failed because files were dragged and pasted, and the sentences did not say where on the screen or why. This take is one uninterrupted recording. Type the code. Do not drag files. Do not paste a whole file. Do not run `make-deliverables.sh` or any command copied from `DO-THIS.txt`.

## Before Record

- System Settings → Accessibility → Display → Pointer → size all the way left → Reset Colors. The pointer stays black and white.
- Open Accessibility Inspector and leave that window open until Stop.
- Do not click the green full-screen button.
- Wait one second after every click before the next click, key, or scroll.
- Used apps, and the apps you actually open: Cursor, Google Chrome, Terminal, Preview, Notes.
- Brave does not count as Google Chrome. The panel at the bottom of Cursor does not count as the Terminal app. Open Terminal from the Dock.

Say this shape every time:

> I am [doing it] on [the named control] in [where on screen] because [why].

## Open

In Notes on the left, read the goal out loud.

In the menu bar at the top, choose File, then Open. In the dialog in the center, open `recording-work/dawn-order-api`.

## Red tests

Open the Terminal app from the Dock so its window is on the right.

Say: “In the Terminal window on the right, I type npm install and press Return, because the broken repo needs its dependencies before I can show the failure.”

```bash
cd ~/Desktop/Dawn-Task-7kxbfa51/recording-work/dawn-order-api
npm install
```

Say: “In that same Terminal window on the right, I type npm test and press Return, because I have to see the red baseline first.”

```bash
npm test
```

When it fails, say the tax is 0.2 instead of 12, which is a stable defect, and the ids differ because of Date.now and Math.random, which is the flake.

Say: “In the same Terminal window on the right, I type npm test again, because the tax failure should stay the same on a second run.”

```bash
npm test
```

## Type each file in the center editor

Create or open the file from the Explorer sidebar on the left. Type it in the editor in the center. Then click File, then Save, in the menu bar at the top. Do not press Command+S.

Say the location and the reason as you type.

1. `src/services/orderService.ts` — tax is subtotal times taxRate, so the fixture tax is 12. `now` and `random` are injected so the test can freeze the clock.
2. `src/config/env.ts` — Zod, because production must refuse to boot without API_KEY, and development can use safe defaults.
3. `src/routes/orders.ts` — the route only calls the service, because the route must not own the tax math.
4. `src/server.ts` — replace the inline function with loadEnv, and delete the line that prints the API key.
5. `package.json` — add zod, the typecheck script, and Node 20, because CI will run that same check. Then, in the Terminal window on the right, type `npm install`.
6. `tsconfig.json` — change strict from false to true, because the typecheck is meaningless while strict is off.
7. `tests/orders.test.ts` — keep the test. Pass a frozen clock. Expect tax 12 and total 132. Do not delete the file.
8. `tests/env.test.ts` — this file proves production boot throws when API_KEY is missing. The file name has no leading dot.
9. `Dockerfile` — Node 20 slim, three stages, npm ci, user appuser, because the image should not run as root. Do not build it locally.
10. `.github/workflows/ci.yml` — the quality job runs typecheck and tests, then the Docker job builds the image. Each job has a timeout. Verify the total run duration against the separate 10-minute acceptance budget.
11. `.gitignore` — node_modules and dist, so they are not committed.

See the [Word code guide](01-what-to-type.docx) for file-by-file examples.

In the Terminal window on the right, type `npx tsc --noEmit`, then `npm test`. Say you are running them there because they are the same checks CI will run.

## Push

Do not run `git init` at the start. `recording-work/dawn-order-api` has no Git repository yet, so there is no remote to check. Write and test the repair first.

After `npx tsc --noEmit` and `npm test` pass, run these commands from that folder in the Terminal window on the right:

```bash
git init -b repair-retake
git add src tests package.json package-lock.json tsconfig.json Dockerfile .github .gitignore
git commit -m "fix: tax defect, env validation, deterministic tests, and CI Docker budget"
git remote add origin https://github.com/UGilfoyle/dawn-mercor-project.git
git push -u origin HEAD:repair-retake
```

Say you are pushing a separate `repair-retake` branch to run CI on the repaired code without changing the documentation branch.

## Chrome

Click Google Chrome in the Dock. Not Brave.

In the address bar at the top of Chrome, open the repo Actions tab. Click the `repair-retake` run in the center of the page. Stay there until the quality job and the Docker job are green and the elapsed time is under 10 minutes. Keep talking while it runs.

## PDF

In the Explorer sidebar on the left, create `release-readiness-summary.md` and type it in the center editor. Type the three paragraphs in [Deliverables](DELIVERABLES.md), section 1. That page is the file body, then the PDF export, then the three zip commands. Keep the `deliverables-live` folder. The zip commands read the broken starter from it and write the PDF and archives there.

Say, while typing: tax is 12 on a 120 subtotal, the clock is injected, Zod blocks production without API_KEY, and the Actions run is green under 10 minutes.

Click File, then Save, in the menu bar at the top.

Click File, then Export to PDF. In the save dialog in the center, save it as:

`Desktop/Dawn-Task-7kxbfa51/deliverables-live/final output 2.pdf`

In Finder, open that PDF so Preview shows it in the center, and scroll it.

## Zip, typed in Terminal

Do not run the deliverables script. Create the PDF on camera first. The zip commands do not write the PDF. Open the Terminal app. The starting folder does not matter, because each block begins with `cd`. Type one block, wait until it finishes, then type the next. Full paths and delete rules are in `docs/DELIVERABLES.md`.

```bash
cd ~/Desktop/Dawn-Task-7kxbfa51/deliverables-live/brownfield-input
zip -r "../input 1.zip" dawn-order-api -x '*/node_modules/*' '*/.git/*'
```

```bash
cd ~/Desktop/Dawn-Task-7kxbfa51/recording-work
zip -r "../deliverables-live/final output 1.zip" dawn-order-api -x '*/node_modules/*' '*/.git/*' '*/dist/*'
```

```bash
cd ~/Desktop/Dawn-Task-7kxbfa51/deliverables-live
zip -j Deliverables.zip "input 1.zip" "final output 1.zip" "final output 2.pdf"
```

- `input 1.zip` is the broken starter.
- `final output 1.zip` is the repaired project.
- `final output 2.pdf` is the summary you just typed.

Upload `deliverables-live/Deliverables.zip`.

After upload, use Run full AutoQC, not Rerun failing.
