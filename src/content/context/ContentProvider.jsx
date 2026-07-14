import { useCallback, useEffect, useMemo, useState } from "react";
import { ContentContext } from "./content-context";
import {
  CMS_LANGUAGE,
  CMS_PAGE_TYPES,
  fetchCmsPages,
  fetchSliders,
  fetchTerms,
  getTranslation,
} from "../utils/content";

const lang = CMS_LANGUAGE;

function createTermsState(entry = null, loading = false, error = null) {
  return { entry, loading, error };
}

const pageTypeAliases = {
  contact: "ContactUs",
  "contact-us": "ContactUs",
  faq: "FrequentlyAskedQuestions",
  sign: "Login",
};

function normalizeIdentifier(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function getEntriesByPageType(entriesByType, pageType) {
  const resolvedPageType = pageTypeAliases[pageType] || pageType;
  const expectedType = normalizeIdentifier(resolvedPageType);
  const matchingType = Object.keys(entriesByType).find(
    (type) => normalizeIdentifier(type) === expectedType,
  );

  if (matchingType) return entriesByType[matchingType];

  const expectedEntry = normalizeIdentifier(pageType);
  const matchingEntries = Object.values(entriesByType)
    .flat()
    .filter((entry) => {
      const translation = getTranslation(entry, lang);
      const identifiers = [
        translation?.slug,
        translation?.title,
        translation?.excerpt,
        entry?.slug,
        entry?.title,
        entry?.name,
      ];

      return identifiers.some(
        (identifier) => normalizeIdentifier(identifier) === expectedEntry,
      );
    });

  return matchingEntries.length ? matchingEntries : null;
}

export default function ContentProvider({ children }) {
  const [pagesByType, setPagesByType] = useState({});
  const [pageEntriesByType, setPageEntriesByType] = useState({});
  const [sliders, setSliders] = useState([]);
  const [termsByType, setTermsByType] = useState({});
  const [isBootstrapping, setIsBootstrapping] = useState(true);
  const [bootstrapError, setBootstrapError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function bootstrapContent() {
      setIsBootstrapping(true);
      setBootstrapError(null);

      const pageRequests = CMS_PAGE_TYPES.map(async (pageType) => {
        const entries = await fetchCmsPages(pageType);
        return [pageType, entries];
      });

      const [pagesResult, slidersResult] = await Promise.allSettled([
        Promise.allSettled(pageRequests),
        fetchSliders(),
      ]);

      if (!isMounted) return;

      const nextPagesByType = {};
      const nextPageEntriesByType = {};
      let firstRejectedPage = null;

      if (pagesResult.status === "fulfilled") {
        pagesResult.value.forEach((pageResult) => {
          if (pageResult.status !== "fulfilled") {
            firstRejectedPage ||= pageResult.reason;
            return;
          }

          const [pageType, entries] = pageResult.value;
          const page = entries.find((entry) => entry?.status === "draft") || entries[0];

          if (entries.length) nextPageEntriesByType[pageType] = entries;
          if (page) nextPagesByType[pageType] = page;
        });
      }

      setPagesByType(nextPagesByType);
      setPageEntriesByType(nextPageEntriesByType);
      setSliders(slidersResult.status === "fulfilled" ? slidersResult.value : []);
      setBootstrapError(
        (pagesResult.status === "rejected" && pagesResult.reason) ||
          (slidersResult.status === "rejected" && slidersResult.reason) ||
          firstRejectedPage ||
          null,
      );
      setIsBootstrapping(false);
    }

    bootstrapContent();

    return () => {
      isMounted = false;
    };
  }, []);

  const getPage = useCallback(
    (pageType) => getEntriesByPageType(pagesByType, pageType) || null,
    [pagesByType],
  );

  const getPageTranslation = useCallback(
    (pageType) => getTranslation(getPage(pageType), lang),
    [getPage],
  );

  const getPageByTitle = useCallback(
    (pageType, title) => {
      const expectedTitle = normalizeIdentifier(title);

      if (!expectedTitle) return getPage(pageType);

      const entries = getEntriesByPageType(pageEntriesByType, pageType) || [];
      const matches = entries.filter((entry) => {
        const translation = getTranslation(entry, lang);
        const titles = [translation?.title, entry?.title, entry?.name];

        return titles.some((value) => normalizeIdentifier(value) === expectedTitle);
      });

      return matches.find((entry) => entry?.status === "draft") || matches[0] || null;
    },
    [getPage, pageEntriesByType],
  );

  const getTermsEntry = useCallback(
    (type) => termsByType[type]?.entry || null,
    [termsByType],
  );

  const getTermsState = useCallback(
    (type) => termsByType[type] || createTermsState(),
    [termsByType],
  );

  const ensureTermsLoaded = useCallback(async (type) => {
    if (!type) return null;

    const currentState = termsByType[type];
    if (currentState?.entry) return currentState.entry;
    if (currentState?.loading) return null;

    setTermsByType((current) => ({
      ...current,
      [type]: createTermsState(current[type]?.entry || null, true, null),
    }));

    try {
      const entry = await fetchTerms(type);

      setTermsByType((current) => ({
        ...current,
        [type]: createTermsState(entry, false, null),
      }));

      return entry;
    } catch (error) {
      setTermsByType((current) => ({
        ...current,
        [type]: createTermsState(null, false, error),
      }));

      return null;
    }
  }, [termsByType]);

  const value = useMemo(() => {
    const pages = Object.values(pagesByType);

    return {
      lang,
      pages,
      pagesByType,
      pageEntriesByType,
      sliders,
      isBootstrapping,
      bootstrapError,
      getPage,
      getPageTranslation,
      getPageByTitle,
      getTermsEntry,
      getTermsState,
      ensureTermsLoaded,
    };
  }, [
    bootstrapError,
    getPage,
    getPageTranslation,
    getPageByTitle,
    getTermsEntry,
    getTermsState,
    ensureTermsLoaded,
    isBootstrapping,
    pagesByType,
    pageEntriesByType,
    sliders,
  ]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}
