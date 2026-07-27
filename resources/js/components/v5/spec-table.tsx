import { product, specs } from '@/content/press';

export function SpecTable() {
    return (
        <section id="specs" className="bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
                    <div>
                        <p className="text-base/7 font-medium tracking-[-0.01em] text-navy-600 sm:text-sm/6">
                            {product.sku}
                        </p>
                        <h2 className="mt-6 max-w-[30ch] font-dtc-display text-4xl font-light tracking-[-0.01em] text-balance text-navy-900 sm:text-5xl">
                            Everything in the box
                        </h2>
                    </div>

                    <dl className="lg:pt-2">
                        {specs.map((spec) => (
                            <div
                                key={spec.term}
                                className="grid grid-cols-1 gap-x-12 gap-y-1 border-t border-navy-900/15 py-5 sm:grid-cols-[10rem_1fr]"
                            >
                                <dt className="text-base/7 font-medium tracking-[-0.01em] text-navy-900 sm:text-sm/6">
                                    {spec.term}
                                </dt>
                                <dd className="text-base/7 tracking-[-0.01em] text-pretty text-navy-900/60 tabular-nums sm:text-sm/6">
                                    {spec.detail}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
}
