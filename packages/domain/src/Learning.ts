/**
 * Learning: curriculum, progress and captions.
 */

/** A lesson: [title, kind, minutes?, free preview? (1), link?]. Kinds: v video, r resource, q quiz, a assignment. */
export type Lesson = readonly [string, "v" | "r" | "q" | "a", number?, number?, string?]
export type Section = { readonly s: string; readonly l: ReadonlyArray<Lesson> }

export const videoEditingCurriculum: ReadonlyArray<Section> = [
  {
    s: "Introduction",
    l: [
      ["Welcome to the course", "v", 4, 1],
      ["How video editing works", "v", 11, 1],
      ["Setting up DaVinci Resolve or CapCut", "v", 14],
      ["Course resources", "r"],
      ["Introduction quiz", "q", 5],
    ],
  },
  {
    s: "Editing fundamentals",
    l: [
      ["Importing and organising footage", "v", 12],
      ["Cutting and trimming", "v", 18],
      ["J-cuts and L-cuts", "v", 13],
      ["Working with audio", "v", 16],
      ["Practice footage pack", "r"],
      ["Practice assignment: a 60-second edit", "a"],
    ],
  },
  {
    s: "Transitions, effects and colour",
    l: [
      ["Transitions and effects", "v", 16],
      ["Text and titles", "v", 12],
      ["Colour correction", "v", 19],
      ["Colour grading for mood", "v", 17],
      ["Effects quiz", "q", 8],
      ["Grading assignment", "a"],
    ],
  },
  {
    s: "Export and final project",
    l: [
      ["Export settings for YouTube and TikTok", "v", 10],
      ["Editing for clients", "v", 14],
      ["Building your portfolio", "v", 11],
      ["Final project tutorial", "v", 22],
      ["Final project files", "r"],
      ["Final quiz", "q", 15],
      ["Final project submission", "a"],
    ],
  },
]

export const curriculumStats = (cur: ReadonlyArray<Section>) => {
  const all = cur.flatMap((x) => x.l)
  const v = all.filter((l) => l[1] === "v")
  return {
    n: all.length,
    v: v.length,
    min: v.reduce((a, l) => a + (l[2] ?? 0), 0),
    q: all.filter((l) => l[1] === "q").length,
    a: all.filter((l) => l[1] === "a").length,
    r: all.filter((l) => l[1] === "r").length,
  }
}

export const formatMinutes = (m: number): string => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`)

/** Percent complete, whole number. */
export const progressPercent = (done: number, total: number): number => (total ? Math.round((done / total) * 100) : 0)

/** English caption lines with timestamps for a video lesson (sample captions in the prototype). */
export const captionLines = (lesson: { readonly t: string; readonly m?: number }): Array<readonly [string, string]> => {
  const m = lesson.m || 5
  const lines = [
    `Welcome back. In this lesson: ${lesson.t}.`,
    "By the end, you will be able to use this in your own work.",
    "First, let us look at the main idea, step by step.",
    "Watch how I do it on screen, then pause and try it yourself.",
    "Remember these settings. You will use them again later.",
    "Here is a common mistake, and how to avoid it.",
    "Great work. Mark the lesson complete and go to the next one.",
  ]
  return lines.map((t, i) => {
    const sec = Math.round((i * m * 60) / lines.length)
    return [Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"), t] as const
  })
}
