import { describe, it, expect } from "vitest";
import { matchesInflection, highlightMatch } from "@detail/utilities.js";
import { SEARCH_MATCH_MODE } from "@utilities/constants.js";

describe("matchesInflection", () => {
    it("should return true when inflection matches search input exactly", () => {
        expect(matchesInflection("puella", "puella")).toBe(true);
    });

    it("should return true when inflection matches search input with different case", () => {
        expect(matchesInflection("Puella", "puella")).toBe(true);
        expect(matchesInflection("puella", "PUELLA")).toBe(true);
        expect(matchesInflection("PuElLa", "pUeLlA")).toBe(true);
    });

    it("should return true when inflection with macrons matches search input without macrons", () => {
        expect(matchesInflection("puellā", "puella")).toBe(true);
        expect(matchesInflection("amō", "amo")).toBe(true);
        expect(matchesInflection("dūcō", "duco")).toBe(true);
    });

    it("should return true when inflection without macrons matches search input with macrons", () => {
        expect(matchesInflection("puella", "puellā")).toBe(true);
        expect(matchesInflection("amo", "amō")).toBe(true);
    });

    it("should return true when both have macrons but in different cases", () => {
        expect(matchesInflection("Amō", "amō")).toBe(true);
        expect(matchesInflection("PUELLĀ", "puellā")).toBe(true);
    });

    it("should return false when inflection does not match search input", () => {
        expect(matchesInflection("puella", "puer")).toBe(false);
        expect(matchesInflection("amo", "amas")).toBe(false);
    });

    it("should return false when inflection is undefined", () => {
        expect(matchesInflection(undefined, "puella")).toBe(false);
    });

    it("should return false when inflection is null", () => {
        expect(matchesInflection(undefined, "puella")).toBe(false);
    });

    it("should return false when inflection is empty string", () => {
        expect(matchesInflection("", "puella")).toBe(false);
    });

    it("should return false when search input is undefined", () => {
        expect(matchesInflection("puella")).toBe(false);
    });

    it("should return false when search input is null", () => {
        expect(matchesInflection("puella")).toBe(false);
    });

    it("should return false when search input is empty string", () => {
        expect(matchesInflection("puella", "")).toBe(false);
    });

    it("should return false when both inflection and search input are empty", () => {
        expect(matchesInflection("", "")).toBe(false);
    });

    it("should return false when both inflection and search input are null", () => {
        expect(matchesInflection()).toBe(false);
    });

    it("should handle multiple diacritics", () => {
        expect(matchesInflection("āēīōū", "aeiou")).toBe(true);
        expect(matchesInflection("ĀĒĪŌŪ", "aeiou")).toBe(true);
    });

    it("should return true when search term matches a whole word within a multi-word inflection", () => {
        expect(matchesInflection("amatus sum", "amatus")).toBe(true);
    });

    it("should return false when search term is a partial word within a multi-word inflection", () => {
        expect(matchesInflection("amatus sum", "amat")).toBe(false);
    });
});

describe("matchesInflection in suffix mode", () => {
    it("matches a form that ends with the search text", () => {
        expect(matchesInflection("acerbius", "ius", SEARCH_MATCH_MODE.SUFFIX)).toBe(true);
    });

    it("does not match a form that only contains the search text", () => {
        expect(matchesInflection("iussum", "ius", SEARCH_MATCH_MODE.SUFFIX)).toBe(false);
    });

    it("ignores macrons and case", () => {
        expect(matchesInflection("AMĀBIS", "abis", SEARCH_MATCH_MODE.SUFFIX)).toBe(true);
    });

    it("matches a word within a multi-word inflection", () => {
        expect(matchesInflection("amatus sum", "tus", SEARCH_MATCH_MODE.SUFFIX)).toBe(true);
    });
});

// Wraps a highlightMatch result in a cell so its markup can be inspected.
function render(node) {
    const cell = document.createElement("td");
    cell.append(node);
    return cell;
}

describe("highlightMatch", () => {
    it("marks the whole form in exact mode", () => {
        const cell = render(highlightMatch("acerbius", "acerbius"));
        expect(cell.innerHTML).toBe('<mark class="case-span search-match">acerbius</mark>');
    });

    it("marks only the matched ending in suffix mode", () => {
        const cell = render(highlightMatch("acerbius", "ius", SEARCH_MATCH_MODE.SUFFIX));
        expect(cell.textContent).toBe("acerbius");
        expect(cell.querySelector("mark.search-match").textContent).toBe("ius");
    });

    it("keeps macrons inside the marked ending", () => {
        const cell = render(highlightMatch("amābis", "abis", SEARCH_MATCH_MODE.SUFFIX));
        expect(cell.textContent).toBe("amābis");
        expect(cell.querySelector("mark.search-match").textContent).toBe("ābis");
    });

    it("handles decomposed macrons in suffix mode", () => {
        const decomposed = "ama\u0304bis";
        const cell = render(highlightMatch(decomposed, "abis", SEARCH_MATCH_MODE.SUFFIX));
        expect(cell.textContent).toBe(decomposed);
        expect(cell.querySelector("mark.search-match").textContent).toBe("a\u0304bis");
    });

    it("marks the ending of only the matching word in a multi-word inflection", () => {
        const cell = render(highlightMatch("amatus sum", "tus", SEARCH_MATCH_MODE.SUFFIX));
        expect(cell.textContent).toBe("amatus sum");
        const marks = cell.querySelectorAll("mark.search-match");
        expect(marks).toHaveLength(1);
        expect(marks[0].textContent).toBe("tus");
    });

    it("marks the whole form when it equals the search text in suffix mode", () => {
        const cell = render(highlightMatch("ius", "ius", SEARCH_MATCH_MODE.SUFFIX));
        expect(cell.innerHTML).toBe('<mark class="case-span search-match">ius</mark>');
    });
});
