import { Head } from '@inertiajs/react';

import { BasketCells } from '@/components/v7/basket-cells';
import { Callouts } from '@/components/v7/callouts';
import { HeroCell } from '@/components/v7/hero-cell';
import { Masthead } from '@/components/v7/masthead';
import { MoreViews } from '@/components/v7/more-views';
import { OrderBlock } from '@/components/v7/order-block';
import { SiteFooter } from '@/components/v7/site-footer';
import { SpecTable } from '@/components/v7/spec-table';
import { wishbook } from '@/content/concepts';

/**
 * 07 · 1980s–90s Sears wishbook. A catalogue page, not a nostalgia poster:
 * dense ruled cells, running heads on every section, lettered callouts keyed to
 * the photographs, and a price set larger than the product name.
 *
 * Copy comes from `content/concepts.ts` — invented period pastiche, which is
 * The copy is invented period pastiche, not anything Brian wrote or said —
 * see the note on the index and the header of `content/concepts.ts`.
 */
export default function V7Wishbook() {
    return (
        <>
            <Head title={`${wishbook.headline} — ${wishbook.catalogNo}`}>
                <meta
                    name="description"
                    content="Catalogue concept mockup. All-steel garlic press with two interchangeable baskets, four cloves at a time, dishwasher safe."
                    head-key="description"
                />
            </Head>

            <div className="isolate min-h-full bg-paper-50 font-wishbook text-navy-900">

                <Masthead />

                <main>
                    <HeroCell />
                    <Callouts />
                    <BasketCells />
                    <MoreViews />
                    <SpecTable />
                    <OrderBlock />
                </main>

                <SiteFooter />
            </div>
        </>
    );
}
