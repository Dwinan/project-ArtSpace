<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProjectRequest;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;

class ProjectController extends Controller
{
    /**
     * Store a newly created project.
     */
    public function store(ProjectRequest $request): RedirectResponse
    {
        $request->user()->projects()->create($request->validated());

        return to_route('profile.edit');
    }

    /**
     * Update the specified project.
     */
    public function update(ProjectRequest $request, Project $project): RedirectResponse
    {
        if ($project->creator_id !== $request->user()->id) {
            abort(403);
        }

        $project->update($request->validated());

        return to_route('profile.edit');
    }

    /**
     * Delete the specified project.
     */
    public function destroy(Project $project): RedirectResponse
    {
        if ($project->creator_id !== auth()->id()) {
            abort(403);
        }

        $project->delete();

        return to_route('profile.edit');
    }
}
