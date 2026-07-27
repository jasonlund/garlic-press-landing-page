import { Head, Link } from '@inertiajs/react';

import { conceptIterations } from '@/content/concepts';
import { images, iterations, product } from '@/content/press';

/**
 * Carried on the index rather than buried in a comment, so nothing fabricated
 * reaches a client review unannounced. `unsourcedCopy` in `content/press.ts`
 * holds the machine-readable version.
 */
const openItems = [
    {
        term: 'v6 spec figures',
        detail: 'The dimensional and mechanical tables on the Instrument iteration are invented — 178 mm length, 232 g mass, 4.6:1 lever ratio, 37 holes at ⌀4.8 mm, 1.9 kN at the chamber face, and roughly twenty more. They were written to make the spec-sheet direction legible and are plausible enough to be believed. Replace them with real measurements or remove the tables before this is published.',
    },
    {
        term: 'v7–v9 copy',
        detail: 'All three concept iterations use invented period copy, not anything Brian wrote or said. The v8 testimonials are fictional characters rather than customers.',
    },
    {
        term: 'Placeholder copy',
        detail: 'A handful of slots on v1–v6 have no source equivalent and are placeholders: four section eyebrows, two section titles, the stat labels, the spec terms, and all image alt text.',
    },
    {
        term: 'Launch code',
        detail: 'CRUSH5OFF and its July 31 expiry are hardcoded. The date will pass silently.',
    },
];

export default function Index() {
    return (
        <>
            <Head title="Design iterations" />

            <div className="min-h-full bg-sage-100 font-sans text-navy-900">
                <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
                    <header>
                        <img src={images.mark} alt="" className="h-10 w-auto" />
                        <p className="mt-8 text-sm/6 font-medium tracking-[0.18em] text-navy-600 uppercase">
                            {product.brand}
                        </p>
                        <h1 className="mt-4 max-w-[24ch] text-4xl font-medium tracking-tight text-balance sm:text-5xl">
                            Nine directions for the {product.name}
                        </h1>
                        <p className="mt-6 max-w-[56ch] text-lg/8 text-pretty text-navy-900/70 sm:text-base/7">
                            Same product, same copy, same palette. An arc through a century of how a
                            home goods store presents an object, ending somewhere ahead of us.
                        </p>
                    </header>

                    <ul role="list" className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
                        {iterations.map((iteration) => (
                            <li key={iteration.slug}>
                                <Link
                                    href={`/${iteration.slug}`}
                                    className="group block border-t border-navy-900/15 pt-6"
                                >
                                    <div className="flex items-baseline justify-between gap-4">
                                        <span className="font-mono text-sm/6 text-navy-600 tabular-nums">
                                            {iteration.number}
                                        </span>
                                        <span className="text-sm/6 text-navy-900/50">{iteration.era}</span>
                                    </div>

                                    <h2 className="mt-4 text-2xl font-medium tracking-tight group-hover:text-navy-600">
                                        {iteration.title}
                                    </h2>

                                    <p className="mt-2 max-w-[48ch] text-base/7 text-pretty text-navy-900/70">
                                        {iteration.blurb}
                                    </p>

                                    <p className="mt-4 text-sm/6 text-navy-900/50">{iteration.type}</p>
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-24 border-t border-navy-900/15 pt-10">
                        <h2 className="text-2xl font-medium tracking-tight">Concepts</h2>
                        <p className="mt-2 max-w-[56ch] text-base/7 text-pretty text-navy-900/70">
                            Looser period pastiches. These use invented copy written for the format
                            rather than Brian&rsquo;s own words.
                        </p>

                        <ul
                            role="list"
                            className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3"
                        >
                            {conceptIterations.map((iteration) => (
                                <li key={iteration.slug}>
                                    <Link
                                        href={`/${iteration.slug}`}
                                        className="group block border-t border-navy-900/15 pt-6"
                                    >
                                        <div className="flex items-baseline justify-between gap-4">
                                            <span className="font-mono text-sm/6 text-navy-600 tabular-nums">
                                                {iteration.number}
                                            </span>
                                            <span className="text-sm/6 text-navy-900/50">
                                                {iteration.era}
                                            </span>
                                        </div>

                                        <h3 className="mt-4 text-2xl font-medium tracking-tight group-hover:text-navy-600">
                                            {iteration.title}
                                        </h3>

                                        <p className="mt-2 max-w-[48ch] text-base/7 text-pretty text-navy-900/70">
                                            {iteration.blurb}
                                        </p>

                                        <p className="mt-4 text-sm/6 text-navy-900/50">
                                            {iteration.type}
                                        </p>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-24 border-t border-navy-900/15 pt-10">
                        <h2 className="text-2xl font-medium tracking-tight">Before this goes live</h2>

                        <dl className="mt-8 divide-y divide-navy-900/10 border-t border-navy-900/10">
                            {openItems.map((item) => (
                                <div
                                    key={item.term}
                                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-3 sm:gap-8"
                                >
                                    <dt className="font-mono text-base/7 font-medium text-navy-900 sm:text-sm/7">
                                        {item.term}
                                    </dt>
                                    <dd className="max-w-[68ch] text-lg/7 text-pretty text-navy-900/70 sm:col-span-2 sm:text-base/7">
                                        {item.detail}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>
        </>
    );
}
