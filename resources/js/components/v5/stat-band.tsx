import { stats } from '@/content/press';

export function StatBand() {
    return (
        <section className="bg-white py-16 sm:py-20">
            <h2 className="sr-only">By the numbers</h2>

            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <ul role="list" className="grid grid-cols-2 gap-x-12 gap-y-10 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <li key={stat.label} className="border-t border-navy-900/15 pt-6">
                            <p className="font-dtc-display text-4xl font-light tracking-[-0.01em] text-navy-900 tabular-nums sm:text-5xl">
                                {stat.value}
                            </p>
                            <p className="mt-3 max-w-[24ch] text-base/6 tracking-[-0.01em] text-pretty text-navy-900/60 sm:text-sm/6">
                                {stat.label}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
