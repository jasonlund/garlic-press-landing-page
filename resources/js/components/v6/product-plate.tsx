import { images } from '@/content/press';

/**
 * The product alone on a navy field. No caption, no rule, no figure number —
 * the sheet that follows carries all of the data. The inverted screen blend
 * drops the shot's white studio ground into the navy and leaves the machined
 * edges lit.
 */
export function ProductPlate() {
    return (
        <section className="bg-navy-900">
            <div className="mx-auto flex max-w-7xl justify-center px-6 py-24 sm:py-40 lg:px-8">
                <img
                    src={images.product}
                    alt="The Heavy Duty Garlic Press with both interchangeable baskets."
                    className="w-3/5 max-w-md mix-blend-screen invert sm:w-[35%]"
                />
            </div>
        </section>
    );
}
