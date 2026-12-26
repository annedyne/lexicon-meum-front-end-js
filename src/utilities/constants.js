// Minimum number of characters before triggering autocomplete
// noinspection SpellCheckingInspection

export const QUERY_CHAR_MIN = 1;
export const AUTOCOMPLETE_DEBOUNCE_MS = 100;
// Maximum number of lexemes shown in the autocomplete drop-down (sent to the API as `limit`)
export const AUTOCOMPLETE_RESULT_LIMIT = 10;

// How inflection-table forms are compared with the search text for highlighting
export const SEARCH_MATCH_MODE = Object.freeze({
    EXACT: "exact",
    SUFFIX: "suffix",
});

// ------- LEXICAL TERMS ------ //
export const POS = Object.freeze({
    ADJECTIVE: "ADJECTIVE",
    ADVERB: "ADVERB",
    CONJUNCTION: "CONJUNCTION",
    DETERMINER: "DETERMINER",
    NOUN: "NOUN",
    PREPOSITION: "PREPOSITION",
    POSTPOSITION: "POSTPOSITION",
    PRONOUN: "PRONOUN",
    VERB: "VERB",
});

export const POS_ABBREV_LABEL = Object.freeze({
    [POS.ADVERB]: "adv",
    [POS.ADJECTIVE]: "adj",
    [POS.CONJUNCTION]: "conj",
    [POS.DETERMINER]: "pron adj",
    [POS.NOUN]: "nom",
    [POS.PREPOSITION]: "prep",
    [POS.POSTPOSITION]: "postp",
    [POS.PRONOUN]: "pronom",
    [POS.VERB]: "vrb",
});

export const POS_KEYS = Object.freeze(Object.keys(POS_ABBREV_LABEL));
export const POS_SET = new Set(POS_KEYS);

export const GRAMMAR_KEYS = Object.freeze({
    DEPONENT: "DEPONENT",
});

export const GRAMMAR_ABBREV_LABEL = Object.freeze({
    [GRAMMAR_KEYS.DEPONENT]: "dep",
});

export const ADJECTIVE_DEGREES = Object.freeze({
    POSITIVE: "Positive",
    COMPARATIVE: "Comparative",
    SUPERLATIVE: "Superlative",
});

// ------- APPLICATION  ------ //

export const STATUS_TOAST_DURATION = 3000;
export const StatusMessageType = Object.freeze({
    INFO: "info",
    ERROR: "error",
    SUCCESS: "success",
});

export const KEY = Object.freeze({
    ESCAPE: "Escape",
    ENTER: "Enter",
    ARROW_UP: "ArrowUp",
    ARROW_DOWN: "ArrowDown",
});

// ------- UI TEXT  ------ //
export const DEFINITIONS_TOGGLE_LABEL = Object.freeze({
    SHOW: "Show more",
    HIDE: "Show less",
});

// ------- CSS CLASS NAMES  ------ //
export const CSS_CLASSES = Object.freeze({
    // Headers
    DEGREE_HEADER: "degree-header",
    CASE_ROW_HEADER: "case-row-header",
    LEMMA: "lemma",

    // Layout containers
    TABLE_GRID_CONTAINER: "table-grid-container",
    IS_SCROLLABLE: "is-scrollable",

    // Tables
    INFLECTION_TABLE: "inflection-table",
    DECLENSION_TABLE: "declension-table",
    AGREEMENT_TABLE: "agreement-table",
    PARTICIPLE_TABLE: "participle-table",

    // Text styling
    GENDER: "gender",
    PART_OF_SPEECH: "part-of-speech",
    PRINCIPAL_PARTS: "principal-parts",
    PRINCIPAL_PARTS_SUBTYPE: "principal-parts-subtype",
    INFLECTION_TYPE: "inflection-type",

    // Definitions
    DEFINITIONS_LABEL: "definitions-label",
    DEFINITIONS_SHORT: "definitions-short",
    DEFINITIONS_LIST: "definitions-list",
    DEFINITIONS_UNNUMBERED: "definitions-unnumbered",
    DEFINITIONS_HIDDEN: "definitions-hidden",
    DEFINITIONS_TOGGLE: "definitions-toggle",
    DEFINITION_SUBHEADER: "definition-subheader",
    DEFINITION_CONTEXT: "definition-context",

    // Search and highlighting
    SEARCH_MATCH: "search-match",
    CASE_SPAN: "case-span",
    SUGGESTION_HIGHLIGHT: "suggestion-highlight",
    SUGGESTION_SELECTED: "suggestion-selected",

    // Tabs
    TAB_ITEM: "tab-item",
    TAB_SPACER: "tab-spacer",
    IS_ACTIVE: "is-active",
    IS_DISABLED: "is-disabled",
});
