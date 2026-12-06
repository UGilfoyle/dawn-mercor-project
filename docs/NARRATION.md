# Narration

Say these lines in English. After every click, wait one second.


## Dawn task — say these lines in English

Every action uses this shape: I am doing X on the named control, in this place on the screen, because Y. Then wait one second.

Never go quiet for 15 seconds. If npm or GitHub is still running, keep talking. Save only with File, then Save, in the menu bar at the top. Do not press Command+S. No green full-screen button. Video length 18 to 30 minutes.


## Start

Accessibility Inspector is open in its own window and it stays open for this whole recording. The pointer is the default black and white size. No app is in full screen.

In Notes on the left side of the screen I am reading the approved goal.

I will repair a brownfield Node.js and TypeScript backend service that is failing CI for the platform team, separating real defects from flaky tests, and harden environment validation, the Dockerfile, and ci.yml so the service only boots with valid config. The deliverable will include a pushed branch with a green GitHub Actions run under a ten minute budget, plus a PDF release-readiness summary.

I am clicking the yellow minimize button at the top-left of the TaskRecorder window so the recorder stays out of the way.

In Finder, in the window on the left, I am opening Desktop, Dawn-Task-7kxbfa51, recording-work, dawn-order-api, because that is the broken starting repo.

In the macOS menu bar at the top I am choosing File, then Open, and in the Open dialog in the center I select dawn-order-api.


## Red baseline

In the Explorer sidebar on the left of Cursor I am clicking src/server.ts so it opens in the center editor. I am reading the tax line. Tax uses only the first item quantity times the rate. For two lines, quantity 2 at 50 and quantity 1 at 20, the subtotal is 120, so tax at 10 percent must be 12. The current code produces about 0.2. That is a real defect, and it is stable.

In the same center editor the order id uses Date.now and Math.random. That is a flake, not a product bug. I will not delete that test.

In the Explorer sidebar on the left I am clicking tests/orders.test.ts in the center editor. The first test expects tax 12. The second expects two ids to match, which cannot pass while the clock is live.

In the Explorer sidebar on the left I am clicking the Dockerfile in the center editor. It is a single-stage Node 18 image. I will replace it later with a multi-stage Node 20 slim image, because the runtime should not contain the compiler and should not run as root.

In the Explorer sidebar on the left I am clicking .github/workflows/ci.yml in the center editor. It only runs npm test on Node 18. It has no typecheck and no Docker build, so it cannot prove the ten minute budget.

In the Cursor menu bar at the top I am choosing Terminal, then New Terminal. The integrated terminal opens at the bottom of Cursor.

In the integrated terminal at the bottom I am typing npm install and pressing Return, because the broken repo needs its dependencies before I can reproduce the failure. Waiting on npm. Still installing.

In the same bottom terminal I am typing npm test and pressing Return, because I have to show the red baseline before I edit. Waiting on Jest.

The bottom terminal shows tax expected 12 and received 0.2. That number is stable, so it is the defect. The id assertion failed because the two calls do not share a clock. That is the flake.

In the same bottom terminal I am typing npm test again and pressing Return, because a second run should fail the tax assertion the same way. If only the id moved, that would confirm the flake.

Judgment call. I will fix tax in the service, and I will inject now and random so the test can freeze the clock. Deleting the flaky test would hide the flake and would still ship the tax bug.


## While typing each file

In the Explorer sidebar on the left I am creating src/services/orderService.ts in the center editor, because pricing has to leave the route and become a pure function. I am typing tax as round2 of subtotal times taxRate. Subtotal is qty times unitPrice for every line. For this fixture that is 120 times 0.1, which is 12. I am typing optional now and random, defaulting to Date.now and Math.random, so production stays the same and tests can inject a frozen clock.

I am clicking File in the menu bar at the top, then Save, because this file should be written to disk. I am not using the keyboard shortcut.

In the Explorer sidebar on the left I am creating src/config/env.ts in the center editor, because the service must refuse to boot on invalid config. I am typing a Zod object for NODE_ENV, PORT, CURRENCY, TAX_RATE, and API_KEY. Safe defaults let development and test boot without a local env file. Production throws when API_KEY is missing, because a production boot without a key is invalid. Zod is the library because one schema gives both the check and the type.

I am clicking File, then Save, in the menu bar at the top.

In the Explorer sidebar on the left I am creating src/routes/orders.ts in the center editor. This router only reads the body and calls createOrder with env.TAX_RATE and env.CURRENCY, because the route must not own the tax math.

I am clicking File, then Save, in the menu bar at the top.

In the Explorer sidebar on the left I am clicking src/server.ts in the center editor. I am replacing the inline createOrder with loadEnv and createApp, so the process boots from validated config. I am deleting the line that prints the API key, because the key must not be logged.

I am clicking File, then Save, in the menu bar at the top.

In the Explorer sidebar on the left I am clicking package.json in the center editor. I am adding the zod dependency, a typecheck script of tsc --noEmit, and engines node of at least 20, because CI will run that same typecheck on Node 20.

I am clicking File, then Save, in the menu bar at the top.

In the integrated terminal at the bottom I am typing npm install and pressing Return, because env.ts imports zod and the lockfile has to include it. Waiting on npm. Still installing.

In the Explorer sidebar on the left I am clicking tsconfig.json in the center editor. I am changing strict from false to true, because a typecheck gate does nothing useful while strict is off.

