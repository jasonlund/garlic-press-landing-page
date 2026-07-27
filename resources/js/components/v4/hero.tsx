import { PeaceMuji } from '@/components/peace';
import { CatalogueButton } from '@/components/v4/button';
import { Chip } from '@/components/v4/chip';
import { greeting, headlines, images, product } from '@/content/press';

export function Hero() {
    return (
        <section id="the-press" className="py-24 sm:py-32 lg:py-48">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-x-8 gap-y-20 lg:grid-cols-2 lg:gap-x-16">
                    <div>
                        {/* Item code as a structural label, so it reads as filing and not as a second eyebrow. */}
                        <p className="text-sm tracking-[0.1em] text-navy-900/45 uppercase sm:text-[0.8125rem]">
                            {product.sku} &middot; {headlines.eyebrow}
                        </p>

                        {/* The page saying hello, one quiet line resting on the headline. */}
                        <p className="mt-16 flex items-center gap-x-3 text-base text-navy-900/70 sm:text-[0.9375rem]">
                            <PeaceMuji className="h-6 w-6 text-navy-900/70" />
                            {greeting.byIteration.v4}
                        </p>

                        <h1 className="mt-6 max-w-[24ch] text-4xl tracking-tight text-balance text-navy-900 sm:text-5xl lg:text-6xl">
                            {headlines.hero}
                        </h1>

                        <p className="mt-10 max-w-[48ch] text-lg/8 text-pretty text-navy-900/60 sm:text-base/7">
                            {headlines.sub}
                        </p>

                        <div className="mt-16 max-w-sm">
                            <p className="text-base tabular-nums text-navy-900 sm:text-[0.9375rem]">
                                {product.price}
                            </p>
                            <p className="mt-1 text-sm text-navy-900/45 sm:text-[0.8125rem]">
                                {product.material} &middot; Dishwasher safe
                            </p>
                            <CatalogueButton href={product.shopUrl} className="mt-8">
                                Shop the press
                            </CatalogueButton>
                        </div>
                    </div>

                    {/* Product dead-centre on flat ground; the chip carries the offer. */}
                    <div className="relative bg-sage-50 p-10 sm:p-16 lg:p-20">
                        <img
                            src={images.product}
                            alt="The garlic press with both interchangeable baskets"
                            className="aspect-4/5 w-full object-contain mix-blend-multiply"
                        />
                        <Chip label={headlines.ctaEyebrow} value={product.promoValue} />
                    </div>
                </div>
            </div>
        </section>
    );
}
