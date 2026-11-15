// BharatGrid Academy: the one place for the application link, the dates and the programme facts.
// Change them here; /academy, the home page, Our Work and the structured data all follow.

/** The application form (Google Forms handles every submission). Checked 15 Nov 2026: it opens
 *  "BharatGrid Business Fellowship '27" and is accepting responses. */
export const APPLY_URL = "https://forms.gle/4FXc2Mk3tYWS9iAo9";

/** Applications close at 11:59 PM IST on 30 November 2026 (IST is UTC+05:30).
 *  After this instant every Apply button becomes an "Applications closed" state. */
export const APPLICATIONS_CLOSE = new Date("2026-11-30T23:59:59+05:30");

/** The applicant brochure, served from public/. Replace the PDF there to update it;
 *  `file` is the name it saves under when someone downloads it to share. */
export const BROCHURE = {
  href: "/business-fellowship-27-brochure.pdf",
  file: "BharatGrid-Academy-Business-Fellowship-27-Brochure.pdf",
  size: "PDF · 120 KB",
} as const;

export const fellowship = {
  /** the official name, in full */
  fullName: "BharatGrid Academy’s Business Fellowship Programme ’27",
  name: "Business Fellowship Programme ’27",
  short: "Business Fellowship ’27",
  organiser: "BharatGrid Academy",
  company: "BharatGrid Systems Pvt. Ltd.",
  closes: "30 November 2026",
  closesTime: "11:59 PM IST",
  begins: "1 January 2027",
  /** the founder uses both: six months, which is 24 weeks */
  duration: "Six months",
  weeks: "24 weeks",
  months: "January–June 2027",
  schedule: { days: "Monday to Friday", time: "6:00 PM to 8:00 PM", short: "Mon–Fri, 6–8 PM" },
  location: "Mohali",
  /** members selected for the training cohort */
  seats: 10,
  trainingHours: 120,
  url: "https://bharatgridsystems.com/academy",
} as const;
