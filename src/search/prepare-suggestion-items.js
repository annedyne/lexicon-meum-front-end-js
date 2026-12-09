/**
 * Processes and prepares suggestion items by sorting, enriching with metadata,
 * and highlighting relevant matches based on the search input.
 *
 * @param {Array<Object>} suggestionItems - An array of suggestion item objects to process.
 * @param {string} searchInput - The search input string to match against suggestion items.
 * @return {Array<Object>} - A new array of suggestion items enriched with highlighting metadata
 * and sorted for display priority.
 */
export function prepareSuggestionItems(suggestionItems, searchInput) {
    // The backend already returns one suggestion per lexeme.
    const sorted = suggestionItems.toSorted((a, b) => a.display.localeCompare(b.display));

    // Enrich with highlighting metadata
    const enriched = sorted.map((item) => {
        const inputMatchesParent =
            item.suggestionParent.localeCompare(searchInput, undefined, { sensitivity: "base" }) === 0;
        const inputMatchesWord = item.word.localeCompare(searchInput, undefined, { sensitivity: "base" }) === 0;

        // Highlight if input matches parent or word
        const highlight = inputMatchesParent || inputMatchesWord;

        // If input matches the inflection but not the parent, show the inflection.
        const showInflection = !inputMatchesParent && inputMatchesWord;

        // For non-highlighted items, replace arbitrary 'word' with suggestionParent
        // to ensure canonical form is used for inflection table highlighting.
        const normalizedWord = highlight ? item.word : item.suggestionParent;

        return {
            ...item,
            word: normalizedWord,
            highlight,
            showInflection,
        };
    });

    // Sort highlighted items to the top.
    enriched.sort((a, b) => {
        if (a.highlight && !b.highlight) {
            return -1;
        }
        if (!a.highlight && b.highlight) {
            return 1;
        }
        return 0;
    });

    return enriched;
}
