<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Contracts\View\View;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class CheckoutController extends Controller
{
    public function show(Request $request): View
    {
        $orders = Order::where('user_id', $request->user()->id)->latest('id')->get();
        $spent = 0;

        foreach ($orders as $order) {
            $spent += $order->orderItems->sum('price');
        }

        $order = $orders->first();
        Gate::authorize('view-order', $order);

        ds($order)->label('order');
        ds()->table($order->orderItems->map->only('name', 'price')->all(), 'items');
        ds("Spent so far: {$spent}")->success();

        $payment = Http::get(url("/api/payments/{$order->id}"))->json();
        Log::info('Payment checked', $payment);

        return view('checkout', ['order' => $order]);
    }
}
