<?php

namespace App\Http\Controllers;

use App\Brain\Workflows\PlaceOrder;
use App\Models\Order;
use Illuminate\Contracts\View\View;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function store(Request $request): View
    {
        $order = Order::where('user_id', $request->user()->id)->latest('id')->firstOrFail();

        PlaceOrder::run(['orderId' => $order->id]);

        return view('checkout', ['order' => $order, 'title' => 'Confirmed']);
    }
}
