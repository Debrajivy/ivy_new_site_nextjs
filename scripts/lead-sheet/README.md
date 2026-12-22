# Website leads to Google Sheet

The home page form, the course hero form and the course brochure popup save to the
"Course-lead-ivy" Google Sheet as well as LeadSquared.

Browser form > `/api/lead-sheet` (this site's server) > Apps Script (`Code.gs`) > Sheet

A row is written whether or not LeadSquared accepted the lead. See the "LeadSquared Status" column.

## Set up the Apps Script (once)

1. Open the sheet, then Extensions > Apps Script.
2. Delete the sample code, paste all of `Code.gs`, and save.
3. Select the function `setup`, press Run, and allow access. Copy the `LEAD_SHEET_TOKEN` value from the Execution log.
4. Deploy > New deployment > type "Web app". Execute as: **Me**. Who has access: **Anyone**. Press Deploy.
5. Copy the Web app URL (it ends in `/exec`).

"Anyone" is needed so the website server can call it. Requests without the token are refused.

## Environment variables

| Name | Value |
| --- | --- |
| `LEAD_SHEET_WEBHOOK_URL` | the `/exec` URL |
| `LEAD_SHEET_TOKEN` | the token from step 3 |

- Local: add both to `.env.local` and restart the dev server.
- Live: Azure Portal > the web app > Settings > Environment variables > App settings. Save, and let the app restart.
- Do not add a `NEXT_PUBLIC_` prefix and do not commit the values.

## Changing the script later

Use Deploy > Manage deployments > Edit > Version: New version. This keeps the same URL.
A "New deployment" creates a different URL, which then has to be updated in Azure.
