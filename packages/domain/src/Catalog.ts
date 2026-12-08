/**
 * Catalog: video courses and digital products listed on Arif School.
 * Field names match the prototype so the UI keeps working unchanged.
 */
import { Schema } from "effect"

export const ItemId = Schema.Number.pipe(Schema.brand("ItemId"))
export type ItemId = typeof ItemId.Type

export const ItemType = Schema.Literals(["course", "product"])
export type ItemType = typeof ItemType.Type

export const Level = Schema.Literals(["Beginner", "Intermediate", "Advanced"])
export const Language = Schema.Literals(["Amharic", "English", "Afaan Oromoo"])

export const Categories = [
  "Video editing",
  "Graphic design",
  "AI & data",
  "Web development",
  "Business",
  "Languages",
  "Marketing",
  "Other",
] as const

/** A listed item. `t` title, `inst` school, `r` rating, `n` students or buyers, `h` cover hue. */
export const Item = Schema.Struct({
  id: Schema.Number,
  t: Schema.String,
  inst: Schema.String,
  cat: Schema.String,
  type: ItemType,
  price: Schema.Number,
  r: Schema.Number,
  n: Schema.Number,
  lvl: Level,
  lang: Language,
  les: Schema.optionalKey(Schema.Number),
  cert: Schema.optionalKey(Schema.Boolean),
  files: Schema.optionalKey(Schema.String),
  h: Schema.Number,
  hidden: Schema.optionalKey(Schema.Boolean),
  feat: Schema.optionalKey(Schema.Boolean),
})
export type Item = typeof Item.Type

export const seedItems: ReadonlyArray<Item> = [
  {
    id: 1,
    t: "Video Editing Masterclass",
    inst: "Creative Academy",
    cat: "Video editing",
    type: "course",
    price: 1200,
    r: 4.8,
    n: 312,
    lvl: "Beginner",
    lang: "Amharic",
    les: 24,
    cert: true,
    h: 142,
  },
  {
    id: 2,
    t: "Graphic Design with Free Tools",
    inst: "Creative Academy",
    cat: "Graphic design",
    type: "course",
    price: 900,
    r: 4.7,
    n: 188,
    lvl: "Beginner",
    lang: "Amharic",
    les: 18,
    cert: true,
    h: 32,
  },
  {
    id: 3,
    t: "AI Tools for Freelancers",
    inst: "Creative Academy",
    cat: "AI & data",
    type: "course",
    price: 1500,
    r: 4.9,
    n: 96,
    lvl: "Intermediate",
    lang: "English",
    les: 20,
    cert: true,
    h: 265,
  },
  {
    id: 4,
    t: "Web Development from Zero",
    inst: "Addis Code Lab",
    cat: "Web development",
    type: "course",
    price: 2400,
    r: 4.6,
    n: 540,
    lvl: "Beginner",
    lang: "English",
    les: 46,
    cert: true,
    h: 200,
  },
  {
    id: 5,
    t: "Excel for Small Business",
    inst: "Abebe Kebede",
    cat: "Business",
    type: "course",
    price: 0,
    r: 4.5,
    n: 1204,
    lvl: "Beginner",
    lang: "Amharic",
    les: 12,
    cert: false,
    h: 120,
  },
  {
    id: 6,
    t: "Spoken English for Work",
    inst: "Bright Language Centre",
    cat: "Languages",
    type: "course",
    price: 800,
    r: 4.4,
    n: 410,
    lvl: "Intermediate",
    lang: "English",
    les: 30,
    cert: true,
    h: 340,
  },
  {
    id: 7,
    t: "Python for Data Analysis",
    inst: "Addis Code Lab",
    cat: "AI & data",
    type: "course",
    price: 2000,
    r: 4.7,
    n: 233,
    lvl: "Advanced",
    lang: "English",
    les: 38,
    cert: true,
    h: 220,
  },
  {
    id: 8,
    t: "Afaan Oromoo Business Writing",
    inst: "Lalisa Gemechu",
    cat: "Languages",
    type: "course",
    price: 600,
    r: 4.6,
    n: 150,
    lvl: "Beginner",
    lang: "Afaan Oromoo",
    les: 14,
    cert: true,
    h: 20,
  },
  {
    id: 9,
    t: "500 Social Media Templates",
    inst: "Creative Academy",
    cat: "Graphic design",
    type: "product",
    price: 450,
    r: 4.8,
    n: 620,
    lvl: "Beginner",
    lang: "English",
    files: "ZIP · 1.2 GB",
    h: 50,
  },
  {
    id: 10,
    t: "Business Plan Template Pack",
    inst: "Abebe Kebede",
    cat: "Business",
    type: "product",
    price: 0,
    r: 4.3,
    n: 980,
    lvl: "Beginner",
    lang: "Amharic",
    files: "DOCX + XLSX",
    h: 180,
  },
  {
    id: 11,
    t: "Premiere Pro Transition Pack",
    inst: "Creative Academy",
    cat: "Video editing",
    type: "product",
    price: 350,
    r: 4.7,
    n: 274,
    lvl: "Intermediate",
    lang: "English",
    files: "Project files",
    h: 160,
  },
  {
    id: 12,
    t: "Freelance Proposal Kit",
    inst: "Bright Language Centre",
    cat: "Business",
    type: "product",
    price: 300,
    r: 4.5,
    n: 205,
    lvl: "Beginner",
    lang: "English",
    files: "PDF + DOCX",
    h: 300,
  },
]

