import { Media } from '@/components/media';
import { ProductLabel } from '@/components/v4/product-label';
import { baskets, headlines, media, product } from '@/content/press';

export function Baskets() {
    return (
        <section id="baskets" className="py-24 sm:py-32 lg:py-48">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div>
                    <p className="text-sm tracking-[0.06em] text-navy-900/45 sm:text-[0.8125rem]">
                        {headlines.basketsEyebrow}
                    </p>
                    <h2 className="mt-8 max-w-[35ch] text-3xl tracking-tight text-balance text-navy-900 sm:text-4xl">
                        {headlines.basketsTitle}
                    </h2>
                    <p className="mt-8 max-w-[48ch] text-lg/8 text-pretty text-navy-900/60 sm:text-base/7">
                        {headlines.basketsSub}
                    </p>
                </div>

                <Media
                    asset={media.baskets}
                    className="mt-20 aspect-16/9 w-full rounded-none object-cover"
                />

                <dl className="mt-20 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:mt-32 lg:gap-x-16">
                    {baskets.map((basket) => (
                        <div key={basket.index}>
                            <div className="aspect-4/5 rounded-none bg-sage-50">
                                <Media asset={basket} className="size-full object-cover" />
                            </div>
                            <dt className="mt-8">
                                <ProductLabel
                                    collection={`${product.sku} / Basket ${basket.index}`}
                                    name={basket.name}
                                />
                            </dt>
                            <dd className="mt-4 max-w-[56ch] text-base/7 text-pretty text-navy-900/55 sm:text-sm/6">
                                {basket.description}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
