import { useCallback, useEffect, useMemo, useState } from "react";
import { ContentContext } from "./content-context";
import {
  CMS_LANGUAGE,
  CMS_PAGE_TYPES,
  fetchCmsPages,
  getTranslation,
} from "../utils/content";

const lang = CMS_LANGUAGE;

function getEntriesByPageType(entriesByType, pageType) {
  const expectedType = String(pageType || "").trim().toLowerCase();
  const matchingType = Object.keys(entriesByType).find(
    (type) => String(type).trim().toLowerCase() === expectedType,
  );

  return matchingType ? entriesByType[matchingType] : null;
}

export default function ContentProvider({ children }) {
  const [pagesByType, setPagesByType] = useState({});
  const [pageEntriesByType, setPageEntriesByType] = useState({});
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

      const results = await Promise.allSettled(pageRequests);

      if (!isMounted) return;

      const nextPagesByType = {};
      const nextPageEntriesByType = {};
      const rejected = results.find((result) => result.status === "rejected");

      results.forEach((pageResult) => {
        if (pageResult.status !== "fulfilled") return;

        const [pageType, entries] = pageResult.value;
        const page = entries.find((entry) => entry?.status === "draft") || entries[0];

        if (entries.length) nextPageEntriesByType[pageType] = entries;
        if (page) nextPagesByType[pageType] = page;
      });

      setPagesByType(nextPagesByType);
      setPageEntriesByType(nextPageEntriesByType);
      setBootstrapError(rejected?.reason || null);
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
      const normalizeTitle = (value) =>
        String(value || "")
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]/g, "");
      const expectedTitle = normalizeTitle(title);

      if (!expectedTitle) return getPage(pageType);

      const entries = getEntriesByPageType(pageEntriesByType, pageType) || [];
      const matches = entries.filter((entry) => {
        const translation = getTranslation(entry, lang);
        const titles = [translation?.title, entry?.title, entry?.name];

        return titles.some((value) => normalizeTitle(value) === expectedTitle);
      });

      return matches.find((entry) => entry?.status === "draft") || matches[0] || null;
    },
    [getPage, pageEntriesByType],
  );

  const value = useMemo(() => {
    const pages = Object.values(pagesByType);

    return {
      lang,
      pages,
      pagesByType,
      pageEntriesByType,
      isBootstrapping,
      bootstrapError,
      getPage,
      getPageTranslation,
      getPageByTitle,
    };
  }, [
    bootstrapError,
    getPage,
    getPageTranslation,
    getPageByTitle,
    isBootstrapping,
    pagesByType,
    pageEntriesByType,
  ]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}
