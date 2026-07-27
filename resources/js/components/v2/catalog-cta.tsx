import { CatalogButton } from '@/components/v2/catalog-button';
import { CatalogHeading, CatalogSection } from '@/components/v2/catalog-section';
import { headlines, product } from '@/content/press';

export function CatalogCta() {
    return (
        <CatalogSection id="buy" className="bg-sage-200">
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                    <CatalogHeading
                        eyebrow={headlines.ctaEyebrow}
                        title={headlines.ctaTitle}
                        sub={headlines.ctaSub}
                    />

                    <CatalogButton href={product.shopUrl} variant="secondary" className="mt-10">
                        Shop on Amazon
                    </CatalogButton>
                </div>

                <div className="lg:col-span-5">
                    <div className="border border-navy-900">
                        <div className="px-6 py-3 text-[0.6875rem] font-bold tracking-[0.08em] uppercase sm:text-[0.625rem]">
                            Launch code
                        </div>
                        <div className="border-t border-navy-900 px-6 py-6 font-catalog-slab text-4xl tracking-tight sm:text-5xl">
                            {product.promoCode}
                        </div>
                        <div className="border-t border-navy-900 px-6 py-3 text-base/7 text-navy-900/70 sm:text-sm/7">
                            {product.promoValue} &middot; Ends {product.promoEnds}
                        </div>
                    </div>
                </div>
            </div>
        </CatalogSection>
    );
}
