/**
 * Room tariffs per night (₹, before GST). Update prices here only —
 * the gallery, room pages and booking forms all read from this file.
 */
type HotelId = "erattupetta" | "poonjar";

const ROOM_RATES: Record<HotelId, Record<string, number>> = {
    erattupetta: {
        "Executive room": 2500,
        "Deluxe room": 2000,
        "Standard room": 1500, // Standard AC
        "non AC double room": 1200,
        "Non AC Single Room": 800,
    },
    poonjar: {
        "Deluxe room": 2000,
        "Standard room": 1500,
        "non AC double room": 1200,
    },
};

/** Nightly rate for a room category, or null if it has no price set. */
export function getRoomRate(hotelId: HotelId, category: string | null | undefined): number | null {
    if (!category) return null;
    return ROOM_RATES[hotelId]?.[category] ?? null;
}

/** 2500 -> "₹2,500" */
export function formatINR(amount: number): string {
    return `₹${amount.toLocaleString("en-IN")}`;
}

/** Whole nights between two yyyy-mm-dd dates; 0 if missing or not after check-in. */
export function nightsBetween(checkIn: string, checkOut: string): number {
    if (!checkIn || !checkOut) return 0;
    const toUTC = (d: string) => {
        const [y, m, day] = d.split("-").map(Number);
        return Date.UTC(y, m - 1, day); // UTC avoids daylight-saving off-by-one
    };
    const nights = Math.round((toUTC(checkOut) - toUTC(checkIn)) / 86_400_000);
    return nights > 0 ? nights : 0;
}

/** One-line summary used in the WhatsApp message and email. */
export function priceSummaryText(rate: number | null, nights: number): string {
    if (rate === null) return "";
    if (nights === 0) return `${formatINR(rate)} + GST per night`;
    return `${formatINR(rate)} × ${nights} night${nights === 1 ? "" : "s"} = ${formatINR(rate * nights)} + GST`;
}
