import { Head } from '@inertiajs/react';

import { Baskets } from '@/components/v1/baskets';
import { Cta } from '@/components/v1/cta';
import { Features } from '@/components/v1/features';
import { Footer } from '@/components/v1/footer';
import { Frame } from '@/components/v1/frame';
import { Header } from '@/components/v1/header';
import { Hero } from '@/components/v1/hero';
import { Quote } from '@/components/v1/quote';
import { Specs } from '@/components/v1/specs';
import { Stats } from '@/components/v1/stats';
import { Story } from '@/components/v1/story';
import { WhyAPress } from '@/components/v1/why-a-press';

/**
 * 01 · 1920s–30s Bauhaus. Geometric modernism: the layout grid drawn on the page
 * as ornament, flat primitives in two inks, and a hairline trim frame around the
 * whole sheet.
 */
export default function V1Bauhaus() {
    return (
        <>
            <Head title="Heavy Duty Garlic Press">
                <meta
                    name="description"
                    content="A 100% stainless steel garlic press with two interchangeable baskets, designed over two years by chef Brian Lagerstrom."
                    head-key="description"
                />
            </Head>

            <div className="isolate min-h-dvh bg-sage-50 font-bauhaus text-navy-900">
                <Frame />

                <Header />

                <main>
                    <Hero />
                    <Stats />
                    <WhyAPress />
                    <Story />
                    <Baskets />
                    <Features />
                    <Quote />
                    <Specs />
                    <Cta />
                </main>

                <Footer />
            </div>
        </>
    );
}
