import { useRef } from 'react';

import { Media } from '@/components/media';
import { features, headlines } from '@/content/press';

/**
 * The numbered feature row: small muted numeral, 18px label eight pixels away, a
 * single hairline running the full width beneath the whole row, and the paging
 * arrows sitting on that hairline at the right-hand end.
 */
export function FeatureCarousel() {
    const scroller = useRef<HTMLDListElement>(null);

    const page = (direction: -1 | 1) => {
        const element = scroller.current;

        if (!element) {
            return;
        }

        const first = element.firstElementChild;
        const step = first instanceof HTMLElement ? first.offsetWidth + 48 : element.clientWidth;

        element.scrollBy({ left: direction * step, behavior: 'smooth' });
    };

    return (
        <section id="features" className="bg-sage-50 py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <h2 className="max-w-[30ch] font-dtc-display text-4xl font-light tracking-[-0.01em] text-balance text-navy-900 sm:text-5xl">
                    {headlines.featuresTitle}
                </h2>

                <dl
                    ref={scroller}
                    className="mt-12 flex snap-x snap-mandatory gap-12 overflow-x-auto pb-10 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {features.map((feature) => (
                        <div
                            key={feature.index}
                            className="w-4/5 shrink-0 snap-start sm:w-[calc((100%-3rem)/2)] lg:w-[calc((100%-6rem)/3)]"
                        >
                            <Media
                                asset={feature}
                                className="aspect-4/3 w-full rounded-[min(1vw,8px)] object-cover outline-1 -outline-offset-1 outline-black/5"
                            />

                            <dt className="mt-6 flex items-baseline gap-2 tracking-[-0.01em]">
                                <p className="shrink-0 text-base/6 text-navy-900/40 tabular-nums sm:text-sm/6">
                                    {feature.index}
                                </p>
                                <p className="min-w-0 text-lg/7 font-medium text-navy-900">{feature.name}</p>
                            </dt>

                            <dd className="mt-2 max-w-[48ch] text-base/7 tracking-[-0.01em] text-pretty text-navy-900/60 sm:text-sm/6">
                                {feature.description}
                            </dd>
                        </div>
                    ))}
                </dl>

                <div className="relative border-t border-navy-900/15">
                    <div className="absolute top-0 right-0 flex -translate-y-1/2 items-center gap-3 bg-sage-50 pl-5">
                        <button
                            type="button"
                            onClick={() => page(-1)}
                            className="relative flex size-10 items-center justify-center rounded-sm bg-sage-50 text-lg text-navy-900 outline-1 -outline-offset-1 outline-navy-900/25 hover:bg-navy-900/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
                        >
                            <span className="sr-only">Previous feature</span>
                            <span aria-hidden="true">&larr;</span>
                            <span
                                aria-hidden="true"
                                className="absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2 pointer-fine:hidden"
                            />
                        </button>

                        <button
                            type="button"
                            onClick={() => page(1)}
                            className="relative flex size-10 items-center justify-center rounded-sm bg-sage-50 text-lg text-navy-900 outline-1 -outline-offset-1 outline-navy-900/25 hover:bg-navy-900/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
                        >
                            <span className="sr-only">Next feature</span>
                            <span aria-hidden="true">&rarr;</span>
                            <span
                                aria-hidden="true"
                                className="absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2 pointer-fine:hidden"
                            />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
