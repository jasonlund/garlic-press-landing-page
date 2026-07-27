import { disclaimer } from '@/content/concepts';

interface ConceptDisclaimerProps {
    /** Match the host iteration's ground so the bar reads as part of the page. */
    className?: string;
}

/**
 * Required on every concept iteration (v7–v9). Those pages use invented period
 * copy rather than Brian's own words, so the claim has to be visible on the
 * page itself, not just in a code comment.
 */
export function ConceptDisclaimer({ className = '' }: ConceptDisclaimerProps) {
    return (
        <aside
            className={`border-b border-current/15 px-6 py-3 text-center lg:px-8 ${className}`}
            aria-label="Concept disclaimer"
        >
            <p className="mx-auto max-w-[92ch] font-sans text-base/6 tracking-normal normal-case sm:text-sm/6">
                {disclaimer}
            </p>
        </aside>
    );
}
