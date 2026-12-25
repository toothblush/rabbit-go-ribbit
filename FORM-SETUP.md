# Connect the Page 1 name form

The form on page1.html sends names to a Google Apps Script web app. The script
writes a timestamp and name to a Google Sheet. Collection is inactive until
you configure the URL.

1. Create a Google spreadsheet and copy its ID from the URL between /d/ and /edit.
2. Open Extensions > Apps Script in the spreadsheet. Paste the contents of
   name-form.gs into the script editor.
3. In Project Settings > Script properties, add SPREADSHEET_ID with the spreadsheet ID.
4. Choose Deploy > New deployment > Web app. Set execution to yourself and
   access to anyone if the form is intended for public visitors. Your organization
   may restrict this option.
5. Deploy, authorize the requested spreadsheet access, and copy the web app URL
   ending in /exec.
6. Set scriptUrl in page1.html to that URL. Publish the updated page to GitHub Pages.
7. Submit a test name and check the Names tab in the spreadsheet.

To add fields later, update both the HTML form and the Apps Script handler,
then deploy a new version of the web app. Keep the spreadsheet private and
tell visitors how their names will be used.