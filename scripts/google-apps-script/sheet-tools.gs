/**
 * Google Sheet tools for the building materials website.
 *
 * INSTALL (once):
 *   1. Create a new Google Sheet (or open your product sheet).
 *   2. Extensions > Apps Script. Delete the sample code, paste this whole file, click Save.
 *   3. In the function list at the top choose "setupProductSheet" and click Run.
 *      Google asks for permission the first time: Review permissions > choose your account >
 *      Advanced > Go to (project) > Allow.
 *   4. Go back to the sheet tab in your browser: answer the question about sample products,
 *      share the sheet as "Anyone with the link: Viewer", then copy the sheet ID and gid it
 *      shows into Cloudflare (build variables) and GitHub (Actions variables).
 *
 * After that the sheet has a "Website" menu:
 *   Website > Publish changes                   rebuild the website now
 *   Website > Set up or repair the product sheet run the setup again (safe, keeps your data)
 *   Website > Show website settings             the sheet ID and gid again
 *
 * For "Publish changes", add these under Apps Script > Project Settings > Script properties:
 *   GITHUB_TOKEN = a GitHub fine-grained token (only this repository, permission Actions: Read and write)
 *   GITHUB_REPO  = citybuildingmaterial123-dev/webiste
 * (Cloudflare Pages users may instead add DEPLOY_HOOK_URL = a Pages deploy hook URL.)
 * Without it, the website still picks up sheet changes within an hour.
 */

const PRODUCTS_SHEET = "Products";
const GUIDE_SHEET = "Categories";
const SAMPLE_CSV_URL =
  "https://raw.githubusercontent.com/citybuildingmaterial123-dev/webiste/main/data/sample-products.csv";

/** Must match data/taxonomy.ts in the website (new names typed in the sheet are also accepted). */
const CATEGORIES = {
  "Hardwares": ["Fittings", "Hinges", "Handles", "Modular Kitchen", "PVC Panel", "Fluted Panel"],
  "Electricals": ["Plumbing", "Tanks", "Switches", "Wires & Cables", "MCB"],
  "Plywoods": ["MR Grade", "BMR", "BWP", "OSL", "BSL", "MDF", "Green Board", "WPC", "Mica", "Checked Plywood"],
  "Roofing Sheets": ["PUF Sheets", "Tile Model Sheets", "Linear Sheets", "GC Sheets", "JSW Sheets", "Aspetz"],
  "Stainless Steel": ["Jindal", "JSS 304", "Rishi 304", "SS Sheets"],
  "MS & GI Pipe": ["MS Pipe", "GP Pipe", "APL MS Pipe", "APL GP Pipe", "MS Sheets", "GP Sheets", "Weldmesh"],
  "Cladding Sheets": ["HPL Sheets", "ACP Sheets", "Metal Panel Sheets", "WBC"],
  "Doors": ["Wooden Doors", "Modular Doors", "UV Doors", "Steel Doors"],
};

const COLUMNS = [
  { key: "id", width: 90, note: "Product code, e.g. PL-304. Keep it the same once the product is on the website (customers' saved lists use it). Leave empty to make one from the name." },
  { key: "category", width: 150, note: "Required. Pick from the list. A new name you type is added to the website as a new category." },
  { key: "subcategory", width: 160, note: "Pick from the list (it follows the category). A new name you type is added automatically." },
  { key: "product_name", width: 260, note: "Required. Shown on the website and in the WhatsApp enquiry." },
  { key: "brand", width: 120, note: "Optional." },
  { key: "description", width: 340, note: "One or two plain sentences. The first sentence is shown on product cards. Never add prices." },
  { key: "image_url", width: 220, note: "Optional photo link: a direct image link, or a Google Drive file link (the file must be shared as 'Anyone with the link')." },
  { key: "specifications", width: 320, note: "Label: value pairs separated by |  e.g.  Thickness: 18 mm | Size: 8 x 4 ft | Termite resistant" },
  { key: "units", width: 140, note: "Units the customer can choose, first one is the default, e.g.  Sheets, Pieces. Leave empty to use the category's units." },
  { key: "featured", width: 90, note: "Choose 'yes' to mark a product as featured." },
  { key: "status", width: 100, note: "active (or empty) = shown on the website. hidden / draft = not shown." },
];

