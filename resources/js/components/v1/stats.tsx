import { stats } from '@/content/press';

export function Stats() {
    return (
        <section className="border-b-2 border-navy-900 bg-sage-100">
            <div className="mx-auto max-w-[90rem] px-6 py-12 sm:px-8 sm:py-16 lg:px-12">
                <h2 className="sr-only">The press by the numbers</h2>

                <dl className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="flex flex-col-reverse gap-3 border-t-2 border-navy-900 pt-5"
                        >
                            <dt className="font-bauhaus-mono text-base/5 tracking-wide text-navy-900/60 uppercase sm:text-sm/5">
                                {stat.label}
                            </dt>
                            <dd className="text-[clamp(3rem,7vw,5.5rem)] leading-[0.85] font-medium tracking-[-0.017em] text-navy-900 tabular-nums">
                                {stat.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
