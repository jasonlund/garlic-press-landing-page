import { whyAPress } from '@/content/press';

/**
 * Answers the objection upstream of every other section: why own a garlic press
 * at all. Every string is verbatim from `whyAPress` — truncated where a slot is
 * short, never reworded.
 *
 * One weight throughout, as everywhere else in this iteration: the objection is
 * pushed back with colour alone (`text-navy-900/45`), the payoff comes forward
 * at full strength, and nothing is ever emboldened.
 *
 * The comparison is drawn to scale from `seconds`, so the press rule really is
 * 1/24th of the knife rule. The rules are decoration; the `4 min` / `10 sec`
 * numerals carry the meaning on their own.
 */
const rows = [whyAPress.knife, whyAPress.press];
const track = Math.max(...rows.map((row) => row.seconds));

export function WhyAPress() {
    return (
        <section id="why-a-press" className="py-24 sm:py-32 lg:py-48">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-3 lg:gap-x-16">
                    {/* `frequency`, truncated: "At home, I use a garlic press like …" */}
                    <h2 className="text-sm tracking-[0.1em] text-navy-900/45 uppercase sm:text-[0.8125rem]">
                        Four to six times per week
                    </h2>

                    <div className="lg:col-span-2">
                        <figure>
                            <p className="text-base text-navy-900/45 sm:text-[0.8125rem]">
                                {whyAPress.concession}
                            </p>

                            <blockquote className="mt-6 max-w-[48ch] text-lg/8 text-pretty text-navy-900/45 sm:text-xl/8">
                                <p className="relative before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D']">{whyAPress.objection}</p>
                            </blockquote>
                        </figure>

                        <div className="mt-16 flex flex-col gap-6">
                            <p className="max-w-[56ch] text-lg/8 text-pretty text-navy-900/60 sm:text-base/7">
                                {whyAPress.reason}
                            </p>
                            <p className="max-w-[56ch] text-lg/8 text-pretty text-navy-900/60 sm:text-base/7">
                                {whyAPress.problem}
                            </p>
                        </div>

                        <dl className="mt-24 border-t border-navy-900/10">
                            {rows.map((row) => (
                                <div
                                    key={row.label}
                                    className="grid grid-cols-1 gap-x-8 gap-y-6 border-b border-navy-900/10 py-10 sm:grid-cols-3 lg:gap-x-16"
                                >
                                    <dt className="text-sm tracking-[0.1em] text-navy-900/45 uppercase sm:text-[0.8125rem]">
                                        {row.label}
                                    </dt>

                                    <dd className="sm:col-span-2">
                                        <span className="block text-3xl tracking-tight tabular-nums text-navy-900 sm:text-4xl">
                                            {row.value}
                                        </span>

                                        <span
                                            aria-hidden="true"
                                            className="mt-8 block h-0.5 min-w-0.5 bg-navy-900/70"
                                            style={{ width: `${(row.seconds / track) * 100}%` }}
                                        />
                                    </dd>
                                </div>
                            ))}
                        </dl>

                        <figure className="mt-24">
                            <blockquote className="max-w-[40ch] text-xl tracking-tight text-pretty text-navy-900 sm:text-2xl">
                                <p className="relative before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D']">{whyAPress.payoff}</p>
                            </blockquote>

                            <figcaption className="mt-10 text-sm text-navy-900/45 sm:text-[0.8125rem]">
                                <cite className="not-italic">{whyAPress.attribution}</cite>
                            </figcaption>
                        </figure>
                    </div>
                </div>
            </div>
        </section>
    );
}
