<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="h-full antialiased">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title inertia>{{ config('app.name') }}</title>

        {{-- Each design iteration sets its own type; all families load here. --}}
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link
            href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;500;600;700;800;900&family=Barlow+Condensed:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,300..700&family=Geist+Mono:wght@400;500&family=Geist:wght@300;400;500;600&family=Hanken+Grotesk:wght@300;400;500&family=IM+Fell+English:ital@0;1&family=Jost:wght@300;400;500;600&family=Libre+Franklin:wght@400;500;600;700;800&family=Roboto+Slab:wght@300;400;700&family=Rye&family=Space+Mono:wght@400;700&family=Work+Sans:wght@400;500;600&display=swap"
            rel="stylesheet"
        >

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx'])
        @inertiaHead
    </head>
    <body class="h-full">
        @inertia
    </body>
</html>
