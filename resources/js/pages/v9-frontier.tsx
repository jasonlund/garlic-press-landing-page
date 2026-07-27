import { Head } from '@inertiajs/react';

import { Baskets } from '@/components/v9/baskets';
import { ChiliPanel } from '@/components/v9/chili-panel';
import { Coupon } from '@/components/v9/coupon';
import { Masthead } from '@/components/v9/masthead';
import { OrderBlock } from '@/components/v9/order-block';
import { Particulars } from '@/components/v9/particulars';
import { Proclamation } from '@/components/v9/proclamation';
import { Rule } from '@/components/v9/rule';
import { SiteFooter } from '@/components/v9/site-footer';
import { Testimonial } from '@/components/v9/testimonial';

/**
 * 09 · 1890s frontier handbill. The page is a single printed sheet: an aged
 * paper ground, a double-ruled border frame, woodtype display over a period text
 * serif, and one idea per line down a centred axis.
 *
 * Centring is deliberate and total. A broadside is composed on a vertical axis
 * because the compositor sets one line at a time and rags nothing, so the usual
 * preference for left-aligned heading groups is suspended here — the two places
 * it survives are the proprietor's chili note and the particulars list on narrow
 * screens, where centred body copy would be genuinely harder to read.
 *
 * The copy is invented period pastiche, not anything Brian wrote or said —
 * see the note on the index and the header of `content/concepts.ts`. The
 * sheet on navy so it can never be mistaken for part of the pastiche.
 */
export default function V9Frontier() {
    return (
        <>
            <Head title="THE LAGERSTROM PRESS · A Marvel of Modern Steel">
                <meta
                    name="description"
                    content="An 1890s handbill for the Lagerstrom Heavy Duty Garlic Press: four cloves at a stroke, two baskets, entire of stainless steel. $49.99 delivered. Concept mockup — invented period copy."
                    head-key="description"
                />
            </Head>

            <div className="isolate min-h-dvh bg-paper-200 font-frontier-text text-ink">

                <div className="px-2 py-4 sm:px-6 sm:py-10">
                    {/* The sheet. Heavy double rule outside, hairline inside — the
                        period border frame, and the reason nothing here is rounded. */}
                    <div className="mx-auto max-w-4xl border-4 border-double border-ink bg-paper-50 p-1.5 sm:border-8 sm:p-3">
                        <div className="border border-ink">
                            <main>
                                <Masthead />

                                <Rule weight="triple" className="mx-5 sm:mx-10" />

                                <Proclamation />

                                <Rule weight="triple" className="mx-5 sm:mx-10" />

                                <Particulars />

                                <Rule weight="double" className="mx-5 sm:mx-10" />

                                <ChiliPanel />

                                <Rule weight="triple" className="mx-5 sm:mx-10" />

                                <Baskets />

                                <Testimonial />

                                <Coupon />

                                <OrderBlock />
                            </main>

                            <SiteFooter />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
