/**
 * Community: a school's page, rules and student reviews.
 */
import { Schema } from "effect"

export const School = Schema.Struct({
  name: Schema.String,
  slug: Schema.String,
  tag: Schema.String,
  desc: Schema.String,
  priv: Schema.String,
  pv: Schema.String,
  rules: Schema.Array(Schema.String),
  h: Schema.Number,
})
export type School = typeof School.Type

export const seedSchool: School = {
  name: "Creative Academy",
  slug: "creative-academy",
  tag: "Video editing, design and AI skills for freelancers. Taught in Amharic and English.",
  desc: "Practical courses in video editing, graphic design and AI tools, taught in Amharic and English for people who want to freelance or work in media.",
  priv: "Private",
  pv: "https://youtu.be/example",
  rules: [
    "Be kind and stay on topic.",
    "No spam or selling in posts.",
    "Share work for feedback in the right channel.",
  ],
  h: 142,
}

/** [name, stars, when, text] */
export type Review = readonly [string, number, string, string]

export const seedReviews: ReadonlyArray<Review> = [
  [
    "Selam H.",
    5,
    "2 weeks ago",
    "Very clear lessons in Amharic. I edited my first client video after section 3, and the assignments made me actually practise.",
  ],
  [
    "Yonas B.",
    5,
    "1 month ago",
    "Short lessons and real examples. The instructor answers questions in the community quickly.",
  ],
  [
    "Kalkidan A.",
    4,
    "1 month ago",
    "Good course for beginners. I wanted a little more on audio, but the rest was excellent.",
  ],
  ["Bereket M.", 5, "2 months ago", "Worth the price. The final project helped me build a portfolio piece."],
  [
    "Tigist W.",
    4,
    "2 months ago",
    "Easy to follow on a phone with slow internet. The quizzes helped me check what I understood.",
  ],
  [
    "Dawit A.",
    5,
    "3 months ago",
    "Professional and practical. I liked that I can ask Arif AI to explain a lesson again.",
  ],
]

export const averageRating = (reviews: ReadonlyArray<Review>): number =>
  reviews.length ? Math.round((reviews.reduce((a, r) => a + r[1], 0) / reviews.length) * 10) / 10 : 0
