import { RailSection, SectionHeader } from '@/components/v3/rail';
import { whyAPress } from '@/content/press';

/**
 * Answers the objection upstream of every other section: why own a garlic press
 * at all. Every string is verbatim from `whyAPress` — truncated where a slot is
 * short, never reworded.
 *
 * The comparison is drawn to scale from `seconds`, so the press bar really is
 * 1/24th of the knife bar. The bars are decoration; the `4 min` / `10 sec`
 * numerals carry the meaning on their own.
 */
const rows = [whyAPress.knife, whyAPress.press];
const track = Math.max(...rows.map((row) => row.seconds));

export function WhyAPress() {
    return (
        <RailSection
            id="why-a-press"
            index="02"
            /** `frequency`, truncated: "At home, I use a garlic press like …" */
            label="four to six times per week"
            background="bg-sage-100"
        >
            <SectionHeader
                /** `reason`, truncated: "… I think it should go in most dishes." */
                title="Mainly because I like garlic."
                action={{ name: 'Why it took two years', href: '#origin' }}
            />

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
                <figure>
                    <p className="text-base uppercase text-navy-900/60 sm:text-sm">
                        {whyAPress.concession}
                    </p>

                    <blockquote className="mt-4 max-w-[40ch] font-swiss-display text-2xl font-normal tracking-tight text-pretty text-navy-900/70 sm:text-[1.75rem]/9">
                        <p className="relative before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D']">{whyAPress.objection}</p>
                    </blockquote>
                </figure>

                <div className="flex flex-col gap-6 lg:pl-8">
                    <p className="max-w-[56ch] text-lg/8 text-pretty text-navy-900/70 sm:text-[1.0625rem]/7">
                        {whyAPress.frequency}
                    </p>
                    <p className="max-w-[56ch] text-lg/8 text-pretty text-navy-900/70 sm:text-[1.0625rem]/7">
                        {whyAPress.problem}
                    </p>
                </div>
            </div>

            <dl className="mt-12 divide-y divide-navy-900/15 border-t border-navy-900/15">
                {rows.map((row) => (
                    <div
                        key={row.label}
                        className="grid grid-cols-1 items-baseline gap-y-3 py-5 md:grid-cols-[176px_1fr] md:gap-x-8"
                    >
                        <dt className="text-base uppercase text-navy-900/60 sm:text-sm">
                            {row.label}
                        </dt>

                        <dd className="flex items-center gap-x-8">
                            <span className="w-[6ch] shrink-0 font-swiss-display text-2xl tracking-tight tabular-nums sm:text-[1.75rem]">
                                {row.value}
                            </span>

                            <span aria-hidden="true" className="min-w-0 flex-1">
                                <span
                                    className="block h-0.5 min-w-0.5 bg-navy-900"
                                    style={{ width: `${(row.seconds / track) * 100}%` }}
                                />
                            </span>
                        </dd>
                    </div>
                ))}
            </dl>

            <p className="mt-10 max-w-[56ch] text-lg/8 text-pretty sm:text-[1.0625rem]/7">
                {whyAPress.payoff}
            </p>

            <p className="mt-6 border-t border-navy-900/20 pt-4 text-base uppercase text-navy-900/60 sm:text-sm">
                {whyAPress.attribution}
            </p>
        </RailSection>
    );
}
