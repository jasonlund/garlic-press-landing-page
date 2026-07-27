import { Media } from '@/components/media';
import { PeaceCatalog } from '@/components/peace';
import { CatalogButton } from '@/components/v2/catalog-button';
import { CatalogEyebrow } from '@/components/v2/catalog-section';
import { greeting, headlines, media, product } from '@/content/press';

/**
 * A flat sage rectangle laid over the plate photograph — no float, no shadow,
 * no radius. The copy block is pulled into the image the way a catalog pastes
 * a type block over a full-bleed scene.
 */
export function CatalogHero() {
    return (
        <section className="bg-sage-50 pt-12 pb-20 sm:pt-16 sm:pb-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-8 lg:col-start-5 lg:row-start-1">
                        <Media
                            asset={media.context}
                            className="aspect-4/3 w-full object-cover outline-1 -outline-offset-1 outline-navy-900/10 lg:aspect-16/10"
                        />
                    </div>

                    <div className="relative -mt-16 mr-6 bg-sage-100 p-8 sm:mr-20 sm:p-12 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:-mr-8 lg:mt-0 lg:self-center lg:p-14">
                        {/*
                         * The greeting opens the copy card in the slab voice the rest
                         * of the catalog uses for anything spoken, so it leads the
                         * card without displacing the 10px caps label under it.
                         */}
                        <p className="flex items-center gap-3 font-catalog-slab text-2xl tracking-tight text-navy-900">
                            <PeaceCatalog className="h-7 w-auto text-navy-900" />
                            {greeting.byIteration.v2}
                        </p>

                        <CatalogEyebrow className="mt-5 text-navy-600">
                            {headlines.eyebrow}
                        </CatalogEyebrow>

                        <h1 className="mt-4 max-w-[30ch] text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                            {headlines.hero}
                        </h1>

                        <p className="mt-6 max-w-[48ch] text-lg/8 text-pretty text-navy-900/70 sm:text-base/7">
                            {headlines.sub}
                        </p>

                        <div className="mt-10 flex flex-wrap gap-4">
                            <CatalogButton href={product.shopUrl}>Shop on Amazon</CatalogButton>
                            <CatalogButton href="#specs" variant="secondary">
                                Specifications
                            </CatalogButton>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
