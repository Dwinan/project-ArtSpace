<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ServiceController extends Controller
{
    public function index(): Response
    {
        $services = auth()->user()->services()->with(['category', 'tags'])->latest()->get();
        
        return Inertia::render('dashboard/services/index', [
            'services' => $services,
            'categories' => \App\Models\Category::all(),
            'tags' => \App\Models\Tag::all(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('dashboard/services/create', [
            'categories' => \App\Models\Category::all(),
            'tags' => \App\Models\Tag::all(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'status' => 'required|string|in:active,inactive',
            'commission_status' => 'required|string|in:open,closed',
            'thumbnail' => 'nullable|image|max:10240',
            'tags' => 'nullable|array',
            'tags.*' => 'exists:tags,id',
        ]);

        if ($request->hasFile('thumbnail')) {
            $validated['thumbnail_path'] = $request->file('thumbnail')->store('services', 'public');
        }

        $validated['creator_id'] = auth()->id();

        $service = Service::create($validated);

        if (!empty($validated['tags'])) {
            $service->tags()->sync($validated['tags']);
        }

        return redirect()->route('dashboard.services.index')->with('success', 'Service created successfully.');
    }

    public function edit(Service $service): Response
    {
        if ($service->creator_id !== auth()->id()) abort(403);

        return Inertia::render('dashboard/services/edit', [
            'service' => $service->load(['category', 'tags']),
            'categories' => \App\Models\Category::all(),
            'tags' => \App\Models\Tag::all(),
        ]);
    }

    public function update(Request $request, Service $service)
    {
        if ($service->creator_id !== auth()->id()) abort(403);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'status' => 'required|string|in:active,inactive',
            'commission_status' => 'required|string|in:open,closed',
            'thumbnail' => 'nullable|image|max:10240',
            'tags' => 'nullable|array',
            'tags.*' => 'exists:tags,id',
        ]);

        if ($request->hasFile('thumbnail')) {
            if ($service->thumbnail_path) {
                \Illuminate\Support\Facades\Storage::disk('public')->delete($service->thumbnail_path);
            }
            $validated['thumbnail_path'] = $request->file('thumbnail')->store('services', 'public');
        }

        $service->update($validated);

        if (isset($validated['tags'])) {
            $service->tags()->sync($validated['tags']);
        }

        return redirect()->route('dashboard.services.index')->with('success', 'Service updated successfully.');
    }

    public function destroy(Service $service)
    {
        if ($service->creator_id !== auth()->id()) abort(403);

        if ($service->thumbnail_path) {
            \Illuminate\Support\Facades\Storage::disk('public')->delete($service->thumbnail_path);
        }

        $service->delete();

        return redirect()->route('dashboard.services.index')->with('success', 'Service deleted successfully.');
    }
}
