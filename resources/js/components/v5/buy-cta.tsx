import { Cta } from '@/components/v5/cta';
import { headlines, product } from '@/content/press';

export function BuyCta() {
    return (
        <section id="buy" className="bg-sage-100 py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
                <p className="text-base/7 font-medium tracking-[-0.01em] text-navy-600 sm:text-sm/6">
                    {headlines.ctaEyebrow}
                </p>

                <h2 className="mx-auto mt-6 max-w-[30ch] font-dtc-display text-4xl font-light tracking-[-0.01em] text-balance text-navy-900 sm:text-5xl">
                    {headlines.ctaTitle}
                </h2>

                <p className="mx-auto mt-6 max-w-[48ch] text-lg/8 tracking-[-0.01em] text-pretty text-navy-900/70 sm:text-base/7">
                    {headlines.ctaSub}
                </p>

                {/* One price, shown plainly. The promo is a code the customer applies at
                    checkout, so nothing here pre-computes a discounted figure. */}
                <p className="mt-10 font-dtc-display text-4xl font-light tracking-[-0.01em] text-navy-900 tabular-nums sm:text-5xl">
                    {product.price}
                </p>

                <p className="mt-6 text-base/7 tracking-[-0.01em] text-navy-900/60 sm:text-sm/6">
                    {product.promoValue} at checkout with code{' '}
                    <span className="font-medium text-navy-900">{product.promoCode}</span> &middot; ends{' '}
                    {product.promoEnds}
                </p>

                <Cta href={product.shopUrl} variant="solid" className="mt-10">
                    Shop on Amazon
                </Cta>
            </div>
        </section>
    );
}
