<?php

namespace App\Livewire;

use Livewire\Component;

class CartBadge extends Component
{
    public int $count = 3;

    public function render(): string
    {
        return '<span class="badge">Cart · {{ $count }}</span>';
    }
}
