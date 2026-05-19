<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $user = auth()->user();

        $portfoliosCount = $user->portfolios()->count();
        $activeServicesCount = $user->services()->where('status', 'active')->count();
        
        $newOrdersCount = Order::whereHas('service', function ($q) use ($user) {
            $q->where('creator_id', $user->id);
        })->where('status', 'pending')->count();

        $recentCommissions = Order::whereHas('service', function ($q) use ($user) {
            $q->where('creator_id', $user->id);
        })->with(['customer', 'service'])->latest()->take(5)->get();

        return Inertia::render('dashboard', [
            'stats' => [
                'portfoliosCount' => $portfoliosCount,
                'activeServicesCount' => $activeServicesCount,
                'newOrdersCount' => $newOrdersCount,
            ],
            'recentCommissions' => $recentCommissions,
        ]);
    }
}
