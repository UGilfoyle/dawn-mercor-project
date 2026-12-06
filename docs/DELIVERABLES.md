# Deliverables, on camera

Do this after the code repair, the passing tests, and the green GitHub Actions run are already on screen. Type the work. Do not run `make-deliverables.sh`. Do not copy a command from `DO-THIS.txt`.

The zip commands do not write the PDF. Export the PDF first. If that PDF file is missing, the last zip command fails.

Keep the `deliverables-live` folder. The first zip command reads the broken starter from `deliverables-live/brownfield-input`. The PDF and both zip files are saved in `deliverables-live`.

## 1. Create the summary file

In the Explorer sidebar on the left, create `release-readiness-summary.md` inside `recording-work/dawn-order-api`. Type this in the center editor:

```text
Release readiness

Defect versus flake. The tax failure is a real defect. Tax used the first item quantity, so the fixture returned 0.2 instead of 12. orderService now sets tax to the full subtotal times taxRate. Subtotal 120 at 10 percent is tax 12 and total 132. The order-id mismatch is a flake from Date.now and Math.random. now and random are injected so the test can freeze the clock. The test was kept.

Environment. Zod validates boot config. Development and test use safe defaults, so CI boots without a local env file. Production refuses to start when API_KEY is missing.

Acceptance budget. ci.yml runs typecheck and tests, then a Docker image build. Each job times out at 10 minutes. The image is Node 20 slim, multi-stage, and runs as a non-root user. The budget is a green GitHub Actions run under 10 minutes.
```

While you type, say: tax is 12 on a 120 subtotal, the clock is injected so the order id is stable, Zod blocks production without API_KEY, and the Actions run on `repair-retake` is green in under 10 minutes.

Click File, then Save, in the menu bar at the top. Do not press Command+S.

## 2. Export the PDF

Click File, then Export to PDF. In the save dialog in the center, save it as:

`Desktop/Dawn-Task-7kxbfa51/deliverables-live/final output 2.pdf`

In Finder, open that PDF so Preview shows it in the center, and scroll it.

Say: “In Preview, in the center of the screen, I am scrolling the PDF I just exported, because this is the release-readiness summary.”

## 3. Type the zip commands in Terminal

Open the Terminal app from the Dock. Put that window on the right side of the screen. The folder Terminal starts in does not matter. Each block begins with `cd`. Type one block, press Return, wait until it finishes, then type the next block.

These commands were run against the real folders. They succeed. `node_modules` stays out. `Deliverables.zip` contains only `input 1.zip`, `final output 1.zip`, and `final output 2.pdf`.

Block 1. Broken starter. Writes `Desktop/Dawn-Task-7kxbfa51/deliverables-live/input 1.zip`.

```bash
cd ~/Desktop/Dawn-Task-7kxbfa51/deliverables-live/brownfield-input
zip -r "../input 1.zip" dawn-order-api -x '*/node_modules/*' '*/.git/*'
```

Say: “In the Terminal window on the right, I am in deliverables-live/brownfield-input, and I am zipping dawn-order-api as input 1.zip, because that is the broken starter.”

Block 2. Repaired project. Writes `Desktop/Dawn-Task-7kxbfa51/deliverables-live/final output 1.zip`. Run this only after the repair is saved. If `recording-work/dawn-order-api` is still the broken starter, this zip will contain the broken code.

```bash
cd ~/Desktop/Dawn-Task-7kxbfa51/recording-work
zip -r "../deliverables-live/final output 1.zip" dawn-order-api -x '*/node_modules/*' '*/.git/*' '*/dist/*'
```

Say: “In the same Terminal window on the right, I am in recording-work, and I am zipping dawn-order-api as final output 1.zip, because that folder now has the repaired service.”

Block 3. The upload file. Writes `Desktop/Dawn-Task-7kxbfa51/deliverables-live/Deliverables.zip`. The PDF must already exist at `deliverables-live/final output 2.pdf`. This command does not create the PDF.

```bash
cd ~/Desktop/Dawn-Task-7kxbfa51/deliverables-live
zip -j Deliverables.zip "input 1.zip" "final output 1.zip" "final output 2.pdf"
```

Say: “In the same Terminal window on the right, I am in deliverables-live, and I am packing input 1.zip, final output 1.zip, and final output 2.pdf into Deliverables.zip, because those are the three files the task asks for.”

## If you delete the zip files

Deleting the zip files is fine. The three commands above create new ones.

- `input 1.zip` is rebuilt from `deliverables-live/brownfield-input`.
- `final output 1.zip` is rebuilt from whatever is in `recording-work/dawn-order-api` when you run it. Run it only after the repair is saved. The folder is the broken starter until you finish typing.
- `Deliverables.zip` is rebuilt from those two zips plus the PDF.

Deleting `final output 2.pdf` does not get replaced by the zip commands. Type the summary and export the PDF again before the last command.

Deleting the `deliverables-live` folder removes the broken starter that block 1 zips, and it removes the place where the PDF and the upload zip are saved. Keep that folder.

Upload `Desktop/Dawn-Task-7kxbfa51/deliverables-live/Deliverables.zip`.

After upload, use Run full AutoQC, not Rerun failing.
