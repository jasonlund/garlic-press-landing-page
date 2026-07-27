import { Head } from '@inertiajs/react';

import { ActOneProblem } from '@/components/v8/act-one-problem';
import { ActThreeButWait } from '@/components/v8/act-three-but-wait';
import { ActTwoSolution } from '@/components/v8/act-two-solution';
import { BeforeAfter } from '@/components/v8/before-after';
import { BulletList } from '@/components/v8/bullet-list';
import { FeatureRundown } from '@/components/v8/feature-rundown';
import { Offer } from '@/components/v8/offer';
import { SiteFooter } from '@/components/v8/site-footer';
import { SiteHeader } from '@/components/v8/site-header';
import { Testimonials } from '@/components/v8/testimonials';

/**
 * 08 · 1990s–2000s infomercial. Parody, and the page says so before it says
 * anything else.
 *
 * The running order is the format itself and is not rearrangeable: problem,
 * solution, proof, "but wait", claims, testimonials, close. Everything above the
 * offer exists to make the offer feel inevitable.
 *
 * Copy comes from `@/content/concepts` and is invented. The testimonials are
 * fictional characters and stay labelled as dramatisation in the section itself;
 * the footer carries the disclaimer.
 * and `Testimonials` for how that is declared on the page.
 */
export default function V8Infomercial() {
    return (
        <>
            <Head title="Order now! The Lagerstrom Heavy Duty Garlic Press">
                <meta
                    name="description"
                    content="Concept mockup in the voice of a 1990s infomercial. Four cloves in ten seconds, two interchangeable baskets, 100% stainless steel. All copy is invented parody."
                    head-key="description"
                />
            </Head>

            <div className="isolate bg-white font-infomercial-body text-navy-900">
                <SiteHeader />

                <main>
                    <ActOneProblem />
                    <ActTwoSolution />
                    <BeforeAfter />
                    <ActThreeButWait />
                    <BulletList />
                    <FeatureRundown />
                    <Testimonials />
                    <Offer />
                </main>

                <SiteFooter />
            </div>
        </>
    );
}
