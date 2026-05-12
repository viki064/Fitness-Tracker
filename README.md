# Lean Body Tracker — GitHub Pages + Google Sheets

This version lets you host the tracker on GitHub Pages while saving all entries into a Google Sheet.

## Files

- `index.html` — the app you host on GitHub Pages
- `apps-script-backend.gs` — paste this into Google Apps Script connected to your Google Sheet

## Setup

### 1. Create the Google Sheet

1. Create a new Google Sheet.
2. Name it something like `Lean Body Tracker`.
3. Go to **Extensions → Apps Script**.
4. Delete any starter code.
5. Paste everything from `apps-script-backend.gs`.
6. Save the project.

### 2. Deploy the Apps Script

1. In Apps Script, click **Deploy → New deployment**.
2. Choose **Web app**.
3. Set:
   - Execute as: `Me`
   - Who has access: `Anyone`
4. Click **Deploy**.
5. Authorize the app.
6. Copy the Web App URL. It should look like:
   `https://script.google.com/macros/s/.../exec`

### 3. Host the HTML app on GitHub

1. Create a new GitHub repository.
2. Upload `index.html`.
3. Go to **Settings → Pages**.
4. Source: `Deploy from a branch`
5. Branch: `main`
6. Folder: `/root`
7. Save.

### 4. Connect the app to your Sheet

1. Open your GitHub Pages URL.
2. Paste the Apps Script Web App URL.
3. Click **Save Connection**.
4. Click **Test + Load Entries**.

## How updates work

- The app can be opened from any phone/laptop.
- Entries are saved into Google Sheets.
- If you enter the same date again, that row gets updated instead of duplicated.
- The app URL is public if your GitHub Pages repo is public.
- Your Google Sheet is not public unless you share it.

## Privacy note

The Apps Script URL can write to your sheet. Do not share your hosted app URL widely unless you are okay with others adding entries.
