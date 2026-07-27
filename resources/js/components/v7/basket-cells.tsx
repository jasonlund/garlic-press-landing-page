import { Media } from '@/components/media';
import { RunningHead } from '@/components/v7/running-head';
import { baskets } from '@/content/press';

/**
 * Both baskets ship in the box, so the catalogue lists them as a supplied pair
 * rather than an option — the "specify" line is a period tic, not a choice.
 */
export function BasketCells() {
    return (
        <section id="baskets" aria-labelledby="baskets-heading" className="bg-paper-50">
            <div className="mx-auto max-w-7xl px-6 py-8 sm:py-10 lg:px-8">
                <RunningHead left="Baskets · Supplied in pairs" />

                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <h2
                        id="baskets-heading"
                        className="max-w-[35ch] font-wishbook-condensed text-3xl font-bold uppercase text-balance sm:text-4xl"
                    >
                        Two baskets, no extra charge
                    </h2>
                    <p className="font-wishbook-condensed text-base/5 font-semibold tracking-[0.14em] text-navy-900/70 uppercase sm:text-sm/5">
                        Both included with every press
                    </p>
                </div>

                <dl className="mt-6 grid gap-px border-2 border-navy-900 bg-navy-900/25 sm:grid-cols-2">
                    {baskets.map((basket) => (
                        <div key={basket.index} className="bg-paper-50 p-4 sm:p-5">
                            <dt>
                                <Media
                                    asset={basket}
                                    decorative
                                    className="aspect-[3/2] w-full object-cover outline-1 -outline-offset-1 outline-black/10"
                                />

                                <div className="mt-4 flex items-start gap-3">
                                    <div className="flex size-7 shrink-0 items-center justify-center bg-navy-900 font-wishbook text-base font-black text-paper-50 tabular-nums">
                                        {basket.index}
                                    </div>
                                    <div className="min-w-0 font-wishbook-condensed text-xl/7 font-bold tracking-[0.06em] uppercase sm:text-lg/7">
                                        {basket.name}
                                    </div>
                                </div>
                            </dt>

                            <dd className="mt-3 text-base/6 text-pretty text-navy-900/75 sm:text-sm/6">
                                {basket.description}
                            </dd>

                            <dd className="mt-3 border-t border-navy-900/25 pt-3 font-wishbook-condensed text-base/5 font-semibold tracking-[0.14em] text-navy-900/70 uppercase sm:text-sm/5">
                                Specify basket no. {basket.index} · {basket.short}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
