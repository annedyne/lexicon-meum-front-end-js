import { describe, it, expect } from "vitest";
import { prepareSuggestionItems } from "@search";
import testSuggestionItems from "./testSuggestionItems.json";

describe("prepareSuggestionItems", () => {
    it("marks exact matches for highlighting", () => {
        const searchInput = "feci";
        const result = prepareSuggestionItems(testSuggestionItems, searchInput);

        // Both items should be highlighted (exact word match)
        expect(result[0].highlight).toBe(true);
        expect(result[1].highlight).toBe(true);
    });

    it("sets showInflection to true when word matches but suggestionParent does not", () => {
        const searchInput = "feci";
        const result = prepareSuggestionItems(testSuggestionItems, searchInput);

        // Both should have showInflection true since "feci" !== "facere" or "fēx"
        expect(result[0].showInflection).toBe(true);
        expect(result[1].showInflection).toBe(true);
    });

    it("sorts results alphabetically by suggestion", () => {
        const searchInput = "feci";
        const result = prepareSuggestionItems(testSuggestionItems, searchInput);

        // "facere (vrb)" should come before "fēx (nom)" alphabetically
        expect(result[0].display).toBe("facere (vrb)");
        expect(result[1].display).toBe("fēx (nom)");
    });

    it("uses suggestionParent as word when search does not match", () => {
        const searchInput = "xyz";
        const result = prepareSuggestionItems(testSuggestionItems, searchInput);

        expect(result[0].word).toBe("facere");
        expect(result[0].display).toBe("facere (vrb)");
        expect(result[1].word).toBe("fēx");
        expect(result[1].display).toBe("fēx (nom)");
    });

    it("does not highlight when search input does not match", () => {
        const searchInput = "xyz";
        const result = prepareSuggestionItems(testSuggestionItems, searchInput);

        // No highlights since nothing matches
        expect(result[0].highlight).toBe(false);
        expect(result[1].highlight).toBe(false);
        expect(result[0].showInflection).toBe(false);
        expect(result[1].showInflection).toBe(false);
    });

    it("highlights when searchInput matches suggestionParent", () => {
        const searchInput = "facere";
        const result = prepareSuggestionItems(testSuggestionItems, searchInput);

        const facereItem = result.find((item) => item.suggestionParent === "facere");
        expect(facereItem).toBeDefined();
        expect(facereItem.highlight).toBe(true);
        expect(facereItem.showInflection).toBe(false); // suggestionParent matches, so no inflection prefix
    });

    it("is case-insensitive when matching", () => {
        const searchInput = "FECI";
        const result = prepareSuggestionItems(testSuggestionItems, searchInput);

        // Should still match and highlight despite case difference
        expect(result[0].highlight).toBe(true);
        expect(result[1].highlight).toBe(true);
    });
});
