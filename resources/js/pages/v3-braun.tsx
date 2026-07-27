import { Head } from '@inertiajs/react';

import { Baskets } from '@/components/v3/baskets';
import { BuyCta } from '@/components/v3/buy-cta';
import { Features } from '@/components/v3/features';
import { Hero } from '@/components/v3/hero';
import { OriginStory } from '@/components/v3/origin-story';
import { PullQuote } from '@/components/v3/pull-quote';
import { SiteFooter } from '@/components/v3/site-footer';
import { SiteHeader } from '@/components/v3/site-header';
import { Specifications } from '@/components/v3/specifications';
import { Stats } from '@/components/v3/stats';
import { WhyAPress } from '@/components/v3/why-a-press';
import { product } from '@/content/press';

/**
 * 03 · 1960s–70s Braun / Swiss objective functionalism. A 176px label rail runs
 * down every section, hairline rules mark each header, and nothing is centered,
 * rounded, or letterspaced.
 */
export default function V3Braun() {
    return (
        <>
            <Head title={`${product.name} — ${product.brand}`} />

            <div className="isolate min-h-full bg-sage-50 font-swiss text-navy-900">
                <SiteHeader />

                <main>
                    <Hero />
                    <Stats />
                    <WhyAPress />
                    <OriginStory />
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
