# Registration Form → Google Sheets Setup

Follow these steps once to connect your signup form to a Google Sheet.
All registrations will appear there instantly and you can use it as a mailing list.

---

## Step 1 — Create a Google Sheet

1. Go to [sheets.google.com](https://sheets.google.com) and create a new spreadsheet.
2. Name it something like **Gout Awareness 10K Registrations**.
3. In **Row 1**, add these column headers exactly:

```
Timestamp | First Name | Last Name | Email | Phone | DOB | Gender | Category | Shirt Size | Emergency Name | Emergency Phone | Heard From | Gout Connection | Mailing List
```

---

## Step 2 — Create a Google Apps Script

1. In your Google Sheet, click **Extensions → Apps Script**.
2. Delete any existing code in the editor and paste this:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp,
      data.firstName,
      data.lastName,
      data.email,
      data.phone,
      data.dob,
      data.category,
      data.shirtSize,
      data.emergencyName,
      data.emergencyPhone,
      data.mailingList
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Click **Save** (floppy disk icon). Name the project anything you like.

---

## Step 3 — Deploy as a Web App

1. Click **Deploy → New deployment**.
2. Click the gear icon next to "Type" and select **Web app**.
3. Set:
   - **Description:** Gout 10K Form Handler
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy**.
5. Authorize the app when prompted (click through the Google warnings — this is your own script).
6. **Copy the Web App URL** — it looks like:
   `https://script.google.com/macros/s/XXXXXXXX/exec`

---

## Step 4 — Paste the URL into the website

Open `script.js` and find line 14:

```javascript
const SHEET_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
```

Replace `YOUR_GOOGLE_APPS_SCRIPT_URL_HERE` with your copied URL:

```javascript
const SHEET_URL = 'https://script.google.com/macros/s/XXXXXXXX/exec';
```

Save the file and push to GitHub. That's it!

---

## Step 5 — Push to GitHub Pages

1. Create a GitHub repo named `gout-awareness-10k` (or any name).
2. Push all files in this folder to the repo.
3. Go to **Settings → Pages** in the repo.
4. Under "Source", select **main branch / root**.
5. Your site will be live at `https://yourusername.github.io/gout-awareness-10k/`

---

## Using the Sheet as a Mailing List

- Every registration lands as a new row in your Google Sheet automatically.
- **Filter by "Mailing List = Yes"** to get opted-in contacts.
- Export as CSV anytime for use in Mailchimp, Constant Contact, etc.
- You can also use Google Sheets' built-in mail merge add-ons to send updates directly.
