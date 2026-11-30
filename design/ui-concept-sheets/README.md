# UI concept sheets — Week 5

Twelve comparison sheets for the six UniBuddy screens, in mobile and desktop layouts.
Each sheet shows the same screen in five clean visual directions.

## Files

- `png/` — twelve screen comparison sheets and `user-flow.png`
- `generate_clean.py` — regenerates the HTML sheets from the five design systems
- `shot_sheets.py` — screenshots the HTML sheets into PNG with headless Chrome
- `user_flow.html` — source for the user flow diagram

## Regenerating

Run `python3 generate_clean.py` then `python3 shot_sheets.py` from this folder.
Chrome writes screenshots asynchronously, so the script removes old PNGs before each run.

## Design directions

1. Clean Blue — white and navy blue
2. Forest — white and deep green
3. Ink and Paper — warm paper and near black
4. Slate and Teal — cool grey and teal
5. Soft Indigo — pale lilac and indigo

The final theme is selected before submission; the six chosen screens are then exported
and inserted into the Week 5 documents in `design/week05-submission/`.
