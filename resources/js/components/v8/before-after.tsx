import type { MediaAsset } from '@/components/media';
import { Media } from '@/components/media';
import { ActLabel, Shout } from '@/components/v8/display';
import { infomercial } from '@/content/concepts';
import { media, whyAPress } from '@/content/press';

interface Panel {
    label: string;
    /** The figure, in the format's own spelling of `whyAPress.*.value`. */
    value: string;
    /** Brian's own name for the state, verbatim. */
    term: string;
    body: string;
    asset: MediaAsset;
    /** The before side is drained; the after side is left alone. */
    muted: boolean;
}

const panels: Panel[] = [
    {
        label: infomercial.beforeLabel,
        value: infomercial.beforeValue,
        term: whyAPress.knife.label,
        body: 'A knife, a board, and a clove that sticks to both. Then the washing up.',
        asset: media.story,
        muted: true,
    },
    {
        label: infomercial.afterLabel,
        value: infomercial.afterValue,
        term: whyAPress.press.label,
        body: 'Load four cloves. Squeeze once. Lift the basket out and rinse it.',
        asset: media.capacity,
        muted: false,
    },
];

/** 240 s against 10 s. Derived, never eyeballed. */
const factor = Math.round(whyAPress.knife.seconds / whyAPress.press.seconds);

/**
 * The split. Grayscale on the left, full colour on the right, the same two
 * figures the launch video gives — four minutes of drudgery against ten seconds
 * of the other thing.
 */
export function BeforeAfter() {
    return (
        <section id="before-after" aria-labelledby="before-after-title" className="bg-navy-900 py-20 text-white sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <ActLabel className="text-white/60">See the difference</ActLabel>

                <Shout as="h2" id="before-after-title" className="mt-6 max-w-[20ch]">
                    {factor} times faster. Watch!
                </Shout>

                <p className="mt-8 max-w-[48ch] text-xl/8 text-pretty text-white/80 sm:text-lg/7">
                    {whyAPress.payoff}
                </p>

                <dl className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
                    {panels.map((panel) => (
                        <div key={panel.label}>
                            <dt className="font-infomercial text-3xl/8 uppercase sm:text-2xl/7">
                                {panel.label} &middot; {panel.term}
                            </dt>

                            <dd className="mt-5">
                                <Media
                                    asset={panel.asset}
                                    className={
                                        panel.muted
                                            ? 'aspect-4/3 w-full object-cover brightness-90 contrast-125 grayscale outline-1 -outline-offset-1 outline-white/10'
                                            : 'aspect-4/3 w-full object-cover outline-1 -outline-offset-1 outline-white/10'
                                    }
                                />

                                <p
                                    className={
                                        panel.muted
                                            ? 'mt-6 font-infomercial text-[clamp(2.5rem,9vw,4rem)]/[0.95] uppercase text-white/50 tabular-nums'
                                            : 'mt-6 font-infomercial text-[clamp(2.5rem,9vw,4rem)]/[0.95] uppercase text-white tabular-nums'
                                    }
                                >
                                    {panel.value}
                                </p>

                                <p className="mt-4 max-w-[48ch] text-xl/8 font-normal text-pretty text-white/70 sm:text-lg/7">
                                    {panel.body}
                                </p>
                            </dd>
                        </div>
                    ))}
                </dl>

                <p className="mt-10 text-lg/7 text-white/50 sm:text-base/6">
                    Timings are the ones quoted by {whyAPress.attribution}. Everything else on this page is invented
                    for the format.
                </p>
            </div>
        </section>
    );
}
