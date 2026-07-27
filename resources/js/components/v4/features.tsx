import { Media } from '@/components/media';
import { ProductLabel } from '@/components/v4/product-label';
import { features, headlines, product } from '@/content/press';

/** Wildly varying tile proportions so no two columns ever line up. */
const tileAspects = ['aspect-3/4', 'aspect-square', 'aspect-4/5', 'aspect-2/3'];

export function Features() {
    return (
        <section className="bg-sage-50 py-24 sm:py-32 lg:py-48">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div>
                    <p className="text-sm tracking-[0.06em] text-navy-900/45 sm:text-[0.8125rem]">
                        {headlines.featuresEyebrow}
                    </p>
                    <h2 className="mt-8 max-w-[35ch] text-3xl tracking-tight text-balance text-navy-900 sm:text-4xl">
                        {headlines.featuresTitle}
                    </h2>
                </div>

                {/*
                 * Staggered masonry: every column starts at a different vertical
                 * offset so the grid never resolves into a row. The offsets only
                 * exist at `lg`, where there are four columns to stagger.
                 */}
                <dl className="mt-24 grid grid-cols-1 gap-x-8 gap-y-20 sm:grid-cols-2 lg:mt-40 lg:grid-cols-4 lg:gap-x-16 [&>*:nth-child(4n+2)]:lg:-mt-16 [&>*:nth-child(4n+3)]:lg:-mt-24 [&>*:nth-child(4n+4)]:lg:mt-12">
                    {features.map((feature, index) => (
                        <div key={feature.index}>
                            <div className={`rounded-none bg-white ${tileAspects[index % tileAspects.length]}`}>
                                <Media asset={feature} className="size-full object-cover" />
                            </div>
                            <dt className="mt-8">
                                <ProductLabel
                                    collection={`${product.sku} / Detail ${feature.index}`}
                                    name={feature.name}
                                />
                            </dt>
                            <dd className="mt-3 max-w-[56ch] text-base text-pretty text-navy-900/50 sm:text-sm">
                                {feature.short}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
