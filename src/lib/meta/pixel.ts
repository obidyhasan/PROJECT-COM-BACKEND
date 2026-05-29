// Server-side pixel helper — used for SSR-side tracking if needed.
// Primary tracking is done via CAPI (capi.ts); this file exists as
// a placeholder for any server-rendered pixel noscript injection.

export const META_PIXEL_NOSCRIPT = (pixelId: string): string => `
<noscript>
  <img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1" />
</noscript>
`;
