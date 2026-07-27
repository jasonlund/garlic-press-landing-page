import { Media } from '@/components/media';
import { baskets, headlines } from '@/content/press';

/**
 * The graduated ladder: both baskets sit on one shared baseline at different
 * scales, each with a centred stack of specifications beneath it.
 */
export function BasketLadder() {
    return (
        <section id="baskets" className="bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <h2 className="max-w-[30ch] font-dtc-display text-4xl font-light tracking-[-0.01em] text-balance text-navy-900 sm:text-5xl">
                    {headlines.basketsTitle}
                </h2>
                <p className="mt-6 max-w-[48ch] text-lg/8 tracking-[-0.01em] text-pretty text-navy-900/70 sm:text-base/7">
                    {headlines.basketsSub}
                </p>

                <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2">
                    {baskets.map((basket, index) => (
                        <div key={basket.name}>
                            {/* Both columns reserve one box of identical height and the
                                smaller cutout sits on its floor, so the pair steps down in
                                scale off a shared baseline and the two captions still start
                                on the same line — no hole beneath the small one. */}
                            <div className="flex w-full items-end sm:aspect-square">
                                <Media
                                    asset={basket}
                                    decorative
                                    className={`aspect-square rounded-[min(1vw,8px)] object-cover outline-1 -outline-offset-1 outline-black/5 ${
                                        index === 0 ? 'mx-auto w-[88%]' : 'w-full'
                                    }`}
                                />
                            </div>

                            <div className="mt-8 border-t border-navy-900/15 pt-6 text-center">
                                <p className="text-base/6 tracking-[-0.01em] text-navy-900/40 tabular-nums sm:text-sm/6">
                                    {basket.index}
                                </p>

                                <dl className="mt-3 flex flex-col items-center gap-2">
                                    <dt className="text-lg/7 font-medium tracking-[-0.01em] text-navy-900">
                                        {basket.name}
                                    </dt>
                                    <dd className="max-w-[40ch] text-base/7 tracking-[-0.01em] text-pretty text-navy-900/70 sm:text-sm/6">
                                        {basket.description}
                                    </dd>
                                    <dd className="text-base/6 tracking-[-0.01em] text-navy-900/50 sm:text-sm/6">
                                        {basket.short}
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
