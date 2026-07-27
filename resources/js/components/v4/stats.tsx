import { stats } from '@/content/press';

export function Stats() {
    return (
        <section className="pb-24 sm:pb-32 lg:pb-48">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <h2 className="sr-only">The press in numbers</h2>

                <dl className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4 lg:gap-x-16">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="flex flex-col-reverse gap-3 border-t border-navy-900/15 pt-6"
                        >
                            <dt className="text-base text-navy-900/50 sm:text-[0.8125rem]">{stat.label}</dt>
                            <dd className="text-4xl tabular-nums tracking-tight text-navy-900 sm:text-5xl">
                                {stat.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