const STATUSES = ["active", "hidden", "draft"];

// ---------------------------------------------------------------------------
// Menu and automatic subcategory list
// ---------------------------------------------------------------------------

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Website")
    .addItem("Publish changes", "publishWebsite")
    .addSeparator()
    .addItem("Set up or repair the product sheet", "setupProductSheet")
    .addItem("Show website settings (sheet ID and gid)", "showWebsiteSettings")
    .addToUi();
}

/** When a category is chosen, the subcategory dropdown in that row shows only its subcategories. */
function onEdit(e) {
  const range = e.range;
  const sheet = range.getSheet();
  if (sheet.getName() !== PRODUCTS_SHEET || range.getLastRow() < 2) return;
  const cols = headerMap_(sheet);
  if (!cols.category || !cols.subcategory) return;
  if (cols.category < range.getColumn() || cols.category > range.getLastColumn()) return;

  const startRow = Math.max(range.getRow(), 2);
  const count = range.getLastRow() - startRow + 1;
  const categories = sheet.getRange(startRow, cols.category, count, 1).getValues();
  sheet
    .getRange(startRow, cols.subcategory, count, 1)
    .setDataValidations(categories.map(function (row) { return [subcategoryRule_(row[0])]; }));
}

// ---------------------------------------------------------------------------
// Setup
// ---------------------------------------------------------------------------

function setupProductSheet() {
  const ui = SpreadsheetApp.getUi();
  const ss = SpreadsheetApp.getActive();
  const sheet = getOrCreateProductsSheet_(ss);
  const cols = ensureHeaders_(sheet);
  const lastRow = Math.max(sheet.getMaxRows(), 1000);
  if (sheet.getMaxRows() < lastRow) sheet.insertRowsAfter(sheet.getMaxRows(), lastRow - sheet.getMaxRows());
  const rows = lastRow - 1;

  // Header look
  const lastCol = sheet.getLastColumn();
  sheet.setFrozenRows(1);
  sheet
    .getRange(1, 1, 1, lastCol)
    .setFontWeight("bold")
    .setBackground("#1d1c1a")
    .setFontColor("#f3f2ee")
    .setVerticalAlignment("middle");
  sheet.setRowHeight(1, 32);
  COLUMNS.forEach(function (c) {
    sheet.setColumnWidth(cols[c.key], c.width);
    sheet.getRange(1, cols[c.key]).setNote(c.note);
  });
  sheet.getRange(2, 1, rows, lastCol).setVerticalAlignment("top");
  sheet.getRange(2, cols.description, rows, 1).setWrap(true);
  sheet.getRange(2, cols.specifications, rows, 1).setWrap(true);
  sheet.getRange(2, cols.id, rows, 1).setNumberFormat("@"); // keep codes like 0012 as typed

  // Dropdowns
  sheet.getRange(2, cols.category, rows, 1).setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(Object.keys(CATEGORIES), true)
      .setAllowInvalid(true)
      .setHelpText("Pick a category, or type a new one.")
      .build(),
  );
  sheet.getRange(2, cols.status, rows, 1).setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(STATUSES, true)
      .setAllowInvalid(true)
      .setHelpText("active = on the website, hidden or draft = not shown.")
      .build(),
  );
  sheet.getRange(2, cols.featured, rows, 1).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(["yes"], true).setAllowInvalid(true).build(),
  );

  // Optional: sample products for an empty sheet
  if (sheet.getLastRow() < 2) {
    const answer = ui.alert(
      "Load sample products?",
      "The sheet is empty. Load the 60 sample products so you can see how rows are filled in? " +
        "You can edit or delete them later.",
      ui.ButtonSet.YES_NO,
    );
    if (answer === ui.Button.YES) loadSampleProducts_(sheet, cols);
  }

  // Subcategory dropdowns follow each row's category
  const categories = sheet.getRange(2, cols.category, rows, 1).getValues();
  sheet
    .getRange(2, cols.subcategory, rows, 1)
    .setDataValidations(categories.map(function (row) { return [subcategoryRule_(row[0])]; }));

  // Grey out rows that are not shown on the website
  const statusLetter = columnLetter_(cols.status);
  const formula = '=OR($' + statusLetter + '2="hidden",$' + statusLetter + '2="draft")';
  const kept = sheet.getConditionalFormatRules().filter(function (rule) {
    const condition = rule.getBooleanCondition();
    return !(condition && String(condition.getCriteriaValues()[0]).indexOf('2="hidden"') !== -1);
  });
  kept.push(
    SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied(formula)
      .setFontColor("#9a9995")
      .setRanges([sheet.getRange(2, 1, rows, lastCol)])
      .build(),
  );
  sheet.setConditionalFormatRules(kept);

  writeGuideSheet_(ss);
  ss.setActiveSheet(sheet);

  ui.alert(
    "Sheet ready",
    "Last step: let the website read the sheet. Click Share (top right) > General access > " +
      "'Anyone with the link' > role 'Viewer' > Done. Nobody else can edit it.\n\n" +
      "Next you will see the two values to copy into Cloudflare and GitHub.",
    ui.ButtonSet.OK,
  );
  showWebsiteSettings();
}

