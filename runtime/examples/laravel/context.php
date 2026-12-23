Context::add(['tenant' => 'project', 'order_id' => 42]);

ds('Order shipped')->withContext();
ds('Order shipped')->withContext('order_id');
