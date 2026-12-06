import { capitalize, SEARCH_MATCH_MODE } from "@utilities";

const COMBINING_MARK = /[\u0300-\u036F]/;

/**
 * True if any word of the inflection matches the search input, ignoring case and macrons.
 * In exact mode a word must equal the search input; in suffix mode it must end with it.
 *
 * @param {string} inflection - The form shown in an inflection table (may be multi-word)
 * @param {string} searchInput - The search text
 * @param {string} [matchMode=SEARCH_MATCH_MODE.EXACT] - A SEARCH_MATCH_MODE value
 * @return {boolean}
 */
export function matchesInflection(inflection, searchInput, matchMode = SEARCH_MATCH_MODE.EXACT) {
    // Return false if either value is falsy (undefined, null, empty string)
    if (!inflection || !searchInput) {
        return false;
    }
    return inflection.split(" ").some((word) => wordMatches(word, searchInput, matchMode));
}

function wordMatches(word, searchInput, matchMode) {
    // Normalize by removing macrons and converting to lowercase
    const normalizedWord = normalizeDiacritics(word);
    const normalizedInput = normalizeDiacritics(searchInput);
    return matchMode === SEARCH_MATCH_MODE.SUFFIX
        ? normalizedWord.endsWith(normalizedInput)
        : normalizedWord === normalizedInput;
}

export function normalizeDiacritics(toBeNormalized) {
    return toBeNormalized
        .toLowerCase()
        .normalize("NFD")
        .replaceAll(/[\u0300-\u036F]/g, "");
}

export function formatCaseNameForTableRowHeader(caseName) {
    const capitalized = capitalize(caseName.toLowerCase());
    return capitalized.slice(0, 3) + ".";
}

/**
 * Builds the highlighted content for a form that matches the search input.
 * In exact mode the whole form is marked; in suffix mode only the matched
 * ending of each matching word is marked, with macrons kept as written.
 *
 * @param {string} form - The matching form
 * @param {string} [searchInput] - The search text (needed for suffix mode)
 * @param {string} [matchMode=SEARCH_MATCH_MODE.EXACT] - A SEARCH_MATCH_MODE value
 * @return {Node} A node to append to the table cell
 */
export function highlightMatch(form, searchInput, matchMode = SEARCH_MATCH_MODE.EXACT) {
    if (matchMode !== SEARCH_MATCH_MODE.SUFFIX) {
        return createMatchMark(form);
    }

    const endingLength = normalizeDiacritics(searchInput).length;
    const fragment = document.createDocumentFragment();
    for (const [index, word] of form.split(" ").entries()) {
        if (index > 0) {
            fragment.append(" ");
        }
        if (!wordMatches(word, searchInput, matchMode)) {
            fragment.append(word);
            continue;
        }
        const endingStart = findEndingStart(word, endingLength);
        if (endingStart > 0) {
            fragment.append(word.slice(0, endingStart));
        }
        fragment.append(createMatchMark(word.slice(endingStart)));
    }
    return fragment;
}

function createMatchMark(text) {
    const mark = document.createElement("mark");
    mark.classList.add("case-span", "search-match");
    mark.textContent = text;
    return mark;
}

// Index in the word where its last `letterCount` letters begin. Combining marks
// (decomposed macrons) are not counted as letters, so they stay with their letter.
function findEndingStart(word, letterCount) {
    let index = word.length;
    let counted = 0;
    while (index > 0 && counted < letterCount) {
        index--;
        if (!COMBINING_MARK.test(word[index])) {
            counted++;
        }
    }
    return index;
}
