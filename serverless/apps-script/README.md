# N TECH INFRA — Apps Script Deployment

1. Open https://script.google.com → New project.
2. Paste the contents of `Code.gs`.
3. Project Settings → Script Properties → add:
   - `SHEET_ID` — the Google Sheet ID (from the sheet URL)
   - `NOTIFICATION_EMAIL` — where lead notifications are sent
   - Optional SMS (Twilio):
     - `TWILIO_ACCOUNT_SID`
     - `TWILIO_AUTH_TOKEN`
     - `TWILIO_FROM`
     - `TWILIO_TO`
4. Deploy → New deployment → **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Copy the Web App URL.
6. Point your frontend at it:
   - Option A: put a reverse proxy in front of `/api/leads` → the web app URL
   - Option B: edit `src/integrations/contact/leadClient.ts` and set
     `const ENDPOINT = "<your web app URL>";`

The sheet tab `N TECH INFRA - CLIENT LEADS` and its headers are created
automatically on the first submission.