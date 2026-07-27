<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn () => Inertia::render('index'));
Route::get('/peace-proof', fn () => Inertia::render('peace-proof'));

// Six design iterations of the same landing page, one per era, plus three
// looser "concept" iterations (v7-v9) that use invented period copy.
$iterations = [
    'v1' => 'v1-bauhaus',
    'v2' => 'v2-catalog',
    'v3' => 'v3-braun',
    'v4' => 'v4-japanese',
    'v5' => 'v5-editorial',
    'v6' => 'v6-instrument',
    'v7' => 'v7-wishbook',
    'v8' => 'v8-infomercial',
    'v9' => 'v9-frontier',
];

foreach ($iterations as $slug => $page) {
    Route::get("/{$slug}", fn () => Inertia::render($page))->name($slug);
}
