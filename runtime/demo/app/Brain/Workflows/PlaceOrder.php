<?php

namespace App\Brain\Workflows;

use App\Brain\Actions\CheckPayment;
use App\Brain\Actions\MarkOrderAsPaid;
use App\Brain\Actions\SendReceipt;
use Brain\Workflow;

class PlaceOrder extends Workflow
{
    protected array $actions = [
        CheckPayment::class,
        MarkOrderAsPaid::class,
        SendReceipt::class,
    ];
}
