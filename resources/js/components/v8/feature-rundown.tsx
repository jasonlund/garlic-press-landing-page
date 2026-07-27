import { Media } from '@/components/media';
import { ActLabel, Shout } from '@/components/v8/display';
import { features } from '@/content/press';

/**
 * The demonstration reel: four claims, each with the footage that proves it.
 *
 * Each cell is a term and its two details, so the DOM order stays `dt` first for
 * validity while `order-*` puts the footage above the name on screen, which is
 * the way the format captions a demo.
 */
export function FeatureRundown() {
    return (
        <section id="features" aria-labelledby="features-title" className="bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <ActLabel className="text-navy-900/60">Watch it happen</ActLabel>

                <Shout as="h2" id="features-title" className="mt-6 max-w-[20ch] text-navy-900">
                    Don&rsquo;t believe us? Watch!
                </Shout>

                <dl className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => (
                        <div key={feature.index} className="flex flex-col gap-3">
                            <dt className="order-2 font-infomercial text-3xl/8 uppercase text-navy-900 sm:text-2xl/7">
                                {feature.name}
                            </dt>

                            <dd className="order-1">
                                <Media
                                    asset={feature}
                                    decorative
                                    className="aspect-square w-full object-cover outline-1 -outline-offset-1 outline-black/10"
                                />
                            </dd>

                            <dd className="order-3 text-xl/8 font-normal text-pretty text-navy-900/70 sm:text-lg/7">
                                {feature.description}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
