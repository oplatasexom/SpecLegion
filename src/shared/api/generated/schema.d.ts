export interface paths {
    "/categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getCategories"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/promo-slides": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getPromoSlides"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products/featured": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getFeaturedProducts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getProductBySlug"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products/{slug}/related": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getRelatedProducts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products/{slug}/reviews": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getProductReviews"];
        put?: never;
        post: operations["createProductReview"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getProducts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/catalog/filters": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getCatalogFilters"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/catalog/banners": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getCatalogBanners"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/catalog/description": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getCatalogDescription"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products/best-offers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getBestOffers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products/seasonal-offers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getSeasonalOffers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/products/upcoming": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getUpcomingProducts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/services": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getServices"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/newsletter/subscribe": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["subscribeToNewsletter"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/partners": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getPartners"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/blog/posts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getBlogPosts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/content/pages/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getContentPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/about": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAbout"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reviews": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getReviews"];
        put?: never;
        post: operations["createReview"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/contacts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getContacts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/contacts/message": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["sendContactMessage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/cart": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getCart"];
        put?: never;
        post: operations["addToCart"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/favorites": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getFavorites"];
        put?: never;
        post: operations["addToFavorites"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/favorites/{productId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["removeFromFavorites"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/bookmarks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getBookmarks"];
        put?: never;
        post: operations["addToBookmarks"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/bookmarks/{productId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["removeFromBookmarks"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/delivery-services": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getDeliveryServices"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/pickup-points": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getPickupPoints"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/geocode": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["geocode"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/delivery-methods": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getDeliveryMethods"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/payment-methods": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getPaymentMethods"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getProfile"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getOrders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/orders/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getOrder"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["createOrder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/reviews": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getMyReviews"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        Error: {
            code: string;
            message: string;
        };
        Money: {
            amount: number;
            currency: "RUB";
            from: boolean;
        };
        Rating: {
            value: number;
            count: number;
        };
        Badge: {
            kind: "stock" | "hit" | "recommended" | "sale" | "new" | "postpaid" | "limited";
            label: string;
        };
        Certification: {
            code: "leather" | "tn" | "mun200" | "miz" | "ns" | "nm" | "k20" | "shch20";
            label: string;
            mark: string;
            description: string;
        };
        Subcategory: {
            slug: string;
            title: string;
        };
        Category: {
            id: number;
            slug: string;
            title: string;
            icon: string;
            productCount: number;
            subcategories: components["schemas"]["Subcategory"][];
        };
        CategoryList: {
            items: components["schemas"]["Category"][];
        };
        PromoSlide: {
            id: number;
            title: string;
            image: string;
            href: string;
        };
        PromoSlideList: {
            items: components["schemas"]["PromoSlide"][];
        };
        VariantId: string;
        ProductSummary: {
            id: number;
            slug: string;
            title: string;
            variantId?: components["schemas"]["VariantId"];
            variantLabel?: string;
            variants?: components["schemas"]["VariantGroup"][];
            article: string;
            categorySlug: string;
            price: components["schemas"]["Money"];
            oldPrice?: components["schemas"]["Money"] | null;
            unit: string;
            rating: components["schemas"]["Rating"];
            badges: components["schemas"]["Badge"][];
            stockLabel?: string | null;
            images: string[];
            inStock: boolean;
            postpaid: boolean;
            weight: number | null;
            stockCount: number | null;
        };
        ProductSummaryList: {
            items: components["schemas"]["ProductSummary"][];
        };
        BestOffersPage: {
            items: components["schemas"]["ProductSummary"][];
            total: number;
            limit: number;
            offset: number;
        };
        UpcomingProduct: {
            id: number;
            kicker: string;
            article?: string | null;
            title: string;
            subtitle?: string | null;
            image: string;
            featured: boolean;
        };
        UpcomingList: {
            items: components["schemas"]["UpcomingProduct"][];
        };
        Service: {
            id: number;
            slug: string;
            title: string;
            image: string;
        };
        ServiceList: {
            items: components["schemas"]["Service"][];
        };
        Partner: {
            id: number;
            name: string;
            logo: string;
            url: string;
        };
        PartnerList: {
            items: components["schemas"]["Partner"][];
        };
        BlogPost: {
            id: number;
            category: string;
            publishedAt: string;
            title: string;
            excerpt: string;
            image: string;
            url: string;
        };
        BlogPostList: {
            channelUrl: string;
            items: components["schemas"]["BlogPost"][];
        };
        ProductPage: {
            items: components["schemas"]["ProductSummary"][];
            page: number;
            perPage: number;
            total: number;
            totalPages: number;
        };
        FilterOption: {
            value: string;
            label: string;
            count: number;
        };
        PriceRange: {
            min: number;
            max: number;
        };
        CatalogFilters: {
            price: components["schemas"]["PriceRange"];
            subcategories: components["schemas"]["FilterOption"][];
            offers: components["schemas"]["FilterOption"][];
            brands: components["schemas"]["FilterOption"][];
            availability: components["schemas"]["FilterOption"][];
            types: components["schemas"]["FilterOption"][];
        };
        CatalogBanner: {
            id: number;
            title: string;
            subtitle: string;
            image: string;
            href: string;
            certifications: components["schemas"]["Certification"][];
        };
        CatalogBannerList: {
            items: components["schemas"]["CatalogBanner"][];
        };
        CatalogAdvantage: {
            icon: string;
            title: string;
            text: string;
        };
        CatalogDescription: {
            title: string;
            offeringsTitle: string;
            offerings: string[];
            advantagesTitle: string;
            advantages: components["schemas"]["CatalogAdvantage"][];
        };
        Product: {
            id: number;
            slug: string;
            title: string;
            shortTitle?: string;
            subtitle: string;
            categorySlug: string;
            price: components["schemas"]["Money"];
            rating: components["schemas"]["Rating"];
            badges: components["schemas"]["Badge"][];
            certifications: components["schemas"]["Certification"][];
            images: string[];
            inStock: boolean;
        };
        FeaturedList: {
            items: components["schemas"]["Product"][];
        };
        Brand: {
            slug: string;
            title: string;
        };
        SpecItem: {
            label: string;
            value: string;
        };
        SpecGroup: {
            title: string;
            items: components["schemas"]["SpecItem"][];
        };
        VariantOption: {
            productTitle?: string;
            weight?: number | null;
            value: string;
            label: string;
            available: boolean;
            price?: components["schemas"]["Money"] | null;
            oldPrice?: components["schemas"]["Money"] | null;
        };
        VariantGroup: {
            code: "size" | "height" | "color" | "volume";
            title: string;
            options: components["schemas"]["VariantOption"][];
        };
        DeliveryOption: {
            icon: "pickup" | "courier" | "transport" | "invoice" | "warranty" | "exchange";
            title: string;
            note: string;
        };
        ReviewSummary: {
            value: number;
            count: number;
            distribution: {
                stars: number;
                count: number;
            }[];
        };
        ProductReview: {
            id: number;
            author: string;
            rating: number;
            publishedAt: string;
            text: string;
            pros?: string | null;
            cons?: string | null;
            verified: boolean;
        };
        ProductReviewDraft: {
            rating: number;
            text: string;
            pros?: string | null;
            cons?: string | null;
        };
        ProductReviewPage: {
            summary: components["schemas"]["ReviewSummary"];
            items: components["schemas"]["ProductReview"][];
            page: number;
            perPage: number;
            total: number;
            totalPages: number;
        };
        ProductDetail: components["schemas"]["ProductSummary"] & {
            shortTitle?: string;
            subtitle: string;
            subcategorySlug?: string | null;
            brand: components["schemas"]["Brand"];
            description: string[];
            certifications: components["schemas"]["Certification"][];
            variants: components["schemas"]["VariantGroup"][];
            specs: components["schemas"]["SpecGroup"][];
            delivery: components["schemas"]["DeliveryOption"][];
            reviews: components["schemas"]["ReviewSummary"];
        };
        ReviewAttachment: {
            name: string;
            size: number;
            contentType: string;
            url: string | null;
        };
        Review: {
            id: number;
            company: string | null;
            author: string;
            rating: number;
            publishedAt: string;
            text: string;
            attachment: components["schemas"]["ReviewAttachment"] | null;
            url?: string | null;
        };
        ReviewDraft: {
            author: string;
            company?: string | null;
            rating: number;
            text: string;
            consent: true;
            file?: string;
        };
        ReviewList: {
            items: components["schemas"]["Review"][];
            total: number;
            rating: components["schemas"]["Rating"];
        };
        AboutFact: {
            icon: string;
            label: string;
        };
        AboutCertificate: {
            icon: string;
            text: string;
        };
        About: {
            title: string;
            paragraphs: string[];
            image: string;
            detailsUrl?: string | null;
            facts: components["schemas"]["AboutFact"][];
            certificates: components["schemas"]["AboutCertificate"][];
        };
        ContentLink: {
            label: string;
            href: string;
        };
        ContentHeading: {
            type: "heading";
            text: string;
            level: 2 | 3;
        };
        ContentParagraph: {
            type: "paragraph";
            text: string;
            lead?: boolean;
            links?: components["schemas"]["ContentLink"][];
        };
        ContentListItem: {
            title?: string;
            text: string;
            links?: components["schemas"]["ContentLink"][];
            items?: {
                title?: string;
                text: string;
                links?: components["schemas"]["ContentLink"][];
            }[];
        };
        ContentList: {
            type: "list";
            ordered?: boolean;
            items: components["schemas"]["ContentListItem"][];
        };
        ContentSteps: {
            type: "steps";
            items: {
                icon: string;
                title: string;
                text: string;
                links?: components["schemas"]["ContentLink"][];
            }[];
        };
        ContentBlock: components["schemas"]["ContentHeading"] | components["schemas"]["ContentParagraph"] | components["schemas"]["ContentList"] | components["schemas"]["ContentSteps"];
        ContentPage: {
            slug: string;
            title: string;
            description: string | null;
            blocks: components["schemas"]["ContentBlock"][];
        };
        Phone: {
            phone: string;
            phoneHref: string;
            label: string | null;
        };
        Contacts: {
            phones: components["schemas"]["Phone"][];
            email: string;
            address: string;
            workingHours: string;
            lat: number;
            lon: number;
        };
        ContactMessage: {
            name: string;
            phone: string;
            email?: string | null;
            message: string;
            consent: true;
        };
        ProductRef: {
            productId: number;
        };
        CartMutation: {
            productId: number;
            variantId?: components["schemas"]["VariantId"];
            quantity: number;
        };
        CartItem: components["schemas"]["ProductSummary"] & {
            quantity: number;
        };
        Cart: {
            items: components["schemas"]["CartItem"][];
            totalCount: number;
            totalAmount: components["schemas"]["Money"];
            totalWeight: number | null;
        };
        DeliveryService: {
            code: "own" | "cdek" | "pochta" | "yandex" | "ozon";
            title: string;
            note: string;
        };
        DeliveryServiceList: {
            items: components["schemas"]["DeliveryService"][];
        };
        PickupPoint: {
            id: string;
            service: "own" | "cdek" | "pochta" | "yandex" | "ozon";
            title: string;
            address: string;
            landmark?: string;
            workingHours: string;
            lat: number;
            lon: number;
            etaDays: number;
            default: boolean;
        };
        PickupPointList: {
            items: components["schemas"]["PickupPoint"][];
        };
        GeocodePlace: {
            id: string;
            label: string;
            kind: "city" | "district" | "street";
            lat: number;
            lon: number;
        };
        GeocodePlaceList: {
            items: components["schemas"]["GeocodePlace"][];
        };
        DeliveryMethod: {
            code: "pickup" | "courier";
            title: string;
            note: string;
            price: components["schemas"]["Money"];
            freeFrom?: number;
            etaDays: number;
            icon: "pickup" | "courier";
        };
        DeliveryMethodList: {
            items: components["schemas"]["DeliveryMethod"][];
        };
        PaymentMethod: {
            code: "card" | "sbp" | "on-delivery" | "invoice";
            title: string;
            note: string;
            requiresPostpaid: boolean;
        };
        PaymentMethodList: {
            items: components["schemas"]["PaymentMethod"][];
        };
        OrderRecipient: {
            firstName: string;
            lastName: string;
            phone: string;
        };
        OrderDraft: {
            items: components["schemas"]["CartMutation"][];
            delivery: "pickup" | "courier";
            pickupPointId?: string | null;
            address?: string | null;
            payment: "card" | "sbp" | "on-delivery" | "invoice";
            recipient: components["schemas"]["OrderRecipient"];
            comment?: string | null;
        };
        OrderItem: components["schemas"]["ProductSummary"] & {
            quantity: number;
        };
        OrderStatus: "created" | "packing" | "in-transit" | "at-pickup" | "delivered" | "cancelled";
        OrderTrackingStep: {
            status: components["schemas"]["OrderStatus"];
            title: string;
            note?: string | null;
            at?: string | null;
            done: boolean;
        };
        OrderTracking: {
            trackNumber?: string | null;
            carrier?: string | null;
            steps: components["schemas"]["OrderTrackingStep"][];
        };
        Order: {
            id: string;
            number: string;
            createdAt: string;
            status: components["schemas"]["OrderStatus"];
            statusLabel: string;
            items: components["schemas"]["OrderItem"][];
            totalCount: number;
            totalAmount: components["schemas"]["Money"];
            totalWeight: number | null;
            delivery: components["schemas"]["DeliveryMethod"];
            pickupPoint?: components["schemas"]["PickupPoint"] | null;
            address?: string | null;
            payment: components["schemas"]["PaymentMethod"];
            paid?: boolean;
            recipient: components["schemas"]["OrderRecipient"];
            etaLabel?: string | null;
            tracking: components["schemas"]["OrderTracking"];
        };
        OrderList: {
            items: components["schemas"]["Order"][];
        };
        UserReview: components["schemas"]["ProductReview"] & {
            product: components["schemas"]["ProductSummary"];
        };
        UserReviewList: {
            items: components["schemas"]["UserReview"][];
        };
        Profile: {
            firstName: string;
            lastName: string;
            phone: string;
            phoneHref: string;
            email?: string;
        };
    };
    responses: {
        NotFound: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
    };
    parameters: {
        Query: string;
        Category: string;
        Subcategory: string;
        Brand: string[];
        Type: string;
        Availability: "any" | "in-stock" | "low" | "expected";
        Offer: "all" | "hit" | "recommended" | "sale" | "new";
        PriceMin: number;
        PriceMax: number;
    };
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    getCategories: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CategoryList"];
                };
            };
        };
    };
    getPromoSlides: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PromoSlideList"];
                };
            };
        };
    };
    getFeaturedProducts: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["FeaturedList"];
                };
            };
        };
    };
    getProductBySlug: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProductDetail"];
                };
            };
            404: components["responses"]["NotFound"];
        };
    };
    getRelatedProducts: {
        parameters: {
            query?: {
                kind?: "similar" | "bought-together";
                limit?: number;
            };
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProductSummaryList"];
                };
            };
            404: components["responses"]["NotFound"];
        };
    };
    getProductReviews: {
        parameters: {
            query?: {
                sort?: "new" | "rating-desc" | "rating-asc";
                page?: number;
                perPage?: number;
            };
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProductReviewPage"];
                };
            };
            404: components["responses"]["NotFound"];
        };
    };
    createProductReview: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ProductReviewDraft"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProductReview"];
                };
            };
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            404: components["responses"]["NotFound"];
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getProducts: {
        parameters: {
            query?: {
                q?: components["parameters"]["Query"];
                category?: components["parameters"]["Category"];
                subcategory?: components["parameters"]["Subcategory"];
                brand?: components["parameters"]["Brand"];
                type?: components["parameters"]["Type"];
                availability?: components["parameters"]["Availability"];
                offer?: components["parameters"]["Offer"];
                priceMin?: components["parameters"]["PriceMin"];
                priceMax?: components["parameters"]["PriceMax"];
                sort?: "popular" | "price-asc" | "price-desc" | "rating" | "new";
                ids?: number[];
                page?: number;
                perPage?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProductPage"];
                };
            };
        };
    };
    getCatalogFilters: {
        parameters: {
            query?: {
                q?: components["parameters"]["Query"];
                category?: components["parameters"]["Category"];
                subcategory?: components["parameters"]["Subcategory"];
                brand?: components["parameters"]["Brand"];
                type?: components["parameters"]["Type"];
                availability?: components["parameters"]["Availability"];
                offer?: components["parameters"]["Offer"];
                priceMin?: components["parameters"]["PriceMin"];
                priceMax?: components["parameters"]["PriceMax"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CatalogFilters"];
                };
            };
        };
    };
    getCatalogBanners: {
        parameters: {
            query?: {
                category?: components["parameters"]["Category"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CatalogBannerList"];
                };
            };
        };
    };
    getCatalogDescription: {
        parameters: {
            query?: {
                category?: components["parameters"]["Category"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CatalogDescription"];
                };
            };
        };
    };
    getBestOffers: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BestOffersPage"];
                };
            };
        };
    };
    getSeasonalOffers: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BestOffersPage"];
                };
            };
        };
    };
    getUpcomingProducts: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpcomingList"];
                };
            };
        };
    };
    getServices: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServiceList"];
                };
            };
        };
    };
    subscribeToNewsletter: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    email: string;
                };
            };
        };
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getPartners: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PartnerList"];
                };
            };
        };
    };
    getBlogPosts: {
        parameters: {
            query?: {
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BlogPostList"];
                };
            };
        };
    };
    getContentPage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                slug: "company" | "policy" | "help" | "payment" | "delivery" | "warranty";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ContentPage"];
                };
            };
            404: components["responses"]["NotFound"];
        };
    };
    getAbout: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["About"];
                };
            };
        };
    };
    getReviews: {
        parameters: {
            query?: {
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReviewList"];
                };
            };
        };
    };
    createReview: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": components["schemas"]["ReviewDraft"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Review"];
                };
            };
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getContacts: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Contacts"];
                };
            };
        };
    };
    sendContactMessage: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ContactMessage"];
            };
        };
        responses: {
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getCart: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Cart"];
                };
            };
        };
    };
    addToCart: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CartMutation"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Cart"];
                };
            };
        };
    };
    getFavorites: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProductSummaryList"];
                };
            };
        };
    };
    addToFavorites: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ProductRef"];
            };
        };
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    removeFromFavorites: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                productId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getBookmarks: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProductSummaryList"];
                };
            };
        };
    };
    addToBookmarks: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ProductRef"];
            };
        };
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    removeFromBookmarks: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                productId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getDeliveryServices: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeliveryServiceList"];
                };
            };
        };
    };
    getPickupPoints: {
        parameters: {
            query?: {
                service?: "own" | "cdek" | "pochta" | "yandex" | "ozon";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PickupPointList"];
                };
            };
        };
    };
    geocode: {
        parameters: {
            query: {
                q: string;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GeocodePlaceList"];
                };
            };
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getDeliveryMethods: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeliveryMethodList"];
                };
            };
        };
    };
    getPaymentMethods: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaymentMethodList"];
                };
            };
        };
    };
    getProfile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Profile"];
                };
            };
        };
    };
    getOrders: {
        parameters: {
            query?: {
                status?: "active" | "completed";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrderList"];
                };
            };
        };
    };
    getOrder: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Order"];
                };
            };
            404: components["responses"]["NotFound"];
        };
    };
    createOrder: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OrderDraft"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Order"];
                };
            };
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getMyReviews: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserReviewList"];
                };
            };
        };
    };
}
