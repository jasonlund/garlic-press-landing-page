import { Media } from '@/components/media';
import { RailSection, SectionHeader } from '@/components/v3/rail';
import { baskets, headlines, media } from '@/content/press';

export function Baskets() {
    return (
        <RailSection
            id="baskets"
            index="04"
            label={headlines.basketsEyebrow}
            background="bg-sage-100"
        >
            <SectionHeader
                title={headlines.basketsTitle}
                action={{ name: 'Features', href: '#features' }}
            />

            <p className="mt-6 max-w-[56ch] text-lg/8 text-pretty text-navy-900/70 sm:text-[1.0625rem]/7">
                {headlines.basketsSub}
            </p>

            <Media
                asset={media.baskets}
                className="mt-10 aspect-[16/9] w-full object-cover outline-1 -outline-offset-1 outline-black/10"
            />

            <ul role="list" className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
                {baskets.map((basket) => (
                    <li key={basket.name}>
                        <Media
                            asset={basket}
                            className="aspect-square w-full object-cover outline-1 -outline-offset-1 outline-black/10"
                            decorative
                        />

                        <div className="mt-6 flex items-baseline justify-between gap-x-8 border-t border-navy-900/20 pt-4">
                            <h3 className="font-swiss-display text-xl font-medium uppercase">
                                {basket.name}
                            </h3>
                            <p className="shrink-0 text-base tabular-nums text-navy-900/60 sm:text-sm">
                                {basket.index}
                            </p>
                        </div>

                        <p className="mt-3 max-w-[48ch] text-lg/8 text-pretty text-navy-900/70 sm:text-[1.0625rem]/7">
                            {basket.description}
                        </p>
                    </li>
                ))}
            </ul>
        </RailSection>
    );
}
