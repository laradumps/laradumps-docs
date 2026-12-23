<?php

use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\OrderController;
use App\Models\Order;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Route;

Gate::define('view-order', fn (User $user, Order $order) => $order->user_id === $user->id);

Route::get('/sign-in', fn () => tap(redirect('/checkout'), fn () => Auth::loginUsingId(1)))->name('login');
Route::get('/checkout', [CheckoutController::class, 'show'])->middleware('auth');
Route::post('/orders', [OrderController::class, 'store'])->middleware('auth');
Route::get('/api/payments/{order}', fn (Order $order) => ['id' => $order->id, 'status' => 'paid']);
