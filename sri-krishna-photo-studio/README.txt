SRI KRISHNA DIGITAL STUDIO — WEBSITE

PREVIEW THE WEBSITE
1. Extract sri-krishna-photo-studio.zip.
2. Open the extracted folder.
3. Double-click index.html. It opens in your browser.

PUBLISH THE WEBSITE
1. Keep index.html, styles.css, script.js and the assets folder together.
2. Upload the whole folder to your chosen static website host (for example Netlify).
3. After publishing, open the live URL on both mobile and desktop and test every link and the feedback form.

BUSINESS DETAILS
Sri Krishna Digital Studio
23/8, PRM Complex, Senji Road, Chepet, Kannanur, Tamil Nadu 606801
Phone / WhatsApp: +91 94435 57490
Instagram: https://www.instagram.com/krishnastudiocpt/
Google Maps: https://share.google/7YSEVTQCyrviQIezZ

WEBSITE FEATURES
- Responsive one-page design with dark and light sections.
- Studio introduction, services, portfolio gallery and editorial studio-philosophy section (no stock photographer/about photo).
- Click-to-enlarge gallery images.
- Contact links for call, WhatsApp, Instagram and Google Maps.
- Feedback form with exactly three visible fields: name, 1–5 star rating and message.
- No booking, appointment or session-request feature.

CONNECT CUSTOMER FEEDBACK TO GOOGLE SHEETS
The feedback form interface is ready, but it will not save responses until you connect a Google Apps Script Web App URL. Follow these steps:

A. CREATE THE GOOGLE SHEET
1. Sign in to the Google account where the studio should receive feedback.
2. Create a new Google Sheet named “Sri Krishna Studio Feedback”.
3. Rename the first sheet tab to “Feedback”.
4. Add these headings in row 1: Timestamp | Name | Rating | Message.

B. ADD THE APPS SCRIPT
1. In the Google Sheet, open Extensions → Apps Script.
2. Delete the starter code and paste the following code:

----- APPS SCRIPT START -----
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Feedback');
  const data = JSON.parse(e.postData.contents);

  const name = String(data.name || '').trim().slice(0, 80);
  const rating = Number(data.rating);
  const message = String(data.message || '').trim().slice(0, 1200);

  if (!name || !message || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error('Invalid feedback submission');
  }

  sheet.appendRow([new Date(), name, rating, message]);
  return ContentService.createTextOutput('Success');
}
----- APPS SCRIPT END -----

3. Click Save and give the project a name such as “Studio Feedback Form”.

C. DEPLOY IT AS A WEB APP
1. In Apps Script, click Deploy → New deployment.
2. Click the gear icon and choose “Web app”.
3. Set “Execute as” to “Me”.
4. Set access to “Anyone” so website visitors can submit without signing in.
5. Click Deploy and authorize the script when Google asks.
6. Copy the Web app URL ending in /exec. Keep this URL private to your website setup; do not share your editor access.

D. CONNECT THE WEBSITE
1. Open script.js in a text editor.
2. Find this line near the bottom: const GOOGLE_SCRIPT_URL = '';
3. Paste your copied Web app URL between the quotes, for example: const GOOGLE_SCRIPT_URL = 'YOUR_DEPLOYED_WEB_APP_URL';
4. Save script.js and upload the updated file to your website host.
5. Submit one test feedback entry from the live website and check that a new row appears in the Google Sheet.

IMPORTANT
- Anyone who can access the public feedback form can submit feedback. The Apps Script validates the three fields but does not provide advanced spam protection.
- The browser uses a no-cors request to send the form to Apps Script; the page cannot read Google's response. Test the sheet itself to confirm that a row was added.
- If you edit the Apps Script after deployment, use Deploy → Manage deployments → Edit, then deploy a new version.
- Do not put private customer data in the public website source code.
- The form is not connected until the Web App URL is added to script.js and the updated site is published.

EDITING THE WEBSITE
- index.html: text, links and page sections.
- styles.css: colours, layout, typography and responsive design.
- script.js: navigation, gallery viewer and Google Sheets feedback submission.
- assets/: the supplied logo and photographs. Keep the filenames unchanged unless you also update their references in index.html/styles.css.


PHOTO NOTE
- The About section is now text-led and does not use the earlier bridal photo.
- The gallery uses the supplied studio photographs and selected supporting portfolio visuals. Replace any sample visuals with your own final portfolio photographs before public launch if they are not your studio's work.
- The previous camera/photographer stock image is no longer used in the page.
