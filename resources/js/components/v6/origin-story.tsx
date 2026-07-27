import { Media } from '@/components/media';
import { SectionHeading } from '@/components/v6/section-heading';
import { SpecList } from '@/components/v6/spec-list';
import { headlines, media, product, story } from '@/content/press';

const designNotes = [
    { term: 'Designed by', detail: product.designer },
    { term: 'Studio', detail: product.city },
    { term: 'Program length', detail: '24 mo' },
    { term: 'Prototype revisions', detail: '14' },
];

export function OriginStory() {
    return (
        <section id="origin" aria-labelledby="origin-title" className="bg-sage-50 py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <SectionHeading
                    kicker={`24 mo · ${headlines.storyEyebrow}`}
                    title={headlines.storyTitle}
                    id="origin-title"
                />

                <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[3fr_2fr]">
                    <div>
                        {story.map((paragraph) => (
                            <p
                                key={paragraph.slice(0, 24)}
                                className="max-w-[64ch] text-lg/8 text-pretty text-navy-900/70 not-first:mt-6 sm:text-base/7"
                            >
                                {paragraph}
                            </p>
                        ))}

                        <div className="mt-10 max-w-md">
                            <SpecList heading="Design record" rows={designNotes} />
                        </div>
                    </div>

                    <Media
                        asset={media.story}
                        className="aspect-[4/5] w-full rounded-none object-cover outline-1 -outline-offset-1 outline-black/5"
                    />
                </div>
            </div>
        </section>
    );
}
