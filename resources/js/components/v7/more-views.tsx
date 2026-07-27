import { Media } from '@/components/media';
import { RunningHead } from '@/components/v7/running-head';
import { media } from '@/content/press';

/**
 * The dense plate. Six small cells packed tight with hairline rules between —
 * the information-rich block that a wishbook spread is really made of.
 */
const views = [
    { id: 'in-use', asset: media.story, caption: 'In use · Walnut board' },
    { id: 'heft', asset: media.heft, caption: 'Heft · Set into the palm' },
    { id: 'hinges', asset: media.hinges, caption: 'Riveted pivot and hinge' },
    { id: 'cleaning', asset: media.cleaning, caption: 'Basket under running water' },
    { id: 'context', asset: media.context, caption: 'Held in both hands' },
    { id: 'pair', asset: media.baskets, caption: 'Both baskets, side by side' },
];

export function MoreViews() {
    return (
        <section aria-labelledby="views-heading" className="bg-paper-50">
            <div className="mx-auto max-w-7xl px-6 py-8 sm:py-10 lg:px-8">
                <RunningHead left="Additional views · Same item" />

                <h2
                    id="views-heading"
                    className="mt-6 max-w-[35ch] font-wishbook-condensed text-3xl font-bold uppercase text-balance sm:text-4xl"
                >
                    The press, from every side
                </h2>

                <ul role="list" className="mt-6 grid grid-cols-2 gap-px border-2 border-navy-900 bg-navy-900/25 sm:grid-cols-3">
                    {views.map((view) => (
                        <li key={view.id} className="bg-newsprint p-3 sm:p-4">
                            <Media
                                asset={view.asset}
                                decorative
                                className="aspect-square w-full object-cover outline-1 -outline-offset-1 outline-black/10"
                            />
                            <p className="mt-3 font-wishbook-condensed text-base/5 font-semibold tracking-[0.12em] uppercase sm:text-sm/5">
                                {view.caption}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