function getOrCreateProductsSheet_(ss) {
  let sheet = ss.getSheetByName(PRODUCTS_SHEET);
  if (sheet) return sheet;
  const sheets = ss.getSheets();
  // A brand-new spreadsheet starts with one empty "Sheet1": reuse it.
  if (sheets.length === 1 && sheets[0].getLastRow() === 0) {
    sheets[0].setName(PRODUCTS_SHEET);
    return sheets[0];
  }
  return ss.insertSheet(PRODUCTS_SHEET, 0);
}

/** Makes sure every column heading exists (missing ones are added at the end). Returns key -> column number. */
function ensureHeaders_(sheet) {
  if (sheet.getLastColumn() === 0) {
    sheet.getRange(1, 1, 1, COLUMNS.length).setValues([COLUMNS.map(function (c) { return c.key; })]);
  }
  const cols = headerMap_(sheet);
  COLUMNS.forEach(function (c) {
    if (!cols[c.key]) {
      const col = sheet.getLastColumn() + 1;
      sheet.getRange(1, col).setValue(c.key);
      cols[c.key] = col;
    }
  });
  return cols;
}

/** Reads row 1: { id: 1, category: 2, ... }. Headings are matched loosely ("Product Name" = product_name). */
function headerMap_(sheet) {
  const lastCol = sheet.getLastColumn();
  if (lastCol === 0) return {};
  const map = {};
  sheet.getRange(1, 1, 1, lastCol).getValues()[0].forEach(function (heading, i) {
    const key = String(heading).trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
    const normalised = key === "sub_category" ? "subcategory" : key === "name" ? "product_name" : key;
    if (normalised && !map[normalised]) map[normalised] = i + 1;
  });
  return map;
}

function subcategoryRule_(category) {
  const list = CATEGORIES[String(category).trim()] || allSubcategories_();
  return SpreadsheetApp.newDataValidation()
    .requireValueInList(list, true)
    .setAllowInvalid(true)
    .setHelpText("Pick a subcategory, or type a new one.")
    .build();
}

function allSubcategories_() {
  const all = [];
  Object.keys(CATEGORIES).forEach(function (name) {
    CATEGORIES[name].forEach(function (sub) { if (all.indexOf(sub) === -1) all.push(sub); });
  });
  return all;
}

function loadSampleProducts_(sheet, cols) {
  const response = UrlFetchApp.fetch(SAMPLE_CSV_URL, { muteHttpExceptions: true });
  if (response.getResponseCode() !== 200) {
    SpreadsheetApp.getUi().alert("The sample products could not be downloaded (HTTP " + response.getResponseCode() + ").");
    return;
  }
  const csv = Utilities.parseCsv(response.getContentText("UTF-8"));
  const header = csv[0].map(function (h) { return String(h).trim().toLowerCase(); });
  const width = sheet.getLastColumn();
  const values = csv.slice(1).filter(function (row) { return row.join("").trim() !== ""; }).map(function (row) {
    const out = new Array(width).fill("");
    header.forEach(function (key, i) {
      if (cols[key]) out[cols[key] - 1] = row[i];
    });
    return out;
  });
  if (values.length) sheet.getRange(2, 1, values.length, width).setValues(values);
}

