/**
 * BookPoint Google Sheets receiver.
 * 1) Create a Google Sheet.
 * 2) Extensions > Apps Script.
 * 3) Replace the editor contents with this code and save.
 * 4) Deploy > New deployment > Web app.
 * 5) Execute as: Me. Who has access: Anyone (only for a demo sheet with no sensitive data).
 * 6) Copy the Web app URL into SHEETS_WEB_APP_URL in script.js.
 */
function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("Orders") || ss.insertSheet("Orders");
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Order ID", "Date", "Customer", "Phone", "Email", "Address", "Books", "Total (UZS)", "Status"]);
  }
  const order = JSON.parse(e.postData.contents);
  const customer = order.customer || {};
  const items = (order.items || []).map(item => `${item.title} x${item.quantity}`).join("; ");
  sheet.appendRow([
    order.orderId || "",
    order.createdAt || new Date().toISOString(),
    customer.name || "",
    customer.phone || "",
    customer.email || "",
    customer.address || "",
    items,
    order.total || 0,
    "Pending"
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
