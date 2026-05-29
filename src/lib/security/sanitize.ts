/**
 * Strip HTML/script tags from user-supplied strings to prevent XSS.
 * Used for product descriptions, review bodies, and order notes.
 */
export function sanitizeHtml(dirty: string): string {
  // Server-side: use a simple tag stripper — full DOMPurify runs in browser.
  // For rich text (product descriptions), implement with isomorphic-dompurify.
  return dirty
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
    .trim();
}

export function sanitizeText(text: string): string {
  return text.replace(/[<>]/g, "").trim();
}
