/*
 * Browser-native ports of LiveLens (Paperwork) validation logic.
 * Source: https://github.com/roshanpharoah/livelens
 *   backend/app/utils/validation.py  (arithmetic + campus matching; missing values are never invented)
 *   backend/app/intelligence/text_normalizer.py  (normalize_identifier / normalize_roll_number)
 *
 * OCR itself runs in the full app on a FastAPI + PaddleOCR/RapidOCR backend; this
 * page ports the deterministic parts that run after extraction, with no network.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.LiveLens = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const CAMPUS_FIELDS = ["roll_number", "registration_number", "student_name", "exam_room", "seat_number", "subject", "exam_date"];

  function num(value) {
    if (value === null || value === undefined || typeof value === "boolean") return null;
    if (typeof value === "string" && value.trim() === "") return null;
    const number = Number(value);
    if (!Number.isFinite(number)) return null;
    return number;
  }

  function money(value) {
    const number = num(value);
    if (number === null) return null;
    return Math.round((number + Number.EPSILON) * 100) / 100;
  }

  const round2 = (value) => Math.round((value + Number.EPSILON) * 100) / 100;

  /* Python float repr style for message text: 12 -> "12.0". */
  const pyFloat = (value) => (Number.isInteger(value) ? `${value}.0` : String(value));

  /* item_arithmetic: quantity x unit_price vs total, tolerance = max(0.05, min(tolerance, max(0.05, |total| * 0.02))) */
  function itemArithmetic(item, tolerance = 1.0) {
    const qty = num(item.quantity);
    const unitPrice = num(item.unit_price);
    const total = num(item.total);
    let expected = null;
    let difference = null;
    let valid = null;
    if (qty !== null && unitPrice !== null && total !== null) {
      expected = round2(qty * unitPrice);
      difference = round2(total - expected);
      const itemTolerance = Math.max(0.05, Math.min(Number(tolerance), Math.max(0.05, Math.abs(total) * 0.02)));
      valid = Math.abs(difference) <= itemTolerance;
    } else if (total !== null && qty !== null && qty <= 0) {
      valid = false;
    } else if (total !== null && total < 0) {
      valid = false;
    }
    return { valid, expected_total: expected, actual_total: money(total), difference };
  }

  /* validate_commerce: full port; missing values are reported, never replaced with invented data. */
  function validateCommerce(items, options = {}) {
    const {
      subtotal = null,
      taxTotal = null,
      taxIncluded = false,
      discountTotal = null,
      roundOff = null,
      grandTotal = null,
      tolerance = 1.0,
    } = options;

    const itemList = Array.isArray(items) ? items : [];
    const itemChecks = [];
    const messages = [];
    let itemSum = 0.0;
    let countedItems = 0;

    itemList.forEach((item, index) => {
      const check = itemArithmetic(item, tolerance);
      itemChecks.push({ index, name: item.name ?? null, ...check });
      const total = num(item.total);
      if (total !== null) { itemSum += total; countedItems += 1; }
      if (check.valid === false) {
        messages.push(`Item '${item.name || index + 1}' total ${pyFloat(check.actual_total)} does not match quantity x unit price (${pyFloat(check.expected_total)}).`);
      }
      const qty = num(item.quantity);
      if (qty !== null && qty <= 0) messages.push(`Item '${item.name || index + 1}' has a non-positive quantity.`);
    });

    itemSum = round2(itemSum);
    const tax = num(taxTotal);
    const discount = num(discountTotal) ?? 0.0;
    const rounding = num(roundOff) ?? 0.0;
    const reported = num(grandTotal);
    const subtotalNum = num(subtotal);

    let computedSubtotal;
    if (subtotalNum === null && countedItems) computedSubtotal = itemSum;
    else if (subtotalNum !== null) computedSubtotal = round2(subtotalNum);
    else computedSubtotal = null;

    const expectedTotal = computedSubtotal === null
      ? null
      : round2(computedSubtotal - discount + (taxIncluded ? 0.0 : (tax ?? 0.0)) + rounding);

    const difference = reported !== null && expectedTotal !== null ? round2(reported - expectedTotal) : null;
    const itemIssues = itemChecks.some((check) => check.valid === false);
    const toleranceValue = Math.max(0.05, Number(tolerance));

    let status;
    if (reported === null) {
      status = "insufficient_data";
      messages.push("Grand total was not found; arithmetic cannot be fully verified.");
    } else if (expectedTotal === null) {
      status = "insufficient_data";
      messages.push("No item totals were available to verify the grand total.");
    } else if (Math.abs(difference ?? 0.0) > toleranceValue || itemIssues) {
      status = "mismatch";
      if (Math.abs(difference ?? 0.0) > toleranceValue) {
        messages.push(`Grand total differs from expected arithmetic by ${(difference >= 0 ? "+" : "")}${difference.toFixed(2)} (expected ${expectedTotal.toFixed(2)}, reported ${reported.toFixed(2)}).`);
      }
    } else {
      status = "valid";
    }

    if (subtotalNum !== null && countedItems && Math.abs(subtotalNum - itemSum) > toleranceValue) {
      messages.push(`Printed subtotal ${subtotalNum.toFixed(2)} differs from the sum of item totals ${itemSum.toFixed(2)}.`);
      if (status === "valid") status = "mismatch";
    }
    if (tax !== null && tax < 0) messages.push("Tax amount is negative.");

    return {
      status,
      items_subtotal: itemSum,
      computed_subtotal: computedSubtotal,
      tax_total: money(tax),
      tax_included: Boolean(taxIncluded),
      discount_total: money(discount),
      round_off: money(rounding),
      expected_total: money(expectedTotal),
      reported_total: money(reported),
      difference,
      tolerance: round2(toleranceValue),
      items_counted: countedItems,
      item_checks: itemChecks,
      messages,
    };
  }

  /*
   * _fix_digit_runs is a no-op in the source project: it tests `char in _ROLL_DIGIT_FIX`
   * while `_ROLL_DIGIT_FIX` keys are integer ordinals (from `str.maketrans`), so the
   * membership test is always false. Ported faithfully; matching relies on exact text.
   */
  function fixDigitRuns(text) { return text; }

  function normalizeText(value) {
    if (!value) return "";
    let text = String(value);
    if (typeof text.normalize === "function") text = text.normalize("NFKC");
    return text.replace(/\u00a0/g, " ").replace(/\u200b/g, "").replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, "").replace(/[ \t]+/g, " ").trim();
  }

  function normalizeIdentifier(value) {
    if (!value) return "";
    let text = normalizeText(value).toUpperCase();
    text = text.replace(/[\s\-_/]+/g, "");
    text = text.replace(/[^A-Z0-9]/g, "");
    return fixDigitRuns(text);
  }

  const NA_ROLLS = new Set(["", "UNKNOWN", "NA", "NULL", "NONE", "UNKNOWNNUMBER", "NOTAPPLICABLE"]);

  function normalizeRollNumber(value) {
    const identifier = normalizeIdentifier(value);
    return NA_ROLLS.has(identifier) ? null : identifier;
  }

  /* find_campus_match: exact > partial; missing fields stay null (rendered Unknown); nothing is guessed. */
  function findCampusMatch(records, query) {
    const normalizedQuery = normalizeRollNumber(query);
    if (!normalizedQuery) return null;
    const recordList = Array.isArray(records) ? records : [];
    const exact = [];
    const partial = [];
    for (const record of recordList) {
      const roll = normalizeRollNumber(record.roll_number) || "";
      const registration = normalizeRollNumber(record.registration_number) || "";
      if (roll === normalizedQuery || registration === normalizedQuery) exact.push(record);
      else if ((roll.endsWith(normalizedQuery) || normalizedQuery.endsWith(roll)) && Math.min(roll.length, normalizedQuery.length) >= 5) partial.push(record);
    }
    const candidates = exact.length ? exact : partial;
    if (!candidates.length) {
      return {
        status: "Not Found",
        query: normalizeIdentifier(query),
        matched: false,
        record: null,
        fields: Object.fromEntries(CAMPUS_FIELDS.map((field) => [field, null])),
        confidence: 0.0,
        message: "No matching roll number was found in this document.",
      };
    }
    const record = candidates[0];
    const available = Object.fromEntries(CAMPUS_FIELDS.map((field) => [field, record[field] ?? null]));
    const requiredLocation = available.exam_room || available.seat_number;
    let status = exact.length && requiredLocation ? "Match Found" : "Partial Match";
    if (exact.length && !requiredLocation) status = "Partial Match";
    return {
      status,
      query: normalizeIdentifier(query),
      matched: true,
      exact: exact.length > 0,
      record,
      fields: available,
      confidence: num(record.confidence) ?? 0.0,
      message: status === "Partial Match" ? "Roll number matched. Missing fields are shown as Unknown." : "Roll number matched the seating record.",
    };
  }

  /* validate_campus_records */
  function validateCampusRecords(records) {
    const recordList = Array.isArray(records) ? records : [];
    const messages = [];
    const byRoll = new Map();
    const incomplete = [];
    recordList.forEach((record, index) => {
      const roll = normalizeRollNumber(record.roll_number || record.registration_number);
      if (roll) {
        if (!byRoll.has(roll)) byRoll.set(roll, []);
        byRoll.get(roll).push(index);
      }
      const missingIdentity = !(record.roll_number || record.registration_number);
      const missingLocation = !(record.exam_room || record.seat_number);
      if (missingIdentity || missingLocation) {
        incomplete.push(index);
        const missing = [];
        if (missingIdentity) missing.push("roll/registration number");
        if (missingLocation) missing.push("room or seat");
        messages.push(`Record ${index + 1} is missing: ${missing.join(", ")}.`);
      }
    });
    const duplicates = [];
    const conflicts = [];
    for (const [roll, indices] of byRoll.entries()) {
      if (indices.length > 1) {
        duplicates.push(roll);
        const values = {};
        for (const field of ["exam_room", "seat_number", "subject", "exam_date"]) {
          values[field] = [...new Set(indices.map((i) => recordList[i][field]).filter((v) => v !== null && v !== undefined && v !== "").map(String))];
        }
        const differing = Object.fromEntries(Object.entries(values).filter(([, vals]) => vals.length > 1).map(([k, vals]) => [k, vals.sort()]));
        if (Object.keys(differing).length) {
          conflicts.push({ roll_number: roll, indices, differences: differing });
          messages.push(`Conflicting details found for roll number ${roll}.`);
        }
      }
    }
    let status;
    if (!recordList.length) status = "no_records";
    else if (conflicts.length) status = "conflict";
    else if (incomplete.length) status = "incomplete";
    else status = "valid";
    return { status, records_count: recordList.length, duplicate_rolls: duplicates, conflicts, incomplete_records: incomplete, messages: messages.slice(0, 30) };
  }

  /* CSV export helper matching the app's structured-field exports. */
  function toCsv(rows, columns) {
    const esc = (value) => {
      if (value === null || value === undefined) return "";
      const text = String(value);
      return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
    };
    const header = columns.join(",");
    const body = rows.map((row) => columns.map((column) => esc(row[column])).join(","));
    return [header, ...body].join("\r\n");
  }

  return { CAMPUS_FIELDS, num, money, itemArithmetic, validateCommerce, normalizeIdentifier, normalizeRollNumber, findCampusMatch, validateCampusRecords, toCsv };
});
