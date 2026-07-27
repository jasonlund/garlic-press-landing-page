import { Media } from '@/components/media';
import { CatalogEyebrow, CatalogHeading, CatalogSection } from '@/components/v2/catalog-section';
import { headlines, media, product, story } from '@/content/press';

export function CatalogStory() {
    return (
        <CatalogSection id="story">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                    <Media
                        asset={media.story}
                        decorative
                        className="aspect-4/5 w-full object-cover outline-1 -outline-offset-1 outline-navy-900/10"
                    />
                </div>

                <div className="lg:col-span-7">
                    <CatalogHeading eyebrow={headlines.storyEyebrow} title={headlines.storyTitle} />

                    {story.map((paragraph) => (
                        <p
                            key={paragraph}
                            className="mt-6 max-w-[48ch] text-lg/8 text-pretty text-navy-900/70 sm:text-base/7"
                        >
                            {paragraph}
                        </p>
                    ))}

                    <div className="mt-10 border-t border-navy-900/20 pt-4">
                        <CatalogEyebrow>
                            {product.designer} &middot; {product.city}
                        </CatalogEyebrow>
                    </div>
                </div>
            </div>
        </CatalogSection>
    );
}
