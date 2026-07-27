interface CheckIconProps {
    /**
     * Must include a `fill-*` class — the icon sets no colour of its own so the
     * two grounds (navy and white) never collide on the same property.
     */
    className: string;
}

/** Heroicons v2, 24 solid, `check`. The infomercial tick. */
export function CheckIcon({ className }: CheckIconProps) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-6 h-lh shrink-0 ${className}`}>
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M20.53 4.72a.75.75 0 0 1 0 1.06l-11.25 11.25a.75.75 0 0 1-1.06 0L2.47 12.28a.75.75 0 0 1 1.06-1.06l5.72 5.72 10.72-10.72a.75.75 0 0 1 1.06 0Z"
            />
        </svg>
    );
}
