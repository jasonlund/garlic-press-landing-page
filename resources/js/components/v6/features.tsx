import { Media } from '@/components/media';
import { featureMeta } from '@/components/v6/data';
import { SectionHeading } from '@/components/v6/section-heading';
import { features, headlines } from '@/content/press';

export function Features() {
    return (
        <section id="features" aria-labelledby="features-title" className="bg-sage-50 py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <SectionHeading
                    kicker={`${headlines.featuresEyebrow} · 04 notes`}
                    title={headlines.featuresTitle}
                    id="features-title"
                />

                <dl className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => (
                        <div key={feature.index}>
                            <Media
                                asset={feature}
                                className="aspect-[4/3] w-full rounded-none object-cover outline-1 -outline-offset-1 outline-black/5"
                            />

                            <p className="mt-8 font-instrument-mono text-[0.75rem]/4 tracking-wide text-navy-900/50 tabular-nums uppercase">
                                {feature.index} / {featureMeta[feature.index]}
                            </p>

                            <dt className="mt-4 text-lg/7 font-medium text-navy-900 sm:text-base/7">
                                {feature.name}
                            </dt>
                            <dd className="mt-2 text-lg/8 text-pretty text-navy-900/70 sm:text-base/7">
                                {feature.description}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
