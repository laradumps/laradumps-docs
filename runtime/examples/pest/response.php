test('shows the home page', function () {
    $this->get('/')
        ->assertOk()
        ->ds();
});
