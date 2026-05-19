<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\ExploreController;
use App\Http\Controllers\Dashboard\PortfolioController;
use App\Http\Controllers\Dashboard\ServiceController;
use App\Http\Controllers\Dashboard\CommissionController;
use App\Http\Controllers\Dashboard\PurchaseController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\PublicProfileController;

Route::get('/', [ExploreController::class, 'index'])->name('home');
Route::get('/explore', [ExploreController::class, 'index'])->name('explore');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::post('/services/{service}/order', [OrderController::class, 'store'])->name('orders.store');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [App\Http\Controllers\DashboardController::class, 'index'])->name('dashboard');

    Route::prefix('dashboard')->name('dashboard.')->group(function () {
        Route::get('portfolio', [PortfolioController::class, 'index'])->name('portfolio.index');
        Route::get('portfolio/create', [PortfolioController::class, 'create'])->name('portfolio.create');
        Route::post('portfolio', [PortfolioController::class, 'store'])->name('portfolio.store');
        Route::get('portfolio/{portfolio}/edit', [PortfolioController::class, 'edit'])->name('portfolio.edit');
        Route::put('portfolio/{portfolio}', [PortfolioController::class, 'update'])->name('portfolio.update');
        Route::delete('portfolio/{portfolio}', [PortfolioController::class, 'destroy'])->name('portfolio.destroy');

        Route::get('services', [ServiceController::class, 'index'])->name('services.index');
        Route::get('services/create', [ServiceController::class, 'create'])->name('services.create');
        Route::post('services', [ServiceController::class, 'store'])->name('services.store');
        Route::get('services/{service}/edit', [ServiceController::class, 'edit'])->name('services.edit');
        Route::put('services/{service}', [ServiceController::class, 'update'])->name('services.update');
        Route::delete('services/{service}', [ServiceController::class, 'destroy'])->name('services.destroy');

        Route::get('commissions', [CommissionController::class, 'index'])->name('commissions.index');
        Route::get('commissions/{order}', [CommissionController::class, 'show'])->name('commissions.show');
        Route::post('commissions/{order}', [CommissionController::class, 'update'])->name('commissions.update');

        Route::get('purchases', [PurchaseController::class, 'index'])->name('purchases.index');
        Route::get('purchases/{order}', [PurchaseController::class, 'show'])->name('purchases.show');
        Route::get('purchases/{order}/download', [PurchaseController::class, 'download'])->name('purchases.download');
    });
});

require __DIR__.'/settings.php';

// Public profile route should be last to avoid catching other top-level routes
Route::get('/{user:username}', [PublicProfileController::class, 'show'])->name('profile.show');
