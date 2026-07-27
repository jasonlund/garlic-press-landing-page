import { Media } from '@/components/media';
import { CatalogEyebrow, CatalogSection } from '@/components/v2/catalog-section';
import { media, product, quotes } from '@/content/press';

/**
 * The testimonial panel, set the way a 1950s houseware ad set one: a ruled
 * rectangle with a caps banner across the top, the photograph hard against the
 * left rule, and the line itself in slab.
 */
export function CatalogQuote() {
    return (
        <CatalogSection className="border-t border-navy-900/20">
            <h2 className="sr-only">What the designer says about it</h2>

            <div className="border border-navy-900">
                <div className="border-b border-navy-900 px-6 py-3">
                    <CatalogEyebrow className="text-navy-900">
                        From the launch video &middot; {product.designer}
                    </CatalogEyebrow>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <Media
                            asset={media.heft}
                            decorative
                            className="aspect-4/3 size-full object-cover lg:aspect-auto"
                        />
                    </div>

                    <div className="border-t border-navy-900 px-6 py-10 sm:px-10 sm:py-12 lg:col-span-7 lg:border-t-0 lg:border-l">
                        <blockquote className="flex h-full flex-col justify-between gap-8">
                            <p className="relative max-w-[24ch] font-catalog-slab text-3xl tracking-tight text-balance before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D'] sm:text-4xl">{quotes[0].text}</p>

                            <footer className="border-t border-navy-900/20 pt-4">
                                <cite className="text-[0.6875rem] font-bold tracking-[0.08em] text-navy-600 uppercase not-italic sm:text-[0.625rem]">
                                    {quotes[0].attribution} &middot; {product.city}
                                </cite>
                            </footer>
                        </blockquote>
                    </div>
                </div>
            </div>
        </CatalogSection>
    );
}