/** A read-only reference tab listing the categories and their subcategories. */
function writeGuideSheet_(ss) {
  let guide = ss.getSheetByName(GUIDE_SHEET);
  if (!guide) guide = ss.insertSheet(GUIDE_SHEET);
  guide.clear();
  const rows = [["Category", "Subcategories"]].concat(
    Object.keys(CATEGORIES).map(function (name) { return [name, CATEGORIES[name].join(", ")]; }),
  );
  guide.getRange(1, 1, rows.length, 2).setValues(rows);
  guide.getRange(1, 1, 1, 2).setFontWeight("bold").setBackground("#1d1c1a").setFontColor("#f3f2ee");
  guide.setColumnWidth(1, 170);
  guide.setColumnWidth(2, 620);
  guide.getRange(rows.length + 2, 1, 4, 1).setValues([
    ["Only the Products tab is read by the website. This tab is a reference."],
    ["New categories and subcategories typed in the Products tab are added to the website automatically."],
    ["Rows with status hidden or draft are not shown on the website."],
    ["Changes go live within an hour, or right away with Website > Publish changes."],
  ]);
  guide.setFrozenRows(1);
}

function showWebsiteSettings() {
  const ss = SpreadsheetApp.getActive();
  const sheet = ss.getSheetByName(PRODUCTS_SHEET);
  if (!sheet) {
    SpreadsheetApp.getUi().alert("Run Website > Set up or repair the product sheet first.");
    return;
  }
  const html = HtmlService.createHtmlOutput(
    '<div style="font:14px/1.5 Arial,sans-serif;color:#1d1c1a">' +
      "<p>Add these two values in <b>Cloudflare</b> (project &gt; Settings &gt; Variables) and in " +
      "<b>GitHub</b> (repository &gt; Settings &gt; Secrets and variables &gt; Actions &gt; Variables):</p>" +
      field_("GOOGLE_SHEET_ID", ss.getId()) +
      field_("GOOGLE_SHEET_GID", String(sheet.getSheetId())) +
      '<p style="color:#5d5a55">Then redeploy once in Cloudflare (Deployments &gt; Retry deployment).</p></div>',
  )
    .setWidth(560)
    .setHeight(300);
  SpreadsheetApp.getUi().showModalDialog(html, "Website settings");
}

function field_(label, value) {
  return (
    '<label style="display:block;margin-top:10px;font-weight:bold">' + label + "</label>" +
    '<input readonly onclick="this.select()" value="' + value + '" ' +
    'style="width:100%;padding:8px;font:14px monospace;border:1px solid #a9a59d">'
  );
}

function columnLetter_(column) {
  let letter = "";
  while (column > 0) {
    const mod = (column - 1) % 26;
    letter = String.fromCharCode(65 + mod) + letter;
    column = Math.floor((column - 1) / 26);
  }
  return letter;
}

// ---------------------------------------------------------------------------
// Publish
// ---------------------------------------------------------------------------

function publishWebsite() {
  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();
  const token = props.getProperty("GITHUB_TOKEN");
  const repo = props.getProperty("GITHUB_REPO");
  const hook = props.getProperty("DEPLOY_HOOK_URL");

  let response;
  if (token && repo) {
    response = UrlFetchApp.fetch(
      "https://api.github.com/repos/" + repo + "/actions/workflows/refresh-catalogue.yml/dispatches",
      {
        method: "post",
        contentType: "application/json",
        headers: { Authorization: "Bearer " + token, Accept: "application/vnd.github+json" },
        payload: JSON.stringify({ ref: "main", inputs: { force: true } }),
        muteHttpExceptions: true,
      },
    );
  } else if (hook) {
    response = UrlFetchApp.fetch(hook, { method: "post", muteHttpExceptions: true });
  } else {
    ui.alert(
      "Publishing is not set up yet. Add GITHUB_TOKEN and GITHUB_REPO under Apps Script > Project Settings > " +
        "Script properties. Until then, changes still go live within an hour.",
    );
    return;
  }

  const code = response.getResponseCode();
  if (code >= 200 && code < 300) {
    ui.alert("Publishing started. The website updates in a few minutes.");
  } else {
    ui.alert("Publishing could not start (HTTP " + code + "). Check the token, repository name or hook URL.");
  }
}
