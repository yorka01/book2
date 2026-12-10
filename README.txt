# BookPoint — Mini Project 2

## Files
- `index.html` — page structure and content
- `style.css` — layout, colors and responsive design
- `script.js` — product catalogue, filters, cart and order form
- `google-apps-script.gs` — optional Google Sheets receiver

## Run locally
1. Extract the ZIP.
2. Open the `BookPoint` folder in Visual Studio Code.
3. Install the **Live Server** extension (by Ritwick Dey), if it is not already installed.
4. In VS Code, right-click `index.html` and choose **Open with Live Server**.
5. The site opens in your browser. Try filtering books, adding them to the bag and submitting a demo order.

You can also double-click `index.html` to open it, but Live Server is recommended.

## Important demo behavior
Without configuration, orders are saved only in the browser's local storage. They are not sent to a real business or Google Sheets. Do not enter real customer data.

## Connect Google Sheets (optional integration)
1. Create a Google Sheet named `BookPoint Orders Database`.
2. In the sheet, choose Extensions > Apps Script.
3. Copy the contents of `google-apps-script.gs` into the Apps Script editor and save.
4. Deploy > New deployment > select **Web app**.
5. Execute as **Me**. For a classroom demo, set access to **Anyone** only if permitted by your instructor and only use test data.
6. Deploy and copy the Web app URL.
7. In `script.js`, replace the empty value in `const SHEETS_WEB_APP_URL=""` with that URL.
8. Save and reload the site. Submit a test order and check the `Orders` sheet.

Note: Apps Script web app access and browser cross-origin behavior can vary by account/domain policy. Test the deployed integration. If blocked, use a Google Form linked to Sheets as the reliable Topic 1 collection workflow.

## Google Sites part (Topic 1 requirement)
This coded website is a richer prototype, not a replacement for the required Google Sites deliverable.
1. Publish/host this site using a static host approved by your instructor (for example GitHub Pages).
2. In Google Sites, create pages: Home, Products, About Us, Order Now, Contact.
3. For an embed, use Insert > Embed > By URL and paste the published website URL. You may also embed a Google Form on the Order Now page.
4. Link the Google Form to a Google Sheet using Responses > Link to Sheets.
5. Keep the Google Sheet private to the project team; do not publish customer details.

## Suggested team split
- Member 1: project planning, Home/About and report.
- Member 2: catalogue, product content and visual checks.
- Member 3: Google Form, Sheets and testing.
