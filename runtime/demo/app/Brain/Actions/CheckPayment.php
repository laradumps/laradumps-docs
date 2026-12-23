<?php

namespace App\Brain\Actions;

use Brain\Action;
use Illuminate\Support\Facades\Http;

/**
 * @property-read int $orderId
 * @property string $paymentStatus
 */
class CheckPayment extends Action
{
    public function handle(): self
    {
        $this->paymentStatus = Http::get(url("/api/payments/{$this->orderId}"))->json('status');

        return $this;
    }
}
