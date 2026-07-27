import { Ornament, Rule } from '@/components/v9/rule';
import { sections } from '@/components/v9/copy';
import { frontier } from '@/content/concepts';

/**
 * The testimony, set on the sage ground so one block of the sheet reads as a
 * separate impression. Quote marks hang outside the measure as pseudo-elements,
 * which is why there is no whitespace inside the paragraph.
 */
export function Testimonial() {
    return (
        <section className="bg-sage-100 py-12 text-center sm:py-16">
            <div className="mx-auto max-w-[68ch] px-5 sm:px-10">
                <h2 className="mx-auto max-w-[44ch] text-base/6 tracking-[0.22em] text-ink/75 sm:text-sm/6">
                    {sections.testimonial.label}
                </h2>

                <Rule weight="hair" className="mx-auto mt-5 w-24" />

                <figure className="mt-8">
                    <blockquote>
                        {/* No whitespace inside the paragraph — the hanging quote marks are
                            pseudo-elements pinned to the first and last characters. */}
                        <p className="relative mx-auto max-w-[30ch] text-3xl/10 text-balance text-navy-900 italic before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D'] sm:text-4xl/12">{frontier.testimonial.text}</p>
                    </blockquote>

                    <Ornament className="mx-auto mt-8 w-40" />

                    <figcaption className="mt-6 text-base/6 tracking-[0.18em] text-ink/80 sm:text-sm/6">
                        <cite className="not-italic">{frontier.testimonial.name}</cite>
                        {' — '}
                        {frontier.testimonial.place}
                    </figcaption>
                </figure>
            </div>
        </section>
    );
}
