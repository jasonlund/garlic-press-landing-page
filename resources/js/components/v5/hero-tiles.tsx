import { Media } from '@/components/media';
import { headlines, media } from '@/content/press';

const tiles = [
    {
        href: '#baskets',
        heading: headlines.basketsEyebrow,
        action: 'See both baskets',
        asset: media.baskets,
    },
    {
        href: '#features',
        heading: headlines.featuresEyebrow,
        action: 'See every detail',
        asset: media.context,
    },
];

/**
 * The asymmetric 2-up spread: roughly 48/52, headline pinned to the top-left of
 * each tile and the action pinned to the bottom-left, nothing centred.
 */
export function HeroTiles() {
    return (
        <section className="bg-sage-50 pb-20 sm:pb-28">
            <h2 className="sr-only">Explore the press</h2>

            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-[12fr_13fr] lg:px-8">
                {tiles.map((tile) => (
                    <a
                        key={tile.href}
                        href={tile.href}
                        className="group relative isolate overflow-hidden rounded-[min(1vw,8px)] outline-1 -outline-offset-1 outline-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
                    >
                        <Media
                            asset={tile.asset}
                            className="block aspect-4/5 w-full object-cover transition-transform duration-300 group-hover:scale-105 sm:aspect-5/4 lg:aspect-4/5"
                        />

                        {/* Two edge-anchored scrims rather than one full-height wash, so the
                            middle of the media stays clear and neither label floats on a slab. */}
                        <div
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-2/5 bg-linear-to-b from-navy-900/75 to-transparent"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-navy-900/85 to-transparent"
                        />

                        <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-10">
                            <p className="max-w-[20ch] font-dtc-display text-3xl font-light tracking-[-0.01em] text-balance text-white sm:text-4xl">
                                {tile.heading}
                            </p>
                            <p className="text-base/6 font-medium tracking-[-0.01em] text-white sm:text-sm/6">
                                {tile.action} <span aria-hidden="true">&rarr;</span>
                            </p>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
}
