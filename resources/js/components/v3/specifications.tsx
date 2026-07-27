import { RailSection, SectionHeader } from '@/components/v3/rail';
import { product, specs } from '@/content/press';

export function Specifications() {
    return (
        <RailSection id="specs" index="07" label="Reference">
            <SectionHeader
                title="Specifications"
                action={{ name: `Shop — ${product.price}`, href: '#buy' }}
            />

            <dl className="mt-10 divide-y divide-navy-900/15 border-t border-navy-900/15">
                {specs.map((spec) => (
                    <div
                        key={spec.term}
                        className="grid grid-cols-1 gap-y-2 py-5 md:grid-cols-[176px_1fr] md:gap-x-8"
                    >
                        <dt className="text-base font-medium uppercase">{spec.term}</dt>
                        <dd className="max-w-[56ch] text-lg/8 text-pretty text-navy-900/70 sm:text-[1.0625rem]/7">
                            {spec.detail}
                        </dd>
                    </div>
                ))}
            </dl>
        </RailSection>
    );
}
