import { PeaceBauhaus } from '@/components/peace';
import { Action } from '@/components/v1/action';
import { GridLines } from '@/components/v1/grid-lines';
import { greeting, headlines, images, product } from '@/content/press';

export function Hero() {
    return (
        <section className="relative border-b-2 border-navy-900">
            <GridLines />

            <div className="relative mx-auto max-w-[90rem] px-6 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24 lg:px-12">
                {/*
                 * The greeting leads in the display voice and the existing mono line
                 * stays underneath as utility text, so the two sit in different
                 * registers rather than reading as two stacked eyebrows.
                 */}
                <p className="flex items-center gap-3 text-[2rem] leading-none font-medium tracking-[-0.017em] lowercase text-navy-900 sm:gap-4 sm:text-[2.5rem]">
                    <PeaceBauhaus className="h-8 w-auto fill-navy-900 sm:h-10" />
                    {greeting.byIteration.v1}
                </p>

                <p className="mt-6 font-bauhaus-mono text-base/5 tracking-wide text-navy-600 uppercase sm:text-sm/5">
                    {headlines.eyebrow}
                </p>

                <div className="mt-10 grid grid-cols-1 items-end gap-x-8 gap-y-12 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <h1 className="max-w-[13ch] text-[clamp(3rem,11vw,8.75rem)] leading-[0.85] font-medium tracking-[-0.017em] text-balance lowercase text-navy-900">
                            {headlines.hero}
                        </h1>

                        <p className="mt-10 max-w-[48ch] text-lg/7 text-pretty text-navy-900/70 sm:text-base/6">
                            {headlines.sub}
                        </p>

                        <div className="mt-10 flex flex-wrap items-center gap-4">
                            <Action
                                href={product.shopUrl}
                                size="lead"
                                className="text-navy-900 hover:text-navy-600"
                            >
                                Shop the press
                            </Action>
                            <Action href="#the-press" className="text-navy-900 hover:text-navy-600">
                                Why two years
                            </Action>
                        </div>

                        <p className="mt-10 border-t-2 border-navy-900 pt-4 font-bauhaus-mono text-base/6 tracking-wide text-navy-900 tabular-nums uppercase sm:text-sm/6">
                            {product.price} / {product.material} / {product.sku}
                        </p>
                    </div>

                    <div>
                        <div className="flex items-end justify-start gap-4 lg:justify-end">
                            <span
                                aria-hidden="true"
                                className="size-14 bg-navy-600 [clip-path:polygon(0_100%,100%_0,100%_100%)] sm:size-20"
                            />
                            <span
                                aria-hidden="true"
                                className="size-16 rounded-tl-full bg-sage-300 sm:size-24"
                            />
                            <span
                                aria-hidden="true"
                                className="size-8 rounded-full bg-navy-900 sm:size-12"
                            />
                        </div>

                        <img
                            src={images.product}
                            alt="The garlic press standing beside both interchangeable baskets"
                            className="mt-6 aspect-square w-full object-contain mix-blend-multiply"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
