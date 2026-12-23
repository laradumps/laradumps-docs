<?php

namespace App\Livewire;

use Livewire\Component;

class CheckoutSummary extends Component
{
    public string $coupon = '';

    public float $total = 199.90;

    public function applyCoupon(): void
    {
        $this->coupon = 'BETA20';
        $this->total = 159.92;

        $this->dispatch('cart-updated');
    }

    public function render(): string
    {
        return <<<'HTML'
        <aside class="summary">
            <h2>Summary</h2>
            <p><span>Total</span><strong>${{ number_format($total, 2) }}</strong></p>
            <button type="button" wire:click="applyCoupon">{{ $coupon ? "Coupon {$coupon} applied" : 'Apply coupon' }}</button>
        </aside>
        HTML;
    }
}
