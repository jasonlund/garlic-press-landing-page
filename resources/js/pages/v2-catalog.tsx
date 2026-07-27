import { Head } from '@inertiajs/react';

import { CatalogBaskets } from '@/components/v2/catalog-baskets';
import { CatalogCta } from '@/components/v2/catalog-cta';
import { CatalogFeatures } from '@/components/v2/catalog-features';
import { CatalogFooter } from '@/components/v2/catalog-footer';
import { CatalogHeader } from '@/components/v2/catalog-header';
import { CatalogHero } from '@/components/v2/catalog-hero';
import { CatalogPlate } from '@/components/v2/catalog-plate';
import { CatalogQuote } from '@/components/v2/catalog-quote';
import { CatalogSpecs } from '@/components/v2/catalog-specs';
import { CatalogStory } from '@/components/v2/catalog-story';
import { CatalogWhyAPress } from '@/components/v2/catalog-why-a-press';
import { product } from '@/content/press';

/**
 * 02 · 1950s American housewares catalog. Libre Franklin throughout, price at
 * display scale, hairline rules, and a page-wide zero radius.
 */
export default function V2Catalog() {
    return (
        <>
            <Head title={`${product.name} — ${product.brand}`}>
                <meta
                    name="description"
                    content="A 100% stainless steel garlic press with two interchangeable baskets, designed over two years by chef Brian Lagerstrom."
                    head-key="description"
                />
            </Head>

            <div className="isolate min-h-full bg-sage-50 font-catalog text-navy-900">
                <CatalogHeader />

                <main>
                    <CatalogHero />
                    <CatalogPlate />
                    <CatalogWhyAPress />
                    <CatalogStory />
                    <CatalogBaskets />
                    <CatalogFeatures />
                    <CatalogQuote />
                    <CatalogSpecs />
                    <CatalogCta />
                </main>

                <CatalogFooter />
            </div>
        </>
    );
}
