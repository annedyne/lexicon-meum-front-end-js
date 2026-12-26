import { describe, it, expect, vi } from "vitest";
import { fetchWordDetailData, fetchWordSuggestions } from "@api";
import { AUTOCOMPLETE_RESULT_LIMIT } from "@utilities/constants";

function mockFetchOnce(response, isError = false) {
    globalThis.fetch = vi.fn().mockImplementationOnce(() =>
        isError
            ? Promise.reject(response)
            : Promise.resolve({
                  ok: response.ok,
                  status: response.status,
                  statusText: response.statusText,
                  json: async () => response.json,
              }),
    );
}

describe("fetchWordDetailData", () => {
    it("should throw an error if response is not ok", async () => {
        mockFetchOnce({ ok: false, status: 404, statusText: "Not Found" });

        await expect(fetchWordDetailData("lemma", "lexemeId")).rejects.toThrowError(
            "Failed to fetch lemma details: HTTP Status: 404",
        );
    });
});

describe("fetchWordSuggestions", () => {
    it("requests the rollup prefix endpoint for a prefix search", async () => {
        mockFetchOnce({ ok: true, status: 200, json: [] });
        await fetchWordSuggestions("am", false);
        expect(globalThis.fetch).toHaveBeenCalledWith(
            expect.stringMatching(
                new RegExp(`/lexemes/autocomplete/rollup/prefix\\?prefix=am&limit=${AUTOCOMPLETE_RESULT_LIMIT}$`),
            ),
        );
    });

    it("requests the rollup suffix endpoint for a suffix search", async () => {
        mockFetchOnce({ ok: true, status: 200, json: [] });
        await fetchWordSuggestions("is", true);
        expect(globalThis.fetch).toHaveBeenCalledWith(
            expect.stringMatching(
                new RegExp(`/lexemes/autocomplete/rollup/suffix\\?suffix=is&limit=${AUTOCOMPLETE_RESULT_LIMIT}$`),
            ),
        );
    });

    it("sends an explicit limit when one is passed", async () => {
        mockFetchOnce({ ok: true, status: 200, json: [] });
        await fetchWordSuggestions("am", false, 5);
        expect(globalThis.fetch).toHaveBeenCalledWith(expect.stringMatching(/\?prefix=am&limit=5$/));
    });

    it("should throw an error if response is not ok", async () => {
        mockFetchOnce({ ok: false, status: 400, statusText: "Not Found" });
        await expect(fetchWordSuggestions("query", false)).rejects.toThrow("HTTP Status: 400");
    });

    it("should log an error on fetch failure", async () => {
        const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
        mockFetchOnce({ ok: false, status: 404, statusText: "Not Found" });

        await expect(fetchWordSuggestions("query", false)).rejects.toThrow("HTTP Status: 404");
        expect(consoleSpy).toHaveBeenCalledWith(`Failed to fetch data for suggestion: query`, expect.any(Error));
        consoleSpy.mockRestore();
    });
});
