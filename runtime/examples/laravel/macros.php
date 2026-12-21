Str::of('Hello')->append(' World')->ds();

collect(['hello', 'world'])
    ->ds('original input')
    ->map(fn ($string) => ucfirst($string))
    ->ds('capitalized');

User::query()->where('name', 'Luan')->ds()->get();
