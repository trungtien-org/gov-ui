import type * as React from "react";

export interface ShowcaseEntry {
  slug: string;
  titleVi: string;
  titleEn: string;
  groupVi: string;
  groupEn: string;
  descriptionVi: string;
  descriptionEn: string;
  kind: "ui" | "block" | "studio" | "template";
  wide?: boolean;
  code: string;
  render: (locale?: "vi" | "en") => React.ReactNode;
}
