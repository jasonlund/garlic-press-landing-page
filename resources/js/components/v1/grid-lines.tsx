interface GridLinesProps {
    /** Extra positioning utilities for the absolutely positioned overlay. */
    className?: string;
}

/**
 * The six-column layout grid, drawn on screen as ornament rather than hidden in
 * the stylesheet. Purely decorative, so it is hidden from assistive tech.
 */
export function GridLines({ className = '' }: GridLinesProps) {
    return (
        <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 grid grid-cols-6 divide-x divide-navy-600/15 ${className}`}
        >
            {Array.from({ length: 6 }, (_, column) => (
                <div key={column} />
            ))}
        </div>
    );
}
