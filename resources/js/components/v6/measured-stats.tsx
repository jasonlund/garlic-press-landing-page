import { statMeta } from '@/components/v6/data';
import { stats } from '@/content/press';

/** Four counts from the shared content, set as measured figures. */
export function MeasuredStats() {
    return (
        <section className="bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <h2 className="font-instrument-mono text-[0.75rem]/4 tracking-wide text-navy-900/50 uppercase">
                    Record of build
                </h2>

                <dl className="mt-10 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <div key={stat.label} className="border-t border-navy-900/15 pt-6">
                            <dt className="text-base/6 font-medium text-navy-900 sm:text-sm/6">
                                {stat.label}
                            </dt>
                            <dd className="mt-4 font-instrument-mono text-5xl tracking-tight text-navy-900 tabular-nums">
                                {stat.value}
                            </dd>
                            <dd className="mt-3 font-instrument-mono text-[0.8125rem]/5 text-navy-900/50 tabular-nums sm:text-[0.75rem]/5">
                                {statMeta[stat.label]}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
