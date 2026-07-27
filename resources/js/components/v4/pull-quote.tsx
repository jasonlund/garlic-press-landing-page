import { product, quotes } from '@/content/press';

/** The heft line. It carries the section alone — no image, no numbers. */
const quote = quotes[0];

/**
 * The quietest section on the page: a structural label, one short quote and a
 * great deal of air. Hierarchy is size and colour only — the quote is the only
 * full-strength navy on the band, the label and attribution stay at 13px.
 */
export function PullQuote() {
    return (
        <section className="py-24 sm:py-32 lg:py-48">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-3 lg:gap-x-16">
                    <h2 className="text-sm tracking-[0.1em] text-navy-900/45 uppercase sm:text-[0.8125rem]">
                        In the hand
                    </h2>

                    <figure className="lg:col-span-2">
                        <blockquote className="max-w-[40ch] text-xl tracking-tight text-pretty text-navy-900 sm:text-2xl">
                            <p className="relative before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D']">{quote.text}</p>
                        </blockquote>

                        <figcaption className="mt-10 text-sm text-navy-900/45 sm:text-[0.8125rem]">
                            <cite className="not-italic">{quote.attribution}</cite> &middot;{' '}
                            {product.city}
                        </figcaption>
                    </figure>
                </div>
            </div>
        </section>
    );
}
