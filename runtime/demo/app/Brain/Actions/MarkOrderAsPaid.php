<?php

namespace App\Brain\Actions;

use App\Models\Order;
use Brain\Action;

/**
 * @property-read int $orderId
 * @property-read string $paymentStatus
 */
class MarkOrderAsPaid extends Action
{
    public function handle(): self
    {
        Order::whereKey($this->orderId)->update(['status' => $this->paymentStatus]);

        return $this;
    }
}
