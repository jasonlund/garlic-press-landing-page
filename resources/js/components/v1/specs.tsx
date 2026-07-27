import { Media } from '@/components/media';
import { media, product, specs } from '@/content/press';

export function Specs() {
    return (
        <section id="specs" className="border-b-2 border-navy-900 bg-white">
            <div className="mx-auto max-w-[90rem] px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
                <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-3">
                    <div>
                        <p className="font-bauhaus-mono text-base/5 tracking-wide text-navy-600 uppercase sm:text-sm/5">
                            {product.sku} / {product.material}
                        </p>
                        <h2 className="mt-8 max-w-[14ch] text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.9] font-medium tracking-[-0.017em] text-balance lowercase text-navy-900">
                            {product.name}
                        </h2>

                        <div className="relative mt-12 max-lg:hidden">
                            <span
                                aria-hidden="true"
                                className="absolute -bottom-6 -left-6 size-28 rounded-tr-full bg-sage-200"
                            />
                            <Media
                                asset={media.context}
                                className="relative aspect-square w-2/3 object-cover outline-1 -outline-offset-1 outline-black/5"
                            />
                        </div>
                    </div>

                    <dl className="lg:col-span-2">
                        {specs.map((spec) => (
                            <div
                                key={spec.term}
                                className="grid grid-cols-1 gap-x-8 gap-y-1 border-t-2 border-navy-900 py-5 sm:grid-cols-3"
                            >
                                <dt className="font-bauhaus-mono text-base/6 tracking-wide text-navy-900 uppercase sm:text-sm/6">
                                    {spec.term}
                                </dt>
                                <dd className="text-lg/7 text-pretty text-navy-900/70 sm:col-span-2 sm:text-base/6">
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
