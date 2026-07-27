import { Head } from '@inertiajs/react';

import { Baskets } from '@/components/v6/baskets';
import { BuyPanel } from '@/components/v6/buy-panel';
import { Features } from '@/components/v6/features';
import { FieldNote } from '@/components/v6/field-note';
import { Hero } from '@/components/v6/hero';
import { MeasuredStats } from '@/components/v6/measured-stats';
import { OriginStory } from '@/components/v6/origin-story';
import { ProductPlate } from '@/components/v6/product-plate';
import { SiteFooter } from '@/components/v6/site-footer';
import { SiteHeader } from '@/components/v6/site-header';
import { SpecSheet } from '@/components/v6/spec-sheet';
import { TimedTrial } from '@/components/v6/timed-trial';

/**
 * 06 · Near-future instrument. The page is the product's own technical
 * documentation: part numbers, measured units, and one photograph.
 */
export default function V6Instrument() {
    return (
        <>
            <Head title="Heavy Duty Garlic Press · LHG-GP-01">
                <meta
                    name="description"
                    content="LHG-GP-01. A 304 stainless steel garlic press with two interchangeable baskets, designed over two years by chef Brian Lagerstrom."
                    head-key="description"
                />
            </Head>

            <div className="isolate bg-white font-instrument">
                <SiteHeader />

                <main>
                    <Hero />
                    <ProductPlate />
                    <SpecSheet />
                    <MeasuredStats />
                    <TimedTrial />
                    <OriginStory />
                    <Baskets />
                    <Features />
                    <FieldNote />
                    <BuyPanel />
                </main>

                <SiteFooter />
            </div>
        </>
    );
}
