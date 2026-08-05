export interface DownloadItem {
  id: number;
  label: string;
  filename: string;
  filesize: string;
  category: "templates" | "brochures" | "forms" | "guidelines";
  url: string;
}

export const downloadsData: DownloadItem[] = [
  {
    id: 1,
    label: "Official Conference Brochure",
    filename: "brochure.pdf",
    filesize: "2.1 MB",
    category: "brochures",
    url: "/docs/brochure.pdf",
  },
  {
    id: 2,
    label: "Abstract / Full Paper Word Template",
    filename: "paper-template.docx",
    filesize: "450 KB",
    category: "templates",
    url: "/docs/paper-template.docx",
  },
  {
    id: 3,
    label: "Registration & Payment Declaration Form",
    filename: "registration-form.pdf",
    filesize: "880 KB",
    category: "forms",
    url: "/docs/registration-form.pdf",
  },
];
