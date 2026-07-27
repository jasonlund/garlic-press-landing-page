import { PeaceBraun } from '@/components/peace';
import { RailLabel, railGrid } from '@/components/v3/rail';
import { greeting, headlines, images, product } from '@/content/press';

export function Hero() {
    return (
        <section className="bg-sage-50 py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className={railGrid}>
                    <RailLabel index={product.sku} label={headlines.eyebrow} />

                    <div>
                        {/*
                         * The pictogram stays with the greeting in the body column
                         * rather than moving into the rail: the rail carries the
                         * part number and the section label, and the mark only
                         * reads as a greeting while it is on the same line as one.
                         */}
                        <p className="flex items-center gap-3 font-swiss-display text-2xl tracking-normal uppercase text-navy-900 sm:gap-4 sm:text-3xl">
                            <PeaceBraun className="h-7 w-auto fill-current sm:h-8" />
                            {greeting.byIteration.v3}
                        </p>

                        <h1 className="mt-6 max-w-[24ch] font-swiss-display text-5xl font-normal tracking-tight text-balance sm:text-6xl">
                            {headlines.hero}
                        </h1>

                        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
                            <div>
                                <p className="max-w-[48ch] text-lg/8 text-pretty text-navy-900/70 sm:text-[1.0625rem]/7">
                                    {headlines.sub}
                                </p>

                                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                                    <a
                                        href="#buy"
                                        className="inline-flex rounded-none border border-current px-8 py-3.5 text-base uppercase hover:bg-navy-900 hover:text-sage-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 sm:text-sm"
                                    >
                                        Shop the press
                                    </a>

                                    <p className="text-base uppercase text-navy-900/60 sm:text-sm">
                                        <a href="#origin" className="underline-offset-4 hover:underline">
                                            Why it took two years
                                        </a>
                                    </p>
                                </div>

                                <p className="mt-10 border-t border-navy-900/20 pt-4 text-base uppercase tabular-nums text-navy-900/60 sm:text-sm">
                                    {product.price} &middot; {product.material} &middot; Dishwasher safe
                                </p>
                            </div>

                            <div className="lg:pl-8">
                                <img
                                    src={images.product}
                                    alt={`The ${product.name} shown with both interchangeable baskets`}
                                    className="w-full mix-blend-multiply"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
