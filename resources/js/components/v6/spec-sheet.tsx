import { specNote, specTables } from '@/components/v6/data';
import { SectionHeading } from '@/components/v6/section-heading';
import { SpecList } from '@/components/v6/spec-list';
import { specs } from '@/content/press';

export function SpecSheet() {
    return (
        <section id="spec" aria-labelledby="spec-title" className="bg-sage-100 py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <SectionHeading
                    kicker="LHG-GP-01 · sheet 01 of 01"
                    title="Specifications"
                    description="Everything the press is, in the order an engineer would ask for it."
                    id="spec-title"
                />

                <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-3">
                    {specTables.map((table) => (
                        <SpecList key={table.heading} heading={table.heading} rows={table.rows} />
                    ))}
                </div>

                <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <SpecList heading="What ships" rows={specs} prose />
                    </div>

                    <p className="font-instrument-mono text-[0.8125rem]/5 text-navy-900/50 sm:text-[0.75rem]/5">
                        {specNote}
                    </p>
                </div>
            </div>
        </section>
    );
}
