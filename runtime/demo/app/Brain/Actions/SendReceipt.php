<?php

namespace App\Brain\Actions;

use Brain\Action;
use Illuminate\Support\Facades\Mail;

/**
 * @property-read int $orderId
 * @property string $receiptSentTo
 */
class SendReceipt extends Action
{
    public function handle(): self
    {
        $this->receiptSentTo = auth()->user()->email;

        Mail::raw("Receipt for order #{$this->orderId}", fn ($mail) => $mail->to($this->receiptSentTo)->subject('Your receipt'));

        return $this;
    }
}
