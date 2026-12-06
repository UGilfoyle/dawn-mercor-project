# Deliverables, on camera

Create these during the recording, after the code repair, the passing tests, and the green GitHub Actions run are already on screen. Type the work. Do not run `make-deliverables.sh`. Do not copy a command from `DO-THIS.txt`.

The zip commands do not write the PDF. Export the PDF first. If that PDF file is missing, the last zip command fails.

## 1. Type the summary

In the Explorer sidebar on the left, create `release-readiness-summary.md` in the center editor.

Say this while you type it: tax is 12 on a 120 subtotal, the clock is injected so the order id is stable, Zod blocks production without API_KEY, and the Actions run on `repair-retake` is green in under 10 minutes.

Click File, then Save, in the menu bar at the top. Do not press Command+S.

## 2. Export the PDF

Click File, then Export to PDF. In the save dialog in the center, save it as:

`Desktop/Dawn-Task-7kxbfa51/deliverables-live/final output 2.pdf`

In Finder, open that PDF so Preview shows it in the center, and scroll it.

Say: “In Preview, in the center of the screen, I am scrolling the PDF I just exported, because this is the release-readiness summary.”

## 3. Type the zip commands in Terminal

Open the Terminal app from the Dock. Its window should be on the right. Type these commands yourself. Before each Return, say what that zip is.

```bash
cd ~/Desktop/Dawn-Task-7kxbfa51/deliverables-live/brownfield-input
zip -r "../input 1.zip" dawn-order-api -x '*/node_modules/*' '*/.git/*'
cd ~/Desktop/Dawn-Task-7kxbfa51/recording-work
zip -r "../deliverables-live/final output 1.zip" dawn-order-api -x '*/node_modules/*' '*/.git/*' '*/dist/*'
cd ~/Desktop/Dawn-Task-7kxbfa51/deliverables-live
zip -j Deliverables.zip "input 1.zip" "final output 1.zip" "final output 2.pdf"
```

Say:

- “In the Terminal window on the right, I am zipping the brownfield folder as input 1.zip, because that is the broken starter.”
- “In the same Terminal window, I am zipping recording-work/dawn-order-api as final output 1.zip, because that is the repaired project.”
- “In the same Terminal window, I am packing input 1.zip, final output 1.zip, and final output 2.pdf into Deliverables.zip, because those are the three files the task asks for.”

## If you delete the current files

Deleting the zip files is fine. The three commands above create new ones.

- `input 1.zip` is rebuilt from `deliverables-live/brownfield-input`.
- `final output 1.zip` is rebuilt from whatever is in `recording-work/dawn-order-api` when you run it. Run it only after the repair is saved. The folder is the broken starter until you finish typing.
- `Deliverables.zip` is rebuilt from those two zips plus the PDF.

Deleting `final output 2.pdf` does not get replaced by the zip commands. Type the summary and export the PDF again before the last command.

Upload `Desktop/Dawn-Task-7kxbfa51/deliverables-live/Deliverables.zip`.

After upload, use Run full AutoQC, not Rerun failing.
