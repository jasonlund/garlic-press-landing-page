import { Media } from '@/components/media';
import { Chip } from '@/components/v4/chip';
import { media, product, specs } from '@/content/press';

export function Specifications() {
    return (
        <section id="specs" className="py-24 sm:py-32 lg:py-48">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 items-start gap-x-8 gap-y-16 lg:grid-cols-2 lg:gap-x-16">
                    <div className="relative rounded-none bg-sage-50">
                        <Media
                            asset={media.context}
                            className="aspect-4/3 w-full object-cover"
                        />
                        <Chip label="Article" value={product.sku} />
                    </div>

                    <div>
                        <p className="text-sm tracking-[0.06em] text-navy-900/45 sm:text-[0.8125rem]">
                            {product.brand}
                        </p>
                        <h2 className="mt-8 max-w-[35ch] text-3xl tracking-tight text-balance text-navy-900 sm:text-4xl">
                            {product.name}
                        </h2>

                        <dl className="mt-12 border-t border-navy-900/10">
                            {specs.map((spec) => (
                                <div
                                    key={spec.term}
                                    className="grid grid-cols-1 gap-x-8 gap-y-1 border-b border-navy-900/10 py-6 sm:grid-cols-3"
                                >
                                    <dt className="text-base text-navy-900 sm:text-[0.9375rem]">{spec.term}</dt>
                                    <dd className="text-base text-pretty text-navy-900/55 sm:col-span-2 sm:text-[0.9375rem]">
                                        {spec.detail}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>
        </section>
    );
}
