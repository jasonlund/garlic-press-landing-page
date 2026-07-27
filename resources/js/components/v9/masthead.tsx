import { PeaceFrontier } from '@/components/peace';
import { Ornament, Rule } from '@/components/v9/rule';
import { standfirst } from '@/components/v9/copy';
import { frontier } from '@/content/concepts';
import { greeting } from '@/content/press';

/**
 * The broadside masthead: one idea per line, each line a different face, size and
 * measure, rules between. The headline is split on its spaces so the three words
 * can climb and fall the way woodtype does on a real handbill — small, enormous,
 * middling — while staying a single `<h1>` for assistive technology.
 *
 * Every Rye size is a `clamp()` with a 1.5rem floor: the face is display-only and
 * turns to mud below about 24px, so it may shrink with the viewport but never
 * past that.
 */
const headlineScale = [
    'text-[clamp(1.5rem,4.5vw,2.25rem)]/[1.1]',
    'text-[clamp(1.75rem,8vw,4.5rem)]/[0.95]',
    'text-[clamp(1.5rem,6vw,3.25rem)]/[1]',
];

export function Masthead() {
    const words = frontier.headline.split(' ');

    return (
        // The masthead spans the full sheet rather than the 68ch measure the
        // sections below use: its headline words cannot wrap, so the widest one
        // needs every millimetre inside the frame.
        <header className="px-5 pt-10 pb-12 text-center sm:px-10 sm:pt-14 sm:pb-16">
            <p className="mx-auto max-w-[44ch] text-base/6 tracking-[0.22em] text-ink/75 sm:text-sm/6">
                {frontier.overline}
            </p>

            <Ornament className="mx-auto mt-5 w-40 sm:w-56" />

            <h1 className="mt-6 font-frontier text-ink">
                {words.map((word, index) => (
                    <span
                        key={word}
                        className={`block text-balance ${headlineScale[index % headlineScale.length]}`}
                    >
                        {word}
                    </span>
                ))}
            </h1>

            {/*
             * The manicule set inline with the greeting, the way a compositor set a
             * printer's fist in the line to point the reader at what mattered. It
             * follows the headline so the sheet announces the product first and then
             * greets you, which is the order a barker would work in.
             */}
            <p className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xl/7 tracking-[0.12em] text-ink sm:text-lg/7">
                <PeaceFrontier className="h-6 w-auto text-ink" />
                {greeting.byIteration.v9}
            </p>

            <Rule weight="hair" className="mx-auto mt-8 w-24" />

            <p className="mx-auto mt-6 max-w-[40ch] text-xl/7 tracking-[0.12em] text-pretty text-navy-900 sm:text-lg/7">
                {frontier.subhead}
            </p>

            <Rule weight="triple" className="mx-auto mt-8 max-w-2xl" />

            <p className="mx-auto mt-6 max-w-[56ch] text-base/6 tracking-[0.14em] text-pretty text-ink/75 sm:text-sm/6">
                {standfirst}
            </p>
        </header>
    );
}
