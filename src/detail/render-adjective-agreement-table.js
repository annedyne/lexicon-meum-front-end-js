import { matchesInflection, formatCaseNameForTableRowHeader, highlightMatch } from "./utilities.js";
import { getSearchInput, getSearchMatchMode } from "./detail-context";
import { capitalize, CSS_CLASSES } from "@utilities";

const GENDER_ABBR = { MASCULINE: "m", FEMININE: "f", NEUTER: "n" };

// define  canonical sort order:
const GENDER_ORDER = ["MASCULINE", "FEMININE", "NEUTER"];

/**
 * @typedef {Object} Agreement
 * @property {Object.<string, Object.<string, string>>} inflections
 * @property {string[]} genders
 */
export function renderAdjectiveAgreementTable(agreements, shouldClear = true) {
    const container = document.querySelector("#inflections-container");
    if (shouldClear) {
        container.replaceChildren();
    }

    if (!Array.isArray(agreements) || agreements.length === 0) {
        return;
    }

    // --- sort agreements by the lowest-index gender they contain ---
    const sortedAgreements = [...agreements].toSorted((a, b) => {
        // eslint-disable-next-line unicorn/consistent-function-scoping
        const minIndex = (array) => Math.min(...array.map((g) => GENDER_ORDER.indexOf(g)));
        return minIndex(a.genders) - minIndex(b.genders);
    });

    const numbers = Object.keys(sortedAgreements[0].inflections);
    const cases = Object.keys(sortedAgreements[0].inflections[numbers[0]]);

    // Create a wrapper div to allow expansion to full width while allowing
    // column width percentage to work as expected.
    const tableWrapper = document.createElement("div");
    tableWrapper.classList.add(CSS_CLASSES.TABLE_GRID_CONTAINER);
    const table = document.createElement("table");
    table.classList.add(CSS_CLASSES.INFLECTION_TABLE, CSS_CLASSES.AGREEMENT_TABLE);
    const thead = document.createElement("thead");
    thead.append(getHeaderRow(capitalize(numbers[0]), sortedAgreements));
    table.append(thead);

    const tbodySingular = document.createElement("tbody");
    tbodySingular.append(addCaseRows(sortedAgreements, cases, numbers[0]));
    table.append(tbodySingular);

    const tbodyPlural = document.createElement("tbody");
    tbodyPlural.append(createSectionHeaderRow(capitalize(numbers[1]), sortedAgreements.length + 1, "section-header"));
    tbodyPlural.append(addCaseRows(sortedAgreements, cases, numbers[1]));
    table.append(tbodyPlural);

    tableWrapper.append(table);
    container.append(tableWrapper);
}

function getHeaderRow(numberLabel, agreements) {
    const tr = document.createElement("tr");

    const th = document.createElement("th");
    th.textContent = numberLabel;
    tr.append(th);

    for (const { genders } of agreements) {
        const cell = document.createElement("th");
        cell.scope = "col";
        cell.textContent = formatGenderLabel(genders);
        tr.append(cell);
    }

    return tr;
}

function formatGenderLabel(genders) {
    const sorted = [...genders].toSorted((a, b) => GENDER_ORDER.indexOf(a) - GENDER_ORDER.indexOf(b));
    const abbreviations = sorted.map((g) => GENDER_ABBR[g] || g.charAt(0).toLowerCase());
    return abbreviations.join(" & ");
}

function addCaseRows(agreements, cases, numberLabel) {
    const searchInput = getSearchInput();
    const matchMode = getSearchMatchMode();

    const frag = document.createDocumentFragment();

    for (const gramCase of cases) {
        const row = document.createElement("tr");
        const caseTh = document.createElement("th");
        caseTh.scope = "row";
        caseTh.classList.add(CSS_CLASSES.CASE_ROW_HEADER);
        caseTh.textContent = formatCaseNameForTableRowHeader(gramCase);
        row.append(caseTh);

        for (const { inflections } of agreements) {
            const td = document.createElement("td");

            const inflection = inflections[numberLabel]?.[gramCase] ?? "";

            if (matchesInflection(inflection, searchInput, matchMode)) {
                td.append(highlightMatch(inflection, searchInput, matchMode));
            } else {
                td.textContent = inflection;
            }
            row.append(td);
        }

        frag.append(row);
    }

    return frag;
}

function createSectionHeaderRow(label, colspan, cls) {
    const row = document.createElement("tr");
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.colSpan = colspan;
    cell.textContent = label;
    cell.classList.add(cls);
    row.append(cell);
    return row;
}
