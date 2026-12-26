# Page 1 participation form
Page 1 requires a name, word suggestion and 80 x 60 pixel image.
The Names sheet stores Timestamp, Name, Word suggestion, Pixel image PNG and optional Comments questions concerns.
The image is a PNG data URL stored in a cell. Copy it into pixel-viewer.html
(open locally) to preview or download the PNG.

## Connect a new spreadsheet
1. Create a Google spreadsheet and copy its ID from the URL between /d/ and /edit.
2. Open Extensions > Apps Script in the spreadsheet and paste name-form.gs.
3. In Project Settings > Script properties, add SPREADSHEET_ID with the ID.
4. Choose Deploy > New deployment > Web app. Execute as yourself and allow
   anyone if the form is intended for public visitors.
5. Deploy, authorize spreadsheet access and copy the URL ending in /exec.
6. Set scriptUrl in apply/index.html to that URL and publish the page.
7. Test a name, word, doodle and optional comments, then check the Names tab.

For script changes, use Deploy > Manage deployments > Edit > New version and
deploy again to keep the same URL. Keep the spreadsheet private and tell
visitors how their names, words and images will be used.
The pixel editor uses black and white with a transparent eraser. Brush sizes are 1, 3 and 5 pixels. Undo restores the previous stroke, upload or clear.
