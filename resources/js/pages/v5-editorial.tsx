import { Head } from '@inertiajs/react';

import { BasketLadder } from '@/components/v5/basket-ladder';
import { BuyCta } from '@/components/v5/buy-cta';
import { CraftBand } from '@/components/v5/craft-band';
import { FeatureCarousel } from '@/components/v5/feature-carousel';
import { Hero } from '@/components/v5/hero';
import { HeroTiles } from '@/components/v5/hero-tiles';
import { PullQuote } from '@/components/v5/pull-quote';
import { SiteFooter } from '@/components/v5/site-footer';
import { SiteHeader } from '@/components/v5/site-header';
import { SpecTable } from '@/components/v5/spec-table';
import { StatBand } from '@/components/v5/stat-band';
import { WhyAPress } from '@/components/v5/why-a-press';
import { product } from '@/content/press';

/**
 * 05 · 2010s–20s warm industrial DTC editorial. The category default executed
 * straight: Work Sans throughout, Fraunces light for display, uniform −0.01em
 * tracking, 2–8px corners, and one black-and-white process band.
 */
export default function EditorialIteration() {
    return (
        <>
            <Head title={product.name}>
                <meta
                    name="description"
                    content="A 100% stainless steel garlic press with two interchangeable baskets, designed over two years by chef Brian Lagerstrom."
                    head-key="description"
                />
            </Head>

            <div className="isolate bg-white font-dtc tracking-[-0.01em] text-navy-900">
                <SiteHeader />

                <main>
                    <Hero />
                    <HeroTiles />
                    <StatBand />
                    <WhyAPress />
                    <CraftBand />
                    <BasketLadder />
                    <FeatureCarousel />
                    <PullQuote />
                    <SpecTable />
                    <BuyCta />
                </main>

                <SiteFooter />
            </div>
        </>
    );
}
