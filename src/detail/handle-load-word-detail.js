import { fetchWordDetailData } from "@api";
import { SEARCH_MATCH_MODE, toErrorMessage } from "@utilities";
import { renderWordDetail } from "./render-word-detail.js";
import { setSearchInputContext } from "./detail-context.js";

/**
 * Fetches and renders the detail for a lexeme, setting the search context that
 * decides which inflection-table forms are highlighted.
 *
 * @param {string} searchForm - The selected form; highlighted as an exact match unless a suffix is given
 * @param {string} lexemeId - ID of the lexeme to load
 * @param {string} [suffix] - Word-ending search text; when given, every form ending with it is highlighted
 */
export async function handleLoadWordDetail(searchForm, lexemeId, suffix) {
    try {
        // Set the search context before rendering.
        if (suffix) {
            setSearchInputContext(suffix, SEARCH_MATCH_MODE.SUFFIX);
        } else {
            setSearchInputContext(searchForm);
        }

        const data = await fetchWordDetailData(searchForm, lexemeId);
        renderWordDetail(data);
    } catch (error) {
        const raw = toErrorMessage(error, "There was a problem loading details.");

        const actionWord = raw.includes("fetch") ? "loading" : "displaying";
        throw new Error(`There was a problem ${actionWord} details for ${searchForm}.`);
    }
}
