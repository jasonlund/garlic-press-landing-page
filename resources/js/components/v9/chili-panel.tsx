import { Rule } from '@/components/v9/rule';
import { sections } from '@/components/v9/copy';
import { frontier } from '@/content/concepts';

/**
 * The proprietor's aside about jarred garlic, boxed and set small in the margin
 * the way a printer would drop a personal note beside the trade copy. Its body is
 * left-aligned inside the box: everything else on the sheet is centred, and the
 * break in rhythm is what marks this as an interjection rather than an offer.
 */
export function ChiliPanel() {
    return (
        <section className="py-12 sm:py-16">
            <div className="mx-auto max-w-[68ch] px-5 sm:px-10">
                <aside className="max-w-md border border-ink bg-paper-200 p-5 sm:ml-auto sm:p-6">
                    <h2 className="text-center text-base/6 tracking-[0.22em] text-ink/75 sm:text-sm/6">
                        {sections.chili.label}
                    </h2>

                    <Rule weight="hair" className="mt-4" />

                    <p className="mt-4 text-base/7 text-pretty text-ink sm:text-sm/6">
                        {frontier.chiliLine}
                    </p>
                </aside>
            </div>
        </section>
    );
}
