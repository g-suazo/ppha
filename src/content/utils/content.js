import api from "../../api/axios";

export const CMS_BRAND_ID = import.meta.env.VITE_CMS_BRAND_ID;
export const CMS_BRAND_NAME = import.meta.env.VITE_CMS_BRAND_NAME;
export const CMS_LANGUAGE = import.meta.env.VITE_CMS_LANGUAGE;

export const CMS_PAGE_TYPES = [
  "home",
  "AboutUs",
  "FrequentlyAskedQuestions",
  "BasicPage",
  "Services",
  "Sportsbook Solutions",
  "Demo",
  "404",
  "Register",
  "ContactUs",
  "Login",
  "Header",
  "Footer",
  "Content",
];

const requestCache = new Map();
const STORAGE_PREFIX = "ppha-cms:v2:";
const STORAGE_MAX_AGE_MS = 24 * 60 * 60 * 1000;

function getStorage() {
  if (typeof window === "undefined") return null;

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function readStoredContent(cacheKey) {
  const storage = getStorage();
  if (!storage) return null;

  try {
    const stored = storage.getItem(`${STORAGE_PREFIX}${cacheKey}`);
    if (!stored) return null;

    const parsed = JSON.parse(stored);
    const savedAt = Number(parsed?.savedAt);

    if (!Number.isFinite(savedAt) || Date.now() - savedAt > STORAGE_MAX_AGE_MS) {
      storage.removeItem(`${STORAGE_PREFIX}${cacheKey}`);
      return null;
    }

    return parsed?.data ?? null;
  } catch {
    return null;
  }
}

function writeStoredContent(cacheKey, data) {
  const storage = getStorage();
  if (!storage) return;

  try {
    storage.setItem(
      `${STORAGE_PREFIX}${cacheKey}`,
      JSON.stringify({ data, savedAt: Date.now() }),
    );
  } catch {
    // The live API response remains usable when storage is unavailable or full.
  }
}

export function stripHtml(value = "") {
  return String(value).replace(/<[^>]*>/g, "").trim();
}

export function decodeHtmlEntities(value = "") {
  let html = String(value);

  if (typeof document === "undefined") return html;

  const textarea = document.createElement("textarea");

  for (let pass = 0; pass < 3; pass += 1) {
    textarea.innerHTML = html;
    const decoded = textarea.value;

    if (decoded === html) break;
    html = decoded;
  }

  return html;
}

export function renderHtml(html) {
  return { __html: decodeHtmlEntities(html || "") };
}

export function getTranslation(page, lang = CMS_LANGUAGE) {
  return (
    page?.translation ||
    page?.translations?.find((item) => item?.language === lang) ||
    page?.translations?.[0] ||
    {}
  );
}

export function unwrapList(responseData) {
  const items =
    responseData?.items ||
    responseData?.data?.items ||
    responseData?.data?.results ||
    responseData?.results ||
    responseData?.data ||
    responseData ||
    [];

  return Array.isArray(items) ? items : [items].filter(Boolean);
}

export function unwrapPages(responseData, lang = CMS_LANGUAGE) {
  const items =
    responseData?.items ||
    responseData?.data?.items ||
    responseData?.results ||
    responseData?.data?.results ||
    [];

  if (!Array.isArray(items)) return [];

  return items.map((page) => ({
    ...page,
    translation: getTranslation(page, lang),
  }));
}

export function unwrapPage(responseData, lang = CMS_LANGUAGE) {
  const pages = unwrapPages(responseData, lang);

  if (pages.length) {
    return pages.find((page) => page?.status === "draft") || pages[0];
  }

  const page =
    responseData?.data?.attributes ||
    responseData?.data?.page ||
    responseData?.page ||
    responseData?.data ||
    responseData ||
    null;

  if (!page) return null;

  return {
    ...page,
    translation: getTranslation(page, lang),
  };
}

function getContentBlocks(value) {
  if (Array.isArray(value)) {
    return value
      .filter((block) => block?.content || block?.src || block?.url)
      .map((block) => {
        const type = String(block?.type || "").toLowerCase();

        if (!["img", "video", "audio", "source"].includes(type)) return block;

        return {
          ...block,
          src: getMediaSrc(block),
        };
      });
  }

  if (value) {
    return [{ content: value, type: "html" }];
  }

  return [];
}

export function getMediaSrc(media, fallback = "") {
  if (typeof media === "string") return media || fallback;

  return (
    media?.src ||
    media?.url ||
    media?.content ||
    media?.data?.attributes?.url ||
    media?.data?.url ||
    fallback
  );
}

export function getPageBlocks(page, lang = CMS_LANGUAGE) {
  const translation = getTranslation(page, lang);
  const sources = [
    translation?.description,
    translation?.content,
    page?.description,
    page?.content,
    page?.body,
    page?.html,
    page?.descriptionHtml,
    page?.text,
  ];

  for (const source of sources) {
    const blocks = getContentBlocks(source);
    if (blocks.length) return blocks;
  }

  return [];
}

export function getPageContent(page, lang = CMS_LANGUAGE) {
  const blocks = getPageBlocks(page, lang);

  if (blocks.length) {
    return blocks.map((block) => block.content).join("\n");
  }

  return page?.terms || "";
}

function normalizeImage(image) {
  return image?.url || image?.data?.attributes?.url || image?.data?.url || image || "";
}

export function getHelmetData(page, defaultHelmet = {}, lang = CMS_LANGUAGE) {
  const translation = getTranslation(page, lang);
  const source =
    translation?.seo ||
    translation?.helmet ||
    translation?.meta ||
    page?.seo ||
    page?.helmet ||
    page?.meta ||
    page?.metadata ||
    translation ||
    page ||
    {};

  return {
    title: source.meta_title || source.title || source.metaTitle || defaultHelmet.title || CMS_BRAND_NAME,
    description:
      source.meta_description ||
      source.description ||
      source.metaDescription ||
      defaultHelmet.description ||
      "",
    keywords: source.focus_keyphrase || source.keywords || source.metaKeywords || "",
    ogTitle:
      source.og_title ||
      source.ogTitle ||
      source.openGraphTitle ||
      source.title ||
      defaultHelmet.ogTitle ||
      defaultHelmet.title ||
      CMS_BRAND_NAME,
    ogDescription:
      source.og_description ||
      source.ogDescription ||
      source.openGraphDescription ||
      source.meta_description ||
      source.description ||
      defaultHelmet.ogDescription ||
      defaultHelmet.description ||
      "",
    ogImage: normalizeImage(
      source.og_image || source.ogImage || source.openGraphImage || source.image,
    ),
    ogType: source.ogType || defaultHelmet.ogType || "website",
    canonical: source.canonical_url || source.canonical || source.canonicalUrl || "",
    robots: source.robots || "",
    twitterTitle: source.twitter_title || "",
    twitterDescription: source.twitter_description || "",
    twitterImage: normalizeImage(source.twitter_image || ""),
  };
}

export async function getCachedRequest(cacheKey, request) {
  if (!requestCache.has(cacheKey)) {
    requestCache.set(
      cacheKey,
      request().catch((error) => {
        requestCache.delete(cacheKey);
        throw error;
      }),
    );
  }

  return requestCache.get(cacheKey);
}

async function getCachedResponseData(cacheKey, request) {
  try {
    const response = await getCachedRequest(cacheKey, request);
    writeStoredContent(cacheKey, response.data);
    return response.data;
  } catch (error) {
    const storedData = readStoredContent(cacheKey);

    if (storedData) return storedData;

    throw error;
  }
}

export async function fetchCmsPage(pageType) {
  const pages = await fetchCmsPages(pageType);
  return pages.find((page) => page?.status === "draft") || pages[0] || null;
}

export async function fetchCmsPages(pageType) {
  if (!import.meta.env.VITE_API_URL) return [];

  const cacheKey = `page:${pageType}`;
  const data = await getCachedResponseData(cacheKey, () =>
    api.get("/content-page/admin", {
      params: {
        brand_id: CMS_BRAND_ID,
        page_type: pageType,
        language: CMS_LANGUAGE,
      },
    }),
  );

  const pages = unwrapPages(data);

  if (pages.length) return pages;

  return [unwrapPage(data)].filter(Boolean);
}

export async function fetchSliders() {
  if (!import.meta.env.VITE_API_URL) return [];

  const data = await getCachedResponseData("image-slider:5", () =>
    api.get("/image-slider/5", {
      params: {
        brand: CMS_BRAND_NAME,
        language: CMS_LANGUAGE,
      },
    }),
  );

  if (Number(data?.id) !== 5 || String(data?.name || "").toLowerCase() !== "slider") {
    return [];
  }

  return unwrapList(data?.slides);
}

export async function fetchTerms(type) {
  if (!import.meta.env.VITE_API_URL) return null;

  const data = await getCachedResponseData(`terms:${type}`, () =>
    api.get("/terms-conditions/", {
      params: {
        brand: CMS_BRAND_NAME,
        type,
        language: CMS_LANGUAGE,
      },
    }),
  );

  return unwrapPage(data);
}
