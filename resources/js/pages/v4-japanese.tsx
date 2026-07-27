import { Head } from '@inertiajs/react';

import { Baskets } from '@/components/v4/baskets';
import { BuyCta } from '@/components/v4/buy-cta';
import { Features } from '@/components/v4/features';
import { Hero } from '@/components/v4/hero';
import { PullQuote } from '@/components/v4/pull-quote';
import { SiteFooter } from '@/components/v4/site-footer';
import { SiteHeader } from '@/components/v4/site-header';
import { Specifications } from '@/components/v4/specifications';
import { Stats } from '@/components/v4/stats';
import { Story } from '@/components/v4/story';
import { WhyAPress } from '@/components/v4/why-a-press';

/**
 * 04 · 1980s–90s Japanese catalogue minimal.
 *
 * One humanist grotesk at a single weight — hierarchy comes only from size,
 * tracking, colour and position. Zero border radii, flat product tiles, and a
 * staggered grid that never resolves into a row.
 */
export default function V4Japanese() {
    return (
        <>
            <Head title="Heavy Duty Garlic Press">
                <meta
                    name="description"
                    content="A 100% stainless steel garlic press with two interchangeable baskets, designed over two years by chef Brian Lagerstrom."
                    head-key="description"
                />
            </Head>

            <div className="isolate bg-white font-japan text-navy-900 antialiased">
                <SiteHeader />

                <main>
                    <Hero />
                    <Stats />
                    <WhyAPress />
                    <Story />
                    <Baskets />
                    <Features />
                    <PullQuote />
                    <Specifications />
                    <BuyCta />
                </main>

                <SiteFooter />
            </div>
        </>
    );
}
