import { RailSection, SectionHeader } from '@/components/v3/rail';
import { product, stats } from '@/content/press';

export function Stats() {
    return (
        <RailSection index="01" label="The object">
            <SectionHeader
                title={product.name}
                action={{ name: 'Specifications', href: '#specs' }}
            />

            <dl className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="flex flex-col-reverse gap-y-3 border-t border-navy-900/20 pt-4"
                    >
                        <dt className="text-base uppercase text-navy-900/60 sm:text-sm">
                            {stat.label}
                        </dt>
                        <dd className="font-swiss-display text-4xl font-normal tracking-tight tabular-nums sm:text-5xl">
                            {stat.value}
                        </dd>
                    </div>
                ))}
            </dl>
        </RailSection>
    );
}
