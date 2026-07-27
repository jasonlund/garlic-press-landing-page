import { CatalogHeading, CatalogSection } from '@/components/v2/catalog-section';
import { product, specs } from '@/content/press';

export function CatalogSpecs() {
    return (
        <CatalogSection id="specs" className="bg-sage-100">
            <CatalogHeading eyebrow={`Reference sheet ${product.sku}`} title="Specifications" />

            <dl className="mt-12 grid grid-cols-1 border-t border-navy-900/20 sm:grid-cols-2 sm:gap-x-8">
                {specs.map((spec) => (
                    <div key={spec.term} className="grid grid-cols-3 gap-x-4 border-b border-navy-900/20 py-4">
                        <dt className="text-base/7 font-semibold sm:text-sm/7">{spec.term}</dt>
                        <dd className="col-span-2 text-base/7 text-pretty text-navy-900/70 sm:text-sm/7">
                            {spec.detail}
                        </dd>
                    </div>
                ))}
            </dl>
        </CatalogSection>
    );
}
