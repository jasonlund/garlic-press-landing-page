import { Media } from '@/components/media';
import { CatalogHeading, CatalogSection } from '@/components/v2/catalog-section';
import { features, headlines } from '@/content/press';

/** Numbered, ruled item rows — a catalog page is a table before it is a grid. */
export function CatalogFeatures() {
    return (
        <CatalogSection id="features">
            <CatalogHeading eyebrow={headlines.featuresEyebrow} title={headlines.featuresTitle} />

            <dl className="mt-12 border-t border-navy-900/20">
                {features.map((feature) => (
                    <div
                        key={feature.index}
                        className="grid grid-cols-1 gap-x-8 gap-y-4 border-b border-navy-900/20 py-8 sm:grid-cols-12 sm:items-start"
                    >
                        <dt className="sm:col-span-5">
                            <div className="flex items-baseline gap-4">
                                <div className="font-catalog-slab text-2xl tabular-nums text-navy-600">
                                    {feature.index}
                                </div>
                                <div className="text-xl font-semibold tracking-tight sm:text-lg">{feature.name}</div>
                            </div>
                        </dt>

                        <dd className="max-w-[48ch] text-lg/8 text-pretty text-navy-900/70 sm:col-span-4 sm:text-base/7">
                            {feature.description}
                        </dd>

                        <dd className="sm:col-span-3">
                            <Media
                                asset={feature}
                                className="aspect-3/2 w-full object-cover outline-1 -outline-offset-1 outline-navy-900/10"
                            />
                        </dd>
                    </div>
                ))}
            </dl>
        </CatalogSection>
    );
}
