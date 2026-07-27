import { Media } from '@/components/media';
import { Action } from '@/components/v1/action';
import { headlines, media, product } from '@/content/press';

export function Cta() {
    return (
        <section id="buy" className="relative overflow-hidden bg-navy-900 text-sage-50">
            <span
                aria-hidden="true"
                className="absolute -right-24 -bottom-24 size-72 rounded-full bg-navy-700 sm:size-96"
            />

            <div className="relative mx-auto max-w-[90rem] px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
                <div className="grid grid-cols-1 items-end gap-x-8 gap-y-12 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <p className="font-bauhaus-mono text-base/5 tracking-wide text-sage-300 uppercase sm:text-sm/5">
                            {headlines.ctaEyebrow}
                        </p>

                        <h2 className="mt-8 max-w-[16ch] text-[clamp(2.25rem,7vw,5.5rem)] leading-[0.9] font-medium tracking-[-0.017em] text-balance lowercase">
                            {headlines.ctaTitle}
                        </h2>

                        <p className="mt-8 max-w-[48ch] text-lg/7 text-pretty text-sage-50/70 sm:text-base/6">
                            {headlines.ctaSub}
                        </p>

                        <div className="mt-10">
                            <Action
                                href={product.shopUrl}
                                size="lead"
                                className="text-sage-50 hover:text-sage-300"
                            >
                                Shop on Amazon
                            </Action>
                        </div>

                        <p className="mt-10 border-t-2 border-sage-50 pt-4 font-bauhaus-mono text-base/6 tracking-wide tabular-nums uppercase sm:text-sm/6">
                            Code {product.promoCode} / {product.promoValue} / Ends{' '}
                            {product.promoEnds}
                        </p>
                    </div>

                    <div>
                        <Media
                            asset={media.baskets}
                            className="aspect-square w-full rounded-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
