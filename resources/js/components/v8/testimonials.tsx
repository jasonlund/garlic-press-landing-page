import { ActLabel, Shout } from '@/components/v8/display';
import { infomercial } from '@/content/concepts';

/**
 * The block that needs the most care on this page.
 *
 * The three quotes were written for the parody. Nobody said them, and there is
 * no version of the period testimonial card that does not read as a real
 * customer review, so the label has to do the work instead: the section is
 * titled a dramatisation, a boxed retraction sits above the grid, every card
 * carries its own dramatisation strip, and each `cite` names the speaker as
 * fictional rather than as a buyer. No avatars — a face would only make the
 * fabrication more convincing.
 */
export function Testimonials() {
    return (
        <section id="testimonials" aria-labelledby="testimonials-title" className="bg-sage-50 py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <ActLabel className="text-navy-900/60">Dramatisation &middot; not real reviews</ActLabel>

                <Shout as="h2" id="testimonials-title" className="mt-6 max-w-[20ch] text-navy-900">
                    Invented people, invented praise!
                </Shout>

                <p className="mt-8 max-w-[56ch] border-4 border-navy-900 bg-white p-5 text-xl/8 text-pretty text-navy-900 sm:text-lg/7">
                    <strong className="font-medium">Read this first.</strong> Pat, Jordan and Alex do not exist. The
                    three quotations below were written for this mockup in the voice of a 1990s infomercial. They are
                    not customer reviews, not endorsements, and not anything anyone has said about this press.
                </p>

                <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {infomercial.testimonials.map((testimonial) => (
                        <figure
                            key={testimonial.name}
                            className="flex flex-col justify-between gap-8 border-4 border-navy-900 bg-white p-6"
                        >
                            <div>
                                <p className="font-infomercial text-lg/5 uppercase text-navy-900/50">
                                    Dramatisation &middot; invented quotation
                                </p>

                                <blockquote className="mt-5">
                                    <p className="relative text-2xl/8 text-pretty text-navy-900 before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D'] sm:text-xl/7">{testimonial.text}</p>
                                </blockquote>
                            </div>

                            <figcaption className="border-t border-navy-900/15 pt-5 text-lg/6 text-navy-900/70 sm:text-base/6">
                                <cite className="font-medium text-navy-900 not-italic">{testimonial.name}</cite>
                                {' '}&mdash; fictional character. Not a customer, not a real quotation.
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
