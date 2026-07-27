import { RunningHead } from '@/components/v7/running-head';
import { wishbook } from '@/content/concepts';
import { product } from '@/content/press';

/** Second column of the spec block — the ordering facts, catalogue shorthand. */
const ordering = [
    { term: 'CAT. NO.', detail: wishbook.catalogNo.replace('CAT. NO. ', '') },
    { term: 'STOCK NO.', detail: product.sku },
    { term: 'STEEL', detail: product.material },
    { term: 'PRICE', detail: `${product.price} each` },
    { term: 'DESIGNED BY', detail: product.designer },
    { term: 'MADE IN', detail: product.city },
    { term: 'SHIPS TO', detail: 'United States only at launch' },
];

interface SpecListProps {
    heading: string;
    entries: { term: string; detail: string }[];
    className?: string;
}

function SpecList({ heading, entries, className = '' }: SpecListProps) {
    return (
        <div className={`bg-paper-50 p-4 sm:p-6 ${className}`}>
            <h3 className="font-wishbook-condensed text-xl font-bold tracking-[0.1em] uppercase sm:text-lg">
                {heading}
            </h3>

            <dl className="mt-4 divide-y divide-navy-900/20 border-t border-navy-900/20">
                {entries.map((entry) => (
                    <div key={entry.term} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-2">
                        <dt className="font-wishbook-condensed text-base/6 font-semibold tracking-[0.12em] uppercase sm:text-sm/6">
                            {entry.term}
                        </dt>
                        <dd className="min-w-0 text-base/6 text-navy-900/75 tabular-nums sm:text-right sm:text-sm/6">
                            {entry.detail}
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

/**
 * The spec block, set as two ruled columns so the page keeps reading as a
 * catalogue table rather than a marketing feature list.
 */
export function SpecTable() {
    return (
        <section id="specs" aria-labelledby="specs-heading" className="bg-paper-50">
            <div className="mx-auto max-w-7xl px-6 py-8 sm:py-10 lg:px-8">
                <RunningHead left="Specifications · Complete" />

                <h2
                    id="specs-heading"
                    className="mt-6 max-w-[35ch] font-wishbook-condensed text-3xl font-bold uppercase text-balance sm:text-4xl"
                >
                    Every figure on this item
                </h2>

                <div className="mt-6 grid gap-px border-2 border-navy-900 bg-navy-900/25 lg:grid-cols-2">
                    <SpecList heading="The press" entries={wishbook.specs} />
                    <SpecList heading="Ordering" entries={ordering} />
                </div>
            </div>
        </section>
    );
}
