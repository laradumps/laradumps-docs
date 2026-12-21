test('calculates the total', function () {
    expect(collect([50, 100])->sum())
        ->ds()
        ->toBe(150);
});
