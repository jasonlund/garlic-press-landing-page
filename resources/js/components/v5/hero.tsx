import { PeaceEditorial } from '@/components/peace';
import { ArrowLink, Cta } from '@/components/v5/cta';
import { greeting, headlines, images, product } from '@/content/press';

export function Hero() {
    return (
        <section className="bg-sage-50 pt-8 pb-20 sm:pt-12 lg:pb-28">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:px-8">
                <div>
                    {/* The greeting takes the eyebrow slot outright — one hello, not a hello over a label. */}
                    <p className="flex items-center gap-x-2.5 text-base/7 font-medium tracking-[-0.01em] text-navy-600 sm:text-sm/6">
                        <PeaceEditorial className="h-5 w-5 text-navy-600" />
                        {greeting.byIteration.v5}
                    </p>

                    <h1 className="mt-6 max-w-[24ch] font-dtc-display text-5xl font-light tracking-[-0.01em] text-balance text-navy-900 sm:text-6xl">
                        {headlines.hero}
                    </h1>

                    <p className="mt-6 max-w-[48ch] text-lg/8 tracking-[-0.01em] text-pretty text-navy-900/70 sm:text-base/7">
                        {headlines.sub}
                    </p>

                    {/* Product name left, price right, on one baseline; material below; rule closes the cell. */}
                    <div className="mt-10 border-b border-navy-900/15 pb-5">
                        <div className="flex items-baseline justify-between gap-6">
                            <p className="min-w-0 text-xl/7 font-medium tracking-[-0.01em] text-navy-900">
                                {product.name}
                            </p>
                            <p className="shrink-0 text-xl/7 font-medium tracking-[-0.01em] text-navy-900 tabular-nums">
                                {product.price}
                            </p>
                        </div>
                        <p className="mt-1 text-base/7 tracking-[-0.01em] text-navy-900/50 sm:text-sm/6">
                            {product.material}
                        </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
                        <Cta href={product.shopUrl}>Shop the garlic press</Cta>
                        <ArrowLink href="#story">{headlines.storyTitle}</ArrowLink>
                    </div>
                </div>

                <div className="lg:pl-8">
                    <img
                        src={images.product}
                        alt={`The ${product.name} with both interchangeable baskets`}
                        className="w-full mix-blend-multiply"
                    />
                </div>
            </div>
        </section>
    );
}
