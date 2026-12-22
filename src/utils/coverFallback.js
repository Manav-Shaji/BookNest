export const FALLBACK_COVER_URL = "/book-cover-placeholder.svg";

export function handleCoverError(event) {
  if (event.currentTarget.src.endsWith(FALLBACK_COVER_URL)) {
    return;
  }

  event.currentTarget.src = FALLBACK_COVER_URL;
}
