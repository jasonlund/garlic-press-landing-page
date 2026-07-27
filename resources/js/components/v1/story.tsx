import { Media } from '@/components/media';
import { headlines, media, product, story } from '@/content/press';

export function Story() {
    return (
        <section id="the-press" className="border-b-2 border-navy-900">
            <div className="mx-auto max-w-[90rem] px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
                <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <p className="font-bauhaus-mono text-base/5 tracking-wide text-navy-600 uppercase sm:text-sm/5">
                            {headlines.storyEyebrow}
                        </p>

                        <h2 className="mt-8 max-w-[18ch] text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.9] font-medium tracking-[-0.017em] text-balance lowercase text-navy-900">
                            {headlines.storyTitle}
                        </h2>

                        <div className="mt-10 flex flex-col gap-6 border-t-2 border-navy-900 pt-8">
                            {story.map((paragraph) => (
                                <p
                                    key={paragraph}
                                    className="max-w-[56ch] text-lg/7 text-pretty text-navy-900/70 sm:text-base/6"
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="relative">
                            <span
                                aria-hidden="true"
                                className="absolute -top-4 -left-4 size-20 bg-sage-200 [clip-path:polygon(0_0,100%_0,0_100%)] sm:size-28"
                            />
                            <Media
                                asset={media.story}
                                className="relative aspect-4/5 w-full object-cover outline-1 -outline-offset-1 outline-black/5"
                            />
                        </div>

                        <p className="mt-6 border-t-2 border-navy-900 pt-4 font-bauhaus-mono text-base/6 tracking-wide text-navy-900 uppercase sm:text-sm/6">
                            {product.designer} / {product.city}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
