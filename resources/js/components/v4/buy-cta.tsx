import { CatalogueButton } from '@/components/v4/button';
import { headlines, product } from '@/content/press';

export function BuyCta() {
    return (
        <section id="buy" className="bg-sage-50 py-24 sm:py-32 lg:py-48">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 items-end gap-x-8 gap-y-16 lg:grid-cols-2 lg:gap-x-16">
                    <div>
                        <p className="text-sm tracking-[0.06em] text-navy-900/45 sm:text-[0.8125rem]">
                            {headlines.ctaEyebrow}
                        </p>
                        <h2 className="mt-8 max-w-[30ch] text-3xl tracking-tight text-balance text-navy-900 sm:text-4xl lg:text-5xl">
                            {headlines.ctaTitle}
                        </h2>
                        <p className="mt-8 max-w-[48ch] text-lg/8 text-pretty text-navy-900/60 sm:text-base/7">
                            {headlines.ctaSub}
                        </p>
                    </div>

                    <div className="max-w-sm lg:justify-self-end">
                        <dl className="border-t border-navy-900/15">
                            <div className="flex items-baseline justify-between gap-4 border-b border-navy-900/15 py-4">
                                <dt className="text-base text-navy-900/50 sm:text-[0.8125rem]">Code</dt>
                                <dd className="text-base tracking-[0.1em] text-navy-900 uppercase sm:text-[0.9375rem]">
                                    {product.promoCode}
                                </dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4 border-b border-navy-900/15 py-4">
                                <dt className="text-base text-navy-900/50 sm:text-[0.8125rem]">Ends</dt>
                                <dd className="text-base tabular-nums text-navy-900 sm:text-[0.9375rem]">
                                    {product.promoEnds}
                                </dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4 border-b border-navy-900/15 py-4">
                                <dt className="text-base text-navy-900/50 sm:text-[0.8125rem]">Price</dt>
                                <dd className="text-base tabular-nums text-navy-900 sm:text-[0.9375rem]">
                                    {product.price}
                                </dd>
                            </div>
                        </dl>

                        <CatalogueButton href={product.shopUrl} className="mt-10">
                            Shop on Amazon
                        </CatalogueButton>
                    </div>
                </div>
            </div>
        </section>
    );
}
