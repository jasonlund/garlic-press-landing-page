import { Media } from '@/components/media';
import { PeaceWishbook } from '@/components/peace';
import { Button } from '@/components/v7/button';
import { Price } from '@/components/v7/price';
import { RunningHead } from '@/components/v7/running-head';
import { wishbook } from '@/content/concepts';
import { greeting, media, product } from '@/content/press';

/** Catalogue shorthand facts that sit under the hero photograph. */
const tags = ['NO PLASTIC', '2 BASKETS', '4 CLOVES', 'DISHWASHER SAFE'];

/**
 * The lead product cell. Photograph at the left, selling copy and the boxed
 * price badge at the right — price larger than the name, as the era demanded.
 */
export function HeroCell() {
    return (
        <section id="the-press" aria-labelledby="hero-heading" className="bg-paper-50">
            <div className="mx-auto max-w-7xl px-6 py-8 sm:py-10 lg:px-8">
                <RunningHead left="Housewares · Garlic presses" />

                {/*
                 * The page saying hello, set as a catalogue banner line rather than a
                 * second eyebrow: Archivo 900 sits a register above the condensed caps
                 * the cell's kicker uses, so the two never read as stacked eyebrows.
                 */}
                <div className="mt-5 flex items-center gap-3 sm:gap-4">
                    <PeaceWishbook className="h-7 w-auto text-navy-900 sm:h-9" />
                    <p className="font-wishbook text-2xl font-black tracking-[0.1em] uppercase sm:text-3xl">
                        {greeting.byIteration.v7}
                    </p>
                </div>

                <div className="mt-5 grid gap-px border-2 border-navy-900 bg-navy-900/25 lg:grid-cols-12">
                    <div className="bg-newsprint p-5 sm:p-8 lg:col-span-7">
                        <Media
                            asset={media.product}
                            decorative
                            className="aspect-[4/3] w-full object-contain outline-1 -outline-offset-1 outline-black/10"
                        />

                        <p className="mt-5 font-wishbook-condensed text-base/5 font-semibold tracking-[0.14em] text-navy-900/70 uppercase sm:text-sm/5">
                            Shown with both baskets · {wishbook.catalogNo}
                        </p>

                        <ul role="list" className="mt-4 flex flex-wrap gap-2">
                            {tags.map((tag) => (
                                <li
                                    key={tag}
                                    className="border border-navy-900 px-2 py-1 font-wishbook-condensed text-base/4 font-bold tracking-[0.1em] uppercase sm:text-sm/4"
                                >
                                    {tag}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-paper-50 p-5 sm:p-8 lg:col-span-5">
                        <p className="font-wishbook-condensed text-base/5 font-semibold tracking-[0.16em] text-navy-900/70 uppercase sm:text-sm/5">
                            {wishbook.kicker}
                        </p>

                        <h1
                            id="hero-heading"
                            className="mt-3 max-w-[30ch] font-wishbook-condensed text-4xl font-bold uppercase text-balance sm:text-5xl"
                        >
                            {wishbook.headline}
                        </h1>

                        <p className="mt-4 max-w-[56ch] text-base/6 text-pretty text-navy-900/80 sm:text-sm/6">
                            {wishbook.blurb}
                        </p>

                        <div className="mt-6 border-2 border-navy-900 bg-sage-100 p-4">
                            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
                                <Price />
                                <p className="font-wishbook-condensed text-base/5 font-bold tracking-[0.16em] uppercase sm:text-sm/5">
                                    {wishbook.priceNote}
                                </p>
                            </div>

                            <p className="mt-3 border-t border-navy-900/25 pt-3 font-wishbook-condensed text-base/5 font-semibold tracking-[0.12em] uppercase sm:text-sm/5">
                                {wishbook.orderLine}
                            </p>
                        </div>

                        <Button href={product.shopUrl} className="mt-5 w-full">
                            Order this item
                        </Button>

                        <p className="mt-4 font-wishbook-condensed text-base/5 font-semibold tracking-[0.12em] uppercase sm:text-sm/5">
                            {wishbook.guarantee}
                        </p>

                        <p className="mt-2 max-w-[56ch] text-base/6 text-pretty text-navy-900/70 sm:text-sm/6">
                            Deduct {product.promoValue} with code {product.promoCode} through {product.promoEnds}.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
