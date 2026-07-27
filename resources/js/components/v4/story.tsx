import { Media } from '@/components/media';
import { headlines, media, product, story } from '@/content/press';

export function Story() {
    return (
        <section id="story" className="bg-sage-50 py-24 sm:py-32 lg:py-48">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 items-start gap-x-8 gap-y-16 lg:grid-cols-2 lg:gap-x-16">
                    <Media
                        asset={media.story}
                        className="aspect-square w-full rounded-none object-cover"
                    />

                    <div className="lg:pt-8">
                        <p className="text-sm tracking-[0.06em] text-navy-900/45 sm:text-[0.8125rem]">
                            {headlines.storyEyebrow}
                        </p>

                        <h2 className="mt-8 max-w-[35ch] text-3xl tracking-tight text-balance text-navy-900 sm:text-4xl">
                            {headlines.storyTitle}
                        </h2>

                        <div className="mt-10 flex flex-col gap-6">
                            {story.map((paragraph) => (
                                <p key={paragraph} className="max-w-[56ch] text-lg/8 text-pretty text-navy-900/60 sm:text-base/7">
                                    {paragraph}
                                </p>
                            ))}
                        </div>

                        <p className="mt-12 text-sm text-navy-900/45 sm:text-[0.8125rem]">
                            {product.designer} &middot; {product.city}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
