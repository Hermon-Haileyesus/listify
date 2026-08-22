<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\UserController;



// Public Product Routes


// index - Show all products
Route::get('/', [ProductController::class, 'index'])
    ->name('home');

// Authentication


// create - Show register form
Route::get('/register', [UserController::class, 'create'])
    ->middleware('guest')
    ->name('register');

// store - Create user
Route::post('/register', [UserController::class, 'store'])
    ->middleware('guest');

// login - Show login form
Route::get('/login', [UserController::class, 'login'])
    ->middleware('guest')
    ->name('login');

// authenticate - Login user
Route::post('/login', [UserController::class, 'authenticate'])
    ->middleware('guest');

// logout - Logout user
Route::post('/logout', [UserController::class, 'logout'])
    ->middleware('auth')
    ->name('logout');



// Authenticated Account Routes

Route::middleware('auth')->group(function () {

    // edit - Show edit account form
    Route::get('/account/edit', [UserController::class, 'edit'])
        ->name('account.edit');

    // update - Update account
    Route::put('/account/edit', [UserController::class, 'update'])
        ->name('account.update');

    // destroy - Delete account
    Route::delete('/account', [UserController::class, 'destroy'])
        ->name('account.destroy');
});


// Authenticated Product Routes


Route::middleware('auth')->group(function () {

    // index/manage - Show my products
    Route::get('/products/manage', [ProductController::class, 'manage'])
        ->name('products.manage');

    // create - Show create product form
    Route::get('/products/create', [ProductController::class, 'create'])
        ->name('products.create');

    // store - Store new product
    Route::post('/products', [ProductController::class, 'store'])
        ->name('products.store');

    // edit - Show edit product form
    Route::get('/products/{product}/edit', [ProductController::class, 'edit'])
        ->name('products.edit');

    // update - Update product
    Route::put('/products/{product}', [ProductController::class, 'update'])
        ->name('products.update');

    // destroy - Delete product
    Route::delete('/products/{product}', [ProductController::class, 'destroy'])
        ->name('products.destroy');
});




// show - Show single product
// Keep this LAST because {product} can match "manage" and "create".
Route::get('/products/{product}', [ProductController::class, 'show'])
    ->name('products.show');
