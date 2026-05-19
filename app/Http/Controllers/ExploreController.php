<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Service;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ExploreController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Service::with(['creator', 'category', 'tags'])->where('status', 'active');

        if ($request->has('category')) {
            $categorySlugs = explode(',', $request->query('category'));
            $query->whereHas('category', function ($q) use ($categorySlugs) {
                $q->whereIn('slug', $categorySlugs);
            });
        }

        if ($request->filled('search')) {
            $searchTerm = $request->query('search');
            $query->where(function($q) use ($searchTerm) {
                $q->where('title', 'like', '%' . $searchTerm . '%')
                  ->orWhereHas('creator', function($q2) use ($searchTerm) {
                      $q2->where('name', 'like', '%' . $searchTerm . '%');
                  });
            });
        }

        $services = $query->latest()->get();
        $categories = Category::all();

        return Inertia::render('Explore', [
            'services' => $services,
            'categories' => $categories,
            'filters' => $request->only(['category', 'search']),
        ]);
    }
}
