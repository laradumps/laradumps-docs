<?php

use App\Models\Order;
use App\Models\User;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

Schema::create('orders', function (Blueprint $table) {
    $table->id();
    $table->foreignId('user_id')->index();
    $table->string('status')->default('pending');
    $table->timestamps();
});
Schema::create('order_items', function (Blueprint $table) {
    $table->id();
    $table->foreignId('order_id')->index();
    $table->string('name');
    $table->decimal('price', 8, 2);
    $table->timestamps();
});

$user = User::create(['name' => 'Ada Lovelace', 'email' => 'ada@example.com', 'password' => 'secret-demo']);

foreach (range(1, 8) as $i) {
    $order = Order::create(['user_id' => $user->id]);
    $order->orderItems()->createMany([
        ['name' => 'Mechanical keyboard', 'price' => 129.90],
        ['name' => 'Desk mat', 'price' => 29.90],
        ['name' => 'USB-C hub', 'price' => 40.10],
    ]);
}
