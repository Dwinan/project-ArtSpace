<?php

use App\Http\Controllers\ProjectController;
use App\Http\Controllers\Settings\ProfileController;
use App\Http\Controllers\Settings\SecurityController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth'])->group(function () {
    Route::redirect('settings', '/settings/security');

    Route::patch('profile', [ProfileController::class, 'update'])->name('profile.update');

    Route::post('settings/projects', [ProjectController::class, 'store'])->name('project.store');
    Route::patch('settings/projects/{project}', [ProjectController::class, 'update'])->name('project.update');
    Route::delete('settings/projects/{project}', [ProjectController::class, 'destroy'])->name('project.destroy');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('settings/security', [SecurityController::class, 'edit'])->name('security.edit');

    Route::put('settings/password', [SecurityController::class, 'update'])
        ->middleware('throttle:6,1')
        ->name('user-password.update');

    Route::inertia('settings/appearance', 'settings/appearance')->name('appearance.edit');
});
