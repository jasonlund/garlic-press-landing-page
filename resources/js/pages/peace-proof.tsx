import { Head } from '@inertiajs/react';

import {
    PeaceBauhaus,
    PeaceBraun,
    PeaceCatalog,
    PeaceEditorial,
    PeaceFrontier,
    PeaceInfomercial,
    PeaceInstrument,
    PeaceMuji,
    PeaceWishbook,
} from '@/components/peace';
import { greeting } from '@/content/press';

const marks = [
    { n: '01', name: 'Bauhaus', Mark: PeaceBauhaus, cls: 'fill-navy-900', g: greeting.byIteration.v1 },
    { n: '02', name: 'Catalog', Mark: PeaceCatalog, cls: 'text-navy-900', g: greeting.byIteration.v2 },
    { n: '03', name: 'Braun', Mark: PeaceBraun, cls: 'text-navy-900', g: greeting.byIteration.v3 },
    { n: '04', name: 'Muji', Mark: PeaceMuji, cls: 'text-navy-900', g: greeting.byIteration.v4 },
    { n: '05', name: 'Editorial', Mark: PeaceEditorial, cls: 'text-navy-900', g: greeting.byIteration.v5 },
    { n: '06', name: 'Instrument', Mark: PeaceInstrument, cls: 'text-navy-900', g: greeting.byIteration.v6 },
    { n: '07', name: 'Wishbook', Mark: PeaceWishbook, cls: 'text-navy-900', g: greeting.byIteration.v7 },
    { n: '08', name: 'Infomercial', Mark: PeaceInfomercial, cls: 'text-navy-900', g: greeting.byIteration.v8 },
    { n: '09', name: 'Frontier', Mark: PeaceFrontier, cls: 'text-navy-900', g: greeting.byIteration.v9 },
];

export default function PeaceProof() {
    return (
        <>
            <Head title="Peace proof" />
            <div className="min-h-full bg-sage-100 p-12 font-sans text-navy-900">
                <h1 className="text-3xl font-medium tracking-tight">Peace sign proof</h1>
                <div className="mt-10 grid grid-cols-3 gap-10">
                    {marks.map(({ n, name, Mark, cls, g }) => (
                        <div key={n} className="border-t border-navy-900/20 bg-white p-6">
                            <p className="font-mono text-sm text-navy-600">{n}</p>
                            <p className="mt-1 text-lg font-medium">{name}</p>
                            <div className="mt-6 flex items-center gap-4">
                                <Mark className={`h-16 w-auto ${cls}`} />
                                <span className="text-base">{g}</span>
                            </div>
                            <div className="mt-6 flex items-center gap-3 border-t border-navy-900/10 pt-4">
                                <Mark className={`h-6 w-auto ${cls}`} />
                                <Mark className={`h-4 w-auto ${cls}`} />
                                <span className="font-mono text-xs text-navy-900/50">small</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
