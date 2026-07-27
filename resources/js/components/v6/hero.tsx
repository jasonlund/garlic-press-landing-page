import { PeaceInstrument } from '@/components/peace';
import { quickReference } from '@/components/v6/data';
import { SpecList } from '@/components/v6/spec-list';
import { greeting, headlines, product } from '@/content/press';

export function Hero() {
    return (
        <section id="press" className="bg-sage-50 py-20 sm:py-28">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-[3fr_2fr] lg:px-8">
                <div>
                    {/* The bold kicker slot, now the greeting: the mark is a drawn part, dimensioned and numbered like the rest. */}
                    <p className="flex items-center gap-x-4 text-lg/6 font-semibold text-navy-900">
                        <PeaceInstrument className="h-7 w-auto text-navy-900" />
                        {greeting.byIteration.v6}
                    </p>

                    <h1 className="mt-6 max-w-[24ch] text-4xl font-light tracking-tight text-balance text-navy-900 sm:text-5xl lg:text-6xl">
                        {headlines.hero}
                    </h1>

                    <p className="mt-6 font-instrument-mono text-[0.75rem]/4 tracking-wide text-navy-900/50 uppercase">
                        {product.sku} / 304-SS
                    </p>

                    <p className="mt-8 max-w-[48ch] text-lg/8 text-pretty text-navy-900/70 sm:text-base/7">
                        {headlines.sub}
                    </p>

                    <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
                        <a
                            href="#buy"
                            className="inline-flex w-full items-center justify-center rounded-none bg-navy-900 px-6 py-3.5 text-base/5 font-medium text-white hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-500 sm:w-[13.6875rem]"
                        >
                            Shop the press
                        </a>
                        <a
                            href="#spec"
                            className="text-base/5 font-medium text-navy-900 hover:text-navy-600"
                        >
                            Read the spec sheet <span aria-hidden="true">&rarr;</span>
                        </a>
                    </div>

                    <p className="mt-10 font-instrument-mono text-[0.8125rem]/5 tracking-wide text-navy-900/50 tabular-nums uppercase sm:text-[0.75rem]/4">
                        {product.price} · 18/10 · 232 g · 178 mm · 02 baskets
                    </p>
                </div>

                <div className="lg:self-end">
                    <SpecList heading="Quick reference" rows={quickReference} />
                </div>
            </div>
        </section>
    );
}
