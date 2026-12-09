import { SEARCH_MATCH_MODE } from "@utilities/constants.js";
import { TAB_KEY } from "./verb/tabs/tab-keys.js";

const state = {
    lexemeId: undefined,
    searchInput: undefined,
    searchMatchMode: SEARCH_MATCH_MODE.EXACT,
    detailData: undefined,
    activeTab: { voice: TAB_KEY.ACTIVE, gender: TAB_KEY.MASCULINE },
    morphologicalSubtype: undefined,
};

export const setMorphologicalSubtype = (subtype) => {
    state.morphologicalSubtype = subtype;
};

export const getMorphologicalSubtype = () => {
    return state.morphologicalSubtype;
};

export const setActiveTabVoice = (voice) => {
    state.activeTab.voice = voice;
};

export const getActiveTabVoice = () => {
    return state.activeTab.voice;
};

export const setActiveTabGender = (gender) => {
    state.activeTab.gender = gender;
};

export const getActiveTabGender = () => {
    return state.activeTab.gender;
};

export const setSearchInputContext = (searchInput, searchMatchMode = SEARCH_MATCH_MODE.EXACT) => {
    state.searchInput = searchInput;
    state.searchMatchMode = searchMatchMode;
};

export const getSearchInput = () => {
    return state.searchInput;
};

export const getSearchMatchMode = () => {
    return state.searchMatchMode;
};

export const clearSearchInput = () => {
    state.searchInput = undefined;
    state.searchMatchMode = SEARCH_MATCH_MODE.EXACT;
};
