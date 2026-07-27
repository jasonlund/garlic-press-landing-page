import { wishbook } from '@/content/concepts';

interface RunningHeadProps {
    /** Department or section name, set at the left of the rule. */
    left: string;
    /** Folio. Defaults to the catalogue page number so every section carries it. */
    right?: string;
    className?: string;
}

/**
 * The running head that sits above every section — department at the left,
 * folio at the right, a heavy rule underneath. Repeating it is the single most
 * catalogue-like thing on the page.
 */
export function RunningHead({ left, right = wishbook.page, className = '' }: RunningHeadProps) {
    return (
        <div
            className={`flex items-baseline justify-between gap-4 border-b-2 border-navy-900 pb-2 font-wishbook-condensed text-base/5 font-semibold tracking-[0.14em] uppercase sm:text-sm/5 ${className}`}
        >
            <p className="min-w-0 truncate">{left}</p>
            <p className="shrink-0 tabular-nums">{right}</p>
        </div>
    );
}
