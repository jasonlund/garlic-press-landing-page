import { Rule } from '@/components/v9/rule';
import { particularNotes, sections } from '@/components/v9/copy';
import { frontier } from '@/content/concepts';

const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

/**
 * The claims, numbered in the compositor's roman and separated by hairlines.
 *
 * Each claim is the term and the added barker's note is its detail, so this is a
 * true `<dl>`. IM Fell English ships one weight only, so the term/detail contrast
 * is carried by case and ink density rather than by font weight — synthetic bold
 * on a letterpress revival face just smears it.
 */
export function Particulars() {
    return (
        <section className="py-12 text-center sm:py-16">
            <div className="mx-auto max-w-[68ch] px-5 sm:px-10">
                <div>
                    <p className="mx-auto max-w-[44ch] text-base/6 tracking-[0.22em] text-ink/75 sm:text-sm/6">
                        {sections.particulars.label}
                    </p>
                    <h2 className="mx-auto mt-5 max-w-[35ch] font-frontier text-[clamp(1.5rem,5vw,2.25rem)]/[1.15] text-balance text-ink">
                        {sections.particulars.title}
                    </h2>
                </div>

                <Rule weight="double" className="mx-auto mt-8" />

                <dl className="mt-8 divide-y divide-ink/20 text-left sm:text-center">
                    {frontier.claims.map((claim, index) => (
                        <div key={claim} className="py-6 first:pt-0 last:pb-0">
                            <dt className="text-lg/7 tracking-[0.06em] text-pretty text-ink sm:text-base/7">
                                {numerals[index]}. {claim}
                            </dt>
                            <dd className="mt-2 text-base/6 text-pretty text-ink/70 italic sm:text-sm/6">
                                {particularNotes[index]}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