I am clicking File, then Save, in the menu bar at the top.

In the Explorer sidebar on the left I am clicking tests/orders.test.ts in the center editor. I am changing the import to orderService. I am passing now and random as fixed functions. The expected tax stays 12 because that number comes from the fixture, 120 times 0.1. The expected id uses the injected timestamp and random value. I am keeping this test. I am not deleting it.

I am clicking File, then Save, in the menu bar at the top.

In the Explorer sidebar on the left I am creating tests/env.test.ts in the center editor, because I need a test that production boot throws when API_KEY is absent, and that a tax rate of 2 is rejected by the schema.

I am clicking File, then Save, in the menu bar at the top.

In the integrated terminal at the bottom I am typing npx tsc --noEmit and pressing Return, because that is the same typecheck CI will run. Waiting. Still typechecking.

In the same bottom terminal I am typing npm test and pressing Return, because both the defect and the flake should be green now. Waiting on Jest.

The bottom terminal shows the suites passed. Tax is 12. The frozen-clock ids match.


## Docker and CI

In the Explorer sidebar on the left I am clicking the Dockerfile in the center editor. I am typing three stages, deps, build, and runtime, all FROM node:20-slim. I am choosing slim and multi-stage so the runtime image does not contain the compiler. I am typing npm ci because the lockfile decides the install. I am typing useradd and USER appuser because the process should not run as root. I am not building this image locally. The budget is proved on GitHub Actions.

I am clicking File, then Save, in the menu bar at the top.

In the Explorer sidebar on the left I am clicking .github/workflows/ci.yml in the center editor. I am typing a quality job on Node 20 with npm ci, npm run typecheck, and npm test, timeout 10 minutes. I am typing a docker job that needs quality, runs docker build, and prints the image size, also timeout 10 minutes. The ten minute timeout is the acceptance budget. Node 20 matches the Dockerfile. I am not keeping Node 18, because that was the broken workflow.

I am clicking File, then Save, in the menu bar at the top.

In the Explorer sidebar on the left I am creating .gitignore in the center editor, and I am typing node_modules and dist, because those must not be committed.

I am clicking File, then Save, in the menu bar at the top.


## Push and Actions

In the integrated terminal at the bottom I am typing git status, because I want the changed files listed before I commit.

In the same bottom terminal I am typing git add for src, tests, package.json, package-lock.json, tsconfig.json, Dockerfile, .github, and .gitignore. I am not adding node_modules.

In the bottom terminal I am typing the commit message fix: tax defect, env validation, deterministic tests, and CI Docker budget, because this commit is what Actions will run.

In the bottom terminal I am typing git push -u origin main, because the goal requires a pushed branch. The remote is https://github.com/UGilfoyle/dawn-mercor-project.git. Waiting on the network. Still pushing.

I am clicking the Google Chrome icon in the Dock at the bottom of the screen. Chrome stays in a normal window. I am not clicking the green full-screen button.

In the address bar at the top of Chrome I am opening this repository Actions tab, because I have to show the run.

In the Actions list in the center of Chrome I am clicking the newest run. I am waiting for the quality job and the docker job. Still waiting. The budget is under ten minutes, so I am watching the elapsed time.

In the center of Chrome both jobs are green. The elapsed time is under ten minutes. The docker step printed the image size. I am not using a local Docker daemon.


## PDF and zip

In the Explorer sidebar on the left I am creating release-readiness-summary.md in the center editor. I am typing this summary now. Tax is subtotal times taxRate, so the fixture total is 132 with tax of 12. The flake is fixed by injecting now and random. The test file is still in the repo. Zod refuses production boot without API_KEY. The Dockerfile is Node 20 slim, multi-stage, npm ci, non-root. ci.yml runs typecheck, test, and docker build with a ten minute timeout. Local tsc and npm test passed in the bottom terminal. The GitHub Actions run is green and under ten minutes.

I am clicking File, then Save, in the menu bar at the top.

In the menu bar at the top I am choosing File, then Export to PDF. In the save dialog in the center I am saving it in Desktop, Dawn-Task-7kxbfa51, deliverables-live, with the file name final output 2.pdf, because the approved idea asks for that PDF name.

In Finder, in the window on the left, I am opening deliverables-live and double-clicking final output 2.pdf. Preview opens in a normal window in the center. I am scrolling so the tax fix and the ten minute budget are visible.

In the integrated terminal at the bottom I am typing bash ~/Desktop/Dawn-Task-7kxbfa51/deliverables-live/make-deliverables.sh and pressing Return, because that command builds three files with the exact names the idea lists: input 1.zip is the broken starter, final output 1.zip is the repaired project, and final output 2.pdf is the summary. Deliverables.zip holds those three and nothing else. Waiting on zip. Still packing.

In Finder I am clicking Deliverables.zip in deliverables-live so I can see the three names.


## Epilogue

I started from the broken dawn-order-api, reproduced the red tests twice, and split a real tax defect from a clock flake. I typed the service, the Zod env gate, the tests, the Dockerfile, and ci.yml in the center editor, and I saved each one with File, then Save. I pushed main and showed the green Actions run under ten minutes in Chrome. I typed the release summary, exported final output 2.pdf, and built Deliverables.zip with input 1.zip, final output 1.zip, and final output 2.pdf. Accessibility Inspector stayed open. I am clicking TaskRecorder in the Dock, then clicking Stop.
