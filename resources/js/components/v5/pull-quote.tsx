import { Media } from '@/components/media';
import { media, product, quotes } from '@/content/press';

const quote = quotes[0];

/**
 * The pull quote, sitting between the feature carousel and the spec table: the
 * features have made the functional case, this makes the case for permanence.
 *
 * It runs on sage-100 rather than a second navy band — the craft band is
 * deliberately the page's only inverted strip — which also separates the
 * sage-50 carousel above from the white spec table below.
 */
export function PullQuote() {
    return (
        <section className="bg-sage-100 py-20 sm:py-28">
            <h2 className="sr-only">In Brian&rsquo;s words</h2>

            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[7fr_5fr] lg:px-8">
                <figure>
                    <blockquote>
                        {/* No whitespace inside the paragraph — the hanging quote marks are
                            pseudo-elements pinned to the first and last characters. */}
                        <p className="relative max-w-[30ch] font-dtc-display text-3xl font-light tracking-[-0.01em] text-balance text-navy-900 before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D'] sm:text-4xl lg:text-5xl">{quote.text}</p>
                    </blockquote>

                    {/* The page's baseline row again: name left, place right, rule above. */}
                    <figcaption className="mt-10 flex items-baseline justify-between gap-6 border-t border-navy-900/15 pt-6">
                        <cite className="min-w-0 text-base/6 font-medium tracking-[-0.01em] text-navy-900 not-italic sm:text-sm/6">
                            {quote.attribution}
                        </cite>
                        <p className="shrink-0 text-base/6 tracking-[-0.01em] text-navy-900/50 sm:text-sm/6">
                            {product.city}
                        </p>
                    </figcaption>
                </figure>

                <Media
                    asset={media.heft}
                    className="aspect-square w-full rounded-[min(1vw,8px)] object-cover outline-1 -outline-offset-1 outline-black/5"
                />
            </div>
        </section>
    );
}
