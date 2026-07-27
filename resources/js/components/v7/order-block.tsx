import { Button } from '@/components/v7/button';
import { Price } from '@/components/v7/price';
import { RunningHead } from '@/components/v7/running-head';
import { wishbook } from '@/content/concepts';
import { product } from '@/content/press';

const orderRow = {
    quantity: '1',
    catalogNo: '49-9137',
    item: 'Heavy-duty garlic press, 2 baskets',
    weight: '8 oz.',
    price: product.price,
};

/**
 * The order form at the back of the section — one ruled line item, then the
 * money. This is the page's only filled button.
 */
export function OrderBlock() {
    return (
        <section id="order" aria-labelledby="order-heading" className="bg-paper-50">
            <div className="mx-auto max-w-7xl px-6 py-8 sm:py-10 lg:px-8">
                <RunningHead left={`How to order · ${wishbook.catalogNo}`} />

                <h2
                    id="order-heading"
                    className="mt-6 max-w-[35ch] font-wishbook-condensed text-3xl font-bold uppercase text-balance sm:text-4xl"
                >
                    {wishbook.orderLine}
                </h2>

                <div className="-mx-6 -my-2 mt-6 overflow-x-auto whitespace-nowrap lg:-mx-8">
                    <div className="inline-block min-w-full px-6 py-2 align-middle lg:px-8">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b-2 border-navy-900">
                                    <th
                                        scope="col"
                                        className="py-2 pr-4 font-wishbook-condensed text-base/6 font-semibold tracking-[0.12em] whitespace-nowrap sm:text-sm/6"
                                    >
                                        Qty.
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-4 py-2 font-wishbook-condensed text-base/6 font-semibold tracking-[0.12em] whitespace-nowrap sm:text-sm/6"
                                    >
                                        Cat. no.
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-4 py-2 font-wishbook-condensed text-base/6 font-semibold tracking-[0.12em] whitespace-nowrap sm:text-sm/6"
                                    >
                                        Item
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-4 py-2 font-wishbook-condensed text-base/6 font-semibold tracking-[0.12em] whitespace-nowrap sm:text-sm/6"
                                    >
                                        Ship wt.
                                    </th>
                                    <th
                                        scope="col"
                                        className="py-2 pl-4 text-right font-wishbook-condensed text-base/6 font-semibold tracking-[0.12em] whitespace-nowrap sm:text-sm/6"
                                    >
                                        Price
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-navy-900/25">
                                    <td className="py-3 pr-4 text-base/6 tabular-nums sm:text-sm/6">
                                        {orderRow.quantity}
                                    </td>
                                    <td className="px-4 py-3 text-base/6 font-semibold tabular-nums sm:text-sm/6">
                                        {orderRow.catalogNo}
                                    </td>
                                    <td className="px-4 py-3 text-base/6 sm:text-sm/6">{orderRow.item}</td>
                                    <td className="px-4 py-3 text-base/6 tabular-nums sm:text-sm/6">
                                        {orderRow.weight}
                                    </td>
                                    <td className="py-3 pl-4 text-right text-base/6 font-semibold tabular-nums sm:text-sm/6">
                                        {orderRow.price}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="mt-8 grid gap-px border-2 border-navy-900 bg-navy-900/25 lg:grid-cols-12">
                    <div className="bg-paper-50 p-5 sm:p-6 lg:col-span-7">
                        <h3 className="font-wishbook-condensed text-xl font-bold tracking-[0.1em] uppercase sm:text-lg">
                            Terms of this offer
                        </h3>

                        <dl className="mt-4 divide-y divide-navy-900/20 border-t border-navy-900/20">
                            <div className="py-3">
                                <dt className="font-wishbook-condensed text-base/6 font-semibold tracking-[0.12em] uppercase sm:text-sm/6">
                                    Guarantee
                                </dt>
                                <dd className="mt-1 text-base/6 text-pretty text-navy-900/75 sm:text-sm/6">
                                    {wishbook.guarantee}.
                                </dd>
                            </div>
                            <div className="py-3">
                                <dt className="font-wishbook-condensed text-base/6 font-semibold tracking-[0.12em] uppercase sm:text-sm/6">
                                    Shipping
                                </dt>
                                <dd className="mt-1 text-base/6 text-pretty text-navy-900/75 sm:text-sm/6">
                                    {wishbook.shipping}.
                                </dd>
                            </div>
                            <div className="py-3">
                                <dt className="font-wishbook-condensed text-base/6 font-semibold tracking-[0.12em] uppercase sm:text-sm/6">
                                    Launch coupon
                                </dt>
                                <dd className="mt-1 text-base/6 text-pretty text-navy-900/75 sm:text-sm/6">
                                    Deduct {product.promoValue} with code {product.promoCode}, good through{' '}
                                    {product.promoEnds}.
                                </dd>
                            </div>
                        </dl>
                    </div>

                    <div className="bg-sage-100 p-5 sm:p-6 lg:col-span-5">
                        <p className="font-wishbook-condensed text-base/5 font-semibold tracking-[0.16em] uppercase sm:text-sm/5">
                            {wishbook.catalogNo}
                        </p>

                        <div className="mt-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
                            <Price size="medium" />
                            <p className="font-wishbook-condensed text-base/5 font-bold tracking-[0.16em] uppercase sm:text-sm/5">
                                {wishbook.priceNote}
                            </p>
                        </div>

                        <Button href={product.shopUrl} variant="primary" className="mt-5 w-full">
                            Order now
                        </Button>

                        <p className="mt-4 text-base/6 text-navy-900/75 sm:text-sm/6">
                            Orders are filled through the {product.brand} store. Prices in this catalogue are effective
                            through {product.promoEnds}.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
