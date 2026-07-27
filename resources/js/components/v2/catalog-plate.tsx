import { CatalogEyebrow, CatalogSection } from '@/components/v2/catalog-section';
import { headlines, images, product, stats } from '@/content/press';

/**
 * The order plate. The product sits as a cutout on the sage field with a soft
 * cast shadow thrown to the lower left — mail-order studio lighting — and the
 * price is set at display scale beside the name, where a catalog puts it.
 */
export function CatalogPlate() {
    return (
        <CatalogSection id="the-press" className="bg-sage-100">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="relative lg:col-span-5">
                    <img
                        src={images.product}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 size-full -translate-x-5 translate-y-6 object-contain opacity-30 mix-blend-multiply blur-lg"
                    />
                    <img
                        src={images.product}
                        alt="The garlic press standing beside both interchangeable baskets"
                        className="relative w-full mix-blend-multiply"
                    />
                </div>

                <div className="lg:col-span-7">
                    <CatalogEyebrow>Catalog no. {product.sku}</CatalogEyebrow>

                    <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-navy-900/20 pb-6">
                        <h2 className="max-w-[24ch] text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                            {product.name}
                        </h2>
                        <p className="font-catalog-slab text-[3.5rem]/14 tracking-tight tabular-nums sm:text-[4.5rem]/18">
                            {product.price}
                        </p>
                    </div>

                    <p className="mt-6 max-w-[48ch] text-lg/8 text-pretty text-navy-900/70 sm:text-base/7">
                        {headlines.subShort}
                    </p>

                    <p className="mt-6 text-base/7 text-navy-900/70 sm:text-sm/6">
                        {product.material} &middot; Designed by {product.designer} in {product.city}.
                    </p>
                </div>
            </div>

            <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="flex flex-col-reverse gap-2 border-t border-navy-900/20 pt-4"
                    >
                        <dt className="text-[0.6875rem] font-bold tracking-[0.08em] text-navy-700 uppercase sm:text-[0.625rem]">
                            {stat.label}
                        </dt>
                        <dd className="font-catalog-slab text-4xl tracking-tight tabular-nums sm:text-5xl">
                            {stat.value}
                        </dd>
                    </div>
                ))}
            </dl>
        </CatalogSection>
    );
}
