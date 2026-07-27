import { SectionHeading } from '@/components/v6/section-heading';
import { SpecList } from '@/components/v6/spec-list';
import { headlines, product } from '@/content/press';

const orderData = [
    { term: 'Part number', detail: product.sku },
    { term: 'Price', detail: product.price },
    { term: 'Launch code', detail: product.promoCode },
    { term: 'Code value', detail: product.promoValue },
    { term: 'Offer ends', detail: product.promoEnds },
];

export function BuyPanel() {
    return (
        <section id="buy" aria-labelledby="buy-title" className="bg-navy-900 py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <SectionHeading
                    kicker={`${headlines.ctaEyebrow} · ends ${product.promoEnds}`}
                    title={headlines.ctaTitle}
                    description={headlines.ctaSub}
                    id="buy-title"
                    inverted
                />

                <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[3fr_2fr]">
                    <div>
                        <p className="font-instrument-mono text-[0.75rem]/4 tracking-wide text-white/60 uppercase">
                            Enter at checkout
                        </p>
                        <p className="mt-5 border border-white/25 px-6 py-5 font-instrument-mono text-2xl tracking-wide text-white tabular-nums sm:text-xl">
                            {product.promoCode}
                        </p>

                        <a
                            href={product.shopUrl}
                            className="mt-8 inline-flex w-full items-center justify-center rounded-none bg-white px-6 py-3.5 text-base/5 font-medium text-navy-900 hover:bg-sage-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-[13.6875rem]"
                        >
                            Shop on Amazon
                        </a>

                        <p className="mt-8 font-instrument-mono text-[0.8125rem]/5 tracking-wide text-white/60 tabular-nums uppercase sm:text-[0.75rem]/4">
                            {product.sku} · 304-SS · 232 g · ships from Amazon
                        </p>
                    </div>

                    <div className="lg:self-end">
                        <SpecList heading="Order data" rows={orderData} inverted />
                    </div>
                </div>
            </div>
        </section>
    );
}