export const descriptions: Readonly<Record<number, string>> = {
  "1": "Edit videos for YouTube, TikTok and clients, from first cut to export. Taught in Amharic.",
  "2": "Design logos, posters and social posts with Canva and other free tools.",
  "3": "Use AI tools to write, design and edit faster, and win more freelance clients.",
  "4": "HTML, CSS and JavaScript from zero to your first live website.",
  "5": "Budgets, invoices and simple reports in Excel for shop and business owners.",
  "6": "Speak with confidence in meetings, interviews and client calls.",
  "7": "Clean, analyse and chart real data with Python and pandas.",
  "8": "Write emails, letters and reports in clear professional Afaan Oromoo.",
  "9": "Editable templates for Instagram, TikTok and Facebook posts.",
  "10": "A ready business plan with a financial sheet you can fill in.",
  "11": "Drag-and-drop transitions for faster, smoother edits.",
  "12": "Proposal and cover letter templates that help you win jobs online.",
}

/** Files inside each digital product: [name, format]. */
export const productFiles: Readonly<Record<number, ReadonlyArray<readonly [string, string]>>> = {
  "9": [
    ["Instagram post templates (200)", "Canva + PSD"],
    ["Story templates (150)", "Canva + PSD"],
    ["TikTok cover templates (100)", "PNG + PSD"],
    ["Facebook post templates (50)", "Canva"],
    ["Fonts and colour guide", "PDF"],
  ],
  "10": [
    ["Business plan template", "DOCX"],
    ["Financial projection sheet", "XLSX"],
    ["Pitch deck outline", "PPTX"],
    ["How to use this pack", "PDF"],
  ],
  "11": [
    ["Transition pack project files", "PRPROJ"],
    ["Sound effects (40)", "WAV"],
    ["Install guide", "PDF"],
  ],
  "12": [
    ["Proposal templates (10)", "DOCX"],
    ["Cover letter templates (8)", "DOCX"],
    ["Client email scripts", "PDF"],
  ],
}

export const isFree = (item: Item): boolean => item.price === 0

/** Items shown on Discover: not hidden, featured first, same order otherwise. */
export const discoverOrder = (items: ReadonlyArray<Item>): Array<Item> =>
  items.filter((c) => !c.hidden).toSorted((a, b) => (b.feat ? 1 : 0) - (a.feat ? 1 : 0))
