<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Storage;

class CommissionController extends Controller
{
    public function index(): Response
    {
        // Get orders where the logged-in user is the creator of the service
        $orders = Order::whereHas('service', function ($query) {
            $query->where('creator_id', auth()->id());
        })->with(['customer', 'service'])->latest()->get();
        
        return Inertia::render('dashboard/commissions/index', [
            'orders' => $orders,
        ]);
    }

    public function show(Order $order): Response
    {
        return Inertia::render('dashboard/commissions/show', [
            'order' => $order->load(['customer', 'service']),
        ]);
    }

    public function update(Request $request, Order $order)
    {
        // Ensure the logged-in user is the creator of the service
        if ($order->service->creator_id !== auth()->id()) {
            abort(403, 'Unauthorized action.');
        }

        $validated = $request->validate([
            'status' => 'required|string|in:accepted,rejected,in_progress,completed',
            'completed_file' => 'nullable|file|mimes:zip,rar,pdf,jpg,jpeg,png,webp|max:20480', // 20MB max
            'delivery_message' => 'nullable|string|max:1000',
        ]);

        $order->status = $validated['status'];

        if ($validated['status'] === 'completed') {
            if ($request->hasFile('completed_file')) {
                // Delete old file if exists
                if ($order->completed_file_path && Storage::disk('public')->exists($order->completed_file_path)) {
                    Storage::disk('public')->delete($order->completed_file_path);
                }
                
                $path = $request->file('completed_file')->store('completed_orders', 'public');
                $order->completed_file_path = $path;
            }
            
            if (isset($validated['delivery_message'])) {
                $order->delivery_message = $validated['delivery_message'];
            }
        }

        $order->save();

        return redirect()->route('dashboard.commissions.index')->with('success', 'Order status updated successfully.');
    }
}
