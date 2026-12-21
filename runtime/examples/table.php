$users = [
    ['id' => 1, 'name' => 'David', 'email' => 'david@example.com'],
    ['id' => 2, 'name' => 'Julia', 'email' => 'julia@example.com'],
];

ds()->table($users, 'users');
