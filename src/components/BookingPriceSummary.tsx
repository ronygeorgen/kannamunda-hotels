import { formatINR } from "@/lib/roomRates";
import { cn } from "@/lib/utils";

interface BookingPriceSummaryProps {
    rate: number | null;
    nights: number;
    className?: string;
}

/** Live price breakdown for the booking forms: rate × nights = total + GST. */
export function BookingPriceSummary({ rate, nights, className }: BookingPriceSummaryProps) {
    if (rate === null) {
        return (
            <div className={cn("rounded-2xl border border-dashed border-cream-deep px-5 py-4 text-sm text-gray-500", className)}>
                Select a room type to see the price.
            </div>
        );
    }

    return (
        <div className={cn("rounded-2xl border border-primary/20 bg-primary/5 px-5 py-4", className)}>
            <div className="flex items-baseline justify-between gap-4 text-sm text-ink/80">
                <span>Room rate</span>
                <span className="font-semibold text-ink">
                    {formatINR(rate)} <span className="text-xs font-normal text-gray-500">+ GST / night</span>
                </span>
            </div>
            {nights > 0 ? (
                <>
                    <div className="mt-2 flex items-baseline justify-between gap-4 text-sm text-ink/80">
                        <span>
                            {formatINR(rate)} × {nights} night{nights === 1 ? "" : "s"}
                        </span>
                        <span>{formatINR(rate * nights)}</span>
                    </div>
                    <div className="mt-3 pt-3 border-t border-primary/15 flex items-baseline justify-between gap-4">
                        <span className="text-xs uppercase tracking-widest font-bold text-primary">Total</span>
                        <span className="text-xl font-serif text-ink">
                            {formatINR(rate * nights)} <span className="text-xs font-sans text-gray-500">+ GST</span>
                        </span>
                    </div>
                </>
            ) : (
                <p className="mt-2 text-xs text-gray-500">Pick your check-in and check-out dates to see the total.</p>
            )}
        </div>
    );
}
