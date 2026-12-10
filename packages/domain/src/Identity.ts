/**
 * Identity: demo accounts, roles, ID verification and staff permissions.
 * Prototype only: these are fake demo accounts with a shared demo password.
 */
import { Schema } from "effect"

export const Role = Schema.Literals(["student", "instructor", "admin"])
export type Role = typeof Role.Type

export const IdStatus = Schema.Literals(["none", "pending", "verified"])
export type IdStatus = typeof IdStatus.Type

export const PersonalInfo = Schema.Struct({
  fn: Schema.String,
  ln: Schema.String,
  gn: Schema.String,
  dob: Schema.String,
  gender: Schema.String,
  cc: Schema.String,
  phone: Schema.String,
  country: Schema.String,
  city: Schema.String,
  dis: Schema.String,
})

export const Account = Schema.Struct({
  name: Schema.String,
  ini: Schema.String,
  email: Schema.String,
  roles: Schema.Array(Role),
  plan: Schema.optionalKey(Schema.Literals(["free", "pro"])),
  info: Schema.optionalKey(PersonalInfo),
  ev: Schema.optionalKey(Schema.Boolean),
  pv: Schema.optionalKey(Schema.Boolean),
  tfa: Schema.optionalKey(Schema.Boolean),
  idv: Schema.optionalKey(IdStatus),
  school: Schema.optionalKey(Schema.String),
  ref: Schema.optionalKey(Schema.String),
  staff: Schema.optionalKey(Schema.String),
  fav: Schema.Array(Schema.Number),
  enrolled: Schema.Array(Schema.Number),
  prog: Schema.Record(Schema.String, Schema.Number),
})
export type Account = typeof Account.Type

export const DemoKind = Schema.Literals(["student", "instructor", "admin", "moderator"])
export type DemoKind = typeof DemoKind.Type

export const demoAccounts: Readonly<Record<DemoKind, Account>> = {
  student: {
    name: "Hana Tesfaye",
    ini: "HT",
    email: "student@arifschool.demo",
    info: {
      fn: "Hana",
      ln: "Tesfaye",
      gn: "Girma",
      dob: "1999-03-14",
      gender: "Female",
      cc: "+251",
      phone: "911 234 567",
      country: "Ethiopia",
      city: "Addis Ababa",
      dis: "No",
    },
    ev: true,
    pv: false,
    tfa: false,
    idv: "none",
    roles: ["student"],
    ref: "HANA24",
    fav: [2, 7],
    enrolled: [1, 3, 5, 9],
    prog: {
      "1": 62,
      "3": 96,
      "5": 100,
    },
  },
  instructor: {
    plan: "pro",
    name: "Samuel Bekele",
    ini: "SB",
    email: "instructor@arifschool.demo",
    info: {
      fn: "Samuel",
      ln: "Bekele",
      gn: "Alemu",
      dob: "1990-07-02",
      gender: "Male",
      cc: "+251",
      phone: "922 456 789",
      country: "Ethiopia",
      city: "Addis Ababa",
      dis: "No",
    },
    ev: true,
    pv: true,
    tfa: true,
    idv: "verified",
    roles: ["instructor", "student"],
    school: "Creative Academy",
    ref: "SAMU31",
    fav: [],
    enrolled: [],
    prog: {},
  },
  admin: {
    name: "Arif School staff",
    ini: "AS",
    email: "admin@arifschool.demo",
    roles: ["admin"],
    staff: "Super Admin",
    fav: [],
    enrolled: [],
    prog: {},
  },
  moderator: {
    name: "Liya Moderator",
    ini: "LM",
    email: "moderator@arifschool.demo",
    roles: ["admin"],
    staff: "Moderator",
    fav: [],
    enrolled: [],
    prog: {},
  },
}

/** Shared password of the fake demo accounts shown on the login screen. */
export const DEMO_PASSWORD = "Arif1234"

export const checkDemoLogin = (email: string, password: string): DemoKind | undefined =>
  password === DEMO_PASSWORD
    ? (Object.keys(demoAccounts) as Array<DemoKind>).find((k) => demoAccounts[k].email === email.trim().toLowerCase())
    : undefined

/** Admin panel pages: [key, label]. */
export const adminSections: ReadonlyArray<readonly [string, string]> = [
  ["overview", "Overview"],
  ["approvals", "Approvals"],
  ["courses", "Courses and products"],
  ["verification", "ID verification"],
  ["users", "Users"],
  ["schools", "Schools and badges"],
  ["questions", "Student questions"],
  ["posts", "School posts"],
  ["reviews", "Reviews and testimonials"],
  ["finance", "Finance"],
  ["withdrawals", "Withdrawals"],
  ["affiliates", "Affiliates"],
  ["promos", "Promo codes"],
  ["reports", "Reports and support"],
  ["team", "Team and roles"],
  ["settings", "Platform settings"],
  ["audit", "Audit log"],
]

export type StaffRole = "Super Admin" | "Moderator" | "Support" | "Finance"

/** Which admin pages each staff role can open. */
export const staffRoles: Readonly<Record<StaffRole, ReadonlyArray<string>>> = {
  "Super Admin": [
    "overview",
    "approvals",
    "courses",
    "verification",
    "users",
    "schools",
    "questions",
    "posts",
    "reviews",
    "finance",
    "withdrawals",
    "affiliates",
    "promos",
    "reports",
    "team",
    "settings",
    "audit",
  ],
  Moderator: ["overview", "approvals", "courses", "questions", "posts", "reviews", "reports", "audit"],
  Support: ["overview", "users", "verification", "questions", "reports"],
  Finance: ["overview", "finance", "withdrawals", "affiliates", "promos", "audit"],
}

export const canOpen = (pages: ReadonlyArray<string>, section: string): boolean => pages.includes(section)

/** Schools with the green verified badge. */
export const seedVerifiedSchools: ReadonlyArray<string> = ["Creative Academy", "Addis Code Lab"]

/** Withdrawals and certificates need a verified ID. */
export const canWithdraw = (idv: IdStatus | undefined): boolean => idv === "verified"
