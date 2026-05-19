<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Storage;

class PurchaseController extends Controller
{
    public function index(): Response
    {
        // Get orders where the logged-in user is the customer
        $orders = Order::where('customer_id', auth()->id())
            ->with(['service.creator'])
            ->latest()
            ->get();
        
        return Inertia::render('dashboard/purchases/index', [
            'orders' => $orders,
        ]);
    }

    public function show(Order $order): Response
    {
        // Ensure the authenticated user is the customer
        if ($order->customer_id !== auth()->id()) {
            abort(403, 'Unauthorized action.');
        }

        return Inertia::render('dashboard/purchases/show', [
            'order' => $order->load(['service.creator']),
        ]);
    }

    public function download(Order $order)
    {
        // Ensure the user is the customer
        if ($order->customer_id !== auth()->id()) {
            abort(403, 'Unauthorized action.');
        }

        if (!$order->completed_file_path || !Storage::disk('public')->exists($order->completed_file_path)) {
            return back()->with('error', 'File not found or has not been uploaded yet.');
        }

        return Storage::disk('public')->download($order->completed_file_path);
    }
}
