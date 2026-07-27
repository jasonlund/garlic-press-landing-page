import { SectionHeading } from '@/components/v6/section-heading';
import { whyAPress } from '@/content/press';

/**
 * The question upstream of the whole sheet: why own a garlic press at all. It
 * enters after the record of build and before the origin story, and it is
 * entered the way the rest of the sheet enters things — as measured data. The
 * objection is logged as a quotation so it cannot be mistaken for a claim of
 * ours; the answer is a timed trial.
 *
 * Every string is verbatim from `whyAPress`, or that string with words removed
 * from its start. Nothing here is written for the layout, so slots without a
 * source line are absent rather than filled — there is no method note under the
 * trial for that reason.
 */

/** The two runs, plotted against the longer of them. 10 s against 240 s — 24×. */
const runs = [whyAPress.knife, whyAPress.press];
const scale = whyAPress.knife.seconds;

/** `whyAPress.frequency` with its opening clause removed: a measured rate, so mono. */
const rate = 'four to six times per week';

export function TimedTrial() {
    return (
        <section id="why" aria-labelledby="why-title" className="bg-navy-900 py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <SectionHeading inverted kicker={rate} title={whyAPress.concession} id="why-title" />

                <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[2fr_3fr]">
                    {/* Logged, not asserted: the objection is the reader's line, set at half
                        strength inside hanging quote marks and conceded by the headline above. */}
                    <figure className="border-t border-white/20 pt-8">
                        <blockquote>
                            {/* No whitespace inside the paragraph — the hanging quote marks are
                                pseudo-elements pinned to the first and last characters. */}
                            <p className="relative max-w-[40ch] text-xl/8 font-light text-pretty text-white/50 before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D']">{whyAPress.objection}</p>
                        </blockquote>
                    </figure>

                    <div className="border-t border-white/20 pt-8">
                        <p className="max-w-[56ch] text-lg/8 text-pretty text-white/70 sm:text-base/7">
                            {whyAPress.reason}
                        </p>
                        <p className="mt-6 max-w-[56ch] text-lg/8 text-pretty text-white/70 sm:text-base/7">
                            {whyAPress.problem}
                        </p>
                    </div>
                </div>

                <h3 className="mt-16 max-w-[40ch] text-2xl font-light tracking-tight text-balance text-white sm:text-3xl">
                    {whyAPress.payoff}
                </h3>

                {/* The figures carry the reading; the plot beside them is decoration and is
                    hidden from assistive technology. Bar widths are derived from `seconds`
                    against the same 240 s full scale, never eyeballed. */}
                <dl className="mt-12 border-t border-white/20">
                    {runs.map((run) => (
                        <div
                            key={run.label}
                            className="grid grid-cols-1 gap-x-12 gap-y-5 border-b border-white/20 py-8 sm:grid-cols-[14rem_1fr] sm:items-baseline"
                        >
                            <dt className="text-base/6 font-medium text-white sm:text-sm/6">
                                {run.label}
                            </dt>

                            <dd>
                                <span className="block font-instrument-mono text-4xl tracking-tight text-white tabular-nums sm:text-5xl">
                                    {run.value}
                                </span>

                                <span aria-hidden="true" className="mt-6 block h-2 bg-white/15">
                                    <span
                                        className="block h-full min-w-1 bg-white"
                                        style={{ width: `${(run.seconds / scale) * 100}%` }}
                                    />
                                </span>
                            </dd>
                        </div>
                    ))}
                </dl>

                <p className="mt-8 font-instrument-mono text-[0.75rem]/4 tracking-wide text-white/50 uppercase">
                    {whyAPress.attribution}
                </p>
            </div>
        </section>
    );
}
