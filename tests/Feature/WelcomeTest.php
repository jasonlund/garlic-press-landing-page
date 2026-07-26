<?php

use Inertia\Testing\AssertableInertia;

it('renders the welcome page through Inertia', function () {
    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('welcome')
            ->has('laravelVersion')
            ->has('phpVersion')
        );
});
