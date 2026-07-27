import { Media } from '@/components/media';
import { baskets, headlines } from '@/content/press';

export function Baskets() {
    return (
        <section id="baskets" className="border-b-2 border-navy-900 bg-white">
            <div className="mx-auto max-w-[90rem] px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
                <div>
                    <p className="font-bauhaus-mono text-base/5 tracking-wide text-navy-600 uppercase sm:text-sm/5">
                        {headlines.basketsEyebrow}
                    </p>
                    <h2 className="mt-8 max-w-[18ch] text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.9] font-medium tracking-[-0.017em] text-balance lowercase text-navy-900">
                        {headlines.basketsTitle}
                    </h2>
                    <p className="mt-8 max-w-[48ch] text-lg/7 text-pretty text-navy-900/70 sm:text-base/6">
                        {headlines.basketsSub}
                    </p>
                </div>

                <dl className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2">
                    {baskets.map((basket, index) => (
                        <div key={basket.name}>
                            <div className="relative">
                                <span
                                    aria-hidden="true"
                                    className={`absolute size-24 sm:size-32 ${
                                        index === 0
                                            ? '-top-4 -left-4 rounded-br-full bg-sage-200'
                                            : '-right-4 -bottom-4 rounded-tl-full bg-navy-600'
                                    }`}
                                />
                                <Media
                                    asset={basket}
                                    decorative
                                    className="relative aspect-square w-full rounded-full object-cover"
                                />
                            </div>

                            <p className="mt-8 border-t-2 border-navy-900 pt-4 font-bauhaus-mono text-base/5 tracking-wide text-navy-600 tabular-nums uppercase sm:text-sm/5">
                                {basket.index} / {basket.short}
                            </p>
                            <dt className="mt-4 text-3xl font-medium tracking-[-0.017em] lowercase text-navy-900 sm:text-2xl">
                                {basket.name}
                            </dt>
                            <dd className="mt-3 max-w-[48ch] text-lg/7 text-pretty text-navy-900/70 sm:text-base/6">
                                {basket.description}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
