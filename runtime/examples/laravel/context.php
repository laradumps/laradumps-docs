Context::add(['tenant' => 'acme', 'order_id' => 42]);

ds('Order shipped')->withContext();
ds('Order shipped')->withContext('order_id');
