export type HotelId = "erattupetta" | "poonjar";

export interface HotelConfig {
    id: HotelId;
    name: string;
    fullName: string;
    tagline: string;
    location: string;
    address: string;
    phones: string[];
    email?: string;
    mapQuery: string;
    heroImage: string;
    heroImageMobile: string;
    /** CSS object-position keeping the building in frame when the hero crops */
    heroPosition: string;
    heroPositionMobile: string;
    galleryHeroImage: string;
    galleryHeroPosition: string;
    amenitiesHeroImage: string;
    amenitiesHeroPosition: string;
    aboutImage: string;
    aboutHeroImage: string;
    aboutHeroImageMobile: string;
    aboutHeroPosition: string;
    aboutHeroPositionMobile: string;
    aboutImageRight: string;
    aboutImageRightPosition: string;
    basePath: string;
    /** Image folder prefix used for gallery, amenities, etc. */
    imagePrefix: string;
}

export const HOTELS: Record<HotelId, HotelConfig> = {
    erattupetta: {
        id: "erattupetta",
        name: "Erattupetta",
        fullName: "Kannamundayil Residency — Erattupetta",
        tagline: "Erattupetta • Kottayam • Kerala",
        location: "Erattupetta, Kottayam",
        address: "Kannamundayil Arcade, Pala Road, Erattupetta, Kerala — 686 121",
        phones: ["+91 94471 31750", "+91 94471 89362"],
        email: "info@kannamundaresidency.com",
        mapQuery: "Kannnamundayil+Arcade+Pala+Road+Erattupetta+Kerala",
        heroImage: "/Erattupetta/erattupetta-gallery/FACADE/kannamundayil-arcade-residency-erattupetta.webp",
        heroImageMobile: "/Erattupetta/erattupetta-gallery/FACADE/kannamundayil-arcade-residency-erattupetta.webp",
        heroPosition: "center center",
        heroPositionMobile: "55% center",
        galleryHeroImage: "/Erattupetta/erattupetta-executive-room/ABSM-15.webp",
        galleryHeroPosition: "40% 70%",
        amenitiesHeroImage: "/Erattupetta/erattupetta-deluxe-room/ROOM7/ABSM-38.webp",
        amenitiesHeroPosition: "center 55%",
        aboutImage: "/Erattupetta/erattupetta-gallery/FACADE/kannamundayil-arcade-residency-erattupetta.webp",
        aboutHeroImage: "/Erattupetta/erattupetta-gallery/FACADE/kannamundayil-arcade-exterior-erattupetta.webp",
        aboutHeroImageMobile: "/Erattupetta/erattupetta-gallery/FACADE/kannamundayil-arcade-exterior-erattupetta.webp",
        aboutHeroPosition: "center center",
        aboutHeroPositionMobile: "52% center",
        aboutImageRight: "/Erattupetta/erattupetta-gallery/FACADE/kannamundayil-arcade-exterior-erattupetta.webp",
        aboutImageRightPosition: "52% center",
        basePath: "/erattupetta-hotel",
        imagePrefix: "Erattupetta/erattupetta",
    },
    poonjar: {
        id: "poonjar",
        name: "Poonjar",
        fullName: "Kannamundayil Residency — Poonjar",
        tagline: "Poonjar • Kottayam • Kerala",
        location: "Poonjar, Kottayam",
        address: "Kannamundayil Arcade, Opp. CMI Church, Poonjar, Kerala",
        phones: ["+91 94471 07950", "+91 94471 89362"],
        mapQuery: "Kannamundayil+Residency+Poonjar+Kerala",
        heroImage: "/Poonjar/poonjar-gallery/FACADE/kannamundayil-arcade-facade-wide-poonjar.webp",
        heroImageMobile: "/Poonjar/poonjar-gallery/FACADE/kannamundayil-arcade-facade-wide-poonjar.webp",
        heroPosition: "center center",
        heroPositionMobile: "55% center",
        galleryHeroImage: "/Poonjar/poonjar-standard-room/ROOM2/ABSM-78.webp",
        galleryHeroPosition: "55% 60%",
        amenitiesHeroImage: "/Poonjar/poonjar-deluxe-room/ROOM1/ABSM-85.webp",
        amenitiesHeroPosition: "center 55%",
        aboutImage: "/Poonjar/poonjar-gallery/FACADE/kannamundayil-arcade-facade-wide-poonjar.webp",
        aboutHeroImage: "/Poonjar/poonjar-gallery/FACADE/kannamundayil-arcade-facade-poonjar.webp",
        aboutHeroImageMobile: "/Poonjar/poonjar-gallery/FACADE/kannamundayil-arcade-facade-poonjar.webp",
        aboutHeroPosition: "center center",
        aboutHeroPositionMobile: "60% center",
        aboutImageRight: "/Poonjar/poonjar-gallery/FACADE/kannamundayil-arcade-facade-poonjar.webp",
        aboutImageRightPosition: "60% center",
        basePath: "/poonjar-hotel",
        imagePrefix: "Poonjar/poonjar",
    },
};
