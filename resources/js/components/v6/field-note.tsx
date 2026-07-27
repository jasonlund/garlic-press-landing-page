import { Media } from '@/components/media';
import { SectionHeading } from '@/components/v6/section-heading';
import { media, product, quotes } from '@/content/press';

const quote = quotes[0];

/** The mechanical row the photograph shows, printed the way the sheet prints it. */
const plateNote = 'Pivot pin · 5 mm solid, riveted';

/**
 * Not a testimonial — a note entered against the sheet. The line itself is set
 * in the sans face like every other statement on the page; the attribution and
 * the note reference are mono, because those are metadata.
 */
export function FieldNote() {
    return (
        <section id="note" aria-labelledby="note-title" className="bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <SectionHeading
                    kicker={`${product.sku} · field note 01`}
                    title="Recorded in use"
                    id="note-title"
                />

                <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[3fr_2fr]">
                    {/* Ruled top and bottom so the note reads as one record on the sheet. */}
                    <figure className="border-t border-navy-900/15 pt-8">
                        <blockquote>
                            {/* No whitespace inside the paragraph — the hanging quote marks are
                                pseudo-elements pinned to the first and last characters. */}
                            <p className="relative max-w-[30ch] text-3xl font-light tracking-tight text-balance text-navy-900 before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D'] sm:text-4xl lg:text-5xl">{quote.text}</p>
                        </blockquote>

                        <figcaption className="mt-10 border-t border-navy-900/15 pt-6 font-instrument-mono text-[0.8125rem]/5 tracking-wide text-navy-900/50 tabular-nums uppercase sm:text-[0.75rem]/4">
                            <cite className="not-italic">{quote.attribution}</cite> &middot; {product.city}{' '}
                            &middot; {product.sku} / N01
                        </figcaption>
                    </figure>

                    <div>
                        <Media
                            asset={media.hinges}
                            className="aspect-[4/5] w-full rounded-none object-cover outline-1 -outline-offset-1 outline-black/5"
                        />

                        <p className="mt-8 font-instrument-mono text-[0.75rem]/4 tracking-wide text-navy-900/50 uppercase">
                            {plateNote}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
