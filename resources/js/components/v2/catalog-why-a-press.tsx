import { CatalogEyebrow, CatalogSection } from '@/components/v2/catalog-section';
import { whyAPress } from '@/content/press';

/**
 * Both bars are measured off the same track, so the 24× ratio is drawn rather
 * than described — widths come out of `seconds`, never a typed percentage. The
 * stub keeps a floor width so it survives a phone, but nothing wider: how small
 * it is next to the knife bar is the whole argument.
 */
const track = Math.max(whyAPress.knife.seconds, whyAPress.press.seconds);

const barWidth = (seconds: number) => `calc(${seconds} / ${track} * 100%)`;

const methods = [
    { ...whyAPress.knife, fill: 'bg-sage-300' },
    { ...whyAPress.press, fill: 'bg-navy-900' },
];

/**
 * The question upstream of every other panel in the catalog — why own one at
 * all — set as two ruled boxes. The first quotes the reader's own objection in
 * a tinted cell under its own caps banner, so it reads as a thought being
 * answered rather than a claim being made; the second is the mail-order compare
 * table, slab numerals against bars drawn to scale.
 */
export function CatalogWhyAPress() {
    return (
        <CatalogSection id="why-a-press" className="border-b border-navy-900/20">
            <div className="border border-navy-900">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="bg-sage-100 lg:col-span-5">
                        <div className="border-b border-navy-900 px-6 py-3">
                            <CatalogEyebrow className="text-navy-900">
                                {whyAPress.concession}
                            </CatalogEyebrow>
                        </div>

                        <blockquote className="px-6 py-10 sm:px-10 sm:py-12">
                            <p className="relative max-w-[24ch] font-catalog-slab text-2xl tracking-tight text-balance before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D']">{whyAPress.objection}</p>
                        </blockquote>
                    </div>

                    <div className="border-t border-navy-900 px-6 py-10 sm:px-10 sm:py-12 lg:col-span-7 lg:border-t-0 lg:border-l">
                        <h2 className="max-w-[35ch] text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                            {whyAPress.frequency}
                        </h2>

                        <p className="mt-5 max-w-[48ch] text-lg/8 text-pretty text-navy-900/70 sm:text-base/7">
                            {whyAPress.reason}
                        </p>
                        <p className="mt-4 max-w-[48ch] text-lg/8 text-pretty text-navy-900/70 sm:text-base/7">
                            {whyAPress.problem}
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-12 border border-navy-900">
                <blockquote className="border-b border-navy-900 px-6 py-8 sm:px-10 sm:py-10">
                    <p className="relative max-w-[40ch] font-catalog-slab text-2xl tracking-tight text-balance before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D'] sm:text-3xl">{whyAPress.payoff}</p>

                    <footer className="mt-6">
                        <cite className="text-[0.6875rem] font-bold tracking-[0.08em] text-navy-600 uppercase not-italic sm:text-[0.625rem]">
                            {whyAPress.attribution}
                        </cite>
                    </footer>
                </blockquote>

                <dl>
                    {methods.map((method, index) => (
                        <div
                            key={method.label}
                            className={`grid grid-cols-1 items-center gap-x-8 gap-y-4 px-6 py-8 sm:grid-cols-12 sm:px-10 ${index > 0 ? 'border-t border-navy-900' : ''}`}
                        >
                            <dt className="text-[0.6875rem] font-bold tracking-[0.08em] text-navy-700 uppercase sm:col-span-3 sm:text-[0.625rem]">
                                {method.label}
                            </dt>

                            <dd className="flex items-center gap-6 sm:col-span-9">
                                <span className="w-[6ch] shrink-0 font-catalog-slab text-4xl tracking-tight tabular-nums sm:text-5xl">
                                    {method.value}
                                </span>
                                <span className="block h-6 flex-1 sm:h-8">
                                    <span
                                        aria-hidden="true"
                                        className={`block h-full ${method.fill}`}
                                        style={{ width: barWidth(method.seconds), minWidth: '0.75rem' }}
                                    />
                                </span>
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </CatalogSection>
    );
}
