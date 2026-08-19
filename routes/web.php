<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\UserController;

// =========================
// Public Product Routes
// =========================

// All Products / Home
Route::get('/', [ProductController::class, 'index'])
    ->name('home');

// Single Product
Route::get('/products/{product}', [ProductController::class, 'show'])
    ->name('products.show');


// =========================
// Authentication
// =========================

// Show Register Form
Route::get('/register', [UserController::class, 'create'])
    ->middleware('guest')
    ->name('register');

// Create User
Route::post('/register', [UserController::class, 'store'])
    ->middleware('guest');

// Show Login Form
Route::get('/login', [UserController::class, 'login'])
    ->middleware('guest')
    ->name('login');

// Authenticate User
Route::post('/login', [UserController::class, 'authenticate'])
    ->middleware('guest');

// Logout
Route::post('/logout', [UserController::class, 'logout'])
    ->middleware('auth')
    ->name('logout');


// =========================
// Authenticated Product Routes
// =========================

Route::middleware('auth')->group(function () {

    // Show Create Product Form
    Route::get('/products/create', [ProductController::class, 'create'])
        ->name('products.create');

    // Store Product
    Route::post('/products', [ProductController::class, 'store'])
        ->name('products.store');

    // Manage My Products
    Route::get('/products/manage', [ProductController::class, 'manage'])
        ->name('products.manage');

    // Show Edit Form
    Route::get('/products/{product}/edit', [ProductController::class, 'edit'])
        ->name('products.edit');

    // Update Product
    Route::put('/products/{product}', [ProductController::class, 'update'])
        ->name('products.update');

    // Delete Product
    Route::delete('/products/{product}', [ProductController::class, 'destroy'])
        ->name('products.destroy');
});
