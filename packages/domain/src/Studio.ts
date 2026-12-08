/**
 * Studio: what instructors build. Link platforms for lessons, resources and product files.
 */

/** [name, brand colour, URL pattern, SVG icon] */
export type Platform = readonly [string, string, RegExp, string]

export const platforms: Readonly<Record<string, Platform>> = {
  yt: [
    "YouTube",
    "#e62117",
    /(youtube\.com|youtu\.be)\//,
    '<rect x="1" y="5" width="22" height="14" rx="4" fill="#e62117"/><path d="M10 9l5 3-5 3z" fill="#fff"/>',
  ],
  vm: [
    "Vimeo",
    "#1ab7ea",
    /vimeo\.com\//,
    '<path d="M3 8l2 2 2-1 3 9c1 2 3 2 5 0l6-9c1-2 1-4-1-4-2-1-4 1-5 3 2 0 2 1 1 3l-2 3-3-8C10 4 8 5 3 8z" fill="#1ab7ea"/>',
  ],
  gd: [
    "Google Drive",
    "#1a73e8",
    /drive\.google\.com\//,
    '<path d="M8 3h8l7 12h-8z" fill="#fbbc04"/><path d="M8 3L1 15l4 6 7-12z" fill="#34a853"/><path d="M5 21h14l4-6H9z" fill="#4285f4"/>',
  ],
  gdoc: [
    "Google Docs",
    "#4285f4",
    /docs\.google\.com\/document/,
    '<path d="M5 2h10l5 5v15H5z" fill="#4285f4"/><path d="M8 11h8M8 14h8M8 17h5" stroke="#fff" stroke-width="1.6"/>',
  ],
  gs: [
    "Google Sheets",
    "#188038",
    /docs\.google\.com\/spreadsheets/,
    '<path d="M5 2h10l5 5v15H5z" fill="#188038"/><path d="M8 11h8v7H8zM12 11v7M8 14.5h8" stroke="#fff" stroke-width="1.4" fill="none"/>',
  ],
  gsl: [
    "Google Slides",
    "#e8a600",
    /docs\.google\.com\/presentation/,
    '<path d="M5 2h10l5 5v15H5z" fill="#f4b400"/><rect x="8" y="11" width="9" height="6" rx="1" fill="none" stroke="#fff" stroke-width="1.6"/>',
  ],
  gf: [
    "Google Forms",
    "#7248b9",
    /(docs\.google\.com\/forms|forms\.gle)/,
    '<path d="M5 2h10l5 5v15H5z" fill="#7248b9"/><path d="M8 13l2 2 4-4" stroke="#fff" stroke-width="1.8" fill="none"/>',
  ],
  od: [
    "OneDrive / Word Online",
    "#0364b8",
    /(onedrive\.live\.com|1drv\.ms|sharepoint\.com|office\.com)/,
    '<path d="M6 19a4 4 0 0 1 0-8 6 6 0 0 1 11-2 4.5 4.5 0 0 1 1 10z" fill="#0364b8"/>',
  ],
  db: [
    "Dropbox",
    "#0061ff",
    /dropbox\.com\//,
    '<path d="M7 3l5 3-5 3-5-3zM17 3l5 3-5 3-5-3zM2 12l5-3 5 3-5 3zM22 12l-5-3-5 3 5 3zM7 16l5-3 5 3-5 3z" fill="#0061ff"/>',
  ],
  gh: [
    "GitHub",
    "",
    /github\.com\//,
    '<path d="M12 2a10 10 0 0 0-3 19.5c.5 0 .7-.2.7-.5v-2c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2z" fill="currentColor"/>',
  ],
  fg: [
    "Figma",
    "",
    /figma\.com\//,
    '<circle cx="9" cy="5" r="3" fill="#f24e1e"/><circle cx="15" cy="5" r="3" fill="#ff7262"/><circle cx="9" cy="11" r="3" fill="#a259ff"/><circle cx="15" cy="11" r="3" fill="#1abcfe"/><circle cx="9" cy="17" r="3" fill="#0acf83"/>',
  ],
  cv: [
    "Canva",
    "#00a9b0",
    /canva\.com\//,
    '<circle cx="12" cy="12" r="10" fill="#00c4cc"/><path d="M15 9.5a3.5 3.5 0 1 0 0 5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>',
  ],
  no: [
    "Notion",
    "",
    /notion\.(so|site)\//,
    '<rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 17V7l8 10V7" stroke="currentColor" stroke-width="2" fill="none"/>',
  ],
  zm: [
    "Zoom / Meet / Teams",
    "#2d8cff",
    /(zoom\.us|meet\.google\.com|teams\.(microsoft|live)\.com)/,
    '<rect x="2" y="6" width="14" height="12" rx="3" fill="none" stroke="#2d8cff" stroke-width="2"/><path d="M16 10l6-3v10l-6-3z" fill="#2d8cff"/>',
  ],
}

export type LinkGroup = "video" | "res" | "file"

export const platformGroups: Readonly<Record<LinkGroup, ReadonlyArray<string>>> = {
  video: ["yt", "vm", "gd"],
  res: ["gd", "gdoc", "gs", "gsl", "gf", "od", "db", "gh", "fg", "cv", "no", "zm", "yt", "vm"],
  file: ["gd", "db", "od", "gdoc", "gs", "gsl", "cv", "fg", "no", "gh"],
}

/** Which platform a pasted link belongs to, within a group. */
export const detectPlatform = (url: string | undefined, group: LinkGroup): string | undefined =>
  /^https?:\/\/\S+$/i.test(url || "") ? platformGroups[group].find((k) => platforms[k]?.[2].test(url ?? "")) : undefined

export const isValidVideoLink = (url: string | undefined): boolean => detectPlatform(url, "video") !== undefined
export const isValidFileLink = (url: string | undefined): boolean => detectPlatform(url, "file") !== undefined
