<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PublicProfileController extends Controller
{
    public function show(User $user, Request $request)
    {
        $user->load([
            'services' => function ($query) {
                $query->where('status', 'active')->latest();
            },
            'portfolios' => function ($query) {
                $query->where('status', 'published')->latest();
            },
            'projects' => function ($query) {
                $query->where('status', 'active')->latest();
            },
        ]);

        return Inertia::render('PublicProfile', [
            'creator' => $user,
            'isOwner' => $request->user()?->id === $user->id,
        ]);
    }
}
