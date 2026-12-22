import axios from "axios";

const OPEN_LIBRARY_SEARCH_URL = "https://openlibrary.org/search.json";
const OPEN_LIBRARY_ORIGIN = "https://openlibrary.org";
const SEARCH_FIELDS =
  "key,title,author_name,first_publish_year,cover_i,subject,isbn,edition_count,publisher,language";
const SEARCH_LIMIT = 20;
const REQUEST_TIMEOUT_MS = 10_000;
const FALLBACK_COVER_URL = "/book-cover-placeholder.svg";

function getStringArray(value) {
  return Array.isArray(value)
    ? value.filter((item) => typeof item === "string" && item.trim())
    : [];
}

function getFirstString(value) {
  return getStringArray(value)[0] ?? null;
}

function normalizeOpenLibraryBook(doc) {
  const key = typeof doc?.key === "string" ? doc.key : null;
  const authors = getStringArray(doc?.author_name);
  const subjects = getStringArray(doc?.subject);
  const coverId = Number.isInteger(doc?.cover_i) && doc.cover_i > 0
    ? doc.cover_i
    : null;
  const publisher = getFirstString(doc?.publisher);
  const isbn = getFirstString(doc?.isbn);
  const languageCode = getFirstString(doc?.language);

  return {
    id: key,
    key,
    title: typeof doc?.title === "string" ? doc.title : "Untitled",
    author: authors.length > 0 ? authors.join(", ") : "Unknown author",
    genre: subjects[0] ?? "Uncategorized",
    subjects,
    price: 0,
    rating: 0,
    stock: 0,
    publisher: publisher ?? "Unavailable",
    publishedYear: Number.isInteger(doc?.first_publish_year)
      ? doc.first_publish_year
      : null,
    pages: "Unavailable",
    language: languageCode === "eng" ? "English" : languageCode ?? "Unknown",
    isAvailable: false,
    isApiBook: true,
    image: coverId
      ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
      : FALLBACK_COVER_URL,
    isbn,
    editionCount: Number.isInteger(doc?.edition_count)
      ? doc.edition_count
      : null,
    apiUrl: key && /^\/(?:works|books)\/[A-Za-z0-9_-]+$/.test(key)
      ? `${OPEN_LIBRARY_ORIGIN}${key}`
      : null,
  };
}

/**
 * Searches Open Library and returns normalized book records.
 *
 * @param {string} query
 * @param {{
 *   page?: number,
 *   subject?: string,
 *   author?: string,
 *   language?: string,
 *   client?: typeof axios,
 *   signal?: AbortSignal
 * }} [options]
 * @returns {Promise<{ numFound: number, books: ReturnType<typeof normalizeOpenLibraryBook>[] }>}
 */
export async function searchOpenLibraryBooks(query, options = {}) {
  const normalizedQuery = query.trim();
  if (!normalizedQuery) {
    return { numFound: 0, books: [] };
  }

  const {
    page = 1,
    subject,
    author,
    language,
    client = axios,
    signal,
  } = options;
  const config = {
    timeout: REQUEST_TIMEOUT_MS,
    params: {
      q: normalizedQuery,
      limit: SEARCH_LIMIT,
      page,
      fields: SEARCH_FIELDS,
    },
  };

  if (subject) config.params.subject = subject;
  if (author) config.params.author = author;
  if (language) config.params.language = language;
  if (signal) {
    config.signal = signal;
  }

  const response = await client.get(OPEN_LIBRARY_SEARCH_URL, config);
  const docs = Array.isArray(response?.data?.docs) ? response.data.docs : [];
  const numFound = Number.isInteger(response?.data?.numFound)
    ? response.data.numFound
    : 0;

  return {
    numFound,
    books: docs.map(normalizeOpenLibraryBook),
  };
}

/**
 * Looks up one Open Library work using its stable key.
 *
 * @param {string} key
 * @param {{ client?: typeof axios, signal?: AbortSignal }} [options]
 * @returns {Promise<ReturnType<typeof normalizeOpenLibraryBook>|null>}
 */
export async function getOpenLibraryBook(key, options = {}) {
  if (!/^\/works\/[A-Za-z0-9_-]+$/.test(key)) {
    return null;
  }

  const result = await searchOpenLibraryBooks(`key:${key}`, options);
  return result.books.find((book) => book.key === key) ?? null;
}