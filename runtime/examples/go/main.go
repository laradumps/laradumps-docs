package main

import "github.com/laradumps/laradumps-go/ds"

func main() {
    ds.Clear()

    ds.Ds("hello", 42, true)

    ds.Ds(map[string]any{"x": 1}).Label("map").Green()

    ds.Ds(struct{ Name string }{"Luan"}).Screen("users")

    ds.Json(`{"id": 1}`)

    ds.Table([]map[string]any{
        {"Name": "Luan", "Age": 35},
        {"Name": "Samuka", "Age": 23},
    })
}
