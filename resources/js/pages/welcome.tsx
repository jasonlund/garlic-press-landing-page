import { Head } from '@inertiajs/react';

interface WelcomeProps {
    laravelVersion: string;
    phpVersion: string;
}

export default function Welcome({ laravelVersion, phpVersion }: WelcomeProps) {
    return (
        <>
            <Head title="Welcome" />

            <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-neutral-50 p-8 text-neutral-900">
                <h1 className="text-3xl font-semibold tracking-tight">Garlic Press</h1>
                <p className="text-neutral-600">Laravel + Inertia + React + TypeScript</p>
                <p className="text-sm text-neutral-500">
                    Laravel v{laravelVersion} (PHP v{phpVersion})
                </p>
            </main>
        </>
    );
}
