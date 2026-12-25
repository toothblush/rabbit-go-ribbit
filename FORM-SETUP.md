# Connect the Page 1 participation form

Page 1 collects a name and word suggestion through a Google Apps Script web app.
The script writes a timestamp, name and word suggestion to the Names tab.

1. Create a Google spreadsheet and copy its ID from the URL between /d/ and /edit.
2. Open Extensions > Apps Script in the spreadsheet. Paste name-form.gs into the editor.
3. In Project Settings > Script properties, add SPREADSHEET_ID with the spreadsheet ID.
4. Choose Deploy > New deployment > Web app. Set execution to yourself and
   access to anyone if the form is intended for public visitors.
5. Deploy, authorize spreadsheet access and copy the URL ending in /exec.
6. Set scriptUrl in page1.html to that URL and publish the page.
7. Submit a test name and word and check the Names tab.

For later script changes, use Deploy > Manage deployments > Edit > New version
and deploy again. Keep visitors informed about how names and words will be used.