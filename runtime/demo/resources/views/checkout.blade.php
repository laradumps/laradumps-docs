<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Checkout · Project</title>
    <style>
        :root { color-scheme: light dark; --bg: #f6f7f9; --card: #fff; --line: #e3e6eb; --text: #1d2330; --muted: #5b6475; }
        @media (prefers-color-scheme: dark) { :root { --bg: #15171c; --card: #1c1f26; --line: #2c313b; --text: #e8eaf0; --muted: #9aa3b5; } }
        * { box-sizing: border-box; }
        body { margin: 0; font: 14px/1.5 ui-sans-serif, system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); }
        header { display: flex; justify-content: space-between; padding: 14px 32px; background: var(--card); border-bottom: 1px solid var(--line); font-weight: 600; }
        .badge { font-weight: 500; color: var(--muted); }
        main { display: grid; grid-template-columns: 1fr 260px; gap: 24px; max-width: 920px; margin: 24px auto; padding: 0 32px; }
        h1 { margin: 0 0 12px; font-size: 20px; }
        h2 { margin: 0 0 8px; font-size: 14px; }
        ul, .summary { margin: 0; padding: 0; list-style: none; background: var(--card); border: 1px solid var(--line); border-radius: 10px; }
        li { display: flex; justify-content: space-between; padding: 10px 16px; border-top: 1px solid var(--line); }
        li:first-child { border-top: 0; }
        .summary { padding: 16px; align-self: start; }
        .summary p { display: flex; justify-content: space-between; margin: 0 0 12px; }
        button { width: 100%; padding: 8px 12px; border: 0; border-radius: 8px; background: var(--text); color: var(--card); font: inherit; font-weight: 600; }
    </style>
</head>
<body>
    <header><span>Project</span><livewire:cart-badge /></header>
    <main>
        <section>
            <h1>{{ $title ?? 'Checkout' }} · Order #{{ $order->id }}</h1>
            <ul>
                @foreach ($order->orderItems as $item)
                    <li><span>{{ $item->name }}</span><span>${{ number_format($item->price, 2) }}</span></li>
                @endforeach
            </ul>
        </section>
        @empty($title)
            <livewire:checkout-summary />
        @endempty
    </main>
</body>
</html>
