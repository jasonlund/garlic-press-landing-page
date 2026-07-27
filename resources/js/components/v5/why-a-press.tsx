import { whyAPress } from '@/content/press';

/**
 * The question upstream of every feature on the page: why own a garlic press at
 * all. It sits between the stat band and the craft band, so the reader has the
 * answer before being asked to care about basket geometry.
 *
 * It runs on sage-100 — the page's established warm field — rather than a second
 * inverted strip; the craft band directly below is deliberately the only
 * full-bleed navy band on the page.
 *
 * Every string here is verbatim from `whyAPress`. Nothing is written for the
 * layout, so slots without a source line are simply absent.
 */

/**
 * The comparison, to scale. Widths derive from `seconds` — 10 against 240, a 24×
 * ratio — so the stub is honestly tiny; that tininess is the whole argument.
 */
const trials = [whyAPress.knife, whyAPress.press];
const scale = whyAPress.knife.seconds;

export function WhyAPress() {
    return (
        <section id="why" aria-labelledby="why-title" className="bg-sage-100 py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[7fr_5fr]">
                    {/* The objection is the reader's thought, not the brand's claim: it is
                        framed by the concession, set in the display face at half strength,
                        and wrapped in hanging quote marks. */}
                    <figure>
                        <p className="text-base/7 font-medium tracking-[-0.01em] text-navy-600 sm:text-sm/6">
                            {whyAPress.concession}
                        </p>

                        <blockquote>
                            {/* No whitespace inside the paragraph — the hanging quote marks are
                                pseudo-elements pinned to the first and last characters. */}
                            <p className="relative mt-6 max-w-[35ch] font-dtc-display text-3xl font-light tracking-[-0.01em] text-balance text-navy-900/50 before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D'] sm:text-4xl">{whyAPress.objection}</p>
                        </blockquote>
                    </figure>

                    <div className="lg:pt-2">
                        <p className="max-w-[56ch] text-lg/8 tracking-[-0.01em] text-pretty text-navy-900/70 sm:text-base/7">
                            {whyAPress.frequency}
                        </p>
                        <p className="mt-6 max-w-[56ch] text-lg/8 tracking-[-0.01em] text-pretty text-navy-900/70 sm:text-base/7">
                            {whyAPress.reason}
                        </p>
                        <p className="mt-6 max-w-[56ch] text-lg/8 tracking-[-0.01em] text-pretty text-navy-900/70 sm:text-base/7">
                            {whyAPress.problem}
                        </p>

                        <p className="mt-10 border-t border-navy-900/15 pt-6 text-base/6 tracking-[-0.01em] text-navy-900/50 sm:text-sm/6">
                            {whyAPress.attribution}
                        </p>
                    </div>
                </div>

                <h2
                    id="why-title"
                    className="mt-20 max-w-[30ch] font-dtc-display text-4xl font-light tracking-[-0.01em] text-balance text-navy-900 sm:text-5xl"
                >
                    {whyAPress.payoff}
                </h2>

                {/* The numerals carry the comparison; the bars beneath them are decoration
                    and are hidden from assistive technology. */}
                <dl className="mt-12 border-t border-navy-900/15">
                    {trials.map((trial) => (
                        <div key={trial.label} className="border-b border-navy-900/15 py-8">
                            <dt className="text-base/6 font-medium tracking-[-0.01em] text-navy-900 sm:text-sm/6">
                                {trial.label}
                            </dt>

                            <dd className="mt-4">
                                <span className="block font-dtc-display text-5xl font-light tracking-[-0.01em] text-navy-900 tabular-nums sm:text-6xl">
                                    {trial.value}
                                </span>

                                <span
                                    aria-hidden="true"
                                    className="mt-6 block h-2.5 rounded-sm bg-navy-900/10"
                                >
                                    <span
                                        className="block h-full min-w-1.5 rounded-sm bg-navy-900"
                                        style={{ width: `${(trial.seconds / scale) * 100}%` }}
                                    />
                                </span>
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
