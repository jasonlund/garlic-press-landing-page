import { RailSection, SectionHeader } from '@/components/v3/rail';
import { features, headlines } from '@/content/press';

export function Features() {
    return (
        <RailSection
            id="features"
            index="05"
            label={headlines.featuresEyebrow}
        >
            <SectionHeader
                title={headlines.featuresTitle}
                action={{ name: 'Specifications', href: '#specs' }}
            />

            <dl className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {features.map((feature) => (
                    <div key={feature.name}>
                        <dt className="max-w-[20ch] font-swiss-display text-2xl font-normal tracking-tight text-pretty lg:text-[2rem]/10">
                            {feature.name}
                        </dt>
                        <dd className="mt-4 max-w-[40ch] text-lg/8 text-pretty text-navy-900/70 sm:text-[1.0625rem]/7">
                            {feature.description}
                        </dd>
                    </div>
                ))}
            </dl>
        </RailSection>
    );
}
