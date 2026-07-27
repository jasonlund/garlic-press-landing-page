import { Media } from '@/components/media';
import { RailSection, SectionHeader } from '@/components/v3/rail';
import { headlines, media, product, story } from '@/content/press';

export function OriginStory() {
    return (
        <RailSection
            id="origin"
            index="03"
            label={headlines.storyEyebrow}
        >
            <SectionHeader
                title={headlines.storyTitle}
                action={{ name: 'Two baskets', href: '#baskets' }}
            />

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div className="flex flex-col gap-6">
                    {story.map((paragraph) => (
                        <p
                            key={paragraph}
                            className="max-w-[56ch] text-lg/8 text-pretty text-navy-900/70 sm:text-[1.0625rem]/7"
                        >
                            {paragraph}
                        </p>
                    ))}
                </div>

                <figure className="lg:pl-8">
                    <Media
                        asset={media.story}
                        className="aspect-square w-full object-cover grayscale outline-1 -outline-offset-1 outline-black/10"
                        decorative
                    />
                    <figcaption className="mt-4 border-t border-navy-900/20 pt-4 text-base uppercase text-navy-900/60 sm:text-sm">
                        {product.designer} &middot; {product.city}
                    </figcaption>
                </figure>
            </div>
        </RailSection>
    );
}
