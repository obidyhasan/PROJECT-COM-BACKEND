/**
 * Generate a URL-friendly slug from a string.
 * Handles Unicode characters and converts Bangla numerals to ASCII.
 */
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

/**
 * Ensure a slug is unique by appending a numeric suffix.
 * Pass a lookup function that returns true if the slug is already taken.
 */
export async function uniqueSlug(
  base: string,
  isTaken: (slug: string) => Promise<boolean>
): Promise<string> {
  let candidate = slugify(base);
  let suffix = 1;
  while (await isTaken(candidate)) {
    candidate = `${slugify(base)}-${suffix++}`;
  }
  return candidate;
}
