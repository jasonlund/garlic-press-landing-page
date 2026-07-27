import { sections } from '@/components/v9/copy';
import { frontier } from '@/content/concepts';
import { product } from '@/content/press';

/**
 * The cut-out coupon. Dashed on all four sides with a dashed scissor line and
 * instruction above it, exactly as a period handbill would print the thing it
 * expected you to take a blade to.
 */
export function Coupon() {
    return (
        <section className="py-12 text-center sm:py-16">
            <div className="mx-auto max-w-[68ch] px-5 sm:px-10">
                <p className="border-t border-dashed border-ink/60 pt-3 text-base/6 tracking-[0.22em] text-ink/75 sm:text-sm/6">
                    {sections.coupon.label}
                </p>

                <div className="mt-6 border-2 border-dashed border-ink bg-paper-100 p-6 sm:p-10">
                    <h2 className="mx-auto max-w-[24ch] font-frontier text-[clamp(1.75rem,6vw,3rem)]/[1.1] text-balance text-ink">
                        {sections.coupon.title}
                    </h2>

                    <p className="mx-auto mt-6 border border-ink px-4 py-3 text-2xl/8 tracking-[0.3em] text-navy-900 tabular-nums sm:text-xl/7">
                        {product.promoCode}
                    </p>

                    <p className="mx-auto mt-6 max-w-[48ch] text-base/7 text-pretty text-ink sm:text-sm/6">
                        {frontier.coupon}
                    </p>

                    <p className="mx-auto mt-3 max-w-[48ch] text-base/6 tracking-[0.14em] text-pretty text-ink/70 sm:text-sm/6">
                        {frontier.couponNote}
                    </p>
                </div>
            </div>
        </section>
    );
}
