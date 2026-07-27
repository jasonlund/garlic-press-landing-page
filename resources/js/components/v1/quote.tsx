import { Media } from '@/components/media';
import { media, product, quotes } from '@/content/press';

/**
 * The one section on this sheet where type is the whole composition: the line
 * set at display scale in the 2/3 column, the heft clip cut to a circle in the
 * 1/3 column, and a single quarter-circle behind it. Nothing else.
 */
export function Quote() {
    return (
        <section className="border-b-2 border-navy-900 bg-sage-100">
            <div className="mx-auto max-w-[90rem] px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
                <h2 className="sr-only">What it feels like in the hand</h2>

                <p className="font-bauhaus-mono text-base/5 tracking-wide text-navy-600 uppercase sm:text-sm/5">
                    In Brian&rsquo;s words
                </p>

                <div className="mt-12 grid grid-cols-1 items-end gap-x-8 gap-y-12 lg:grid-cols-3">
                    <blockquote className="lg:col-span-2">
                        <p className="relative max-w-[14ch] text-[clamp(2.5rem,7.5vw,6rem)] leading-[0.9] font-medium tracking-[-0.017em] text-balance lowercase text-navy-900 before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D']">{quotes[0].text}</p>

                        <footer className="mt-10 border-t-2 border-navy-900 pt-4">
                            <cite className="font-bauhaus-mono text-base/6 tracking-wide text-navy-900 uppercase not-italic sm:text-sm/6">
                                {quotes[0].attribution} / {product.city}
                            </cite>
                        </footer>
                    </blockquote>

                    <div className="relative">
                        <span
                            aria-hidden="true"
                            className="absolute -right-4 -bottom-4 size-24 rounded-tl-full bg-navy-600 sm:size-32"
                        />
                        <Media
                            asset={media.heft}
                            className="relative aspect-square w-full rounded-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
