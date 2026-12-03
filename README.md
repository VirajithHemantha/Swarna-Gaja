# Swarna Gaja (ස්වර්ණ ගජ) – Wedding Invitation Template

"Golden elephant": a Sinhala wedding invitation in gold and ivory, with ceremonial elephants,
lotus ornaments and arch frames. Sample couple: Kasun & Nisansala.

Monday, 18 January 2027 · Gajaraja Hall, Hasthi Uyana Hotel, Kandy Road, Pinnawala.

All wedding details (names, parents, date, times, venue, map link) live in
`src/invitation.ts`. Change them there and every section, the admin page and the WhatsApp message update.

## Personalised links – `/admin`

Open `/admin`, pick a prefix (Mr. / Mrs. / Miss / Mr. & Mrs. / Family / Dear), type the guest name,
set the reserved seats and click **Generate Link**.

Links look like `https://your-site/Sanjaya?prefix=mr&seats=1`. The guest name is URL-encoded.
The prefix decides how the guest is named:

| Prefix     | Name    | Shown as           |
| ---------- | ------- | ------------------ |
| Mr.        | Sanjaya | Mr. Sanjaya        |
| Mr. & Mrs. | Perera  | Mr. & Mrs. Perera  |
| Family     | Sanjaya | Sanjaya and Family |
| Dear       | Sanjaya | Sanjaya            |

The WhatsApp message always starts with "Dear …", so "Dear" is never doubled.
Older `/?prefix=…&guest=…` links still work.

## Google Sheets (RSVP + Wishes)

Sheet: https://docs.google.com/spreadsheets/d/1xQquKKNbcaxpGSlnBNWSTz213FOipcsg4-RPFuGQFKo

1. Open the sheet → **Extensions → Apps Script**.
2. Replace `Code.gs` with `google-apps-script/code.gs` and save.
3. Select the `setup` function and click **Run** (authorise when asked). This creates the
   **RSVP**, **Wishes** and **Summary** tabs with headers.
4. **Deploy → New deployment → Web app** · Execute as: *Me* · Who has access: *Anyone*.
5. The `/exec` URL is hard-coded in `src/googleSheets.ts` (`GOOGLE_SCRIPT_URL`). If you create a
   new deployment with a different URL, update it there and push.

Wishes are only saved to the sheet; they are never shown on the website.
Missing tabs or header rows are also recreated automatically on the next submission.
After editing the script, use **Manage deployments → Edit → New version** so the URL stays the same.
