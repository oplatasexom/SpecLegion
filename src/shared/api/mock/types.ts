import type {
  Certification,
  ProductSummary,
  SpecGroup,
  VariantGroup,
} from "@/shared/api/types";

export type CuratedDetail = {
  shortTitle?: string;
  subtitle: string;
  description: string[];
  certifications: Certification[];
  variants?: VariantGroup[];
  specs?: SpecGroup[];
};

export type BannerCopy = { title: string; subtitle: string };

export type MockProduct = ProductSummary & {
  brand: string;
  type: string;
  availability: "in-stock" | "low" | "expected";
  popularity: number;
  addedAt: number;
  subcategory: string | null;
  detail?: CuratedDetail;
  hero?: boolean;
  banner?: BannerCopy;
};
