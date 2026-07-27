import { Media } from '@/components/media';
import { Rule } from '@/components/v9/rule';
import { sections } from '@/components/v9/copy';
import { frontier } from '@/content/concepts';
import { media, product } from '@/content/press';

/**
 * The order block, and the sheet's only filled button — everything else that
 * leaves the page is a text link, so the barker's one instruction stays the
 * loudest thing on it after the masthead.
 */
export function OrderBlock() {
    return (
        <section id="order" className="bg-paper-100 py-12 text-center sm:py-16">
            <div className="mx-auto max-w-[68ch] px-5 sm:px-10">
                <div>
                    <p className="mx-auto max-w-[44ch] text-base/6 tracking-[0.22em] text-ink/75 sm:text-sm/6">
                        {sections.order.label}
                    </p>
                    <h2 className="mx-auto mt-5 max-w-[35ch] font-frontier text-[clamp(1.5rem,5vw,2.25rem)]/[1.15] text-balance text-ink">
                        {sections.order.title}
                    </h2>
                </div>

                <Rule weight="triple" className="mx-auto mt-8" />

                <p className="mt-8 font-frontier text-[clamp(2.5rem,11vw,5rem)]/[1] text-ink tabular-nums">
                    {frontier.price}
                </p>

                <p className="mx-auto mt-4 max-w-[44ch] text-base/6 tracking-[0.18em] text-pretty text-ink/75 sm:text-sm/6">
                    {frontier.priceNote}
                </p>

                <p className="mt-10">
                    <a
                        href={product.shopUrl}
                        className="inline-block bg-ink px-6 py-4 font-frontier text-[clamp(1.5rem,4.5vw,2rem)]/[1.2] text-paper-50 hover:bg-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
                    >
                        {frontier.cta}
                    </a>
                </p>

                <p className="mx-auto mt-6 max-w-[48ch] text-base/7 text-pretty text-ink/75 sm:text-sm/6">
                    Ask for the {product.name} by name and give the word {product.promoCode} for{' '}
                    {product.promoValue}. The offer is withdrawn after {product.promoEnds}.
                </p>

                <div className="mt-10 border border-ink p-3 sm:p-4">
                    <Media
                        asset={media.context}
                        className="aspect-16/9 w-full object-cover contrast-125 sepia"
                    />
                </div>
            </div>
        </section>
    );
}
