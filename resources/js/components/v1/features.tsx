import { Media } from '@/components/media';
import { features, headlines } from '@/content/press';

export function Features() {
    return (
        <section id="features" className="border-b-2 border-navy-900">
            <div className="mx-auto max-w-[90rem] px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
                <div>
                    <p className="font-bauhaus-mono text-base/5 tracking-wide text-navy-600 uppercase sm:text-sm/5">
                        {headlines.featuresEyebrow}
                    </p>
                    <h2 className="mt-8 max-w-[18ch] text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.9] font-medium tracking-[-0.017em] text-balance lowercase text-navy-900">
                        {headlines.featuresTitle}
                    </h2>
                </div>

                <dl className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
                    {features.map((feature) => (
                        <div key={feature.name} className="border-t-2 border-navy-900 pt-6">
                            <p className="font-bauhaus-mono text-base/5 tracking-wide text-navy-600 tabular-nums uppercase sm:text-sm/5">
                                {feature.index} / {feature.short}
                            </p>
                            <dt className="mt-4 text-2xl font-medium tracking-[-0.017em] lowercase text-navy-900 sm:text-xl">
                                {feature.name}
                            </dt>
                            <dd className="mt-3 max-w-[56ch] text-lg/7 text-pretty text-navy-900/70 sm:text-base/6">
                                {feature.description}
                            </dd>
                            <Media
                                asset={feature}
                                className="mt-8 aspect-3/2 w-full object-cover outline-1 -outline-offset-1 outline-black/5"
                            />
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
