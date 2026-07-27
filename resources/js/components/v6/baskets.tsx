import { Media } from '@/components/media';
import { basketSpecs } from '@/components/v6/data';
import { SectionHeading } from '@/components/v6/section-heading';
import { SpecList } from '@/components/v6/spec-list';
import { baskets, headlines } from '@/content/press';

export function Baskets() {
    return (
        <section id="baskets" aria-labelledby="baskets-title" className="bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <SectionHeading
                    kicker={`${headlines.basketsEyebrow} · 02 plates`}
                    title={headlines.basketsTitle}
                    description={headlines.basketsSub}
                    id="baskets-title"
                />

                <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
                    {baskets.map((basket) => (
                        <article key={basket.index}>
                            <Media
                                asset={basket}
                                className="aspect-[4/3] w-full rounded-none object-cover outline-1 -outline-offset-1 outline-black/5"
                            />

                            <p className="mt-8 font-instrument-mono text-[0.75rem]/4 tracking-wide text-navy-900/50 uppercase">
                                {basket.index} / {basketSpecs[basket.index][0].detail}
                            </p>

                            <h3 className="mt-4 text-2xl font-light tracking-tight text-balance text-navy-900">
                                {basket.name}
                            </h3>

                            <p className="mt-4 max-w-[56ch] text-lg/8 text-pretty text-navy-900/70 sm:text-base/7">
                                {basket.description}
                            </p>

                            <div className="mt-8">
                                <SpecList rows={basketSpecs[basket.index].slice(1)} />
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
