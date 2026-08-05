export interface ImportantDate {
  id: number;
  title: string;
  date: string;
  rawDate: string; // ISO string format for parsing
  note?: string;
  isWarning?: boolean;
}

export const importantDatesData: ImportantDate[] = [
  {
    id: 1,
    title: "Abstract Submission Opens",
    date: "August 24, 2026",
    rawDate: "2026-08-24",
  },
  {
    id: 2,
    title: "Abstract Submission Closes",
    date: "October 23, 2026",
    rawDate: "2026-10-23",
  },
  {
    id: 3,
    title: "Notification of Acceptance",
    date: "November 16, 2026",
    rawDate: "2026-11-16",
  },
  {
    id: 4,
    title: "Camera-Ready Paper Submission",
    date: "January 18, 2027",
    rawDate: "2027-01-18",
    note: "TODO: confirm exact date with organizing committee",
    isWarning: true,
  },
  {
    id: 5,
    title: "Early-Bird Registration Deadline",
    date: "January 18, 2027",
    rawDate: "2027-01-18",
    note: "TODO: confirm exact date with organizing committee",
    isWarning: true,
  },
  {
    id: 6,
    title: "Conference Dates",
    date: "March 25–26, 2027",
    rawDate: "2027-03-25",
  },
];
