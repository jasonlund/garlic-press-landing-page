import { Media } from '@/components/media';
import { RailSection, SectionHeader } from '@/components/v3/rail';
import { headlines, media, product } from '@/content/press';

const offer = [
    { term: 'Promo code', detail: product.promoCode },
    { term: 'Value', detail: product.promoValue },
    { term: 'Offer ends', detail: product.promoEnds },
    { term: 'Price', detail: product.price },
];

export function BuyCta() {
    return (
        <RailSection
            id="buy"
            index="08"
            label={headlines.ctaEyebrow}
            tone="dark"
            background="bg-navy-900 text-sage-50"
        >
            <SectionHeader title={headlines.ctaTitle} tone="dark" />

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div>
                    <p className="max-w-[48ch] text-lg/8 text-pretty text-sage-50/70 sm:text-[1.0625rem]/7">
                        {headlines.ctaSub}
                    </p>

                    <dl className="mt-10 divide-y divide-sage-50/20 border-t border-sage-50/20">
                        {offer.map((item) => (
                            <div
                                key={item.term}
                                className="flex items-baseline justify-between gap-x-8 py-4"
                            >
                                <dt className="text-base font-medium uppercase">{item.term}</dt>
                                <dd className="text-base uppercase tabular-nums text-sage-50/70 sm:text-sm">
                                    {item.detail}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-10">
                        <a
                            href={product.shopUrl}
                            className="inline-flex rounded-none border border-current px-8 py-3.5 text-base uppercase hover:bg-sage-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-200 sm:text-sm"
                        >
                            Shop the press
                        </a>
                    </div>

                    <p className="mt-6 max-w-[56ch] text-base text-pretty text-sage-50/60 sm:text-sm">
                        {product.price}. Sold and shipped by Amazon.
                    </p>
                </div>

                <div className="lg:pl-8">
                    <Media
                        asset={media.context}
                        className="aspect-[4/3] w-full object-cover outline-1 -outline-offset-1 outline-white/10"
                    />
                </div>
            </div>
        </RailSection>
    );
}
