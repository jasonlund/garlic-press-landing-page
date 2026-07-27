/**
 * The hairline that frames the entire viewport like the trim line on a printed
 * poster. Fixed, so it stays put while the sheet scrolls underneath it.
 */
export function Frame() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-2 z-50 border border-navy-600/40"
        />
    );
}
