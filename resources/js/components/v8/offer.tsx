import { ActLabel, Shout } from '@/components/v8/display';
import { OrderButton } from '@/components/v8/order-cta';
import { infomercial } from '@/content/concepts';
import { product } from '@/content/press';

/**
 * The close. Price in a starburst, deadline on a tipped banner, and the page's
 * single filled button under both.
 *
 * The starburst is two squares rotated against each other rather than drawn
 * artwork — an eight-pointed burst with no SVG in it.
 */
export function Offer() {
    return (
        <section id="offer" aria-labelledby="offer-title" className="overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
            <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
                <ActLabel className="text-white/60">The offer</ActLabel>

                <Shout as="h2" id="offer-title" className="mx-auto mt-6 max-w-[20ch]">
                    Order yours today!
                </Shout>

                <p className="mx-auto mt-8 max-w-[48ch] text-xl/8 text-pretty text-white/80 sm:text-lg/7">
                    {infomercial.offerNote}
                </p>

                <div className="relative mx-auto mt-16 size-64 sm:size-72">
                    <span aria-hidden="true" className="absolute inset-0 rotate-12 bg-white" />
                    <span aria-hidden="true" className="absolute inset-0 -rotate-12 bg-white" />

                    <p className="absolute inset-0 flex items-center justify-center px-6 font-infomercial text-[clamp(2rem,7vw,3rem)]/[0.95] uppercase text-navy-900 tabular-nums">
                        {infomercial.offer}
                    </p>
                </div>

                <div className="-mx-8 mt-16 rotate-2 bg-white py-4">
                    <p className="px-6 font-infomercial text-[clamp(1.5rem,5vw,2.5rem)]/[0.95] uppercase text-navy-900 tabular-nums">
                        {infomercial.urgency} &mdash; {infomercial.cta}!
                    </p>
                </div>

                <div className="mt-16 flex flex-col items-center gap-5">
                    <OrderButton href={product.shopUrl}>{infomercial.cta}</OrderButton>

                    <p className="text-xl/7 uppercase text-white/70 sm:text-lg/6">{infomercial.ctaSub}</p>
                </div>

                <p className="mx-auto mt-16 max-w-[56ch] text-lg/7 text-pretty text-white/60 sm:text-base/6">
                    The pitch on this page is invented. The press, the {product.price} price, the {product.promoCode}{' '}
                    code and the {product.promoEnds} deadline are real.
                </p>
            </div>
        </section>
    );
}
