import { Media } from '@/components/media';
import { RunningHead } from '@/components/v7/running-head';
import { wishbook } from '@/content/concepts';
import { features } from '@/content/press';

/**
 * The lettered callouts. `wishbook.features` carries the A–D keys and the
 * catalogue wording; the photograph for each key comes from the real product
 * media in `press.ts`, in the same order.
 */
const callouts = wishbook.features.map((entry, index) => ({ ...entry, asset: features[index] }));

export function Callouts() {
    return (
        <section id="features" aria-labelledby="features-heading" className="bg-paper-50">
            <div className="mx-auto max-w-7xl px-6 py-8 sm:py-10 lg:px-8">
                <RunningHead left="Features · Keyed to the photographs" />

                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <h2
                        id="features-heading"
                        className="max-w-[35ch] font-wishbook-condensed text-3xl font-bold uppercase text-balance sm:text-4xl"
                    >
                        Built heavy, cleans easy
                    </h2>
                    <p className="font-wishbook-condensed text-base/5 font-semibold tracking-[0.14em] text-navy-900/70 uppercase sm:text-sm/5">
                        Letters A–D refer to the photographs
                    </p>
                </div>

                <dl className="mt-6 grid gap-px border-2 border-navy-900 bg-navy-900/25 sm:grid-cols-2 lg:grid-cols-4">
                    {callouts.map((item) => (
                        <div key={item.code} className="bg-paper-50 p-4 sm:p-5">
                            <dt>
                                <Media
                                    asset={item.asset}
                                    decorative
                                    className="aspect-[4/3] w-full object-cover outline-1 -outline-offset-1 outline-black/10"
                                />

                                <div className="mt-4 flex items-start gap-3">
                                    <div className="flex size-7 shrink-0 items-center justify-center bg-navy-900 font-wishbook text-base font-black text-paper-50">
                                        {item.code}
                                    </div>
                                    <div className="min-w-0 font-wishbook-condensed text-xl/7 font-bold tracking-[0.06em] uppercase sm:text-lg/7">
                                        {item.name}
                                    </div>
                                </div>
                            </dt>

                            <dd className="mt-3 text-base/6 text-pretty text-navy-900/75 sm:text-sm/6">{item.detail}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
