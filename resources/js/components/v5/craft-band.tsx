import { Media } from '@/components/media';
import { headlines, media, product, story } from '@/content/press';

/**
 * The process band. Everything else on the page runs warm; this one strip is
 * black and white — the founder portrait is desaturated on a full-bleed navy field.
 */
export function CraftBand() {
    return (
        <section id="story" className="bg-navy-900 py-20 sm:py-28">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:px-8">
                <Media
                    asset={media.story}
                    decorative
                    className="aspect-square w-full rounded-[min(1vw,8px)] object-cover grayscale outline-1 -outline-offset-1 outline-white/10"
                />

                <div>
                    <p className="text-base/7 font-medium tracking-[-0.01em] text-sage-300 sm:text-sm/6">
                        {headlines.storyEyebrow}
                    </p>

                    <h2 className="mt-6 max-w-[30ch] font-dtc-display text-4xl font-light tracking-[-0.01em] text-balance text-white sm:text-5xl">
                        {headlines.storyTitle}
                    </h2>

                    <div className="mt-8 flex flex-col gap-6">
                        {story.map((paragraph) => (
                            <p
                                key={paragraph.slice(0, 24)}
                                className="max-w-[56ch] text-lg/8 tracking-[-0.01em] text-pretty text-white/70 sm:text-base/7"
                            >
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    <p className="mt-10 border-t border-white/15 pt-6 text-base/6 tracking-[-0.01em] text-white/50 sm:text-sm/6">
                        {product.designer} &middot; {product.city}
                    </p>
                </div>
            </div>
        </section>
    );
}
