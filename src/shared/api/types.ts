import type { components, operations } from "./generated/schema";

type Schemas = components["schemas"];

export type Money = Schemas["Money"];
export type Rating = Schemas["Rating"];
export type Badge = Schemas["Badge"];
export type BadgeKind = Badge["kind"];
export type Certification = Schemas["Certification"];
export type CertificationCode = Certification["code"];

export type Category = Schemas["Category"];
export type PromoSlide = Schemas["PromoSlide"];

export type Product = Schemas["Product"];
export type ProductSummary = Schemas["ProductSummary"];
export type ProductPage = Schemas["ProductPage"];

export type ProductDetail = Schemas["ProductDetail"];
export type SpecGroup = Schemas["SpecGroup"];
export type VariantGroup = Schemas["VariantGroup"];
export type VariantOption = Schemas["VariantOption"];
export type DeliveryOption = Schemas["DeliveryOption"];
export type DeliveryIcon = DeliveryOption["icon"];
export type ProductReview = Schemas["ProductReview"];
export type ProductReviewDraft = Schemas["ProductReviewDraft"];
export type ProductReviewPage = Schemas["ProductReviewPage"];
export type ReviewSummary = Schemas["ReviewSummary"];

export type ReviewSort = NonNullable<
  NonNullable<operations["getProductReviews"]["parameters"]["query"]>["sort"]
>;

export type RelatedKind = NonNullable<
  NonNullable<operations["getRelatedProducts"]["parameters"]["query"]>["kind"]
>;

export type Partner = Schemas["Partner"];
export type BlogPost = Schemas["BlogPost"];
export type About = Schemas["About"];
export type Service = Schemas["Service"];

export type Review = Schemas["Review"];
export type ReviewDraft = Schemas["ReviewDraft"];
export type ReviewAttachment = Schemas["ReviewAttachment"];
export type ReviewList = Schemas["ReviewList"];

export type Contacts = Schemas["Contacts"];
export type ContactMessage = Schemas["ContactMessage"];
export type CartMutation = Schemas["CartMutation"];

export type ContentPage = Schemas["ContentPage"];
export type ContentBlock = Schemas["ContentBlock"];
export type ContentLink = Schemas["ContentLink"];
export type ContentListItem = Schemas["ContentListItem"];
export type ContentSteps = Schemas["ContentSteps"];

export type ContentPageSlug =
  operations["getContentPage"]["parameters"]["path"]["slug"];

export type PickupPoint = Schemas["PickupPoint"];
export type GeocodePlace = Schemas["GeocodePlace"];
export type GeocodeKind = GeocodePlace["kind"];
export type DeliveryService = Schemas["DeliveryService"];
export type DeliveryServiceCode = DeliveryService["code"];
export type DeliveryMethod = Schemas["DeliveryMethod"];
export type PaymentMethod = Schemas["PaymentMethod"];

export type Profile = Schemas["Profile"];

export type Order = Schemas["Order"];
export type OrderItem = Schemas["OrderItem"];
export type OrderStatus = Schemas["OrderStatus"];
export type OrderTracking = Schemas["OrderTracking"];
export type OrderTrackingStep = Schemas["OrderTrackingStep"];
export type OrderDraft = Schemas["OrderDraft"];

export type UserReview = Schemas["UserReview"];

export type OrderFilter = NonNullable<
  NonNullable<operations["getOrders"]["parameters"]["query"]>["status"]
>;

export type FilterOption = Schemas["FilterOption"];
export type PriceRange = Schemas["PriceRange"];
export type CatalogFilters = Schemas["CatalogFilters"];
export type CatalogBanner = Schemas["CatalogBanner"];
export type CatalogDescription = Schemas["CatalogDescription"];

export type CatalogQuery = NonNullable<
  operations["getProducts"]["parameters"]["query"]
>;
