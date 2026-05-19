<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Portfolio;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    public function index(): Response
    {
        $portfolios = auth()->user()->portfolios()->with('tags')->latest()->get();
        
        return Inertia::render('dashboard/portfolio/index', [
            'portfolios' => $portfolios,
            'tags' => \App\Models\Tag::all(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('dashboard/portfolio/create', [
            'tags' => \App\Models\Tag::all(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|string|in:draft,published',
            'image' => 'nullable|image|max:10240', // 10MB max
            'tags' => 'nullable|array',
            'tags.*' => 'exists:tags,id',
        ]);

        if ($request->hasFile('image')) {
            $validated['image_path'] = $request->file('image')->store('portfolios', 'public');
        }

        $validated['creator_id'] = auth()->id();

        $portfolio = Portfolio::create($validated);

        if (!empty($validated['tags'])) {
            $portfolio->tags()->sync($validated['tags']);
        }

        return redirect()->route('dashboard.portfolio.index')->with('success', 'Portfolio created successfully.');
    }

    public function edit(Portfolio $portfolio): Response
    {
        if ($portfolio->creator_id !== auth()->id()) abort(403);

        return Inertia::render('dashboard/portfolio/edit', [
            'portfolio' => $portfolio->load('tags'),
            'tags' => \App\Models\Tag::all(),
        ]);
    }

    public function update(Request $request, Portfolio $portfolio)
    {
        if ($portfolio->creator_id !== auth()->id()) abort(403);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|string|in:draft,published',
            'image' => 'nullable|image|max:10240',
            'tags' => 'nullable|array',
            'tags.*' => 'exists:tags,id',
        ]);

        if ($request->hasFile('image')) {
            if ($portfolio->image_path) {
                \Illuminate\Support\Facades\Storage::disk('public')->delete($portfolio->image_path);
            }
            $validated['image_path'] = $request->file('image')->store('portfolios', 'public');
        }

        $portfolio->update($validated);

        if (isset($validated['tags'])) {
            $portfolio->tags()->sync($validated['tags']);
        }

        return redirect()->route('dashboard.portfolio.index')->with('success', 'Portfolio updated successfully.');
    }

    public function destroy(Portfolio $portfolio)
    {
        if ($portfolio->creator_id !== auth()->id()) abort(403);

        if ($portfolio->image_path) {
            \Illuminate\Support\Facades\Storage::disk('public')->delete($portfolio->image_path);
        }

        $portfolio->delete();

        return redirect()->route('dashboard.portfolio.index')->with('success', 'Portfolio deleted successfully.');
    }
}
