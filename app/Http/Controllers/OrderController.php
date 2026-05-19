<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Service;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function store(Request $request, Service $service)
    {
        $validated = $request->validate([
            'notes' => 'nullable|string|max:1000',
            'payment_method' => 'required|string|in:paypal,stripe,bank_transfer',
        ]);

        if (!auth()->check()) {
            return redirect()->route('login')->with('error', 'You must be logged in to make an order.');
        }

        if ($service->creator_id === auth()->id()) {
            return back()->with('error', 'You cannot order your own service.');
        }

        if ($service->commission_status !== 'open') {
            return back()->with('error', 'This service is currently closed for commissions.');
        }

        $order = Order::create([
            'customer_id' => auth()->id(),
            'service_id' => $service->id,
            'total_price' => $service->price,
            'status' => 'pending',
            'notes' => $validated['notes'] ?? null,
            'payment_method' => $validated['payment_method'],
        ]);

        return back()->with('success', 'Order placed successfully! The creator will contact you soon.');
    }
}
