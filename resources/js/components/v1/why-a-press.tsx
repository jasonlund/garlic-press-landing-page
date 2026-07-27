import { whyAPress } from '@/content/press';

/**
 * Both bars are measured off the same track, so the 24× ratio is drawn rather
 * than described — widths come out of `seconds`, never a typed percentage. The
 * stub keeps a floor width so it survives a phone, but nothing wider: how small
 * it is next to the knife bar is the whole argument.
 */
const track = Math.max(whyAPress.knife.seconds, whyAPress.press.seconds);

const barWidth = (seconds: number) => `calc(${seconds} / ${track} * 100%)`;

/** One flat navy rectangle, one flat sage rectangle, drawn to scale. */
const methods = [
    { ...whyAPress.knife, fill: 'bg-sage-300' },
    { ...whyAPress.press, fill: 'bg-navy-900' },
];

/**
 * Answers the question upstream of every other section on the sheet — why own a
 * garlic press at all — and it answers it with two rectangles. The skeptic's
 * line is quoted inside a solid navy block so it can never be read as a claim
 * the brand is making; the answer sits beside it in the wide column.
 */
export function WhyAPress() {
    return (
        <section id="why-a-press" className="border-b-2 border-navy-900 bg-white">
            <div className="mx-auto max-w-[90rem] px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
                <div className="grid grid-cols-1 items-start gap-x-8 gap-y-12 lg:grid-cols-3">
                    <div className="bg-navy-900 p-8 text-sage-50 sm:p-10">
                        <p className="font-bauhaus-mono text-base/5 tracking-wide text-sage-50/70 uppercase sm:text-sm/5">
                            {whyAPress.concession}
                        </p>

                        <blockquote className="mt-8">
                            <p className="relative text-2xl leading-[1.05] font-medium tracking-[-0.017em] text-pretty lowercase before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D']">{whyAPress.objection}</p>
                        </blockquote>
                    </div>

                    <div className="lg:col-span-2">
                        <h2 className="max-w-[18ch] text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.9] font-medium tracking-[-0.017em] text-balance lowercase text-navy-900">
                            {whyAPress.frequency}
                        </h2>

                        <div className="mt-10 flex flex-col gap-6 border-t-2 border-navy-900 pt-8">
                            <p className="max-w-[56ch] text-lg/7 text-pretty text-navy-900/70 sm:text-base/6">
                                {whyAPress.reason}
                            </p>
                            <p className="max-w-[56ch] text-lg/7 text-pretty text-navy-900/70 sm:text-base/6">
                                {whyAPress.problem}
                            </p>
                        </div>
                    </div>
                </div>

                <dl className="mt-16 flex flex-col gap-12 sm:mt-24">
                    {methods.map((method) => (
                        <div key={method.label} className="border-t-2 border-navy-900 pt-6">
                            <div className="flex flex-col-reverse gap-3">
                                <dt className="font-bauhaus-mono text-base/5 tracking-wide text-navy-900/60 uppercase sm:text-sm/5">
                                    {method.label}
                                </dt>
                                <dd className="font-bauhaus-mono text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.85] text-navy-900 tabular-nums">
                                    {method.value}
                                </dd>
                            </div>

                            <div
                                aria-hidden="true"
                                className={`mt-8 h-14 sm:h-24 ${method.fill}`}
                                style={{ width: barWidth(method.seconds), minWidth: '0.75rem' }}
                            />
                        </div>
                    ))}
                </dl>

                <div className="mt-16 grid grid-cols-1 gap-x-8 border-t-2 border-navy-900 pt-10 lg:grid-cols-3">
                    <blockquote className="lg:col-span-2">
                        <p className="relative max-w-[24ch] text-[clamp(1.75rem,4vw,3rem)] leading-[0.95] font-medium tracking-[-0.017em] text-balance lowercase text-navy-900 before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D']">{whyAPress.payoff}</p>

                        <footer className="mt-8">
                            <cite className="font-bauhaus-mono text-base/6 tracking-wide text-navy-900 uppercase not-italic sm:text-sm/6">
                                {whyAPress.attribution}
                            </cite>
                        </footer>
                    </blockquote>
                </div>
            </div>
        </section>
    );
}
