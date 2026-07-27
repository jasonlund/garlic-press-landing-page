import { Media } from '@/components/media';
import { RailSection, SectionHeader } from '@/components/v3/rail';
import { media, product, quotes } from '@/content/press';

/** The heft line, set against the b-roll of the press landing in a palm. */
const quote = quotes[0];

export function PullQuote() {
    return (
        <RailSection index="06" label="In the hand" background="bg-sage-100">
            <SectionHeader
                title="The weight is the point"
                action={{ name: 'Specifications', href: '#specs' }}
            />

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div>
                    <figure>
                        <blockquote className="max-w-[35ch] font-swiss-display text-3xl font-normal tracking-tight text-pretty sm:text-4xl">
                            <p className="relative before:absolute before:inline before:-translate-x-full before:content-['\201C'] after:inline after:content-['\201D']">{quote.text}</p>
                        </blockquote>

                        <figcaption className="mt-6 border-t border-navy-900/20 pt-4 text-base uppercase text-navy-900/60 sm:text-sm">
                            <cite className="not-italic">{quote.attribution}</cite> &middot;{' '}
                            {product.city}
                        </figcaption>
                    </figure>
                </div>

                <div className="lg:pl-8">
                    <Media
                        asset={media.heft}
                        className="aspect-square w-full object-cover outline-1 -outline-offset-1 outline-black/10"
                    />
                </div>
            </div>
        </RailSection>
    );
}
