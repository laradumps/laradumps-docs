ds()->benchmark(
    function () {
        sleep(2);
        return 'First';
    },
    function () {
        sleep(1);
        return 'Second';
    }
);
