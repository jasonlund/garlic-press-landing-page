import { Media } from '@/components/media';
import { CatalogHeading, CatalogSection } from '@/components/v2/catalog-section';
import { baskets, headlines } from '@/content/press';

export function CatalogBaskets() {
    return (
        <CatalogSection id="baskets" className="border-t border-navy-900/20 bg-sage-100">
            <CatalogHeading
                eyebrow={headlines.basketsEyebrow}
                title={headlines.basketsTitle}
                sub={headlines.basketsSub}
            />

            <dl className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
                {baskets.map((basket) => (
                    <div key={basket.index}>
                        <dt>
                            <Media
                                asset={basket}
                                decorative
                                className="aspect-4/3 w-full object-cover outline-1 -outline-offset-1 outline-navy-900/10"
                            />
                            <div className="mt-6 flex items-baseline gap-4 border-t border-navy-900/20 pt-4">
                                <div className="font-catalog-slab text-2xl tabular-nums text-navy-600">
                                    {basket.index}
                                </div>
                                <div className="text-xl font-semibold tracking-tight sm:text-lg">{basket.name}</div>
                            </div>
                        </dt>
                        <dd className="mt-3 max-w-[48ch] text-lg/8 text-pretty text-navy-900/70 sm:text-base/7">
                            {basket.description}
                        </dd>
                    </div>
                ))}
            </dl>
        </CatalogSection>
    );
}
